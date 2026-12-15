import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import vm from "node:vm";
import {stripBase} from "../cloudflare/sitepaths.js";
const read=path=>stripBase(readFileSync(new URL("../"+path,import.meta.url),"utf8"));
const boost=read("assets/wn-landing-boost-20261211.js"),html=read("pricing.html"),bundle=read("assets/index-calendar-20261117-wn3.js"),signin=read("assets/signin-a7102026-calendar-20261107-wn2.js");
test("all free pricing links open signup and return to dashboard",()=>{
  const urls=[boost.match(/const SIGNUP = '([^']+)'/)?.[1],html.match(/href="([^"]+)" style="font-weight:800">Start free for 30 days/)?.[1]?.replaceAll("&amp;","&"),bundle.match(/href:`([^`]+)`,style:\{fontWeight:800\},onClick:\(\)=>\{try\{localStorage\.removeItem/)?.[1]];
  for(const value of urls){assert.ok(value);const u=new URL(value,"https://wellnest.services");assert.equal(u.pathname,"/login");assert.equal(u.searchParams.get("mode"),"signup");assert.equal(u.searchParams.get("from_url"),"/dashboard");assert.equal(u.searchParams.get("free"),"1");}
});
test("free signup clears abandoned paid intent; paid signup does not",()=>{
  const start=signin.indexOf("(0,u.useState)(()=>{const params=new URLSearchParams(window.location.search);");assert.ok(start>=0);
  const end=signin.indexOf("}),[p,m]",start);assert.ok(end>start);
  const code=signin.slice(start+"(0,u.useState)(".length,end+1);
  for(const [search,expected] of [["?mode=signup&free=1",[]],["?mode=signup&from_url=%2Fpricing",["wn_pending_plan","wn_pending_plan_at"]],["?mode=login&free=1",["wn_pending_plan","wn_pending_plan_at"]]]){
    const entries=new Map([["wn_pending_plan","yearly"],["wn_pending_plan_at","1800000000000"]]);
    const mode=vm.runInNewContext("("+code+")()",{URLSearchParams,window:{location:{search}},localStorage:{removeItem:k=>entries.delete(k)}});
    assert.equal(mode,search.includes("mode=signup")?"signup":"login");assert.deepEqual([...entries.keys()],expected);
  }
});
