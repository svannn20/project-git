// ========================================
// 1. MENGAMBIL ELEMEN HTML
// ========================================

const totalLaporan = document.getElementById("totalLaporan");
const laporanMenunggu = document.getElementById("laporanMenunggu");
const laporanDisetujui = document.getElementById("laporanDisetujui");
const laporanDitolak = document.getElementById("laporanDitolak");

const tabelLaporan = document.getElementById("tabelLaporan");
const emptyLaporan = document.getElementById("emptyLaporan");
const searchReport = document.getElementById("searchReport");

// ========================================
// 2. MENGAMBIL DATA DARI LOCAL STORAGE
// ========================================

function ambilDataLaporan() {
  try {
    return JSON.parse(localStorage.getItem("eksant_laporan_misi")) || [];
  } catch (error) {
    return [];
  }
}

// ========================================
// 3. MENGHITUNG STATISTIK LAPORAN
// ========================================

function hitungStatistik(daftarLaporan) {
  const menunggu = daftarLaporan.filter(function (laporan) {
    return laporan.status === "menunggu";
  }).length;

  const disetujui = daftarLaporan.filter(function (laporan) {
    return laporan.status === "disetujui";
  }).length;

  const ditolak = daftarLaporan.filter(function (laporan) {
    return laporan.status === "ditolak";
  }).length;

  totalLaporan.textContent = daftarLaporan.length;
  laporanMenunggu.textContent = menunggu;
  laporanDisetujui.textContent = disetujui;
  laporanDitolak.textContent = ditolak;
}

// ========================================
// 4. MEMBUAT BARIS TABEL
// ========================================

function buatBarisLaporan(laporan, nomor) {
  const baris = document.createElement("tr");

  const tanggal = new Date(laporan.tanggalKirim);

  const tanggalFormat = isNaN(tanggal.getTime())
    ? "-"
    : tanggal.toLocaleDateString("id-ID", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      });

  const daftarKolom = [
    nomor,
    laporan.namaMahasantri || "-",
    laporan.namaMisi || "-",
    tanggalFormat,
  ];

  daftarKolom.forEach(function (isi) {
    const kolom = document.createElement("td");

    kolom.classList.add("text-center");
    kolom.textContent = isi;

    baris.appendChild(kolom);
  });

  // KOLOM STATUS

  const kolomStatus = document.createElement("td");
  kolomStatus.classList.add("text-center");

  const badge = document.createElement("span");
  badge.classList.add("badge");

  if (laporan.status === "menunggu") {
    badge.classList.add("bg-warning", "text-dark");
    badge.textContent = "Menunggu";
  } else if (laporan.status === "disetujui") {
    badge.classList.add("bg-success");
    badge.textContent = "Disetujui";
  } else if (laporan.status === "ditolak") {
    badge.classList.add("bg-danger");
    badge.textContent = "Ditolak";
  } else {
    badge.classList.add("bg-secondary");
    badge.textContent = "Tidak diketahui";
  }

  kolomStatus.appendChild(badge);
  baris.appendChild(kolomStatus);

  // KOLOM AKSI

  const kolomAksi = document.createElement("td");
  kolomAksi.classList.add("text-end");

  const tombolDetail = document.createElement("button");

  tombolDetail.type = "button";
  tombolDetail.className = "btn btn-sm btn-primary";
  tombolDetail.textContent = "Periksa";
  tombolDetail.dataset.id = laporan.id;

  kolomAksi.appendChild(tombolDetail);
  baris.appendChild(kolomAksi);

  return baris;
}

// ========================================
// 5. MENAMPILKAN DATA KE TABEL
// ========================================

function tampilkanLaporan(daftarLaporan) {
  tabelLaporan.innerHTML = "";

  const kataKunci = searchReport.value.toLowerCase().trim();

  const laporanTerfilter = daftarLaporan.filter(function (laporan) {
    const namaMahasantri = (laporan.namaMahasantri || "").toLowerCase();
    const namaMisi = (laporan.namaMisi || "").toLowerCase();

    return namaMahasantri.includes(kataKunci) || namaMisi.includes(kataKunci);
  });

  // Urutkan dari laporan terbaru
  laporanTerfilter.sort(function (a, b) {
    return new Date(b.tanggalKirim) - new Date(a.tanggalKirim);
  });

  if (laporanTerfilter.length === 0) {
    emptyLaporan.style.display = "block";

    emptyLaporan.querySelector("span").textContent =
      daftarLaporan.length === 0
        ? "Belum ada laporan"
        : "Laporan tidak ditemukan";

    return;
  }

  emptyLaporan.style.display = "none";

  laporanTerfilter.forEach(function (laporan, index) {
    const baris = buatBarisLaporan(laporan, index + 1);

    tabelLaporan.appendChild(baris);
  });
}

