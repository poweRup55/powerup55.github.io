import { writeFile } from "node:fs/promises";
import path from "node:path";
import { allWorks } from "@/content/works";

const known = new Set(allWorks.map((w) => w.slug));
const isSlugs = (v: unknown): v is string[] =>
  Array.isArray(v) && new Set(v).size === v.length && v.every((s) => known.has(s));

// Local only: see next.config.ts. Writes the arrange page's choices to content/layout.json.
export async function POST(req: Request) {
  // Only the arrange page itself may write, not another site open in the browser.
  const origin = req.headers.get("origin");
  if (!origin || new URL(origin).host !== req.headers.get("host")) return new Response(null, { status: 403 });

  const body = await req.json().catch(() => null);
  if (!isSlugs(body?.order) || body.order.length !== known.size || !isSlugs(body.hidden) || !isSlugs(body.ai))
    return new Response(null, { status: 400 });

  const { order, hidden, ai } = body;
  await writeFile(
    path.join(process.cwd(), "content/layout.json"),
    JSON.stringify({ order, hidden, ai }, null, 2) + "\n",
  );
  return Response.json({ ok: true });
}
