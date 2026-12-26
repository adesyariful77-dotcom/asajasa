/* ===== DATA ARTIKEL ASA JASA =====
 * File ini menyimpan artikel default dan helper penyimpanan (localStorage).
 * Anda dapat mengedit artikel langsung melalui halaman admin.html,
 * lalu mengunduh ulang file ini untuk dipublikasikan ke semua pengunjung.
 */
const DEFAULT_ARTICLES = [
  {
    id: "art-pt-perorangan",
    title_id: "Mengenal PT Perorangan: Syarat, Keunggulan, dan Cara Pendiriannya",
    title_en: "Understanding Sole Proprietorship (PT Perorangan): Requirements & Setup",
    category_id: "Pendirian Usaha",
    category_en: "Incorporation",
    date: "2026-12-20",
    author: "Tim Legal Asa Jasa",
    image: "gambar/layanan-pendirian.jpg",
    excerpt_id: "Pelaku UMKM kini bisa memiliki badan hukum PT hanya dengan satu pendiri tanpa akta notaris yang rumit. Simak syarat dan keuntungannya.",
    excerpt_en: "MSME owners can now establish a legal PT entity with just one founder without complex notarial deeds. Learn the requirements and benefits.",
    content_id: `PT Perorangan adalah badan hukum yang dirancang khusus untuk usaha mikro dan kecil (UMK) sesuai Undang-Undang Cipta Kerja. Cukup satu orang pendiri yang bertindak sebagai pemegang saham sekaligus direktur.

Keunggulan utama PT Perorangan antara lain pemisahan harta pribadi dan harta perusahaan, biaya pendirian yang lebih terjangkau, serta kemudahan akses pembiayaan perbankan dan tender proyek.

Syarat mendirikan PT Perorangan meliputi KTP dan NPWP pendiri, alamat domisili usaha, serta penentuan KBLI yang sesuai dengan kegiatan usaha Anda. Setelah terdaftar di Kemenkumham, Anda dapat langsung mengurus NIB melalui sistem OSS.`,
    content_en: `PT Perorangan is a legal entity specifically designed for micro and small enterprises (MSEs) under Indonesia's Job Creation Law. Only one founder is required to act as both shareholder and director.

Key advantages include separation of personal and company assets, lower setup costs, and easier access to bank financing and project tenders.

Requirements include the founder's KTP and NPWP, a business domicile address, and selecting the appropriate KBLI codes for your business activities. Once registered with the Ministry of Law and Human Rights, you can immediately obtain your NIB via OSS.`,
    published: true
  },
  {
    id: "art-nib-oss-rba",
    title_id: "Panduan Lengkap NIB & Perizinan Berbasis Risiko (OSS RBA)",
    title_en: "Complete Guide to NIB & Risk-Based Licensing (OSS RBA)",
    category_id: "Perizinan Usaha",
    category_en: "Licensing",
    date: "2026-12-15",
    author: "Tim Perizinan Asa Jasa",
    image: "gambar/layanan-perizinan.jpg",
    excerpt_id: "Nomor Induk Berusaha (NIB) adalah identitas wajib bagi setiap pelaku usaha di Indonesia. Pahami tingkat risiko usaha Anda di sistem OSS.",
    excerpt_en: "A Business Identification Number (NIB) is mandatory for every business in Indonesia. Understand your business risk level in the OSS system.",
    content_id: `Dalam sistem OSS RBA (Online Single Submission Risk-Based Approach), perizinan usaha ditentukan berdasarkan tingkat risiko kegiatan usaha yang mengacu pada kode KBLI.

Untuk usaha berisiko rendah, NIB sudah berlaku sebagai legalitas tunggal untuk memulai operasional. Namun untuk risiko menengah rendah, menengah tinggi, hingga tinggi, pelaku usaha perlu melengkapi Sertifikat Standar atau Izin khusus dari instansi terkait.

Pastikan pemilihan kode KBLI di akta dan OSS sudah tepat sejak awal agar tidak menghambat pengajuan izin sektoral seperti izin restoran, klinik, apotek, maupun pengurusan sertifikat halal.`,
    content_en: `Under the OSS RBA (Risk-Based Approach) system, business licensing is determined by the risk level of your business activities based on KBLI codes.

For low-risk businesses, the NIB itself serves as the sole operational legality. However, for medium-low, medium-high, and high-risk activities, businesses must obtain Standard Certificates or specific sector permits.

Make sure your KBLI codes in the company deed and OSS are accurate from the start so they do not delay sector permits for restaurants, clinics, pharmacies, or halal certification.`,
    published: true
  },
  {
    id: "art-merek-djki",
    title_id: "Kenapa Merek Usaha Harus Segera Didaftarkan ke DJKI?",
    title_en: "Why You Should Register Your Business Trademark with DJKI Early",
    category_id: "HAKI & Merek",
    category_en: "IP & Trademark",
    date: "2026-12-10",
    author: "Tim HAKI Asa Jasa",
    image: "gambar/layanan-haki.jpg",
    excerpt_id: "Sistem pendaftaran merek di Indonesia menganut prinsip first-to-file. Jangan sampai brand yang Anda bangun diklaim pihak lain.",
    excerpt_en: "Indonesia's trademark system follows the first-to-file principle. Protect the brand you built before someone else registers it.",
    content_id: `Banyak pelaku usaha baru menyadari pentingnya pendaftaran merek setelah produknya viral dan ditiru kompetitor. Padahal, Indonesia menerapkan prinsip first-to-file: pihak yang pertama kali mendaftarkan merek ke DJKI berhak atas perlindungan hukumnya.

Sebelum mengajukan permohonan, langkah krusial yang wajib dilakukan adalah penelusuran merek (brand search) di kelas barang/jasa yang relevan untuk meminimalkan risiko penolakan.

Dengan sertifikat merek resmi, Anda memiliki hak eksklusif atas nama dan logo usaha, meningkatkan kepercayaan pelanggan, serta membuka peluang waralaba (franchise) di masa depan.`,
    content_en: `Many entrepreneurs only realize the importance of trademark registration after their product goes viral and gets copied. Indonesia applies a first-to-file system: whoever files first with DJKI gains legal protection.

Before submitting an application, conducting a preliminary trademark search in the relevant class of goods or services is crucial to minimize the risk of rejection.

With an official trademark certificate, you hold exclusive rights to your brand name and logo, build stronger customer trust, and unlock future franchising opportunities.`,
    published: true
  },
  {
    id: "art-halal-bpjph",
    title_id: "Persiapan Penting Sebelum Mengajukan Sertifikasi Halal BPJPH",
    title_en: "Essential Preparation Before Applying for BPJPH Halal Certification",
    category_id: "Sertifikasi Halal",
    category_en: "Halal Certification",
    date: "2026-12-05",
    author: "Tim Sertifikasi Asa Jasa",
    image: "gambar/layanan-halal.jpg",
    excerpt_id: "Sertifikat halal meningkatkan daya saing produk kuliner dan konsumsi. Siapkan daftar bahan baku dan alur produksi Anda dengan benar.",
    excerpt_en: "Halal certification boosts competitiveness for food and consumer products. Prepare your ingredient list and production flow properly.",
    content_id: `Kewajiban sertifikasi halal untuk produk makanan, minuman, serta jasa penyembelihan kini menjadi standar penting di pasar Indonesia. Selain kepatuhan regulasi, label halal memberikan rasa aman bagi konsumen.

Sebelum mendaftar ke sistem SIHALAL BPJPH, pelaku usaha perlu menyiapkan NIB aktif, daftar lengkap bahan baku beserta pemasoknya, matriks bahan, serta dokumentasi proses produksi yang terhindar dari kontaminasi silang.

Asa Jasa mendampingi mulai dari pengecekan kehalalan bahan, penyusunan manual Sistem Jaminan Produk Halal (SJPH), hingga proses verifikasi selesai.`,
    content_en: `Halal certification for food, beverage, and consumer products has become a vital standard in the Indonesian market. Beyond regulatory compliance, a halal label builds strong consumer confidence.

Before registering in the BPJPH SIHALAL system, businesses need an active NIB, a complete list of ingredients and suppliers, an ingredient matrix, and documentation of a cross-contamination-free production process.

Asa Jasa assists from ingredient compliance checks and SJPH manual preparation through to final verification.`,
    published: true
  },
  {
    id: "art-website-bisnis",
    title_id: "5 Alasan Bisnis Modern Tetap Membutuhkan Website Profesional",
    title_en: "5 Reasons Modern Businesses Still Need a Professional Website",
    category_id: "Web Development",
    category_en: "Web Development",
    date: "2026-11-28",
    author: "Tim IT Asa Jasa",
    image: "gambar/layanan-web.jpg",
    excerpt_id: "Media sosial saja tidak cukup untuk membangun kredibilitas B2B dan pencarian Google. Website adalah aset digital milik Anda sepenuhnya.",
    excerpt_en: "Social media alone is not enough for B2B credibility and Google search. A website is a digital asset you fully own.",
    content_id: `Meskipun media sosial sangat efektif untuk promosi harian, pelanggan korporat, mitra bisnis, dan calon klien tetap mencari website resmi saat menilai kredibilitas sebuah perusahaan.

Website bekerja 24 jam menampilkan profil perusahaan, portofolio layanan, daftar harga, serta terhubung langsung ke WhatsApp untuk konversi cepat. Selain itu, website yang terstruktur rapi membantu bisnis Anda muncul di pencarian Google.

Tidak seperti akun media sosial yang bergantung pada algoritma platform, website dan domain adalah aset digital yang sepenuhnya Anda kendalikan.`,
    content_en: `While social media is great for daily promotion, corporate clients, partners, and prospects still look for an official website when evaluating a company's credibility.

A website works 24/7 showcasing your company profile, service portfolio, and pricing, while connecting directly to WhatsApp for fast conversion. A well-structured site also helps your business rank on Google.

Unlike social media accounts subject to platform algorithms, your website and domain are digital assets you fully control.`,
    published: true
  }
];

