// Dashboard header: a wrench shortcut to site statistics, shown only to the site owner.
// The owner's email is never shipped to the browser: the signed-in email is
// hashed (SHA-256) and compared with this fingerprint.
export const OWNER_EMAIL_SHA256 = '29467590a4eab177c0f7df700ab22ebf8cf0973b20074e961628ab27a9633fa0';
const ADMIN_URL = 'https://wellnest.services/admin/analytics?days=1';

export const ADMIN_LINK_SOURCE = String.raw`
let wnAdminCheck;
function wnIsOwner() {
 if(!wnAdminCheck)wnAdminCheck=D.auth.me().then(async user=>{
  const email=String(user?.email||'').trim().toLowerCase();
  if(!email||!globalThis.crypto?.subtle)return false;
  const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(email));
  return [...new Uint8Array(digest)].map(byte=>byte.toString(16).padStart(2,'0')).join('')==='${OWNER_EMAIL_SHA256}';
 }).catch(()=>{wnAdminCheck=null;return false;});
 return wnAdminCheck;
}
function WnAdminLink() {
 const [show,setShow]=K.useState(false);
 K.useEffect(()=>{let live=true;wnIsOwner().then(ok=>{if(live)setShow(!!ok)});return()=>{live=false}},[]);
 if(!show)return null;
 return (0,$.jsx)('a',{href:'${ADMIN_URL}',className:'db-icon-btn',title:'Admin',"aria-label":'Open admin site statistics',style:{textDecoration:'none'},children:(0,$.jsx)('svg',{xmlns:'http://www.w3.org/2000/svg',width:17,height:17,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round',"aria-hidden":'true',children:(0,$.jsx)('path',{d:'M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z'})})});
}
`;

const SETTINGS_LINK = '(0,$.jsx)(S,{to:k.settings,className:`db-icon-btn ${r===`settings`?`is-active`:``}`,title:`Settings`';

export function adminLinkSource(source) {
 if (source.includes('function WnAdminLink(')) return source;
 if (source.split(SETTINGS_LINK).length !== 2) return source;
 return source.replace(SETTINGS_LINK, '(0,$.jsx)(WnAdminLink,{}),' + SETTINGS_LINK) + '\n' + ADMIN_LINK_SOURCE;
}
