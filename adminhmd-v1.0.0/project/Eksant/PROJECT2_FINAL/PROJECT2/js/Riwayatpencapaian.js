"use strict";

document.addEventListener("DOMContentLoaded", function () {
  const tabelRiwayatPencapaian = document.getElementById("riwayatPencapaianBody");

  if (!tabelRiwayatPencapaian) return;

  try {
    // 1. Ambil sesi login aktif mahasantri
    const session = JSON.parse(localStorage.getItem("ekSant_session"));

    if (!session || session.role !== "user") {
      throw new Error("Sesi Mahasantri tidak ditemukan. Silakan login kembali.");
    }

    // 2. Ambil data poin dari localStorage (mengikuti struktur data sistem EkSant)
    const daftarPoin = JSON.parse(localStorage.getItem("eksant_poin_mahasantri") || "[]");
    
    // Cari data berdasarkan nama mahasantri yang sedang login
    const dataMahasantri = daftarPoin.find((item) => item.namaMahasantri === session.name);

    tabelRiwayatPencapaian.innerHTML = "";

    // 3. Validasi apakah ada riwayat perolehan poin / aktivitas
    if (!dataMahasantri || !Array.isArray(dataMahasantri.riwayat) || dataMahasantri.riwayat.length === 0) {
      tabelRiwayatPencapaian.innerHTML = `
        <tr>
          <td colspan="5" class="text-center text-muted py-4">
            Belum ada riwayat pencapaian. Selesaikan misi harian untuk mulai mengumpulkan poin!
          </td>
        </tr>
      `;
      return;
    }

    // 4. Urutkan riwayat dari yang terbaru ke terlama
    const riwayatUrut = [...dataMahasantri.riwayat].sort(
      (a, b) => new Date(b.tanggal) - new Date(a.tanggal)
    );

    // 5. Render data ke dalam baris tabel HTML
    riwayatUrut.forEach((item, index) => {
      const baris = document.createElement("tr");

      const tanggal = new Date(item.tanggal);
      const tanggalFormat = Number.isNaN(tanggal.getTime())
        ? "Waktu tidak valid"
        : new Intl.DateTimeFormat("id-ID", {
            dateStyle: "medium",
            timeStyle: "short",
          }).format(tanggal);

      const poinValue = Number(item.poin) || 0;
      const poinFormatted = poinValue >= 0 ? `+${poinValue} Pts` : `${poinValue} Pts`;
      const warnaPoin = poinValue >= 0 ? "text-success" : "text-danger";

      baris.innerHTML = `
        <td>${index + 1}</td>
        <td class="fw-semibold">${item.keterangan || item.namaMisi || "Penyelesaian Misi"}</td>
        <td><span class="badge text-bg-info">${item.kategori || "Aktivitas"}</span></td>
        <td><span class="${warnaPoin} fw-bold">${poinFormatted}</span></td>
        <td>${tanggalFormat}</td>
      `;

      tabelRiwayatPencapaian.appendChild(baris);
    });

  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Gagal Memuat Riwayat",
      text: error.message,
    });
  }
});