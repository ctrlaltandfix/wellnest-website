import { WorkerEntrypoint as ScribblesphereMailBase } from "cloudflare:workers";

// Scribblesphere sign-in links are sent through WellNest's own Resend setup:
// the same API key (RESEND_API_KEY) and the same verified sender address (EMAIL_FROM)
// as WellNest's account emails, shown with the "Scribblesphere" name.
const FALLBACK_FROM = "WellNest <hello@wellnest.services>";

export function scribblesphereFrom(emailFrom) {
  const from = String(emailFrom || FALLBACK_FROM).trim();
  const match = from.match(/<\s*([^<>\s@]+@[^<>\s@]+)\s*>\s*$/) || from.match(/^([^<>\s@]+@[^<>\s@]+)$/);
  return "Scribblesphere <" + (match ? match[1] : "hello@wellnest.services") + ">";
}

export class ScribblesphereMailer extends ScribblesphereMailBase {
  async sendLink(email, token, plan) {
    if (typeof email!=="string" || email.length>254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
        !/^[a-f0-9]{64}$/.test(token) || !["","monthly","yearly"].includes(plan)) throw Error("Invalid sign-in email");
    if (!this.env.RESEND_API_KEY) {
      console.error("Scribblesphere sign-in email not sent: RESEND_API_KEY is missing from the wellnest Worker");
      throw Error("Resend key missing in the wellnest Worker");
    }
    const link="https://wellnest.services/scribblesphere#signin="+token+(plan?"&plan="+plan:"");
    const escaped=link.replaceAll("&","&amp;");
    const response=await fetch("https://api.resend.com/emails",{
      method:"POST",headers:{Authorization:"Bearer "+this.env.RESEND_API_KEY,"Content-Type":"application/json","Idempotency-Key":"scribblesphere-login-"+token},
      body:JSON.stringify({
        from:scribblesphereFrom(this.env.EMAIL_FROM),to:[email],
        subject:"Your Scribblesphere sign-in link",
        text:"Sign in to Scribblesphere using this link:\n\n"+link+"\n\nThis link expires in 15 minutes and can be used once. If you didn't request this email, you can ignore it.",
        html:'<h1>Sign in to Scribblesphere</h1><p>Use this link to verify your email and continue to your account.</p><p><a href="'+escaped+'">Continue to Scribblesphere</a></p><p>This link expires in 15 minutes and can be used once. If you didn’t request this email, you can ignore it.</p>'
      }),signal:AbortSignal.timeout(15000)
    });
    if (!response.ok) {
      const detail=(await response.text().catch(()=>"")).slice(0,300);
      console.error("Resend error (Scribblesphere sign-in)", response.status, detail);
      let reason="";
      try { reason=String(JSON.parse(detail).message||""); } catch { reason=detail; }
      reason=reason.replace(/\s+/g," ").replace(/re_[A-Za-z0-9_]{6,}/g,"[key]").trim().slice(0,120);
      throw Error("Resend " + response.status + (reason ? ": " + reason : ""));
    }
    return {sent:true};
  }
}