const DEFAULT_MITRA = [
  { id: "mitra-1", name: "Hidayatullah", image: "gambar/mitra/hidayatullah.jpg", published: true },
  { id: "mitra-2", name: "Jayakarta Halal Center", image: "gambar/mitra/jayakarta-halal-center.png", published: true },
  { id: "mitra-3", name: "Noor Al Sidra", image: "gambar/mitra/noor-al-sidra.png", published: true },
  { id: "mitra-4", name: "Abu Muslim & Partners", image: "gambar/mitra/abu-muslim-partners.jpg", published: true },
  { id: "mitra-5", name: "Pondok Tahfidz Global Hidayatullah Jayakarta", image: "gambar/mitra/pondok-tahfidz-jayakarta.png", published: true },
  { id: "mitra-6", name: "PT. Mulia Mandiri Nusantara Raya", image: "gambar/mitra/mulia-mandiri.jpg", published: true },
  { id: "mitra-7", name: "PT. Berkat Unggulutama Indonesia", image: "gambar/mitra/berkat-unggulutama.jpg", published: true },
  { id: "mitra-8", name: "Badan Gizi Nasional SPPG", image: "gambar/mitra/bgn-sppg.jpg", published: true },
  { id: "mitra-9", name: "Diza Foods", image: "gambar/mitra/diza-foods.png", published: true },
  { id: "mitra-10", name: "Nusa Sari Pangan", image: "gambar/mitra/nusa-sari-pangan.png", published: true },
  { id: "mitra-11", name: "Pakocha", image: "gambar/mitra/pakocha.png", published: true },
  { id: "mitra-12", name: "Mie Ayam Chili Oil Bang Ade", image: "gambar/mitra/mie-ayam-bang-ade.png", published: true },
  { id: "mitra-13", name: "Bakmi Hejo", image: "gambar/mitra/bakmi-hejo.png", published: true },
  { id: "mitra-14", name: "Seoul Tteoki", image: "gambar/mitra/seoul-tteoki.jpg", published: true },
  { id: "mitra-15", name: "Kebuli Bin Jafar", image: "gambar/mitra/kebuli-bin-jafar.png", published: true }
];

