import { WorkerEntrypoint as ScribblesphereMailBase } from "cloudflare:workers";
export class ScribblesphereMailer extends ScribblesphereMailBase {
  async sendLink(email, token, plan) {
    if (typeof email!=="string" || email.length>254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
        !/^[a-f0-9]{64}$/.test(token) || !["","monthly","yearly"].includes(plan)) throw Error("Invalid sign-in email");
    const link="https://wellnest.services/doodleverse#signin="+token+(plan?"&plan="+plan:"");
    const escaped=link.replaceAll("&","&amp;");
    const response=await fetch("https://api.resend.com/emails",{
      method:"POST",headers:{Authorization:"Bearer "+this.env.RESEND_API_KEY,"Content-Type":"application/json","Idempotency-Key":"scribblesphere-login-"+token},
      body:JSON.stringify({
        from:"Scribblesphere <hello@wellnest.services>",to:[email],
        subject:"Your Scribblesphere sign-in link",
        text:"Sign in to Scribblesphere using this link:\n\n"+link+"\n\nThis link expires in 15 minutes and can be used once. If you didn't request this email, you can ignore it.",
        html:'<h1>Sign in to Scribblesphere</h1><p>Use this link to verify your email and continue to your account.</p><p><a href="'+escaped+'">Continue to Scribblesphere</a></p><p>This link expires in 15 minutes and can be used once. If you didn’t request this email, you can ignore it.</p>'
      }),signal:AbortSignal.timeout(15000)
    });
    if (!response.ok) throw Error("Sign-in email delivery unavailable");
    return {sent:true};
  }
}
