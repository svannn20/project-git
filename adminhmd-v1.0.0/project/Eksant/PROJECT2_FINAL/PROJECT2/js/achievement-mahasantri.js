// 1. KEY LOCAL STORAGE
const STORAGE_ACHIEVEMENT = "eksant_achievement_mahasantri";
const STORAGE_KATALOG = "daftarAchievement";
// 2. VARIABEL GLOBAL
let katalogAchievement = [];
let dataAchievementMahasantri = {};
let namaMahasantriAktif = "";
const tabelAchievementMahasantri = document.getElementById(
  "tabelAchievementMahasantri",
);
const jumlahBadgeDiperoleh = document.getElementById("jumlahBadgeDiperoleh");
const totalBadge = document.getElementById("totalBadge");
const totalPoinBadge = document.getElementById("totalPoinBadge");
const levelSantri = document.getElementById("levelSantri");
// 3. INISIALISASI ACHIEVEMENT
function inisialisasiAchievement() {
  try {
    // Ambil session
    const session = JSON.parse(localStorage.getItem("ekSant_session"));

    if (!session || session.role !== "user") {
      throw new Error("Session Mahasantri tidak ditemukan.");
    }

    if (!session.name) {
      throw new Error("Identitas Mahasantri tidak ditemukan.");
    }
    namaMahasantriAktif = session.name;
    // 4. AMBIL KATALOG DARI ADMIN
    const dataKatalog = localStorage.getItem(STORAGE_KATALOG);

    if (!dataKatalog) {
      throw new Error(
        "Katalog achievement belum tersedia. Silakan buka halaman Achievement Admin terlebih dahulu.",
      );
    }
    katalogAchievement = JSON.parse(dataKatalog);

    if (!Array.isArray(katalogAchievement) || katalogAchievement.length === 0) {
      throw new Error("Data katalog achievement tidak valid atau kosong.");
    }
    // Pastikan setiap achievement memiliki ID dan nama
    const katalogValid = katalogAchievement.every(
      (item) => item && item.id && item.nama,
    );

    if (!katalogValid) {
      throw new Error("Terdapat data achievement yang tidak lengkap.");
    }
    // 5. AMBIL DATA PEROLEHAN MAHASANTRI
    const dataTersimpan = JSON.parse(
      localStorage.getItem(STORAGE_ACHIEVEMENT) || "{}",
    );

    if (
      !dataTersimpan ||
      typeof dataTersimpan !== "object" ||
      Array.isArray(dataTersimpan)
    ) {
      throw new Error("Data perolehan achievement tidak valid.");
    }

    dataAchievementMahasantri = dataTersimpan;
    // 6. SIAPKAN DATA MAHASANTRI
    if (!dataAchievementMahasantri[namaMahasantriAktif]) {
      dataAchievementMahasantri[namaMahasantriAktif] = {
        diperoleh: [],
        progres: {},
      };
    }
    const dataMahasantri = dataAchievementMahasantri[namaMahasantriAktif];

    if (!Array.isArray(dataMahasantri.diperoleh)) {
      dataMahasantri.diperoleh = [];
    }

    if (
      !dataMahasantri.progres ||
      typeof dataMahasantri.progres !== "object" ||
      Array.isArray(dataMahasantri.progres)
    ) {
      dataMahasantri.progres = {};
    }
    // 7. SIMPAN DATA
    localStorage.setItem(
      STORAGE_ACHIEVEMENT,
      JSON.stringify(dataAchievementMahasantri),
    );
    tampilkanAchievement();
    // 8. NOTIFIKASI BERHASIL
    Swal.fire({
      toast: true,
      position: "top-end",
      icon: "success",
      title: "Katalog achievement berhasil dimuat.",
      showConfirmButton: false,
      timer: 2000,
    });
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Gagal Memuat Achievement",
      text: error.message || "Terjadi kesalahan saat memuat data.",
    });
  }
}

