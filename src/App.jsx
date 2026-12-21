import { nomorWA, paket, minimalPesan, testimoni, fotoProduk, alamat, jamOperasional } from "./data";

const pesan = {
  konsultasi: "Halo Hamasah Printing, saya ingin konsultasi buku tahunan.",
  hemat: "Halo Hamasah Printing, saya tertarik dengan Paket Hemat.",
  favorit: "Halo Hamasah Printing, saya tertarik dengan Paket Favorit.",
  eksklusif: "Halo Hamasah Printing, saya tertarik dengan Paket Eksklusif.",
};

const wa = (jenis) => `https://wa.me/${nomorWA}?text=${encodeURIComponent(pesan[jenis])}`;

export default function App() {
  return (
<div style={{ background: "#FBFAF7", color: "#14213D", fontFamily: "'Plus Jakarta Sans', sans-serif", lineHeight: "1.6" }}>

<header style={{ padding: "20px 24px", borderBottom: "1px solid #E4E0D6" }}>
  <div style={{ maxWidth: "1120px", margin: "0 auto", display: "flex", flexWrap: "wrap", gap: "16px", alignItems: "center", justifyContent: "space-between" }}>
    <div style={{ fontFamily: "Fraunces, serif", fontSize: "24px", fontWeight: "700" }}>Hamasah Printing</div>
    <nav style={{ display: "flex", flexWrap: "wrap", gap: "24px", alignItems: "center", fontSize: "15px", fontWeight: "500" }}>
      <a href="#manfaat" style={{ color: "#14213D", textDecoration: "none", padding: "10px 0" }}>Manfaat</a>
      <a href="#testimoni" style={{ color: "#14213D", textDecoration: "none", padding: "10px 0" }}>Testimoni</a>
      <a href="#paket" style={{ color: "#14213D", textDecoration: "none", padding: "10px 0" }}>Paket &amp; Harga</a>
      <a href={wa("konsultasi")} target="_blank" rel="noopener" style={{ background: "#14213D", color: "#FFFFFF", textDecoration: "none", padding: "10px 20px", borderRadius: "8px" }}>Chat WhatsApp</a>
    </nav>
  </div>
</header>

<section style={{ padding: "72px 24px 88px" }}>
  <div style={{ maxWidth: "1120px", margin: "0 auto", display: "flex", flexWrap: "wrap", gap: "56px", alignItems: "center" }}>
    <div style={{ flex: "1 1 420px", minWidth: "0", display: "flex", flexDirection: "column", gap: "24px", alignItems: "flex-start" }}>
      <div style={{ background: "#FCEBC4", padding: "6px 14px", borderRadius: "6px", fontSize: "14px", fontWeight: "700" }}>Spesialis buku tahunan sekolah &amp; kampus</div>
      <h1 style={{ margin: "0", fontFamily: "Fraunces, serif", fontSize: "clamp(36px, 5vw, 60px)", lineHeight: "1.12", fontWeight: "700" }}>Kenangan satu angkatan, jadi buku yang layak disimpan</h1>
      <p style={{ margin: "0", fontSize: "18px", color: "#414B63", maxWidth: "520px" }}>Hamasah Printing mendampingi panitia dari konsep, desain layout, sampai cetak dan kirim. Panitia cukup kumpulkan foto dan cerita, sisanya kami bantu.</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}>
        <a href={wa("konsultasi")} target="_blank" rel="noopener" style={{ background: "#A63A0A", color: "#FFFFFF", textDecoration: "none", fontWeight: "700", padding: "16px 28px", borderRadius: "8px" }}>Konsultasi Gratis via WhatsApp</a>
        <a href="#paket" style={{ border: "2px solid #14213D", color: "#14213D", textDecoration: "none", fontWeight: "700", padding: "14px 26px", borderRadius: "8px" }}>Lihat Paket</a>
      </div>
    </div>
    <div style={{ flex: "1 1 380px", minWidth: "0", background: "#14213D", borderRadius: "16px", padding: "28px", boxSizing: "border-box" }}>
      {fotoProduk
? <img src={fotoProduk} alt="Buku tahunan cetakan Hamasah Printing" style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover", borderRadius: "8px", display: "block" }} />
: <div style={{ width: "100%", aspectRatio: "4 / 5", background: "#E9E5DA", color: "#414B63", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "700" }}>Foto buku tahunan Anda</div>}
    </div>
  </div>
</section>

<section id="manfaat" style={{ background: "#14213D", color: "#FFFFFF", padding: "88px 24px" }}>
  <div style={{ maxWidth: "1120px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "40px" }}>
    <h2 style={{ margin: "0", fontFamily: "Fraunces, serif", fontSize: "clamp(28px, 3.6vw, 42px)", lineHeight: "1.2", maxWidth: "640px" }}>Bikin buku tahunan itu seru, sampai deadline datang</h2>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: "24px" }}>
      <div style={{ background: "#1F2E52", borderRadius: "12px", padding: "28px", display: "flex", flexDirection: "column", gap: "14px" }}>
        <h3 style={{ margin: "0", fontSize: "19px" }}>Panitia kewalahan</h3>
        <p style={{ margin: "0", color: "#C9D0E0" }}>Ratusan foto, biodata berantakan, revisi tak ada habisnya, sementara ujian sudah dekat.</p>
        <p style={{ margin: "0", color: "#FFD477", fontWeight: "700" }}>Solusi: alur kerja dan format pengumpulan data sudah kami siapkan.</p>
      </div>
      <div style={{ background: "#1F2E52", borderRadius: "12px", padding: "28px", display: "flex", flexDirection: "column", gap: "14px" }}>
        <h3 style={{ margin: "0", fontSize: "19px" }}>Desain terasa pasaran</h3>
        <p style={{ margin: "0", color: "#C9D0E0" }}>Template yang sama dipakai di mana-mana, cerita angkatan tidak terasa.</p>
        <p style={{ margin: "0", color: "#FFD477", fontWeight: "700" }}>Solusi: tema dan layout disusun mengikuti karakter angkatan Anda.</p>
      </div>
      <div style={{ background: "#1F2E52", borderRadius: "12px", padding: "28px", display: "flex", flexDirection: "column", gap: "14px" }}>
        <h3 style={{ margin: "0", fontSize: "19px" }}>Takut hasil cetak mengecewakan</h3>
        <p style={{ margin: "0", color: "#C9D0E0" }}>Warna meleset, jilid mudah lepas, atau buku datang setelah wisuda.</p>
        <p style={{ margin: "0", color: "#FFD477", fontWeight: "700" }}>Solusi: cek proof sebelum cetak massal dan jadwal disepakati di awal.</p>
      </div>
    </div>
  </div>
</section>

<section id="testimoni" style={{ padding: "88px 24px" }}>
  <div style={{ maxWidth: "1120px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "40px" }}>
    <h2 style={{ margin: "0", fontFamily: "Fraunces, serif", fontSize: "clamp(28px, 3.6vw, 42px)", lineHeight: "1.2" }}>Cerita dari panitia angkatan</h2>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: "24px" }}>
      {testimoni.map((t, i) => (
<figure key={i} style={{ margin: "0", background: "#FFFFFF", border: "2px dashed #B9B3A4", borderRadius: "12px", padding: "28px", display: "flex", flexDirection: "column", gap: "20px" }}>
        <blockquote style={{ margin: "0", fontSize: "17px" }}>{t.isi}</blockquote>
        <figcaption style={{ fontSize: "14px", color: "#525B72" }}><strong>{t.nama}</strong><br />{t.keterangan}</figcaption>
      </figure>
))}
    </div>
  </div>
</section>

<section id="paket" style={{ background: "#F1EDE3", padding: "88px 24px" }}>
  <div style={{ maxWidth: "1120px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "40px" }}>
    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
      <h2 style={{ margin: "0", fontFamily: "Fraunces, serif", fontSize: "clamp(28px, 3.6vw, 42px)", lineHeight: "1.2" }}>Pilih paket sesuai anggaran angkatan</h2>
      <p style={{ margin: "0", color: "#414B63" }}>Harga per buku. Minimal pemesanan {minimalPesan} eksemplar.</p>
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: "24px" }}>
      <div style={{ background: "#FFFFFF", border: "2px solid #E4E0D6", borderRadius: "14px", padding: "32px", display: "flex", flexDirection: "column", gap: "18px" }}>
        <h3 style={{ margin: "0", fontSize: "22px" }}>Paket Hemat</h3>
        <div style={{ fontFamily: "Fraunces, serif", fontSize: "34px", fontWeight: "700" }}>{paket.hemat}</div>
        <ul style={{ margin: "0", paddingLeft: "20px", flexGrow: "1" }}>
          <li>Ukuran A4, soft cover</li>
          <li>60 halaman full color</li>
          <li>Desain dari template pilihan</li>
          <li>2 kali revisi</li>
        </ul>
        <a href={wa("hemat")} target="_blank" rel="noopener" style={{ textAlign: "center", border: "2px solid #14213D", color: "#14213D", textDecoration: "none", fontWeight: "700", padding: "13px", borderRadius: "8px" }}>Pesan Paket Hemat</a>
      </div>
      <div style={{ background: "#FFFFFF", border: "3px solid #A63A0A", borderRadius: "14px", padding: "31px", display: "flex", flexDirection: "column", gap: "18px" }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", alignItems: "center", justifyContent: "space-between" }}>
          <h3 style={{ margin: "0", fontSize: "22px" }}>Paket Favorit</h3>
          <span style={{ background: "#FCEBC4", fontSize: "13px", fontWeight: "700", padding: "4px 10px", borderRadius: "6px" }}>Rekomendasi</span>
        </div>
        <div style={{ fontFamily: "Fraunces, serif", fontSize: "34px", fontWeight: "700" }}>{paket.favorit}</div>
        <ul style={{ margin: "0", paddingLeft: "20px", flexGrow: "1" }}>
          <li>Ukuran A4, hard cover</li>
          <li>100 halaman full color</li>
          <li>Desain custom sesuai tema</li>
          <li>3 kali revisi</li>
          <li>Proof cetak sebelum produksi</li>
        </ul>
        <a href={wa("favorit")} target="_blank" rel="noopener" style={{ textAlign: "center", background: "#A63A0A", color: "#FFFFFF", textDecoration: "none", fontWeight: "700", padding: "15px", borderRadius: "8px" }}>Pesan Paket Favorit</a>
      </div>
      <div style={{ background: "#FFFFFF", border: "2px solid #E4E0D6", borderRadius: "14px", padding: "32px", display: "flex", flexDirection: "column", gap: "18px" }}>
        <h3 style={{ margin: "0", fontSize: "22px" }}>Paket Eksklusif</h3>
        <div style={{ fontFamily: "Fraunces, serif", fontSize: "34px", fontWeight: "700" }}>{paket.eksklusif}</div>
        <ul style={{ margin: "0", paddingLeft: "20px", flexGrow: "1" }}>
          <li>Ukuran A4, hard cover premium</li>
          <li>150 halaman full color</li>
          <li>Desain custom dan box eksklusif</li>
          <li>Sesi foto angkatan</li>
          <li>Proof cetak sebelum produksi</li>
        </ul>
        <a href={wa("eksklusif")} target="_blank" rel="noopener" style={{ textAlign: "center", border: "2px solid #14213D", color: "#14213D", textDecoration: "none", fontWeight: "700", padding: "13px", borderRadius: "8px" }}>Pesan Paket Eksklusif</a>
      </div>
    </div>
  </div>
</section>

<section style={{ background: "#A63A0A", color: "#FFFFFF", padding: "88px 24px", textAlign: "center" }}>
  <div style={{ maxWidth: "720px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "22px", alignItems: "center" }}>
    <h2 style={{ margin: "0", fontFamily: "Fraunces, serif", fontSize: "clamp(30px, 4vw, 46px)", lineHeight: "1.2" }}>Wisuda punya tanggal. Buku tahunan juga.</h2>
    <p style={{ margin: "0", fontSize: "18px" }}>Ceritakan jumlah siswa dan target tanggal Anda. Kami bantu hitung paket dan jadwalnya.</p>
    <a href={wa("konsultasi")} target="_blank" rel="noopener" style={{ background: "#FFFFFF", color: "#14213D", textDecoration: "none", fontWeight: "700", fontSize: "18px", padding: "18px 34px", borderRadius: "8px" }}>Chat Hamasah Printing di WhatsApp</a>
  </div>
</section>

<footer style={{ background: "#14213D", color: "#C9D0E0", padding: "32px 24px", fontSize: "14px", textAlign: "center" }}>Hamasah Printing · {alamat} · {jamOperasional}</footer>
</div>
  );
}
