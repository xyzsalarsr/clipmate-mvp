// Sends a text report to the Clipmate Studio Telegram group topic.
// Usage: node scripts/telegram-report.mjs <path-to-report.txt>
// Config (never committed): %USERPROFILE%\.config\clipmate\telegram.json
//   { "bot_token": "...", "chat_id": "-100...", "thread_id": 38 }
import { readFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const configPath = join(homedir(), ".config", "clipmate", "telegram.json");
const reportPath = process.argv[2];
if (!reportPath) {
  console.error("Usage: node scripts/telegram-report.mjs <report.txt>");
  process.exit(2);
}

let config;
try {
  config = JSON.parse(readFileSync(configPath, "utf8"));
} catch {
  console.error(`Telegram config missing or invalid: ${configPath}`);
  process.exit(2);
}
const { bot_token, chat_id, thread_id } = config;
if (!bot_token || bot_token.startsWith("PASTE")) {
  console.error(`No bot token in ${configPath}`);
  process.exit(2);
}

const text = readFileSync(reportPath, "utf8").trim();
if (!text) {
  console.error("Report is empty");
  process.exit(2);
}

// Telegram limit is 4096 characters per message; split on line breaks.
const chunks = [];
let current = "";
for (const line of text.split("\n")) {
  if (current.length + line.length + 1 > 3900) {
    chunks.push(current);
    current = "";
  }
  current += (current ? "\n" : "") + line;
}
if (current) chunks.push(current);

for (const chunk of chunks) {
  const body = { chat_id, text: chunk, disable_web_page_preview: true };
  if (thread_id) body.message_thread_id = thread_id;
  const res = await fetch(`https://api.telegram.org/bot${bot_token}/sendMessage`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!data.ok) {
    console.error(`Telegram error ${res.status}: ${data.description ?? "unknown"}`);
    process.exit(1);
  }
}
console.log(`Sent ${chunks.length} message(s) to Telegram.`);