// 9. CEK ACHIEVEMENT THE NEWBIE
function cekAchievementTheNewbie() {
  try {
    // Ambil seluruh laporan misi
    const daftarLaporan = JSON.parse(
      localStorage.getItem("eksant_laporan_misi") || "[]",
    );

    if (!Array.isArray(daftarLaporan)) {
      throw new Error("Data laporan misi tidak valid.");
    }

    // Ambil data Mahasantri yang sedang login
    const dataMahasantri = dataAchievementMahasantri[namaMahasantriAktif];

    // Cari achievement The Newbie
    const achievementNewbie = katalogAchievement.find(
      (item) => Number(item.id) === 1,
    );

    if (!achievementNewbie || achievementNewbie.status !== "Aktif") {
      return;
    }

    // Periksa apakah ada minimal satu laporan yang disetujui
    const sudahMenyelesaikanMisi = daftarLaporan.some(
      (laporan) =>
        laporan.namaMahasantri === namaMahasantriAktif &&
        laporan.status === "disetujui",
    );

    if (!sudahMenyelesaikanMisi) {
      return;
    }

    // Pastikan achievement belum pernah diperoleh
    const sudahDiperoleh = dataMahasantri.diperoleh.some(
      (id) => Number(id) === Number(achievementNewbie.id),
    );

    if (sudahDiperoleh) {
      return;
    }

    // Berikan achievement
    dataMahasantri.diperoleh.push(achievementNewbie.id);

    // Simpan perubahan
    localStorage.setItem(
      STORAGE_ACHIEVEMENT,
      JSON.stringify(dataAchievementMahasantri),
    );

    // Notifikasi
    Swal.fire({
      toast: true,
      position: "top-end",
      icon: "success",
      title: "Achievement The Newbie berhasil diperoleh!",
      showConfirmButton: false,
      timer: 2500,
    });
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Gagal Memeriksa Achievement",
      text: error.message,
    });
  }
}

// CEK ACHIEVEMENT THE POINT HUNTER
function cekAchievementThePointHunter() {
  try {
    const daftarLaporan = JSON.parse(
      localStorage.getItem("eksant_laporan_misi") || "[]",
    );

    if (!Array.isArray(daftarLaporan)) {
      throw new Error("Data laporan misi tidak valid.");
    }

    const dataMahasantri = dataAchievementMahasantri[namaMahasantriAktif];

    // Cari achievement The Point Hunter
    const achievement = katalogAchievement.find(
      (item) => Number(item.id) === 6,
    );

    if (!achievement || achievement.status !== "Aktif") {
      return;
    }

    // Periksa apakah sudah diperoleh
    const sudahDiperoleh = dataMahasantri.diperoleh.some(
      (id) => Number(id) === Number(achievement.id),
    );

    if (sudahDiperoleh) {
      return;
    }

    // Ambil laporan yang sudah disetujui milik Mahasantri aktif
    const laporanDisetujui = daftarLaporan.filter((laporan) => {
      return (
        laporan.namaMahasantri === namaMahasantriAktif &&
        laporan.status === "disetujui"
      );
    });

    // Kelompokkan laporan berdasarkan tanggal verifikasi
    const jumlahMisiPerHari = {};

    laporanDisetujui.forEach((laporan) => {
      const tanggal = laporan.tanggalVerifikasi || laporan.tanggalKirim;

      if (!tanggal) {
        return;
      }

      const waktu = new Date(tanggal);

      if (Number.isNaN(waktu.getTime())) {
        return;
      }

      const tanggalKey = [
        waktu.getFullYear(),
        String(waktu.getMonth() + 1).padStart(2, "0"),
        String(waktu.getDate()).padStart(2, "0"),
      ].join("-");

      jumlahMisiPerHari[tanggalKey] = (jumlahMisiPerHari[tanggalKey] || 0) + 1;
    });

    // Periksa apakah ada hari dengan minimal 7 misi selesai
    const memenuhiSyarat = Object.values(jumlahMisiPerHari).some(
      (jumlah) => jumlah >= 7,
    );

    if (!memenuhiSyarat) {
      return;
    }

    // Berikan achievement
    dataMahasantri.diperoleh.push(achievement.id);

    localStorage.setItem(
      STORAGE_ACHIEVEMENT,
      JSON.stringify(dataAchievementMahasantri),
    );

    Swal.fire({
      toast: true,
      position: "top-end",
      icon: "success",
      title: "Achievement The Point Hunter berhasil diperoleh!",
      showConfirmButton: false,
      timer: 2500,
    });
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Gagal Memeriksa The Point Hunter",
      text: error.message,
    });
  }
}

