// Avisa por WhatsApp cuando llega una consulta nueva, usando CallMeBot (gratis, uso personal:
// cada integrante activa su propio número y le llega el aviso a él).
//
// Variable de entorno WHATSAPP_NOTIFY con uno o más "telefono:apikey" separados por coma:
//   WHATSAPP_NOTIFY=+5493811234567:123456,+5493817654321:654321
// Cómo conseguir el apikey: https://www.callmebot.com/blog/free-api-whatsapp-messages/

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

// Nunca hace fallar la consulta: si el aviso no sale, solo queda registrado en los logs.
export async function notifyNewMessage(msg) {
  const list = recipients();
  if (list.length === 0) return;
  const text = buildText(msg);
  const results = await Promise.allSettled(list.map((r) => sendOne(r, text)));
  results.forEach((r, i) => {
    if (r.status === 'rejected') console.error(`⚠️  Aviso por WhatsApp a ${list[i].phone} falló:`, r.reason.message);
  });
}