function createStore(storageKey, getDefaults) {
  function clone(data) {
    return JSON.parse(JSON.stringify(data));
  }

  function getAll() {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (e) {}
    return clone(getDefaults());
  }

  function getPublished() {
    return getAll().filter(item => item && item.published !== false);
  }

  function saveAll(list) {
    localStorage.setItem(storageKey, JSON.stringify(list));
  }

  function reset() {
    localStorage.removeItem(storageKey);
    return clone(getDefaults());
  }

  return { STORAGE_KEY: storageKey, getAll, getPublished, saveAll, reset };
}

window.AsaArtikelStore = createStore("asajasa_articles_v1", () => DEFAULT_ARTICLES);
window.AsaMitraStore = createStore("asajasa_mitra_v1", () => DEFAULT_MITRA);

window.AsaArtikelStore.exportJs = function (articlesList, mitraList) {
  const cleanArticles = JSON.stringify(articlesList || window.AsaArtikelStore.getAll(), null, 2);
  const cleanMitra = JSON.stringify(mitraList || window.AsaMitraStore.getAll(), null, 2);
  return (
    "/* ===== DATA ARTIKEL & MITRA ASA JASA =====\n" +
    " * File ini menyimpan artikel dan logo mitra default serta helper penyimpanan (localStorage).\n" +
    " * Dihasilkan dari halaman Admin Asa Jasa.\n" +
    " */\n" +
    "const DEFAULT_ARTICLES = " + cleanArticles + ";\n\n" +
    "const DEFAULT_MITRA = " + cleanMitra + ";\n\n" +
    createStore.toString() + "\n\n" +
    'window.AsaArtikelStore = createStore("asajasa_articles_v1", () => DEFAULT_ARTICLES);\n' +
    'window.AsaMitraStore = createStore("asajasa_mitra_v1", () => DEFAULT_MITRA);\n' +
    "window.AsaArtikelStore.exportJs = " + window.AsaArtikelStore.exportJs.toString() + ";\n"
  );
};