// CEK ACHIEVEMENT VETERAN WARFIELD
function cekAchievementVeteranWarfield() {
  try {
    // Ambil daftar misi dari Admin
    const daftarMisi = JSON.parse(localStorage.getItem("daftarmisi") || "[]");

    if (!Array.isArray(daftarMisi)) {
      throw new Error("Data daftar misi tidak valid.");
    }

    const dataMahasantri = dataAchievementMahasantri[namaMahasantriAktif];

    // Cari achievement Veteran Warfield
    const achievement = katalogAchievement.find(
      (item) => Number(item.id) === 2,
    );

    if (!achievement || achievement.status !== "Aktif") {
      return;
    }

    // Periksa apakah achievement sudah diperoleh
    const sudahDiperoleh = dataMahasantri.diperoleh.some(
      (id) => Number(id) === Number(achievement.id),
    );

    if (sudahDiperoleh) {
      return;
    }

    // Ambil semua misi yang masih aktif
    const misiAktif = daftarMisi.filter(
      (misi) => String(misi.status).toLowerCase() === "aktif",
    );

    if (misiAktif.length === 0) {
      return;
    }

    // Ambil seluruh laporan yang sudah disetujui
    const daftarLaporan = JSON.parse(
      localStorage.getItem("eksant_laporan_misi") || "[]",
    );

    if (!Array.isArray(daftarLaporan)) {
      throw new Error("Data laporan misi tidak valid.");
    }

    const laporanDisetujui = daftarLaporan.filter(
      (laporan) =>
        laporan.namaMahasantri === namaMahasantriAktif &&
        laporan.status === "disetujui",
    );

    // Kumpulkan ID misi yang sudah diselesaikan
    const idMisiSelesai = new Set(
      laporanDisetujui.map((laporan) => String(laporan.idMisi)),
    );

    // Periksa apakah seluruh misi aktif sudah diselesaikan
    const semuaMisiSelesai = misiAktif.every((misi) =>
      idMisiSelesai.has(String(misi.id)),
    );

    if (!semuaMisiSelesai) {
      return;
    }

    // Berikan achievement
    dataMahasantri.diperoleh.push(achievement.id);

    localStorage.setItem(
      STORAGE_ACHIEVEMENT,
      JSON.stringify(dataAchievementMahasantri),
    );

    Swal.fire({
      toast: true,
      position: "top-end",
      icon: "success",
      title: "Achievement Veteran Warfield berhasil diperoleh!",
      showConfirmButton: false,
      timer: 2500,
    });
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Gagal Memeriksa Veteran Warfield",
      text: error.message,
    });
  }
}

function cekAchievementMandiSubuh(idAchievement, targetHari, namaAchievement) {
  try {
    const dataMahasantri = dataAchievementMahasantri[namaMahasantriAktif];

    if (!dataMahasantri) {
      throw new Error("Data achievement Mahasantri tidak ditemukan.");
    }

    // Cek apakah achievement sudah diperoleh.
    if (dataMahasantri.diperoleh.map(Number).includes(idAchievement)) {
      return;
    }

    const daftarLaporan =
      JSON.parse(localStorage.getItem("eksant_laporan_misi")) || [];

    // Ambil laporan mandi subuh yang sudah disetujui.
    const laporanMandiSubuh = daftarLaporan.filter((laporan) => {
      return (
        laporan.namaMahasantri === namaMahasantriAktif &&
        laporan.namaMisi?.trim().toLowerCase() === "mandi subuh" &&
        laporan.status === "disetujui"
      );
    });

    // Ambil tanggal laporan tanpa duplikasi.
    const daftarTanggal = [
      ...new Set(
        laporanMandiSubuh
          .map((laporan) => {
            const tanggal = new Date(laporan.tanggalKirim);

            if (Number.isNaN(tanggal.getTime())) {
              return null;
            }

            const tahun = tanggal.getFullYear();
            const bulan = String(tanggal.getMonth() + 1).padStart(2, "0");
            const hari = String(tanggal.getDate()).padStart(2, "0");

            return `${tahun}-${bulan}-${hari}`;
          })
          .filter(Boolean),
      ),
    ];

    daftarTanggal.sort();

    let jumlahHariBerturut = 0;
    let tanggalSebelumnya = null;
    let berhasil = false;

    daftarTanggal.forEach((tanggal) => {
      const [tahun, bulan, hari] = tanggal.split("-").map(Number);
      const tanggalSekarang = Date.UTC(tahun, bulan - 1, hari);

      if (
        tanggalSebelumnya !== null &&
        tanggalSekarang - tanggalSebelumnya === 86400000
      ) {
        jumlahHariBerturut++;
      } else {
        jumlahHariBerturut = 1;
      }

      tanggalSebelumnya = tanggalSekarang;

      if (jumlahHariBerturut >= targetHari) {
        berhasil = true;
      }
    });

    // Berikan achievement jika target terpenuhi.
    if (berhasil) {
      dataMahasantri.diperoleh.push(idAchievement);

      localStorage.setItem(
        STORAGE_ACHIEVEMENT,
        JSON.stringify(dataAchievementMahasantri),
      );

      Swal.fire({
        icon: "success",
        title: "Achievement Diperoleh!",
        text: `Selamat! Kamu mendapatkan ${namaAchievement}.`,
        timer: 2500,
        showConfirmButton: false,
      });
    }
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Gagal Memeriksa Achievement",
      text: error.message,
    });
  }
}