// ========================================
// 6. FUNGSI UTAMA
// ========================================

function perbaruiHalaman() {
  const daftarLaporan = ambilDataLaporan();

  hitungStatistik(daftarLaporan);
  tampilkanLaporan(daftarLaporan);
}

// ========================================
// 7. PENCARIAN LAPORAN
// ========================================

searchReport.addEventListener("input", function () {
  const daftarLaporan = ambilDataLaporan();

  tampilkanLaporan(daftarLaporan);
});

// ========================================
// 8. SINKRONISASI LOCAL STORAGE
// ========================================

window.addEventListener("storage", function (event) {
  if (event.key === "eksant_laporan_misi") {
    perbaruiHalaman();
  }
});

// ========================================
// 9. JALANKAN PROGRAM
// ========================================

perbaruiHalaman();

// ========================================
// 10. MEMBUAT MODAL DETAIL LAPORAN
// ========================================

const modalHTML = `
<div class="modal fade" id="modalDetailLaporan" tabindex="-1">
    <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content">

            <div class="modal-header">
                <h5 class="modal-title">Detail Laporan</h5>
                <button type="button" class="btn-close"
                    data-bs-dismiss="modal"></button>
            </div>

            <div class="modal-body">
                <div class="mb-3">
                    <small class="text-muted">Nama Mahasantri</small>
                    <h6 id="detailMahasantri">-</h6>
                </div>

                <div class="mb-3">
                    <small class="text-muted">Nama Misi</small>
                    <h6 id="detailMisi">-</h6>
                </div>

                <div class="mb-3">
                    <small class="text-muted">Tanggal Pengiriman</small>
                    <h6 id="detailTanggal">-</h6>
                </div>

                <div class="mb-3">
                    <small class="text-muted">Poin Misi</small>
                    <h6 id="detailPoin">-</h6>
                </div>

                <div class="mb-3">
                    <small class="text-muted">Catatan Mahasantri</small>
                    <p id="detailCatatan" class="border rounded p-3"></p>
                </div>

                <div>
                    <small class="text-muted">Status Laporan</small>
                    <div id="detailStatus">-</div>
                </div>
            </div>

            <div class="modal-footer">
                <button type="button" class="btn btn-secondary"
                    data-bs-dismiss="modal">
                    Tutup
                </button>

                <button type="button" class="btn btn-danger"
                    id="btnTolak">
                    Tolak
                </button>

                <button type="button" class="btn btn-success"
                    id="btnSetujui">
                    Setujui
                </button>
            </div>

        </div>
    </div>
</div>
`;

document.body.insertAdjacentHTML("beforeend", modalHTML);

const elemenModal = document.getElementById("modalDetailLaporan");
const modalDetail = new bootstrap.Modal(elemenModal);

let laporanTerpilih = null;

// ========================================
// 11. MENAMPILKAN DETAIL LAPORAN
// ========================================

function bukaDetailLaporan(id) {
  const daftarLaporan = ambilDataLaporan();

  laporanTerpilih = daftarLaporan.find(function (laporan) {
    return laporan.id === id;
  });

  if (!laporanTerpilih) return;

  const tanggal = new Date(laporanTerpilih.tanggalKirim);

  document.getElementById("detailMahasantri").textContent =
    laporanTerpilih.namaMahasantri || "-";

  document.getElementById("detailMisi").textContent =
    laporanTerpilih.namaMisi || "-";

  document.getElementById("detailTanggal").textContent = isNaN(
    tanggal.getTime(),
  )
    ? "-"
    : tanggal.toLocaleString("id-ID");

  document.getElementById("detailPoin").textContent =
    (laporanTerpilih.poin ?? 0) + " poin";

  document.getElementById("detailCatatan").textContent =
    laporanTerpilih.catatan || "Tidak ada catatan.";

  document.getElementById("detailStatus").textContent = laporanTerpilih.status;

  // Tombol verifikasi hanya tersedia jika masih menunggu
  const masihMenunggu = laporanTerpilih.status === "menunggu";

  document.getElementById("btnSetujui").style.display = masihMenunggu
    ? "inline-block"
    : "none";

  document.getElementById("btnTolak").style.display = masihMenunggu
    ? "inline-block"
    : "none";

  modalDetail.show();
}

// ========================================
// 12. EVENT TOMBOL PERIKSA
// ========================================

tabelLaporan.addEventListener("click", function (event) {
  const tombol = event.target.closest("button[data-id]");

  if (!tombol) return;

  bukaDetailLaporan(tombol.dataset.id);
});

