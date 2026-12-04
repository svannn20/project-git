const totalMahasantri = document.getElementById("totalMahasantri");
const jumlahLaporanMenunggu = document.getElementById("jumlahLaporanMenunggu");
const jumlahMisiDiberikan = document.getElementById("jumlahMisiDiberikan");
const totalPoinDiberikan = document.getElementById("totalPoinDiberikan");
const tabelLaporanMenunggu = document.getElementById("tabelLaporanMenunggu");
const emptyLaporanMenunggu = document.getElementById("emptyLaporanMenunggu");

function ambilDataLocalStorage(key) {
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

function tampilkanStatistikDashboard() {
  try {
    const dataMahasantri = ambilDataLocalStorage("eksant_daftar_mahasantri");
    const dataLaporan = ambilDataLocalStorage("eksant_laporan_misi");
    const dataMisi = ambilDataLocalStorage("daftarmisi");
    const dataPoin = ambilDataLocalStorage("eksant_poin_mahasantri");

    totalMahasantri.textContent = dataMahasantri.length;

    const laporanMenunggu = dataLaporan.filter(
      (laporan) => laporan.status === "menunggu",
    );

    jumlahLaporanMenunggu.textContent = laporanMenunggu.length;
    jumlahMisiDiberikan.textContent = dataMisi.length;

    const totalPoin = dataPoin.reduce((total, mahasantri) => {
      const riwayat = Array.isArray(mahasantri.riwayat)
        ? mahasantri.riwayat
        : [];
      const poinMahasantri = riwayat.reduce(
        (jumlah, item) => jumlah + (Number(item.poin) || 0),
        0,
      );
      return total + poinMahasantri;
    }, 0);

    totalPoinDiberikan.textContent = totalPoin.toLocaleString("id-ID");
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Gagal Memuat Dashboard",
      text: error.message,
    });
  }
}

function tampilkanLaporanMenunggu() {
  try {
    const dataLaporan = ambilDataLocalStorage("eksant_laporan_misi");

    const laporanMenunggu = dataLaporan
      .filter((laporan) => laporan.status === "menunggu")
      .sort((a, b) => new Date(b.tanggalKirim) - new Date(a.tanggalKirim))
      .slice(0, 5);

    tabelLaporanMenunggu.innerHTML = "";

    if (laporanMenunggu.length === 0) {
      emptyLaporanMenunggu.classList.remove("d-none");
      return;
    }

    emptyLaporanMenunggu.classList.add("d-none");

    laporanMenunggu.forEach((laporan, index) => {
      const baris = document.createElement("tr");

      const nomor = document.createElement("td");
      nomor.className = "text-center";
      nomor.textContent = index + 1;

      const nama = document.createElement("td");
      nama.textContent = laporan.namaMahasantri || "-";

      const misi = document.createElement("td");
      misi.textContent = laporan.namaMisi || "-";

      const waktu = document.createElement("td");
      waktu.textContent = formatTanggal(laporan.tanggalKirim);

      const status = document.createElement("td");
      const badge = document.createElement("span");

      badge.className = "badge bg-warning text-dark";
      badge.textContent = "Menunggu";

      status.appendChild(badge);

      const aksi = document.createElement("td");
      const tombol = document.createElement("a");

      tombol.href = "Verifikasi-laporan.html";
      tombol.className = "btn btn-sm btn-primary";
      tombol.textContent = "Periksa";

      aksi.appendChild(tombol);

      baris.append(nomor, nama, misi, waktu, status, aksi);

      tabelLaporanMenunggu.appendChild(baris);
    });
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Gagal Memuat Laporan",
      text: error.message,
    });
  }
}

function formatTanggal(tanggal) {
  if (!tanggal) return "-";

  const tanggalValid = new Date(tanggal);

  if (Number.isNaN(tanggalValid.getTime())) {
    return "-";
  }

  return tanggalValid.toLocaleString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

tampilkanStatistikDashboard();
tampilkanLaporanMenunggu();
window.addEventListener("storage", (event) => {
  const daftarStorage = [
    "eksant_daftar_mahasantri",
    "eksant_laporan_misi",
    "daftarmisi",
    "eksant_poin_mahasantri",
  ];

  if (daftarStorage.includes(event.key)) {
    tampilkanStatistikDashboard();
    tampilkanLaporanMenunggu();
  }
});