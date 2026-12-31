// Use the actual Worker and the modular function route. All delivery is simulated.
import { test, beforeEach, after } from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import worker from '../cloudflare/worker.js';
import { handleFunction } from '../cloudflare/data.js';
import { ensureSchema } from '../cloudflare/lib.js';
import { handleUnsubscribe } from '../cloudflare/email.js';

const db = new DatabaseSync(':memory:');
const prepare = (sql, args = []) => ({
  bind:(...values) => prepare(sql,values),
  first:async () => db.prepare(sql).get(...args) ?? null,
  run:async () => ({meta:db.prepare(sql).run(...args)}),
});
const DB = { prepare, batch:async queries => Promise.all(queries.map(q => q.run())) };
await ensureSchema({DB});
const leads = () => db.prepare('SELECT email, list FROM waitlist').all().map(row => ({...row}));
const address = 'kit@example.test';
const body = { email:'  Kit@EXAMPLE.test ', consent:true, name:'Ari Example' };
const realFetch = globalThis.fetch;
let env, provider, calls, logs;
beforeEach(t => {
  db.exec('DELETE FROM waitlist; DELETE FROM rate_limits; DROP TABLE IF EXISTS email_suppressions');
  env = { DB, RESEND_API_KEY:'fake' };
  calls = []; logs = [];
  for (const method of ['log','warn','error']) t.mock.method(console,method,(...args) => logs.push(args.join(' ')));
  provider = () => Response.json({id:'accepted'});
  globalThis.fetch = async (url,init) => {
    calls.push({ url, payload:JSON.parse(init.body), leads:leads() });
    return provider();
  };
});
after(() => { globalThis.fetch = realFetch; db.close(); });

for (const route of ['worker','module']) {
  async function post(data, name='freeKit') {
    const req = new Request('https://wellnest.services/api/functions/' + name, {
      method:'POST', headers:{'Content-Type':'application/json','CF-Connecting-IP':'192.0.2.33'}, body:JSON.stringify(data),
    });
    const res = route === 'worker' ? await worker.fetch(req,env,{ waitUntil() {} }) : await handleFunction(req,env,name);
    return {status:res.status, body:await res.json()};
  }
  test(route + ' kit requires an explicit yes, validates email and silently ignores bots', async () => {
    for (const consent of [undefined,false,'true',1]) {
      const result = await post({ ...body, consent });
      assert.equal(result.status,400);
      assert.equal(result.body.success,false);
    }
    assert.equal((await post({...body,email:'invalid'})).status,400);
    assert.equal((await post({email:address, website:'bot'})).body.success,true);
    assert.equal(calls.length,0);
    assert.deepEqual(leads(),[]);
  });

  test(route + ' reports missing configuration, provider rejection or network loss without recording or logging the recipient', async () => {
    for (const [key, reply] of [
      [undefined,null],[' ',null],
      ['fake',() => new Response(address,{status:422})],
      ['fake',() => new Response(address,{status:503})],
      ['fake',() => { throw new Error('offline ' + address); }],
    ]) {
      env.RESEND_API_KEY = key;
      provider = reply;
      const result = await post(body);
      assert.equal(result.status,503);
      assert.equal(result.body.success,false);
      assert.ok(!JSON.stringify(result).includes(address));
      assert.deepEqual(leads(),[]);
    }
    assert.equal(calls.length,3);
    assert.doesNotMatch(logs.join(' '),/kit@example|Ari Example|unsubscribe\?/i);
  });

  test(route + ' accepts the requested kit before saving and keeps a later unsubscribe effective', async () => {
    assert.deepEqual(await post(body),{status:200,body:{success:true,already_registered:false}});
    assert.equal(calls.length,1);
    const { url, payload, leads:atSend } = calls[0];
    assert.equal(url,'https://api.resend.com/emails');
    assert.deepEqual(atSend,[]);
    assert.deepEqual(payload.to,[address]);
    assert.equal(payload.subject,'Your free WellNest kit');
    assert.match(payload.text,/Hi Ari,/);
    assert.match(payload.html,/A printable medication list/);
    assert.ok(payload.text.includes('https://wellnest.services/free-tools'));
    assert.equal(payload.headers['List-Unsubscribe-Post'],'List-Unsubscribe=One-Click');
    const unsubscribe = payload.headers['List-Unsubscribe'].slice(1,-1);
    assert.ok(payload.text.includes(unsubscribe));
    assert.deepEqual(leads(),[{email:address,list:'freeKit'}]);
    provider = () => new Response(null,{status:429});
    assert.equal((await post(body)).status,503);
    assert.deepEqual(leads(),[{email:address,list:'freeKit'}]);
    await handleUnsubscribe(new Request(unsubscribe,{method:'POST'}),env);
    assert.deepEqual(leads(),[]);
    assert.equal((await post(body)).status,503);
    assert.equal(calls.length,2);
    assert.deepEqual(leads(),[]);
  });

  test(route + ' still limits kit sends and keeps the separate Ember waitlist intact', async t => {
    t.mock.timers.enable({ apis:['Date'], now:Date.parse('2026-12-31T00:00:00Z') });
    assert.deepEqual(await post({email:address},'emberWaitlist'),{status:200,body:{success:true,already_registered:false}});
    assert.equal((await post({email:address},'emberWaitlist')).body.already_registered,true);
    assert.equal(calls.length,0);
    for (let i=0;i<5;i++) assert.equal((await post(body)).status,200);
    assert.equal((await post(body)).status,429);
    assert.equal(calls.length,5);
    assert.deepEqual(leads(),[{email:address,list:'emberWaitlist'}]);
  });
}
