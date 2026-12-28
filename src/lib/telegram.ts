export type LeadInput = {
  name: string;
  email?: string;
  company?: string;
  message: string;
  origin?: string;
};

// Sin esto, un "_" en un correo rompe el Markdown, Telegram responde 400 y el lead se pierde.
const escapeMarkdown = (value: string) => value.replace(/[_*`[]/g, "\\$&");

export async function sendTelegramLead(lead: LeadInput): Promise<void> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    console.warn("[telegram] faltan TELEGRAM_BOT_TOKEN/CHAT_ID; se omite notificación");
    return;
  }

  const text =
    (lead.origin
      ? `🦷 *Nuevo lead: Dental Office (lista de espera)*\n*Origen:* ${lead.origin}\n\n`
      : `🟦 *Nuevo lead: jeshuasoftware.com*\n\n`) +
    `*Nombre:* ${escapeMarkdown(lead.name)}\n` +
    (lead.email ? `*Correo:* ${escapeMarkdown(lead.email)}\n` : "") +
    (lead.company ? `*Empresa:* ${escapeMarkdown(lead.company)}\n` : "") +
    `*Mensaje:* ${escapeMarkdown(lead.message)}`;

  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, text, parse_mode: "Markdown" }),
  });
  if (!res.ok) {
    console.error("[telegram] sendMessage falló:", res.status, await res.text());
  }
}
