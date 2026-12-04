// Ini contoh named export. Kedua nilai bisa diambil berdasarkan namanya.
const dataUser = [
  { id: 1, nama: "Dani", umur: 20 },
  { id: 2, nama: "Rizal", umur: 18 },
  { id: 3, nama: "Rizky", umur: 19 },
];

const keterangan = "Belajar Mandiri";

// Nilai yang diekspor dengan cara ini harus dipanggil memakai nama yang sesuai.
export { dataUser, keterangan };
ddd  