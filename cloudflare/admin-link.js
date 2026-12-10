// Dashboard header: a 🔧 shortcut to site statistics, shown only to the site owner.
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
 return (0,$.jsx)('a',{href:'${ADMIN_URL}',className:'db-icon-btn',title:'Admin',"aria-label":'Open admin site statistics',style:{fontSize:17,lineHeight:1,textDecoration:'none'},children:(0,$.jsx)('span',{"aria-hidden":'true',children:'\u{1F527}'})});
}
`;

const SETTINGS_LINK = '(0,$.jsx)(S,{to:k.settings,className:`db-icon-btn ${r===`settings`?`is-active`:``}`,title:`Settings`';

export function adminLinkSource(source) {
 if (source.includes('function WnAdminLink(')) return source;
 if (source.split(SETTINGS_LINK).length !== 2) return source;
 return source.replace(SETTINGS_LINK, '(0,$.jsx)(WnAdminLink,{}),' + SETTINGS_LINK) + '\n' + ADMIN_LINK_SOURCE;
}
