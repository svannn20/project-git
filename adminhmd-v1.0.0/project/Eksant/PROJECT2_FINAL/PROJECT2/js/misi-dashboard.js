"use strict";

// 1. ELEMEN HTML
const tabelMisiTersedia = document.getElementById("tabelMisiTersedia");

// 2. KEY LOCAL STORAGE
const KEY_DAFTAR_MISI = "daftarmisi";

// 3. MENGAMBIL DATA MISI
function ambilDaftarMisiDashboard() {
  try {
    const data = JSON.parse(localStorage.getItem(KEY_DAFTAR_MISI) || "[]");

    if (!Array.isArray(data)) {
      throw new Error("Format data misi tidak valid.");
    }

    return data;
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Gagal Mengambil Misi",
      text: error.message,
    });

    return [];
  }
}

// 3. WARNA BADGE KATEGORI
function warnaKategori(kategori) {
  switch (kategori) {
    case "Kebersihan":
      return "bg-primary";
    case "Ibadah":
      return "bg-info";
    case "Kedisiplinan":
      return "bg-warning text-dark";
    default:
      return "bg-secondary";
  }
}

// 4. FORMAT WAKTU
function formatWaktuMisi(waktu) {
  if (!waktu) return "-";

  return waktu.slice(0, 5).replace(":", ".");
}

// 5. MENAMPILKAN DAFTAR MISI
function tampilkanMisiDashboard() {
  try {
    const daftarMisi = ambilDaftarMisiDashboard();

    // Hanya mengambil misi dengan status Aktif
    const misiAktif = daftarMisi.filter((misi) => misi.status === "Aktif");

    tabelMisiTersedia.innerHTML = "";

    // Jika tidak ada misi aktif
    if (misiAktif.length === 0) {
      const baris = document.createElement("tr");
      const kolom = document.createElement("td");

      kolom.colSpan = 4;
      kolom.className = "text-center text-muted py-4";
      kolom.textContent = "Belum ada misi yang tersedia.";

      baris.appendChild(kolom);
      tabelMisiTersedia.appendChild(baris);

      return;
    }

    // Menampilkan setiap misi
    misiAktif.forEach((misi) => {
      const baris = document.createElement("tr");

      // Kolom nama misi
      const kolomNama = document.createElement("td");
      const media = document.createElement("div");
      const nama = document.createElement("span");

      media.className = "table-media";
      nama.className = "fw-bold";
      nama.textContent = misi.nama || "Tanpa Nama";

      media.appendChild(nama);
      kolomNama.appendChild(media);

      // Kolom kategori
      const kolomKategori = document.createElement("td");
      const badgeKategori = document.createElement("span");

      badgeKategori.className = `badge ${warnaKategori(misi.kategori)}`;
      badgeKategori.textContent = misi.kategori || "Umum";

      kolomKategori.appendChild(badgeKategori);

      // Kolom waktu
      const kolomWaktu = document.createElement("td");

      kolomWaktu.textContent =
        `${formatWaktuMisi(misi.waktuMulai)} - ` +
        `${formatWaktuMisi(misi.waktuBerakhir)}`;

      // Kolom aksi
      const kolomAksi = document.createElement("td");
      const tombol = document.createElement("a");

      kolomAksi.className = "text-end";

      tombol.className = "btn btn-outline-light btn-sm";
      tombol.href = "../../../PROJECT1/html/misi.html";
      tombol.textContent = "Lihat Misi";

      kolomAksi.appendChild(tombol);

      // Gabungkan seluruh kolom
      baris.append(kolomNama, kolomKategori, kolomWaktu, kolomAksi);

      tabelMisiTersedia.appendChild(baris);
    });
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Gagal Menampilkan Misi",
      text: error.message,
    });
  }
}

// 6. INISIALISASI
tampilkanMisiDashboard();

// 7. MEMPERBARUI DATA JIKA LOCAL STORAGE BERUBAH
window.addEventListener("storage", (event) => {
  if (event.key === KEY_DAFTAR_MISI) {
    tampilkanMisiDashboard();
  }
});
