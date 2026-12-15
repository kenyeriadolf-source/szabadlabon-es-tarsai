
import { Redis } from "@upstash/redis";
const KEY = "szabadlabon-complaints";
export const dynamic = "force-dynamic";
function getRedis() {
  return Redis.fromEnv();
}
export async function GET() {
  try {
    const redis = getRedis();
    const complaints = (await redis.get(KEY)) || [];
    return Response.json({ complaints });
  } catch (e) {
    return Response.json({ complaints: [], error: String(e) }, { status: 500 });
  }
}
export async function POST(req) {
  try {
    const body = await req.json();
    if (!body.name || !body.phone || !body.desc) return Response.json({ error: "Hiányzó mező" }, { status: 400 });
    const redis = getRedis();
    const complaints = (await redis.get(KEY)) || [];
    const item = { id: Date.now(), name: body.name, phone: body.phone, desc: body.desc, evidence: body.evidence || "", status: "Beérkezett", createdAt: new Date().toLocaleString("hu-HU") };
    await redis.set(KEY, [item, ...complaints]);
    return Response.json({ ok: true, item });
  } catch (e) { return Response.json({ error: String(e) }, { status: 500 }); }
}
export async function PATCH(req) {
  try {
    const { id, status } = await req.json();
    const redis = getRedis();
    const complaints = (await redis.get(KEY)) || [];
    const next = complaints.map((c) => (c.id === id ? { ...c, status } : c));
    await redis.set(KEY, next);
    return Response.json({ ok: true });
  } catch (e) { return Response.json({ error: String(e) }, { status: 500 }); }
}

export async function DELETE(req) {
  try {
    const { id, code } = await req.json();
    if (code !== "Csoni123smurf") return Response.json({ error: "Hibás törlési kód" }, { status: 403 });
    const redis = getRedis();
    let complaints = (await redis.get(KEY)) || [];
    if (typeof complaints === "string") { try { complaints = JSON.parse(complaints); } catch { complaints = []; } }
    if (!Array.isArray(complaints)) complaints = [];
    const next = complaints.filter((c) => c.id !== id);
    await redis.set(KEY, next);
    return Response.json({ ok: true });
  } catch (e) { return Response.json({ error: String(e?.message || e) }, { status: 500 }); }
}
