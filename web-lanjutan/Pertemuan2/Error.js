// mengenal macam macam error
// didalam JS pasti menemukan:  sintaks error, tipe data error dll

// misal ada program yang dia tidak menerapkan try catch
// console.log(x);
// const a = 10;
// console.log(a);

try {
  // isi kode yang akan kemungkinan bermasalah
  console.log(x);

  //   case untuk melempar pesan error
  throw new Error("Maaf, variable tidak di temukan");
} catch (error) {
  // untuk menampilkan error jika blok try bermasalah

  //   menangkap pesan error
  console.log(error.message);
} finally {
  console.log("program selesai(kode finally)");
}
