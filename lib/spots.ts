import "server-only";
import { TOTAL_SPOTS } from "./config";

export type Spots = { total: number; taken: number; left: number };

/**
 * How many founding spots are taken (all plans combined).
 * Uses the Gumroad API when a token + product ids are set (cached 60s),
 * otherwise falls back to the SPOTS_TAKEN env var.
 */
export async function getSpots(): Promise<Spots> {
  let taken = Number(process.env.SPOTS_TAKEN || 0);

  const token = process.env.GUMROAD_ACCESS_TOKEN;
  const ids = (process.env.GUMROAD_PRODUCT_IDS || "").split(",").map((s) => s.trim()).filter(Boolean);
  if (token && ids.length) {
    try {
      const counts = await Promise.all(
        ids.map(async (id) => {
          const res = await fetch(`https://api.gumroad.com/v2/products/${encodeURIComponent(id)}`, {
            headers: { Authorization: `Bearer ${token}` },
            next: { revalidate: 60 },
          });
          const json = await res.json();
          if (!json?.success || typeof json.product?.sales_count !== "number") throw new Error("bad response");
          return json.product.sales_count as number;
        })
      );
      taken = counts.reduce((a, b) => a + b, 0);
    } catch {
      // keep fallback
    }
  }

  taken = Math.min(Math.max(0, taken), TOTAL_SPOTS);
  return { total: TOTAL_SPOTS, taken, left: TOTAL_SPOTS - taken };
}
