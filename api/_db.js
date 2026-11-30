// Tiny Upstash Redis REST helper (no npm packages needed).
exports.R = async (cmd) => {
  const u = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const t = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!u || !t) throw new Error("Database not connected");
  const r = await fetch(u, { method: "POST", headers: { Authorization: "Bearer " + t }, body: JSON.stringify(cmd) });
  const j = await r.json();
  if (j.error) throw new Error(j.error);
  return j.result;
};
