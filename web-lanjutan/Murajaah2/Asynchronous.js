// // console.log("Satu: Mulai");

// // setTimeout(() => {
// //   console.log("Dua: Ini muncul setelah 2 detik (Asynchronous)");
// // }, 2000);

// // console.log("Tiga: Selesai (Duluan muncul daripada nomor dua!)");

// Membuat Promise
const janjiBeliBuku = new Promise((resolve, reject) => {
  let stokTersedia = false; // Coba ganti jadi false untuk melihat kondisi gagal
  
  setTimeout(() => {
    if (stokTersedia) {
      resolve("Buku berhasil dibeli! 🎉");
    } else {
      reject("Maaf, stok buku habis! ❌");
    }
  }, 1500);
});

// Menangkap hasil Promise menggunakan .then() dan .catch()
janjiBeliBuku
  .then(hasil => console.log(hasil))      // Dijalankan jika resolve
  .catch(error => console.log(error));    // Dijalankan jika reject

// fungsi Async
async function prosesPemesanan() {
    try {
        console.log("memproses pesanan...");
        // menunggu hasil dari promise (misal butuh waktu)
        const hasil = await janjiBeliBuku
        console.log(hasil);
    } catch(error) {
        console.log("Terjadi kesalahan:", error);
        
    }
}
    prosesPemesanan()
    