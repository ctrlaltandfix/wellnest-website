export function scribblesphereSignInEmail(link) {
  const safeLink = link.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Your Scribblesphere sign-in link</title></head>
<body style="margin:0;padding:0;background-color:#0d2018;color:#fff8ef;font-family:Arial,Helvetica,sans-serif;">
<div style="display:none;max-height:0;overflow:hidden;mso-hide:all;">Your next adventure awaits. Sign in to Scribblesphere.</div>
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" bgcolor="#0d2018"><tr><td align="center" style="padding:24px 16px;">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:600px;">
<tr><td style="padding:8px 0 24px;"><table role="presentation" cellspacing="0" cellpadding="0" border="0"><tr><td width="44" height="44" align="center" bgcolor="#b8efb0" style="border-radius:14px;color:#12301e;font-size:28px;">✦</td><td style="padding-left:12px;color:#fff8ef;font-size:25px;font-weight:800;">Scribblesphere</td></tr></table></td></tr>
<tr><td bgcolor="#112c20" style="padding:28px;border:1px solid #345443;border-radius:24px;">
<p style="margin:0 0 10px;color:#b8efb0;font-size:12px;line-height:18px;font-weight:bold;letter-spacing:1.5px;">WELCOME TO SCRIBBLESPHERE</p>
<h1 style="margin:0;color:#fff8ef;font-size:42px;line-height:45px;font-weight:800;">Make a little<br><span style="color:#b8efb0;">universe.</span></h1>
<p style="margin:16px 0 0;color:#cbe6d3;font-size:17px;line-height:26px;">Build a world of your own or bring one to life with color.</p>
<img src="https://wellnest.services/scribblesphere/art/creative-orbit-5372943625b6.jpg" width="542" alt="A friendly alien on a colourful ringed planet beside a purple pencil." style="display:block;width:100%;max-width:542px;height:auto;border:0;border-radius:18px;margin-top:24px;">
</td></tr>
<tr><td style="height:20px;font-size:1px;line-height:20px;">&nbsp;</td></tr>
<tr><td bgcolor="#183225" style="padding:28px;border-radius:24px;">
<h2 style="margin:0 0 14px;color:#f7faf2;font-size:28px;line-height:34px;">Your adventure awaits.</h2>
<p style="margin:0 0 24px;color:#d2e3d8;font-size:17px;line-height:26px;">Use your secure link to sign in to Scribblesphere and continue to Cosmo Critters and Color Quest.</p>
<table role="presentation" cellspacing="0" cellpadding="0" border="0"><tr><td align="center" bgcolor="#b8efb0" style="border-radius:30px;mso-padding-alt:16px 24px;"><a href="${safeLink}" style="display:inline-block;padding:16px 24px;border-radius:30px;color:#12301e;font-family:Arial,Helvetica,sans-serif;font-size:17px;line-height:22px;font-weight:bold;text-decoration:none;">Sign in to Scribblesphere</a></td></tr></table>
<p style="margin:22px 0 0;color:#d2e3d8;font-size:14px;line-height:22px;">This link expires in 15 minutes and can be used once.</p>
</td></tr>
<tr><td style="padding-top:24px;">
<h2 style="margin:0 0 14px;color:#fff8ef;font-size:24px;line-height:30px;">Pick your adventure</h2>
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
<tr><td bgcolor="#183435" style="padding:20px;border-radius:20px;">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0"><tr><td style="padding-right:12px;">
<h3 style="margin:0 0 8px;color:#e3f3e8;font-size:22px;line-height:26px;">Cosmo Critters</h3><p style="margin:0;color:#e3f3e8;font-size:15px;line-height:23px;">Create an alien crew and build a planet for them to call home.</p>
</td><td width="72"><img src="https://cosmocritters.email-chrisgreenfield.workers.dev/cosmocritters?asset=icon-192.png&amp;v=b49fc520" width="72" height="72" alt="Cosmo Critters" style="display:block;border:0;border-radius:14px;"></td></tr></table>
</td></tr><tr><td height="12" style="font-size:1px;line-height:12px;">&nbsp;</td></tr>
<tr><td bgcolor="#402544" style="padding:20px;border-radius:20px;">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0"><tr><td style="padding-right:12px;">
<h3 style="margin:0 0 8px;color:#fff0f8;font-size:22px;line-height:26px;">Color Quest</h3><p style="margin:0;color:#fff0f8;font-size:15px;line-height:23px;">Find printable coloring pages inspired by your favourite movies and shows.</p><p style="margin:8px 0 0;color:#efd4e9;font-size:13px;line-height:20px;">Available with Scribblesphere or WellNest Premium.</p>
</td><td width="72"><img src="https://wellnest.services/scribblesphere/art/color-quest-9496fe465731.png" width="72" height="72" alt="Color Quest" style="display:block;border:0;"></td></tr></table>
</td></tr></table></td></tr>
<tr><td style="padding:24px 8px 0;color:#cbe6d3;font-size:14px;line-height:22px;">
<p style="margin:0 0 10px;">Button not working? Copy and paste this link into your browser:</p>
<p style="margin:0 0 22px;word-break:break-all;overflow-wrap:anywhere;"><a href="${safeLink}" style="color:#b8efb0;text-decoration:underline;word-break:break-all;">${safeLink}</a></p>
<p style="margin:0 0 22px;">If you didn’t request this sign-in link, you can ignore this email.</p>
<p style="margin:0;">The Scribblesphere team<br><a href="https://wellnest.services/scribblesphere" style="color:#b8efb0;text-decoration:underline;">Scribblesphere</a></p>
</td></tr>
</table></td></tr></table></body></html>`;
}

