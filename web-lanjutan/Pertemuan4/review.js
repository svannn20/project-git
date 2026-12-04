// REVIEW ARRAY
const angka = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// FIND
// akan mengambalikan 1 nilai saja jika kondisi terpenuhi 
const findAngka =  angka.find((item)=> item % 2 === 0)
console.log("Hasil dan Find :", findAngka);

// Bisa 0, 1, atau banyak elemen, padahal menggunakan fungsi yang sama
const filterAngka = angka.filter((item)=> item % 2 === 0)
console.log("Hasil dan Filter :", filterAngka);

// REVIEW ARRAY OBJECT 
const peserta = [
    {nama: "Adi", alamat: "Gg Mangga", skor: 90},
    {nama: "Makronah", alamat: "Gg manggis", skor: 80},
    {nama: "Juminten", alamat: "Gg Apel", skor: 70},
    {nama: "Jamal", alamat: "Gg Mangga", skor: 50},
]

const findPeserta = peserta.find((item)=> item.skor < 60)
console.log("find Peserta :", findPeserta);

const filterPeserta = peserta.filter((item)=> item.alamat === "Gg Mangga")
console.log("Filter Peserta :",filterPeserta);

// akan menciptakan aray baru khusus utk key score 
// tanpa merubah array yang lama 
const mapPeserta = peserta.map((data)=> data.skor)
console.log("Map Pesarta :", mapPeserta);

// untuk menjumlahkan nilai yang ada pada key skor
// sintaks reduce
// reduce ((veriable_total,nilai_saat_ini)=> variable_total + nilai_saat_ini, nilai awal)
const reducePerserta = peserta.reduce((total, data)=> total + data.skor, 0)
console.log(reducePerserta);


const avg = reducePerserta / peserta.length
console.log("Rata-rata skor :", avg.toFixed(2)); //toFixed untuk menambahkan atau menghilangkan angka setelah koma 

// const a = "10"
// const pa = parseInt (a)
// console.log(typeof a);
// console.log(typeof pa);


