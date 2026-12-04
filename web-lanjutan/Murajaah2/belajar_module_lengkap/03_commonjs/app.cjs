// require() mengambil nilai yang sudah diekspor dari data.cjs.
const data = require("./data.cjs");

console.log(data.dataMahasiswa);
console.log(data.keterangan);

// Aku bisa mengolah array yang sudah diambil seperti array biasa.
const mahasiswaDicari = data.dataMahasiswa.find(
  (mahasiswa) => mahasiswa.nama === "Rizal"
);

console.log("Hasil pencarian:", mahasiswaDicari);