function cekAchievementOneDayOneJuz(
  idAchievement,
  targetHari,
  namaAchievement,
) {
  try {
    const dataMahasantri = dataAchievementMahasantri[namaMahasantriAktif];

    if (!dataMahasantri) {
      throw new Error("Data achievement Mahasantri tidak ditemukan.");
    }

    // Cek apakah achievement sudah diperoleh.
    if (dataMahasantri.diperoleh.map(Number).includes(idAchievement)) {
      return;
    }

    const daftarLaporan =
      JSON.parse(localStorage.getItem("eksant_laporan_misi")) || [];

    // Ambil laporan One Day One Juz yang sudah disetujui.
    const laporanOneDayOneJuz = daftarLaporan.filter((laporan) => {
      return (
        laporan.namaMahasantri === namaMahasantriAktif &&
        laporan.namaMisi?.trim().toLowerCase() === "one day one juz" &&
        laporan.status === "disetujui"
      );
    });

    // Ambil tanggal laporan tanpa duplikasi.
    const daftarTanggal = [
      ...new Set(
        laporanOneDayOneJuz
          .map((laporan) => {
            const tanggal = new Date(laporan.tanggalKirim);

            if (Number.isNaN(tanggal.getTime())) {
              return null;
            }

            const tahun = tanggal.getFullYear();
            const bulan = String(tanggal.getMonth() + 1).padStart(2, "0");
            const hari = String(tanggal.getDate()).padStart(2, "0");

            return `${tahun}-${bulan}-${hari}`;
          })
          .filter(Boolean),
      ),
    ];

    daftarTanggal.sort();

    let jumlahHariBerturut = 0;
    let tanggalSebelumnya = null;
    let berhasil = false;

    daftarTanggal.forEach((tanggal) => {
      const [tahun, bulan, hari] = tanggal.split("-").map(Number);
      const tanggalSekarang = Date.UTC(tahun, bulan - 1, hari);

      if (
        tanggalSebelumnya !== null &&
        tanggalSekarang - tanggalSebelumnya === 86400000
      ) {
        jumlahHariBerturut++;
      } else {
        jumlahHariBerturut = 1;
      }

      tanggalSebelumnya = tanggalSekarang;

      if (jumlahHariBerturut >= targetHari) {
        berhasil = true;
      }
    });

    // Berikan achievement jika target terpenuhi.
    if (berhasil) {
      dataMahasantri.diperoleh.push(idAchievement);

      localStorage.setItem(
        STORAGE_ACHIEVEMENT,
        JSON.stringify(dataAchievementMahasantri),
      );

      Swal.fire({
        icon: "success",
        title: "Achievement Diperoleh!",
        text: `Selamat! Kamu mendapatkan ${namaAchievement}.`,
        timer: 2500,
        showConfirmButton: false,
      });
    }
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Gagal Memeriksa Achievement",
      text: error.message,
    });
  }
}

// MENGHITUNG TOTAL POIN BADGE
function hitungTotalPoinBadge() {
  try {
    const dataMahasantri = dataAchievementMahasantri[namaMahasantriAktif];

    if (!dataMahasantri) {
      throw new Error("Data achievement Mahasantri tidak ditemukan.");
    }

    // Hindari ID achievement yang tercatat lebih dari sekali
    const daftarIdDiperoleh = [
      ...new Set(dataMahasantri.diperoleh.map(Number)),
    ];

    // Hitung total poin berdasarkan katalog Admin
    const totalPoin = katalogAchievement
      .filter((achievement) =>
        daftarIdDiperoleh.includes(Number(achievement.id)),
      )
      .reduce((total, achievement) => {
        return total + Number(achievement.poin || 0);
      }, 0);

    // Tentukan level berdasarkan total poin
    const level = Math.floor(totalPoin / 100) + 1;

    totalPoinBadge.textContent = `${totalPoin} Pts`;
    levelSantri.textContent = `Level ${level}`;
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Gagal Menghitung Poin",
      text: error.message,
    });
  }
}

// 10. JALANKAN FUNGSI
inisialisasiAchievement();

