const username = document.getElementById("Username");
const usia = document.getElementById("Usia");
const form = document.getElementById("formDaftar");
const errorUsername = document.getElementById("UsernameError");
const errorUsia = document.getElementById("usiaError");

// fungsi ini digunakan untuk mereset isi filed pada form
// don untuk menambahkan class is-invalid pada field form
function resetForm() {
  // mengkosongkan username
  username.textContent = "";
  usia.textContent = "";

  // menghapus class is-invalid pada form jika tidak terjadi error
  username.classList.remove("is-invalid");
  usia.classList.remove("is-invalid");

  // menghapus pesan error yang ada di tag small
  errorUsername.textContent = "";
}
// selanjutnya handle logika ketika form  nya di submit
form.addEventListener("submit", function (event) {
  //temasuk anonnymus function
  // ini untuk mencegah sifat bawwan dari form, kalau tombol submit
  // diklik akan merefresh halaman
  event.preventDefault();

  // panggil fungsi resrtForm nya
  resetForm();

  // habis itu ngapain?
  // // trim = untuk menghapus space di awal dan akhir menggunakan JS
  const usernameValue = username.value.trim();
  const usiaValue = usia.value;

  // waktunya error handling
  try { 
    // kalo isinya kosong
    // ngapain?
    // !username =  kalau variable usernam value gak ada nilainya
    if (usernameValue === "") {
      // tambahka class is invalid pada id username
      username.classList.add("is-invalid");
      // ngapain lagi?
      // tambahkan keetrangan errornya
      const err = new Error("Maaf, username tidak valid");
      // berikan tanda bagian nama yang error agar pesan error ini muncul disiti
      err.field = "username";
      // lempar pesan agar dapat ditangkap oleh catch
      // dan ditampilkan kedalam tag small
      throw err;
    }
    // tambahkan logika username itu harus lebih dari 4 huruf
    if (usernameValue.length < 4) {
      const err = new Error("Maaf, username kurang dari 4 karakter");
      err.field = "username";
      throw err;
    }
    // inputan usia tidak boleh kosong
    if (usiaValue === "") {
      const err = new Error("Maaf, umur harus diisi");
      err.field = "usia";
      throw err;  
    }
    // kalau usianya dibawah 17tahun
    // ngapain?
  } catch (error) {
    // nampilin pesan error
    if (error.field === "username") {
      // sekarang tag smallnya diisi oleh pesan error
      errorUsername.textContent = error.message;
    }
    if (error.field === "usia") {
      errorUsia.textContent = error.message;
    }
  }
});
