// ruby-james.com: serve the static site from ./public, send any other hostname
// (e.g. www.ruby-james.com) to https://ruby-james.com, and deliver the
// "Work with me" form to Ruby's inbox without exposing the address publicly.
const CANONICAL = 'ruby-james.com';
const FROM = { email: 'inquiries@ruby-james.com', name: 'ruby-james.com' };

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

async function handleInquiry(request, env) {
  if (request.method !== 'POST') return json({ error: 'method' }, 405);
  let d;
  try { d = await request.json(); } catch { return json({ error: 'bad_request' }, 400); }

  // Honeypot: real visitors never fill the hidden "website" field. Pretend success for bots.
  if (d.website) return json({ ok: true });

  const name = String(d.name || '').trim().slice(0, 120);
  const company = String(d.company || '').trim().slice(0, 160);
  const email = String(d.email || '').trim().slice(0, 200);
  const note = String(d.note || '').trim().slice(0, 5000);
  const mediaKit = d.mediaKit === true;
  if (!name || !note || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ error: 'invalid' }, 400);

  const to = env.INQUIRY_TO;
  if (!to || !env.EMAIL) return json({ error: 'not_configured' }, 503);

  const subject = `Partnership inquiry: ${name}${company ? ` (${company})` : ''}${mediaKit ? ' · media kit requested' : ''}`;
  const text = [
    `Name: ${name}`,
    `Company: ${company || '—'}`,
    `Email: ${email}`,
    `Media kit requested: ${mediaKit ? 'Yes' : 'No'}`,
    '',
    note,
    '',
    '— Sent from the Work With Me form on ruby-james.com. Reply to this email to answer them directly.',
  ].join('\n');
  const html = `<p><b>Name:</b> ${esc(name)}<br><b>Company:</b> ${esc(company || '—')}<br>` +
    `<b>Email:</b> <a href="mailto:${esc(email)}">${esc(email)}</a><br>` +
    `<b>Media kit requested:</b> ${mediaKit ? 'Yes' : 'No'}</p>` +
    `<p style="white-space:pre-wrap">${esc(note)}</p>` +
    `<p style="color:#888;font-size:12px">Sent from the Work With Me form on ruby-james.com. Reply to this email to answer them directly.</p>`;

  try {
    await env.EMAIL.send({ to, from: FROM, replyTo: { email, name }, subject, text, html });
    return json({ ok: true });
  } catch (e) {
    console.error('inquiry send failed', e && e.code, e && e.message);
    return json({ error: 'send_failed' }, 502);
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname !== CANONICAL) {
      url.hostname = CANONICAL;
      url.protocol = 'https:';
      url.port = '';
      return Response.redirect(url.toString(), 301);
    }
    if (url.pathname === '/api/inquiry') return handleInquiry(request, env);
    return env.ASSETS.fetch(request);
  },
};
