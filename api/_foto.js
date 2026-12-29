// Dipakai bersama oleh api/site-data.js dan api/artikel.js.
// Foto unggahan admin tersimpan sebagai teks base64 di database. Untuk pengunjung, foto dikirim
// lewat alamat /artikel/foto/<id> supaya data halaman tetap ringan.

const crypto = require("crypto");

function parsePhoto(image) {
  const m = /^data:(image\/(?:jpeg|png|webp|gif));base64,([A-Za-z0-9+/=\s]+)$/.exec(image || "");
  return m && { type: m[1], data: m[2] };
}

// Alamat foto unggahan, atau "" kalau fotonya bukan unggahan.
function photoUrl(item) {
  if (!parsePhoto(item.image)) return "";
  const v = crypto.createHash("sha256").update(item.image).digest("hex").slice(0, 10);
  return `/artikel/foto/${encodeURIComponent(item.id)}?v=${v}`;
}

// Versi ringan untuk pengunjung: hanya yang tayang, foto diganti alamat.
function lightList(list) {
  if (!Array.isArray(list)) return null;
  return list.filter(i => i && i.published !== false).map(i => ({ ...i, image: photoUrl(i) || i.image }));
}

// Pengaman saat menyimpan: kalau yang dikirim hanya alamat foto, foto asli di database dipertahankan.
function keepPhotos(next, saved) {
  const old = new Map((Array.isArray(saved) ? saved : []).map(i => [i.id, i.image]));
  return next.map(i => (i && /^\/artikel\/foto\//.test(i.image || "") && parsePhoto(old.get(i.id)) ? { ...i, image: old.get(i.id) } : i));
}

module.exports = { parsePhoto, photoUrl, lightList, keepPhotos };
