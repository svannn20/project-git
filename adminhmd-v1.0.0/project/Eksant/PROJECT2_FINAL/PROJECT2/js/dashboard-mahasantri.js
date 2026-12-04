"use strict";

// 1. ELEMEN HTML
const totalPoin = document.getElementById("totalPoin");
const peringkatMahasantri = document.getElementById("peringkatMahasantri");
const jumlahMisiSelesai = document.getElementById("jumlahMisiSelesai");
const streakMahasantri = document.getElementById("streakMahasantri");

// 2. KONFIGURASI STORAGE
const KEY_SESSION = "ekSant_session";
const KEY_POIN = "eksant_poin_mahasantri";
const KEY_LAPORAN = "eksant_laporan_misi";

// 3. MENGAMBIL DATA LOCALSTORAGE
function ambilDataStorage(key) {
  try {
    const data = JSON.parse(localStorage.getItem(key) || "[]");

    if (!Array.isArray(data)) {
      throw new Error(`Format data ${key} tidak valid.`);
    }

    return data;
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Gagal Mengambil Data",
      text: error.message,
    });

    return [];
  }
}

// 4. MENGAMBIL SESSION MAHASANTRI
function ambilSession() {
  try {
    const session = JSON.parse(localStorage.getItem(KEY_SESSION));

    if (!session || session.role !== "user" || !session.name) {
      throw new Error("Sesi Mahasantri tidak ditemukan.");
    }

    return session;
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Sesi Tidak Valid",
      text: error.message,
    });

    return null;
  }
}

// 5. MENGHITUNG AWAL MINGGU (SENIN)
function awalMinggu() {
  const sekarang = new Date();
  const hari = sekarang.getDay();

  const selisih = hari === 0 ? 6 : hari - 1;

  sekarang.setDate(sekarang.getDate() - selisih);
  sekarang.setHours(0, 0, 0, 0);

  return sekarang;
}

// 6. MENGHITUNG POIN MINGGUAN
function hitungPoinMingguan(riwayat) {
  const mulaiMinggu = awalMinggu();

  return riwayat.reduce((total, item) => {
    const tanggal = new Date(item.tanggal);

    if (!Number.isNaN(tanggal.getTime()) && tanggal >= mulaiMinggu) {
      return total + (Number(item.poin) || 0);
    }

    return total;
  }, 0);
}

// 7. MENAMPILKAN TOTAL POIN
function tampilkanTotalPoin(dataPoin, namaMahasantri) {
  const dataSaya = dataPoin.find(
    (item) => item.namaMahasantri === namaMahasantri,
  );

  const saldo = dataSaya ? Number(dataSaya.totalPoin) || 0 : 0;

  totalPoin.textContent = `${saldo.toLocaleString("id-ID")} pts`;
}

// 8. MENAMPILKAN PERINGKAT
function tampilkanPeringkat(dataPoin, namaMahasantri) {
  const daftarPeringkat = dataPoin.map((mahasantri) => {
    const riwayat = Array.isArray(mahasantri.riwayat) ? mahasantri.riwayat : [];

    return {
      nama: mahasantri.namaMahasantri,
      poinMingguan: hitungPoinMingguan(riwayat),
    };
  });

  daftarPeringkat.sort((a, b) => b.poinMingguan - a.poinMingguan);

  const posisi = daftarPeringkat.findIndex(
    (item) => item.nama === namaMahasantri,
  );

  peringkatMahasantri.textContent = posisi === -1 ? "#0" : `#${posisi + 1}`;
}

// 9. MENAMPILKAN JUMLAH MISI SELESAI
function tampilkanJumlahMisi(dataLaporan, namaMahasantri) {
  const laporanDisetujui = dataLaporan.filter(
    (laporan) =>
      laporan.namaMahasantri === namaMahasantri &&
      laporan.status === "disetujui",
  );

  jumlahMisiSelesai.textContent = laporanDisetujui.length;
}

// 10. MENGHITUNG STREAK
function hitungStreak(dataLaporan, namaMahasantri) {
  const laporanDisetujui = dataLaporan.filter(
    (laporan) =>
      laporan.namaMahasantri === namaMahasantri &&
      laporan.status === "disetujui",
  );

  const daftarTanggal = new Set();

  laporanDisetujui.forEach((laporan) => {
    const tanggal = new Date(laporan.tanggalVerifikasi || laporan.tanggalKirim);

    if (!Number.isNaN(tanggal.getTime())) {
      daftarTanggal.add(
        `${tanggal.getFullYear()}-${tanggal.getMonth()}-${tanggal.getDate()}`,
      );
    }
  });

  let streak = 0;
  const sekarang = new Date();

  sekarang.setHours(0, 0, 0, 0);

  // Jika hari ini belum ada misi selesai,
  // streak masih bisa berlanjut dari kemarin.
  const tanggalHariIni = `${sekarang.getFullYear()}-${sekarang.getMonth()}-${sekarang.getDate()}`;

  if (!daftarTanggal.has(tanggalHariIni)) {
    sekarang.setDate(sekarang.getDate() - 1);
  }

  while (true) {
    const tanggalCek = `${sekarang.getFullYear()}-${sekarang.getMonth()}-${sekarang.getDate()}`;

    if (!daftarTanggal.has(tanggalCek)) {
      break;
    }

    streak++;
    sekarang.setDate(sekarang.getDate() - 1);
  }

  return streak;
}

// 11. MENAMPILKAN STREAK
function tampilkanStreak(dataLaporan, namaMahasantri) {
  const streak = hitungStreak(dataLaporan, namaMahasantri);

  streakMahasantri.textContent = streak;
}

// 12. MENJALANKAN DASHBOARD
function tampilkanDashboardMahasantri() {
  try {
    const session = ambilSession();

    if (!session) return;

    const dataPoin = ambilDataStorage(KEY_POIN);
    const dataLaporan = ambilDataStorage(KEY_LAPORAN);

    tampilkanTotalPoin(dataPoin, session.name);

    tampilkanPeringkat(dataPoin, session.name);

    tampilkanJumlahMisi(dataLaporan, session.name);

    tampilkanStreak(dataLaporan, session.name);
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Gagal Memuat Dashboard",
      text: error.message,
    });
  }
}

function tampilkanSapaanMahasantri() {
  const sapaanMahasantri = document.getElementById("sapaanMahasantri");

  if (!sapaanMahasantri) return;

  const session = ambilSession();

  if (!session) return;

  sapaanMahasantri.textContent = `Selamat Datang, ${session.name}! Berikut ringkasan aktivitasmu hari ini.`;
}

// 13. INISIALISASI
document.addEventListener("DOMContentLoaded", () => {
  tampilkanDashboardMahasantri();
  tampilkanSapaanMahasantri();
});

// Memperbarui statistik ketika LocalStorage berubah dari tab lain.
window.addEventListener("storage", (event) => {
  if (event.key === KEY_POIN || event.key === KEY_LAPORAN) {
    tampilkanDashboardMahasantri();
  }

  if (event.key === KEY_SESSION) {
    tampilkanDashboardMahasantri();
    tampilkanSapaanMahasantri();
  }
});