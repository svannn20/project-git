document.addEventListener("DOMContentLoaded", () => {
  const totalPoinElement = document.getElementById("totalPoin");

  // Pastikan elemen total poin tersedia
  if (!totalPoinElement) return;

  // Ambil data sesi login
  const session = JSON.parse(localStorage.getItem("ekSant_session"));

  // Pastikan yang login adalah Mahasantri
  if (!session || session.role !== "user") {
    totalPoinElement.textContent = "0 pts";
    return;
  }

  // Ambil data poin Mahasantri
  let daftarPoin = [];

  try {
    daftarPoin =
      JSON.parse(localStorage.getItem("eksant_poin_mahasantri")) || [];
  } catch (error) {
    console.error("Gagal membaca data poin:", error);
  }

  // Cari data poin berdasarkan nama pengguna
  const dataMahasantri = daftarPoin.find(
    (data) => data.namaMahasantri === session.name,
  );

  // Tampilkan total poin
  const totalPoin = dataMahasantri ? Number(dataMahasantri.totalPoin) || 0 : 0;

  totalPoinElement.textContent = `${totalPoin} pts`;
});