if (
  namaMahasantriAktif &&
  Array.isArray(katalogAchievement) &&
  dataAchievementMahasantri[namaMahasantriAktif]
) {
  cekAchievementTheNewbie();
  cekAchievementThePointHunter();
  cekAchievementVeteranWarfield();
  cekAchievementMandiSubuh(3, 7, "Dawn Knight");
  cekAchievementMandiSubuh(4, 30, "The Morning Star");
  cekAchievementMandiSubuh(5, 90, "Emperor of the Sacred Night");
  cekAchievementOneDayOneJuz(7, 7, "Qur'an Buddy");
  cekAchievementOneDayOneJuz(8, 30, "Guardian of the Verse");
  cekAchievementOneDayOneJuz(9, 180, "Ahlul Qur'an");
  tampilkanAchievement();
}

// 11. TAMPILKAN DAFTAR ACHIEVEMENT
function tampilkanAchievement() {
  try {
    if (!tabelAchievementMahasantri) {
      throw new Error("Tabel achievement tidak ditemukan.");
    }
    const dataMahasantri = dataAchievementMahasantri[namaMahasantriAktif];
    // Ambil achievement yang berstatus Aktif
    const achievementAktif = katalogAchievement.filter(
      (achievement) => achievement.status === "Aktif",
    );
    // Bersihkan isi tabel sebelumnya
    tabelAchievementMahasantri.innerHTML = "";
    let jumlahDiperoleh = 0;

    achievementAktif.forEach((achievement, index) => {
      // Periksa apakah achievement sudah diperoleh
      const sudahDiperoleh = dataMahasantri.diperoleh.some(
        (id) => Number(id) === Number(achievement.id),
      );

      if (sudahDiperoleh) {
        jumlahDiperoleh++;
      }

      // Buat baris tabel
      const baris = document.createElement("tr");

      // Kolom nomor dan gambar
      const kolomGambar = document.createElement("td");

      const gambar = document.createElement("img");
      gambar.src = achievement.gambar;
      gambar.alt = achievement.nama;
      gambar.width = 45;
      gambar.height = 45;
      gambar.style.objectFit = "contain";
      kolomGambar.appendChild(gambar);
      // Kolom nama achievement
      const kolomNama = document.createElement("td");
      kolomNama.textContent = achievement.nama;
      // Kolom syarat
      const kolomSyarat = document.createElement("td");
      kolomSyarat.textContent = achievement.syarat;
      // Kolom kategori
      const kolomKategori = document.createElement("td");
      kolomKategori.textContent = achievement.kategori;
      // Kolom status perolehan
      const kolomStatus = document.createElement("td");
      const badgeStatus = document.createElement("span");
      badgeStatus.className = sudahDiperoleh
        ? "badge bg-success"
        : "badge bg-secondary";
      badgeStatus.textContent = sudahDiperoleh
        ? "Diperoleh"
        : "Belum Diperoleh";
      kolomStatus.appendChild(badgeStatus);
      // Kolom aksi
      const kolomAksi = document.createElement("td");
      const tombolDetail = document.createElement("button");
      tombolDetail.type = "button";
      tombolDetail.className = "btn btn-sm btn-primary";
      tombolDetail.textContent = "Detail";
      tombolDetail.addEventListener("click", function () {
        Swal.fire({
          title: achievement.nama,
          text: achievement.deskripsi,
          imageUrl: achievement.gambar,
          imageWidth: 120,
          imageHeight: 120,
          imageAlt: achievement.nama,
          html: `
            <p>${achievement.deskripsi}</p>
            <p><strong>Syarat:</strong> ${achievement.syarat}</p>
            <p><strong>Kategori:</strong> ${achievement.kategori}</p>
            <p><strong>Status:</strong> ${
              sudahDiperoleh ? "Diperoleh" : "Belum Diperoleh"
            }</p>
          `,
          confirmButtonText: "Tutup",
        });
      });
      kolomAksi.appendChild(tombolDetail);
      // Masukkan seluruh kolom ke baris
      baris.append(
        kolomGambar,
        kolomNama,
        kolomSyarat,
        kolomKategori,
        kolomStatus,
        kolomAksi,
      );
      tabelAchievementMahasantri.appendChild(baris);
    });
    // Perbarui statistik lencana
    jumlahBadgeDiperoleh.textContent = jumlahDiperoleh;
    totalBadge.textContent = achievementAktif.length;
    hitungTotalPoinBadge();
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Gagal Menampilkan Achievement",
      text: error.message,
    });
  }
}
