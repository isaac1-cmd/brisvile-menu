const { R } = require("./_db");
module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).end();
  let b = req.body || {};
  if (typeof b === "string") { try { b = JSON.parse(b); } catch { b = {}; } }
  const s = (v, n) => String(v || "").slice(0, n);
  const list = b.kind === "feedback" ? "feedback" : "events";
  const h = req.headers;
  let city = ""; try { city = decodeURIComponent(h["x-vercel-ip-city"] || ""); } catch {}
  const e = { ts: Date.now(), vid: s(b.vid, 40), ev: s(b.ev, 30), name: s(b.name, 60), table: s(b.table, 10),
    rating: Number(b.rating) || 0, msg: s(b.msg, 600), ua: s(h["user-agent"], 160), city, cc: s(h["x-vercel-ip-country"], 4) };
  try { await R(["LPUSH", list, JSON.stringify(e)]); await R(["LTRIM", list, 0, 19999]); } catch (x) { /* never break the menu */ }
  res.status(200).json({ ok: true });
};
