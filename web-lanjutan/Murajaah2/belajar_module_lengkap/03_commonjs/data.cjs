// Data yang ingin aku gunakan dari file lain.
const dataMahasiswa = [
  { id: 1, nama: "Dani", nilai: 90 },
  { id: 2, nama: "Rizal", nilai: 85 },
  { id: 3, nama: "Rizky", nilai: 78 },
];

const keterangan = "Data mahasiswa";

// module.exports mengirim object yang berisi dua nilai ini.
module.exports = {
  dataMahasiswa,
  keterangan,
};
