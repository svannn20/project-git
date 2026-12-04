const loginForm = document.getElementById("loginForm");
const usernameInput = document.getElementById("Username");
const passwordInput = document.getElementById("password");
const usernameError = document.getElementById("usernameError");
const passwordError = document.getElementById("passwordError");
const togglePasswordBtn = document.getElementById("toggle-password");

// Fungsionalitas Toggle Show/Hide Password (Tombol Mata)
if (togglePasswordBtn && passwordInput) {
  togglePasswordBtn.addEventListener("click", function () {
    try {
      const type = passwordInput.getAttribute("type") === "password" ? "text" : "password";
      passwordInput.setAttribute("type", type);
      
      const icon = togglePasswordBtn.querySelector("i");
      if (icon) {
        if (type === "text") {
          icon.classList.remove("bi-eye");
          icon.classList.add("bi-eye-slash");
        } else {
          icon.classList.remove("bi-eye-slash");
          icon.classList.add("bi-eye");
        }
      }
    } catch (err) {
      console.error("Gagal mengubah visibilitas password:", err);
    }
  });
}

// Fungsi untuk mereset error pada username ketika mulai diketik
if (usernameInput) {
  usernameInput.addEventListener("input", function () {
    if (usernameInput.value.trim() !== "") {
      usernameInput.classList.remove("is-invalid");
      if (usernameError) usernameError.textContent = "";
    }
  });
}

// Fungsi untuk mereset error pada password ketika mulai diketik
if (passwordInput) {
  passwordInput.addEventListener("input", function () {
    if (passwordInput.value.trim() !== "") {
      passwordInput.classList.remove("is-invalid");
      if (passwordError) passwordError.textContent = "";
    }
  });
}

// Proses Submit Login dengan blok try...catch
if (loginForm) {
  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    try {
      let valid = true;

      // Reset pesan error dan class invalid di awal submit
      if (usernameError) usernameError.textContent = "";
      if (passwordError) passwordError.textContent = "";
      if (usernameInput) usernameInput.classList.remove("is-invalid");
      if (passwordInput) passwordInput.classList.remove("is-invalid");

      const usernameValue = usernameInput ? usernameInput.value.trim() : "";
      const passwordValue = passwordInput ? passwordInput.value.trim() : "";

      // Validasi: Input tidak boleh kosong
      if (usernameValue === "") {
        if (usernameInput) usernameInput.classList.add("is-invalid");
        if (usernameError) usernameError.textContent = "Maaf, Username tidak boleh kosong";
        valid = false;
      }

      if (passwordValue === "") {
        if (passwordInput) passwordInput.classList.add("is-invalid");
        if (passwordError) passwordError.textContent = "Maaf, Password tidak boleh kosong";
        valid = false;
      }

      // Hentikan proses jika ada input yang kosong
      if (!valid) {
        return;
      }

      // Validasi Kredensial Data Manipulasi (Username: admin, Password: admin123)
      if (usernameValue === "admin" && passwordValue === "admin123") {
        Swal.fire({
          icon: 'success',
          title: 'Login Berhasil!',
          text: 'Selamat datang.',
          showConfirmButton: false,
          timer: 1500
        }).then(() => {
          window.location.href = "dashboard.html";
        });
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Login Gagal',
          text: 'Username atau Password yang Anda masukkan salah!'
        });
      }

    } catch (error) {
      console.error("Terjadi kesalahan pada proses login:", error);
      Swal.fire({
        icon: 'error',
        title: 'Terjadi Kesalahan',
        text: 'Gagal memproses login, silakan coba beberapa saat lagi.'
      });
    }
  });
}