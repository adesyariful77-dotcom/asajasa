// Halaman artikel untuk pengunjung dan Google. Isinya diambil dari data yang dikelola lewat halaman admin:
//   /artikel              daftar semua artikel
//   /artikel/<alamat>     satu artikel
//   /artikel/foto/<id>    foto artikel yang diunggah lewat admin
//   /sitemap.xml          peta situs, otomatis memuat semua artikel yang tayang

const crypto = require("crypto");

const SITE = "https://www.asajasa.my.id";
const WA = "6285196115669";
const KEY = "asajasa_site_data_v1";

async function loadArticles() {
  const url = (process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || "").replace(/\/+$/, "");
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || "";
  if (!url || !token) throw new Error("Database belum dihubungkan");
  const resp = await fetch(`${url}/get/${encodeURIComponent(KEY)}`, { headers: { Authorization: `Bearer ${token}` } });
  if (!resp.ok) throw new Error("Redis GET gagal: " + resp.status);
  const { result } = await resp.json();
  const data = typeof result === "string" ? JSON.parse(result) : result;
  if (!data || !Array.isArray(data.articles)) throw new Error("Data artikel kosong");
  return data.articles.filter(a => a && a.id && a.published !== false && title(a));
}

const title = a => String(a.title_id || a.title_en || "").trim();
const field = (a, base) => String(a[base + "_id"] || a[base + "_en"] || "").trim();
const esc = v => String(v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const isDate = v => /^\d{4}-\d{2}-\d{2}$/.test(v || "") && !isNaN(Date.parse(v));

// Alamat artikel. Aturan yang sama dipakai di index.html (artikelUrl).
function slugOf(a) {
  const key = String(a.id).replace(/^art-/, "");
  if (!/^\d+$/.test(key)) return key;
  const words = title(a).toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  const short = words.length > 60 ? words.slice(0, 61).replace(/-[^-]*$/, "") : words;
  return (short ? short + "-" : "") + key;
}

const pathOf = a => "/artikel/" + encodeURIComponent(slugOf(a));

function findBySlug(list, slug) {
  const exact = list.find(a => slugOf(a) === slug);
  if (exact) return exact;
  const num = (/(?:^|-)(\d{6,})$/.exec(slug) || [])[1];
  return num ? list.find(a => String(a.id) === "art-" + num) : undefined;
}

function parsePhoto(image) {
  const m = /^data:(image\/(?:jpeg|png|webp|gif));base64,([A-Za-z0-9+/=\s]+)$/.exec(image || "");
  return m && { type: m[1], data: m[2] };
}

function photoOf(a) {
  const image = String(a.image || "");
  if (parsePhoto(image)) {
    const v = crypto.createHash("sha256").update(image).digest("hex").slice(0, 10);
    return `/artikel/foto/${encodeURIComponent(a.id)}?v=${v}`;
  }
  if (/^https:\/\//i.test(image)) return image;
  if (/^\/?gambar\//.test(image)) return "/" + image.replace(/^\//, "");
  return "/gambar/layanan-web.jpg";
}

const absolute = p => (/^https:/i.test(p) ? p : SITE + p);

function dateText(v) {
  if (!isDate(v)) return "";
  return new Date(v + "T00:00:00Z").toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

const waLink = topic => `https://wa.me/${WA}?text=` + encodeURIComponent(`Halo Asa Jasa, saya ingin konsultasi tentang ${topic}.`);

const CSS = `
:root{--navy:#04164a;--navy-2:#0a2a6b;--blue:#0a56a8;--gold:#e9b321;--ink:#14213f;--muted:#4d5a78;--line:#d9e1ee;--mist:#f2f6fb;--wa:#25d366;--r:6px}
*{box-sizing:border-box;margin:0}
body{font:400 1rem/1.65 "Plus Jakarta Sans","Segoe UI",system-ui,sans-serif;color:var(--ink);background:#fff}
img{display:block;max-width:100%}
a{color:var(--blue)}
:focus-visible{outline:3px solid var(--gold);outline-offset:3px}
.wrap{width:min(1160px,100% - 40px);margin-inline:auto}
header{border-bottom:1px solid var(--line)}
.bar{display:flex;align-items:center;gap:20px;min-height:80px}
.brand{display:flex;align-items:center;gap:12px;margin-right:auto}
.brand img:first-child{height:50px;width:auto}.brand img:last-child{height:19px;width:auto}
.bar nav{display:flex;align-items:center;gap:24px}
.bar nav a:not(.btn){color:var(--navy);font-weight:600;text-decoration:none}
.bar nav a:not(.btn):hover{color:var(--blue);text-decoration:underline}
.btn{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:11px 22px;border-radius:var(--r);font-weight:700;text-decoration:none;white-space:nowrap}
.btn-navy{background:var(--navy);color:#fff}.btn-navy:hover{background:var(--navy-2)}
.btn-wa{background:var(--wa);color:#04240f}.btn-wa:hover{background:#43e07d}
main{padding:36px 0 72px}
h1,h2,h3{color:var(--navy);line-height:1.22;letter-spacing:-.02em;text-wrap:balance}
.post{width:min(760px,100% - 40px);margin-inline:auto}
.crumb{font-size:.92rem;margin-bottom:20px}
.post h1{font-size:clamp(1.7rem,4.4vw,2.6rem);font-weight:800}
.meta{color:var(--muted);font-size:.94rem;margin:14px 0 26px}
.meta b{color:var(--blue)}
.photo{width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:var(--r);background:var(--mist)}
.lead{font-size:1.16rem;font-weight:600;color:var(--navy);margin:28px 0 20px}
.text{font-size:1.06rem;line-height:1.75}
.text p{margin-bottom:18px;white-space:pre-line;overflow-wrap:anywhere}
.ask{margin-top:34px;padding:26px;border-radius:var(--r);background:var(--mist);display:flex;flex-wrap:wrap;gap:16px;align-items:center;justify-content:space-between}
.ask p{font-weight:700;color:var(--navy)}
.more{margin-top:60px;padding-top:36px;border-top:1px solid var(--line)}
.more h2{font-size:1.4rem;margin-bottom:22px}
.head{max-width:62ch;margin-bottom:34px}.head h1{font-size:clamp(1.8rem,4.4vw,2.6rem);margin-bottom:10px}.head p{color:var(--muted)}
.list{list-style:none;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(min(300px,100%),1fr));gap:34px 26px}
.list a{display:block;text-decoration:none;color:inherit}
.list h2,.list h3{font-size:1.14rem;margin:14px 0 6px}
.list a:hover h2,.list a:hover h3{color:var(--blue);text-decoration:underline}
.list p{color:var(--muted);font-size:.95rem}.list .meta{margin:12px 0 0;font-size:.88rem}
footer{background:var(--mist);border-top:1px solid var(--line);padding:32px 0;color:var(--muted);font-size:.92rem}
footer p+p{margin-top:8px}
@media(max-width:760px){.bar{min-height:70px}.brand img:first-child{height:42px}.brand img:last-child{height:16px}.bar nav{gap:0}.bar nav a:not(.btn){display:none}.bar .btn{padding:9px 14px;font-size:.9rem;min-height:44px}.ask .btn{width:100%}}
@media(max-width:480px){.bar{gap:12px}.brand{gap:8px}.brand img:first-child{height:36px}.brand img:last-child{height:13px}.bar .btn{padding:9px 12px;font-size:.84rem}}
@media(max-width:350px){.brand img:last-child{display:none}}
`;

function layout({ pageTitle, desc, path, image, type, jsonLd, noindex, body, topic }) {
  const url = SITE + path;
  return `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(pageTitle)}</title>
<meta name="description" content="${esc(desc)}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${esc(url)}">
<meta property="og:type" content="${type}">
<meta property="og:site_name" content="Asa Jasa">
<meta property="og:locale" content="id_ID">
<meta property="og:title" content="${esc(pageTitle)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:image" content="${esc(absolute(image))}">
<meta name="twitter:card" content="summary_large_image">`}
<link rel="icon" href="/gambar/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<style>${CSS}</style>
${jsonLd ? `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, "\\u003c")}</script>` : ""}
</head>
<body>
<header><div class="wrap bar">
<a class="brand" href="/" aria-label="Asa Jasa, ke halaman depan"><img src="/gambar/logo-simbol.png" width="480" height="360" alt=""><img src="/gambar/logo-nama.png" width="640" height="84" alt="Asa Jasa"></a>
<nav aria-label="Menu utama"><a href="/#layanan">Layanan</a><a href="/#harga">Harga</a><a href="/artikel">Artikel</a><a href="/#kontak">Kontak</a><a class="btn btn-navy" href="${esc(waLink(topic || "layanan Asa Jasa"))}" target="_blank" rel="noopener">Konsultasi Gratis</a></nav>
</div></header>
<main>${body}</main>
<footer><div class="wrap">
<p>Asa Jasa adalah konsultan swasta dan tidak berafiliasi dengan OSS, BPJPH, DJKI, BSN, maupun instansi pemerintah lainnya.</p>
<p>© ${new Date().getFullYear()} Asa Jasa · <a href="/">Halaman depan</a> · <a href="/artikel">Semua artikel</a></p>
</div></footer>
</body>
</html>`;
}

function card(a, tag) {
  return `<li><a href="${esc(pathOf(a))}"><img class="photo" src="${esc(photoOf(a))}" alt="" loading="lazy">
<p class="meta">${[field(a, "category") && `<b>${esc(field(a, "category"))}</b>`, dateText(a.date)].filter(Boolean).join(" · ")}</p>
<${tag}>${esc(title(a))}</${tag}><p>${esc(field(a, "excerpt"))}</p></a></li>`;
}

function articlePage(a, list) {
  const name = title(a), excerpt = field(a, "excerpt"), image = photoOf(a), path = pathOf(a);
  const paragraphs = field(a, "content").split(/\r?\n\s*\r?\n/).map(p => p.trim()).filter(Boolean);
  const desc = excerpt || (paragraphs[0] || name).slice(0, 155);
  const others = list.filter(b => b !== a).slice(0, 3);
  return layout({
    pageTitle: `${name} · Asa Jasa`, desc, path, image, type: "article", topic: name,
    jsonLd: {
      "@context": "https://schema.org", "@type": "BlogPosting", headline: name, description: desc,
      image: [absolute(image)], ...(isDate(a.date) && { datePublished: a.date }), inLanguage: "id",
      author: { "@type": "Organization", name: a.author || "Asa Jasa", url: SITE + "/" },
      publisher: { "@type": "Organization", name: "Asa Jasa", url: SITE + "/", logo: { "@type": "ImageObject", url: SITE + "/gambar/logo-asajasa.png" } },
      mainEntityOfPage: SITE + path
    },
    body: `<article class="post">
<p class="crumb"><a href="/artikel">Semua artikel</a></p>
<h1>${esc(name)}</h1>
<p class="meta">${[field(a, "category") && `<b>${esc(field(a, "category"))}</b>`, isDate(a.date) && `<time datetime="${a.date}">${dateText(a.date)}</time>`, a.author && esc(a.author)].filter(Boolean).join(" · ")}</p>
<img class="photo" src="${esc(image)}" alt="${esc(name)}">
${excerpt ? `<p class="lead">${esc(excerpt)}</p>` : ""}
<div class="text">${paragraphs.map(p => `<p>${esc(p)}</p>`).join("\n")}</div>
<div class="ask"><p>Ada pertanyaan tentang topik ini?</p><a class="btn btn-wa" href="${esc(waLink(name))}" target="_blank" rel="noopener">Tanya lewat WhatsApp</a></div>
</article>
${others.length ? `<section class="wrap more"><h2>Artikel lainnya</h2><ul class="list">${others.map(b => card(b, "h3")).join("")}</ul></section>` : ""}`
  });
}

function listPage(list) {
  return layout({
    pageTitle: "Artikel & Edukasi · Asa Jasa", path: "/artikel", type: "website", image: "/gambar/logo-asajasa.png",
    desc: "Panduan praktis seputar pendirian usaha, perizinan, sertifikasi, dan pengembangan digital dari Asa Jasa.",
    body: `<div class="wrap"><div class="head"><h1>Artikel &amp; Edukasi</h1><p>Panduan praktis seputar pendirian usaha, perizinan, sertifikasi, dan pengembangan digital.</p></div>
${list.length ? `<ul class="list">${list.map(a => card(a, "h2")).join("")}</ul>` : "<p>Belum ada artikel yang dipublikasikan.</p>"}</div>`
  });
}

function messagePage(heading, text) {
  return layout({
    pageTitle: `${heading} · Asa Jasa`, desc: text, path: "/artikel", noindex: true,
    body: `<div class="wrap"><div class="head"><h1>${esc(heading)}</h1><p>${esc(text)}</p></div><a class="btn btn-navy" href="/artikel">Lihat semua artikel</a></div>`
  });
}

function sitemap(list) {
  const row = (path, date) => `  <url>\n    <loc>${esc(SITE + path)}</loc>${isDate(date) ? `\n    <lastmod>${date}</lastmod>` : ""}\n  </url>`;
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[row("/"), row("/artikel"), ...list.map(a => row(pathOf(a), a.date))].join("\n")}\n</urlset>\n`;
}

module.exports = async function handler(req, res) {
  const { mode, slug, id } = req.query || {};
  const send = (status, type, body, cache) => {
    res.setHeader("Content-Type", type);
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Cache-Control", cache || "public, max-age=0, s-maxage=60, stale-while-revalidate=300");
    return res.status(status).send(body);
  };
  const html = "text/html; charset=utf-8";

  let list;
  try {
    list = await loadArticles();
  } catch (err) {
    console.error(err);
    res.setHeader("Retry-After", "300");
    return send(503, html, messagePage("Artikel sedang tidak bisa dimuat", "Silakan coba lagi beberapa menit lagi."), "no-store");
  }

  if (mode === "sitemap") return send(200, "application/xml; charset=utf-8", sitemap(list));
  if (mode === "daftar") return send(200, html, listPage(list));

  if (mode === "foto") {
    const a = list.find(x => String(x.id) === String(id));
    const photo = a && parsePhoto(a.image);
    if (!photo) return send(404, "text/plain; charset=utf-8", "Foto tidak ditemukan");
    return send(200, photo.type, Buffer.from(photo.data, "base64"), "public, max-age=86400, s-maxage=86400");
  }

  const a = findBySlug(list, String(slug || ""));
  if (!a) return send(404, html, messagePage("Artikel tidak ditemukan", "Artikel ini mungkin sudah dihapus atau alamatnya berubah."));
  if (slugOf(a) !== slug) {
    res.setHeader("Location", pathOf(a));
    return send(301, "text/plain; charset=utf-8", "Artikel pindah alamat");
  }
  return send(200, html, articlePage(a, list));
};
