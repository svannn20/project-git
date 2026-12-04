const progressHarianBar = document.getElementById("progressMingguanBar");
const jumlahMisiHarian = document.getElementById("jumlahMisiMingguan");

function hitungProgressHarian() {
  try {
    const session = JSON.parse(localStorage.getItem("ekSant_session"));

    const daftarMisi = JSON.parse(localStorage.getItem("daftarmisi") || "[]");

    const daftarLaporan = JSON.parse(
      localStorage.getItem("eksant_laporan_misi") || "[]",
    );

    if (!session || session.role !== "user") {
      throw new Error("Sesi mahasantri tidak ditemukan.");
    }

    if (!Array.isArray(daftarMisi) || !Array.isArray(daftarLaporan)) {
      throw new Error("Data misi atau laporan tidak valid.");
    }

    const hariIni = new Date();
    const awalHari = new Date(hariIni);
    awalHari.setHours(0, 0, 0, 0);

    const akhirHari = new Date(awalHari);
    akhirHari.setDate(akhirHari.getDate() + 1);

    // Menghitung seluruh misi aktif
    const totalMisiTersedia = daftarMisi.filter(
      (misi) => misi.status === "Aktif",
    ).length;

    // Menghitung laporan yang disetujui hari ini
    const totalMisiSelesai = daftarLaporan.filter((laporan) => {
      if (
        laporan.namaMahasantri !== session.name ||
        laporan.status !== "disetujui" ||
        !laporan.tanggalVerifikasi
      ) {
        return false;
      }

      const tanggalVerifikasi = new Date(laporan.tanggalVerifikasi);

      return tanggalVerifikasi >= awalHari && tanggalVerifikasi < akhirHari;
    }).length;

    // Menghitung persentase
    const persentase =
      totalMisiTersedia > 0
        ? Math.min((totalMisiSelesai / totalMisiTersedia) * 100, 100)
        : 0;

    progressHarianBar.style.width = `${persentase}%`;
    progressHarianBar.textContent = `${Math.round(persentase)}%`;

    progressHarianBar.setAttribute("aria-valuenow", Math.round(persentase));

    jumlahMisiHarian.textContent = `${totalMisiSelesai} dari ${totalMisiTersedia}`;
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Gagal Memuat Progress",
      text: error.message,
    });
  }
}

hitungProgressHarian();

window.addEventListener("storage", (event) => {
  if (
    event.key === "daftarmisi" ||
    event.key === "eksant_laporan_misi" ||
    event.key === "ekSant_session"
  ) {
    hitungProgressHarian();
  }
});
