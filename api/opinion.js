// Guarda y comparte las calificaciones y notas de los perfumes (Upstash Redis, solo para esta app).
const crypto = require("crypto");
const URL_DB = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const CLAVE = process.env.PERFUMES_CLAVE || "";
const HASH = "perfumes:opiniones";

async function redis(cmd) {
  const r = await fetch(URL_DB, { method: "POST", headers: { Authorization: `Bearer ${TOKEN}`, "Content-Type": "application/json" }, body: JSON.stringify(cmd) });
  const j = await r.json();
  if (j.error) throw new Error(j.error);
  return j.result;
}
const claveOk = (c) => {
  if (!CLAVE || typeof c !== "string") return false;
  const a = crypto.createHash("sha256").update(c).digest(), b = crypto.createHash("sha256").update(CLAVE).digest();
  return crypto.timingSafeEqual(a, b);
};
const limpiar = (o) => ({
  nota: Math.round(Math.min(10, Math.max(0, +o.nota || 0)) * 10) / 10,
  comentarios: (Array.isArray(o.comentarios) ? o.comentarios : []).slice(-200).map((c) => ({
    texto: String(c.texto || "").slice(0, 400), fecha: String(c.fecha || ""), clima: c.clima && typeof c.clima === "object" ? c.clima : null,
    ...(c.autor === "david" || c.autor === "cecilia" ? { autor: c.autor } : {}),
  })).filter((c) => c.texto && c.fecha),
});
const unir = (a, b) => {
  const m = new Map(); [...(a.comentarios || []), ...(b.comentarios || [])].forEach((c) => m.set(c.fecha, c));
  return { nota: a.nota || b.nota || 0, comentarios: [...m.values()].sort((x, y) => x.fecha.localeCompare(y.fecha)) };
};
const leer = async (id) => { const v = await redis(["HGET", HASH, id]); return v ? JSON.parse(v) : { nota: 0, comentarios: [] }; };
const escribir = (id, o) => (!o.nota && !o.comentarios.length ? redis(["HDEL", HASH, id]) : redis(["HSET", HASH, id, JSON.stringify(o)]));

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (!URL_DB || !TOKEN) return res.status(500).json({ error: "sin-base" });
  if (!CLAVE) return res.status(500).json({ error: "sin-clave" });
  if (!claveOk(req.headers["x-clave"])) return res.status(401).json({ error: "clave" });
  try {
    if (req.method === "GET") {
      const flat = (await redis(["HGETALL", HASH])) || [];
      const datos = {};
      for (let i = 0; i < flat.length; i += 2) datos[flat[i]] = JSON.parse(flat[i + 1]);
      return res.status(200).json({ datos });
    }
    if (req.method !== "POST") return res.status(405).end();
    const b = typeof req.body === "string" ? JSON.parse(req.body) : req.body || {};
    const id = String(b.id || "").slice(0, 80);
    if (b.accion === "importar") {
      for (const [k, v] of Object.entries(b.datos || {}).slice(0, 500)) await escribir(k.slice(0, 80), limpiar(unir(await leer(k), limpiar(v))));
      return res.status(200).json({ ok: true });
    }
    if (!id) return res.status(400).json({ error: "id" });
    const o = await leer(id);
    if (b.accion === "nota") o.nota = b.nota;
    else if (b.accion === "agregar") o.comentarios = [...(o.comentarios || []).filter((c) => c.fecha !== b.item?.fecha), b.item];
    else if (b.accion === "editar") o.comentarios = (o.comentarios || []).map((c) => (c.fecha === b.fecha ? { ...c, texto: String(b.texto || "") } : c));
    else if (b.accion === "borrar") o.comentarios = (o.comentarios || []).filter((c) => c.fecha !== b.fecha);
    else return res.status(400).json({ error: "accion" });
    const limpio = limpiar(o);
    await escribir(id, limpio);
    return res.status(200).json({ ok: true, opinion: limpio });
  } catch (e) {
    return res.status(500).json({ error: "base" });
  }
};
