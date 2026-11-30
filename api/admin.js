const { R } = require("./_db");
module.exports = async (req, res) => {
  const pw = process.env.ADMIN_PASSWORD;
  if (!pw || req.headers["x-admin-key"] !== pw) return res.status(401).json({ error: "Wrong password" });
  try {
    const [ev, fb] = await Promise.all([R(["LRANGE", "events", 0, 4999]), R(["LRANGE", "feedback", 0, 499])]);
    res.status(200).json({ events: ev.map(JSON.parse), feedback: fb.map(JSON.parse) });
  } catch (x) { res.status(500).json({ error: String(x.message || x) }); }
};
