// const keranjangBelanja = [
//   {
//     id: 101,
//     nama: "Sepatu Sneakers",
//     harga: 450000,
//     jumlah: 2,
//     kategori: "Fashion",
//     dipilih: true,
//   },
//   {
//     id: 102,
//     nama: "Tumbler Stainless",
//     harga: 150000,
//     jumlah: 1,
//     kategori: "Lifestyle",
//     dipilih: false,
//   },
//   {
//     id: 103,
//     nama: "Headset Bluetooth",
//     harga: 300000,
//     jumlah: 1,
//     kategori: "Elektronik",
//     dipilih: true,
//   },
//   {
//     id: 104,
//     nama: "Kabel Type-C",
//     harga: 50000,
//     jumlah: 3,
//     kategori: "Elektronik",
//     dipilih: true,
//   },
// ];

// const keranjangtrue = keranjangBelanja.filter(
//   (produk) => produk.dipilih === true,
// );
// console.log(keranjangtrue);

// const ubahdata =  keranjangBelanja.map(produk => produk.nama - jumlah )
// console.log(ubahdata);


// const cariId = 103;
// const Idbelanja = keranjangBelanja.find((produk) => produk.id === cariId);
// console.log(Idbelanja);

 const keranjangBelanja = [
  { id: 101, nama: "Sepatu Sneakers", harga: 450000, jumlah: 2, kategori: "Fashion", dipilih: true },
  { id: 102, nama: "Tumbler Stainless", harga: 150000, jumlah: 1, kategori: "Lifestyle", dipilih: false },
  { id: 103, nama: "Headset Bluetooth", harga: 300000, jumlah: 1, kategori: "Elektronik", dipilih: true },
  { id: 104, nama: "Kabel Type-C", harga: 50000, jumlah: 3, kategori: "Elektronik", dipilih: true }
];

// 1. FILTER: Produk yang dipilih (true)
const keranjangTrue = keranjangBelanja.filter(produk => produk.dipilih);
console.log("1. Produk yang dipilih:", keranjangTrue);

// 2. MAP: Mengubah format string
const ubahData = keranjangBelanja.map(produk => `${produk.nama} - ${produk.jumlah} pcs`);
console.log("2. Format string:", ubahData);
// Output: ["Sepatu Sneakers - 2 pcs", "Tumbler Stainless - 1 pcs", ...]

// 3. FIND: Mencari produk berdasarkan ID 103
const cariId = 103;
const idBelanja = keranjangBelanja.find(produk => produk.id === cariId);
console.log("3. Detail produk ID 103:", idBelanja);

// 4. REDUCE (Bonus/Kelanjutan): Menghitung total harga barang yang dipilih saja
const totalHargaDipilih = keranjangBelanja
  .filter(produk => produk.dipilih) // Saring yang dipilih dulu
  .reduce((total, produk) => total + (produk.harga * produk.jumlah), 0); // Jumlahkan harga * jumlah

console.log("4. Total harga belanjaan yang dicentang:", totalHargaDipilih);
// Output: (450000*2) + (300000*1) + (50000*3) = 900.000 + 300.000 + 150.000 = 1.350.000