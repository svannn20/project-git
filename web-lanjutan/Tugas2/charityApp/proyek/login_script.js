const loginForm = document.getElementById("loginForm");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");

const errorUsername = document.getElementById("usernameError");
const errorPass = document.getElementById("passwordError");
const loginError = document.getElementById("loginError");

try {
  const userLogin = localStorage.getItem("user_login");

  if (userLogin === null) {
    const defaultUser = {
      username: "admin",
      pass: "admin123",
    };

    localStorage.setItem("user_login", JSON.stringify(defaultUser));
  }
} catch (error) {
  console.error("Gagal menginisialisasi data login:", error.message);
}

usernameInput.addEventListener("input", function () {
  errorUsername.textContent = "";
  loginError.textContent = "";
  usernameInput.classList.remove("is-invalid");
});

passwordInput.addEventListener("input", function () {
  errorPass.textContent = "";
  loginError.textContent = "";
  passwordInput.classList.remove("is-invalid");
});

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  errorUsername.textContent = "";
  errorPass.textContent = "";
  loginError.textContent = "";

  usernameInput.classList.remove("is-invalid");
  passwordInput.classList.remove("is-invalid");

  const username = usernameInput.value.trim();
  const password = passwordInput.value;

  try {
    let errors = {};

    if (username === "") {
      errors.username = "Maaf, username wajib diisi";
    }

    if (password === "") {
      errors.password = "Maaf, password wajib diisi";
    }

    const dataLogin = localStorage.getItem("user_login");

    if (dataLogin === null) {
      throw new Error("Data akun tidak ditemukan di localStorage.");
    }

    const user = JSON.parse(dataLogin);

    if (username !== "" && password !== "") {
      if (username !== user.username) {
        errors.username = "Maaf, username salah";
      }

      if (password !== user.pass) {
        errors.password = "Maaf, password salah";
      }
    }

    if (Object.keys(errors).length > 0) {
      let err = new Error("Validasi form gagal");
      err.errors = errors;
      throw err;
    }

    window.location.href = "index.html";
  } catch (error) {
    if (error.errors) {
      if (error.errors.username) {
        errorUsername.textContent = error.errors.username;
        usernameInput.classList.add("is-invalid");
      }

      if (error.errors.password) {
        errorPass.textContent = error.errors.password;
        passwordInput.classList.add("is-invalid");
      }
    } else {
      console.error("Error tak terduga:", error.message);
      loginError.textContent =
        "Terjadi kesalahan saat login. Silakan coba kembali.";
    }
  }
});
