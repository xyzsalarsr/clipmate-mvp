import { timingSafeEqual } from "node:crypto";

// Gumroad Ping webhook. Only active when GUMROAD_PING_SECRET is set.
// Set the Ping URL in Gumroad (Settings > Advanced > Ping) to:
//   https://clipmate.studio/api/gumroad/ping?secret=<GUMROAD_PING_SECRET>
// No database yet: each event is written to the server log (Vercel > Logs).

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function sameSecret(a: string, b: string) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

function eventType(f: URLSearchParams) {
  // Subscription events carry resource_name; sale pings don't.
  const resource = f.get("resource_name");
  if (resource) return resource;
  if (f.get("refunded") === "true") return "refund";
  return "sale";
}

export async function POST(req: Request) {
  const secret = process.env.GUMROAD_PING_SECRET;
  if (!secret) return new Response("Not found", { status: 404 });

  const given = new URL(req.url).searchParams.get("secret") || "";
  if (!sameSecret(given, secret)) return new Response("Forbidden", { status: 403 });

  let form: URLSearchParams;
  try {
    form = new URLSearchParams(await req.text());
  } catch {
    return new Response("Bad request", { status: 400 });
  }

  const sellerId = process.env.GUMROAD_SELLER_ID;
  if (!sellerId || form.get("seller_id") !== sellerId) return new Response("Forbidden", { status: 403 });

  console.log(
    "[gumroad] " +
      JSON.stringify({
        event: eventType(form),
        email: form.get("email"),
        product_name: form.get("product_name"),
        price: form.get("price"),
        subscription_id: form.get("subscription_id"),
      })
  );

  return new Response("ok", { status: 200 });
}