function sinkronkanStatusMisi(laporan, statusBaru) {
  const STORAGE_KEY = "eksant_misi_harian_v1";

  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY));

    if (!data || data.tanggal !== new Date().toLocaleDateString("id-ID")) {
      return;
    }

    const dataMisi = data.misi || {};
    const misi = dataMisi[laporan.idMisi];

    if (!misi) return;

    const dataMahasantri = misi.mahasantri?.[laporan.namaMahasantri];

    if (!dataMahasantri || dataMahasantri.idLaporan !== laporan.id) {
      return;
    }

    if (statusBaru === "disetujui") {
      dataMahasantri.laporan = "disetujui";
    }

    if (statusBaru === "ditolak") {
      dataMahasantri.laporan = "belum";
      dataMahasantri.idLaporan = null;

      // Kembalikan satu kuota
      misi.peserta = Math.max(0, misi.peserta - 1);
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error("Gagal menyinkronkan status misi:", error);
  }
}
// ========================================
// 13. MEMPERBARUI STATUS LAPORAN
// ========================================

function verifikasiLaporan(statusBaru) {
  try {
    const laporan = ambilDataLaporan();

    // Pastikan laporan sudah dipilih
    if (!laporanTerpilih) {
      throw new Error("Silakan pilih laporan terlebih dahulu.");
    }

    // Cari laporan berdasarkan ID
    const index = laporan.findIndex((item) => item.id === laporanTerpilih.id);

    if (index === -1) {
      throw new Error("Laporan tidak ditemukan.");
    }

    const dataLaporan = laporan[index];

    // Pastikan laporan belum diverifikasi
    if (dataLaporan.status !== "menunggu") {
      throw new Error("Laporan ini sudah diverifikasi.");
    }

    // Perbarui status laporan
    dataLaporan.status = statusBaru;
    dataLaporan.tanggalVerifikasi = new Date().toISOString();

    // Sinkronkan status misi Mahasantri
    sinkronkanStatusMisi(dataLaporan, statusBaru);

    // Jika laporan disetujui, tambahkan poin
    if (statusBaru === "disetujui") {
      let daftarPoin = JSON.parse(
        localStorage.getItem("eksant_poin_mahasantri") || "[]",
      );

      let dataMahasantri = daftarPoin.find(
        (item) => item.namaMahasantri === dataLaporan.namaMahasantri,
      );

      // Buat data poin jika belum tersedia
      if (!dataMahasantri) {
        dataMahasantri = {
          namaMahasantri: dataLaporan.namaMahasantri,
          totalPoin: 0,
          riwayat: [],
        };

        daftarPoin.push(dataMahasantri);
      }

      // Pastikan riwayat berbentuk array
      if (!Array.isArray(dataMahasantri.riwayat)) {
        dataMahasantri.riwayat = [];
      }

      // Periksa apakah laporan sudah pernah menghasilkan poin
      const sudahDiberiPoin = dataMahasantri.riwayat.some(
        (item) => item.idLaporan === dataLaporan.id,
      );

      if (!sudahDiberiPoin) {
        const poinDiperoleh = Number(dataLaporan.poin) || 0;

        dataMahasantri.totalPoin += poinDiperoleh;

        dataMahasantri.riwayat.push({
          idLaporan: dataLaporan.id,
          namaMisi: dataLaporan.namaMisi,
          poin: poinDiperoleh,
          tanggal: dataLaporan.tanggalVerifikasi,
        });
      }

      localStorage.setItem(
        "eksant_poin_mahasantri",
        JSON.stringify(daftarPoin),
      );
    }

    // Simpan perubahan laporan
    localStorage.setItem("eksant_laporan_misi", JSON.stringify(laporan));

    // Tutup modal
    modalDetail.hide();

    // Perbarui tampilan tabel
    perbaruiHalaman();

    // Notifikasi berhasil
    Swal.fire({
      icon: "success",
      title: "Verifikasi Berhasil",
      text:
        statusBaru === "disetujui"
          ? "Laporan disetujui dan poin berhasil ditambahkan."
          : "Laporan berhasil ditolak.",
      confirmButtonText: "OK",
    });

    laporanTerpilih = null;
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Verifikasi Gagal",
      text: error.message,
    });
  }
}

// ========================================
// 14. EVENT TOMBOL VERIFIKASI
// ========================================

document.getElementById("btnSetujui").addEventListener("click", function () {
  verifikasiLaporan("disetujui");
});

document.getElementById("btnTolak").addEventListener("click", function () {
  verifikasiLaporan("ditolak");
});
