import "server-only";

/**
 * Sends a message to the team's Telegram supergroup.
 * Group link: https://t.me/c/4351657870/34
 *   -> chat id  -1004351657870 (supergroups get a -100 prefix)
 *   -> topic id 34 (used only if the group has Topics; otherwise we retry without it)
 * The bot token is never committed: set TELEGRAM_BOT_TOKEN in .env.local / Vercel.
 */
const CHAT_ID = process.env.TELEGRAM_CHAT_ID || "-1004351657870";
const THREAD_ID = process.env.TELEGRAM_THREAD_ID ?? "34";

export const telegramConfigured = () => Boolean(process.env.TELEGRAM_BOT_TOKEN);

export const escapeHtml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export async function sendTelegram(html: string): Promise<void> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token) throw new Error("TELEGRAM_BOT_TOKEN not set");

  const send = async (threadId?: string) => {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text: html,
        parse_mode: "HTML",
        disable_web_page_preview: true,
        ...(threadId ? { message_thread_id: Number(threadId) } : {}),
      }),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok || !json.ok) throw new Error(`Telegram ${res.status}: ${json.description ?? "unknown error"}`);
  };

  try {
    await send(THREAD_ID || undefined);
  } catch (err) {
    // Group without Topics (or wrong topic id): post to the main chat instead.
    if (THREAD_ID && /thread|topic/i.test(String(err))) await send();
    else throw err;
  }
}
