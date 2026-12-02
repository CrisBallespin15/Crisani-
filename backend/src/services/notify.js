// Avisos cuando llega una consulta nueva. Se activan solo si están cargadas sus variables:
//
// 1) EMAIL con Resend (gratis, 100 por día):
//    RESEND_API_KEY=re_xxxxxxxx
//    NOTIFY_EMAIL=crisani@gmail.com        (uno o varios separados por coma)
//    Sin dominio propio, Resend solo deja mandar al email con el que se creó la cuenta.
//
// 2) WHATSAPP con CallMeBot (gratis, uso personal: cada uno activa su número):
//    WHATSAPP_NOTIFY=+5493811234567:123456,+5493817654321:654321
//    Cómo conseguir el apikey: https://www.callmebot.com/blog/free-api-whatsapp-messages/

const PANEL_URL = 'https://crisani-web.vercel.app/admin';

function recipients() {
  return (process.env.WHATSAPP_NOTIFY || '')
    .split(',')
    .map((entry) => entry.trim())
    .filter(Boolean)
    .map((entry) => {
      const i = entry.lastIndexOf(':');
      return { phone: entry.slice(0, i).replace(/\s/g, ''), apikey: entry.slice(i + 1).trim() };
    })
    .filter((r) => r.phone && r.apikey);
}

function buildText(msg) {
  const lines = [
    '📩 *Nueva consulta en la web de Crisani*',
    '',
    `*Nombre:* ${msg.name}`,
    `*Contacto:* ${msg.contact}`,
  ];
  if (msg.business) lines.push(`*Negocio:* ${msg.business}`);
  lines.push('', `*Mensaje:* ${msg.message.slice(0, 600)}`, '', `Ver en el panel: ${PANEL_URL}`);
  return lines.join('\n');
}

async function sendOne({ phone, apikey }, text) {
  const url =
    'https://api.callmebot.com/whatsapp.php' +
    `?phone=${encodeURIComponent(phone)}&apikey=${encodeURIComponent(apikey)}&text=${encodeURIComponent(text)}`;
  const res = await fetch(url, { signal: AbortSignal.timeout(8000) });
  if (!res.ok) throw new Error(`CallMeBot respondió ${res.status}`);
}

// ---------- Email (Resend) ----------
const escapeHtml = (str = '') =>
  String(str).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const isEmail = (value = '') => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

function buildEmail(msg) {
  const row = (label, value) =>
    value
      ? `<tr><td style="padding:6px 12px 6px 0;color:#4b5275;vertical-align:top"><b>${label}</b></td><td style="padding:6px 0">${escapeHtml(value)}</td></tr>`
      : '';
  const html = `
  <div style="font-family:Arial,sans-serif;max-width:560px;color:#131a39">
    <h2 style="margin:0 0 4px">📩 Nueva consulta en la web</h2>
    <p style="margin:0 0 16px;color:#4b5275">Llegó desde el formulario de crisani-web.vercel.app</p>
    <table style="border-collapse:collapse;font-size:15px">
      ${row('Nombre', msg.name)}
      ${row('Contacto', msg.contact)}
      ${row('Negocio', msg.business)}
    </table>
    <div style="margin:16px 0;padding:14px 16px;background:#f6f5fd;border-left:4px solid #5741d7;border-radius:8px;white-space:pre-wrap">${escapeHtml(msg.message)}</div>
    <a href="${PANEL_URL}" style="display:inline-block;padding:10px 18px;background:#f7ce53;color:#131a39;font-weight:bold;border-radius:10px;text-decoration:none">Ver en el panel</a>
  </div>`;
  return { html, text: buildText(msg).replace(/\*/g, '') };
}

async function sendEmail(msg) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = (process.env.NOTIFY_EMAIL || '').split(',').map((e) => e.trim()).filter(Boolean);
  if (!apiKey || to.length === 0) return;

  const { html, text } = buildEmail(msg);
  const body = {
    from: 'Web de Crisani <onboarding@resend.dev>',
    to,
    subject: `Nueva consulta de ${msg.name}`,
    html,
    text,
  };
  // Si dejó un email, al tocar "Responder" le contestás directo a la persona
  if (isEmail(msg.contact)) body.reply_to = msg.contact.trim();

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`Resend respondió ${res.status}: ${await res.text()}`);
}

// ---------- Todos los avisos ----------
// Nunca hace fallar la consulta: si un aviso no sale, solo queda registrado en los logs.
export async function notifyNewMessage(msg) {
  const tasks = [{ name: 'Email', run: () => sendEmail(msg) }];
  const text = buildText(msg);
  for (const r of recipients()) tasks.push({ name: `WhatsApp ${r.phone}`, run: () => sendOne(r, text) });

  const results = await Promise.allSettled(tasks.map((task) => task.run()));
  results.forEach((r, i) => {
    if (r.status === 'rejected') console.error(`⚠️  Aviso por ${tasks[i].name} falló:`, r.reason.message);
  });
}
