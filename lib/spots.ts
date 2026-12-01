import "server-only";
import { TOTAL_SPOTS } from "./config";

export type Spots = { total: number; taken: number; left: number };

/**
 * How many founding spots are taken.
 * Uses the Gumroad API when a token + product id are set (cached 60s),
 * otherwise falls back to the SPOTS_TAKEN env var.
 */
export async function getSpots(): Promise<Spots> {
  let taken = Number(process.env.SPOTS_TAKEN || 0);

  const token = process.env.GUMROAD_ACCESS_TOKEN;
  const productId = process.env.GUMROAD_PRODUCT_ID;
  if (token && productId) {
    try {
      const res = await fetch(
        `https://api.gumroad.com/v2/products/${encodeURIComponent(productId)}`,
        { headers: { Authorization: `Bearer ${token}` }, next: { revalidate: 60 } }
      );
      const json = await res.json();
      if (json?.success && typeof json.product?.sales_count === "number") {
        taken = json.product.sales_count;
      }
    } catch {
      // keep fallback
    }
  }

  taken = Math.min(Math.max(0, taken), TOTAL_SPOTS);
  return { total: TOTAL_SPOTS, taken, left: TOTAL_SPOTS - taken };
}
