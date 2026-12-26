// Vercel Serverless Function untuk menyimpan & membaca data Artikel dan Logo Mitra
// Menggunakan Upstash Redis / Vercel KV REST API (tanpa dependensi npm tambahan).

const KEY = "asajasa_site_data_v1";

function getRedisConfig() {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || "";
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || "";
  return { url: url.replace(/\/+$/, ""), token };
}

async function redisGet(url, token) {
  const resp = await fetch(`${url}/get/${encodeURIComponent(KEY)}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  if (!resp.ok) throw new Error("Redis GET gagal: " + resp.status);
  const data = await resp.json();
  if (!data || data.result === null || data.result === undefined) return null;
  return typeof data.result === "string" ? JSON.parse(data.result) : data.result;
}

async function redisSet(url, token, value) {
  const resp = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(["SET", KEY, JSON.stringify(value)])
  });
  if (!resp.ok) throw new Error("Redis SET gagal: " + resp.status);
  return resp.json();
}

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, max-age=0");

  const { url, token } = getRedisConfig();
  if (!url || !token) {
    return res.status(200).json({
      configured: false,
      articles: null,
      mitra: null
    });
  }

  if (req.method === "GET") {
    try {
      const saved = await redisGet(url, token);
      return res.status(200).json({
        configured: true,
        articles: saved && Array.isArray(saved.articles) ? saved.articles : null,
        mitra: saved && Array.isArray(saved.mitra) ? saved.mitra : null,
        updatedAt: saved ? saved.updatedAt : null
      });
    } catch (err) {
      return res.status(500).json({ configured: true, error: err.message });
    }
  }

  if (req.method === "POST") {
    try {
      const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
      const expectedPass = process.env.ADMIN_PASSWORD || "asajasa2026";
      if (body.password !== expectedPass) {
        return res.status(401).json({ ok: false, error: "Password admin tidak valid." });
      }

      const existing = (await redisGet(url, token)) || {};
      const nextData = {
        articles: Array.isArray(body.articles) ? body.articles : existing.articles || null,
        mitra: Array.isArray(body.mitra) ? body.mitra : existing.mitra || null,
        updatedAt: new Date().toISOString()
      };

      await redisSet(url, token, nextData);
      return res.status(200).json({ ok: true, updatedAt: nextData.updatedAt });
    } catch (err) {
      return res.status(500).json({ ok: false, error: err.message });
    }
  }

  res.setHeader("Allow", "GET, POST");
  return res.status(405).json({ error: "Method not allowed" });
};
