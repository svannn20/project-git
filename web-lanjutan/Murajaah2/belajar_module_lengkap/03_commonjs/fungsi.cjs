// Contoh ketika aku hanya ingin mengekspor satu fungsi.
function sapa(nama) {
  return `Halo, ${nama}!`;
}

// Fungsi ini menjadi isi module yang diekspor.
module.exports = sapa;
