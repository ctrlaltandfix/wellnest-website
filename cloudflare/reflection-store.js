// Repairs saving on the Reflection page. The dashboard bundle keeps journal entries,
// reminders and professional tips in a store of their own. An earlier sync change made
// that store use a value called `base` without ever receiving it, so every save and
// delete stopped with an error. The server also only takes record-by-record changes for
// the journal, so reminders and tips travel in the full copy that is sent alongside.
const STORE = 'function o(e,n,i=!1){if(!Object.hasOwn(xt,e))';
const OPS = 'n._tracker_ops=i.filter(op=>op.key!==`medlog`)';
export function reflectionStoreSource(source) {
 return source
  .split(STORE).join('function o(e,n,i=!1,base){if(!Object.hasOwn(xt,e))')
  .split(OPS).join('n._tracker_ops=i.filter(op=>![`medlog`,`refReminders`,`refTips`].includes(op.key))');
}
