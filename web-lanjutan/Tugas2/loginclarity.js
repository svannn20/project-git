const username = document.getElementById("Username");
const password = document.getElementById("Password");
const form = document.getElementById("formLogin")
const errorUsername = document.getElementById("UsernameError");
const errorPassword = document.getElementById("PasswordError");
const Loginbtn = document.getElementById("loginBtn")
const alertSukses = document.getElementById("alertSukses");



function resetForm(){
username.classList.remove("is-invalid");
password.classList.remove("is-invalid");

errorUsername.textContent = "";
errorPassword.textContent = "";
}

form.addEventListener("submit", function (event) {
    event.preventDefault();
    resetForm()

const usernameValue = username.value.trim();
const passwordValue = password.value;



try {
    

    if (usernameValue === "" && passwordValue === "") {
        username.classList.add("is-invalid");
        password.classList.add("is-invalid");
        const err = new Error();
        err.type = "bothwrong";
        throw err;
    }

    if (usernameValue !== "admin") {
  username.classList.add("is-invalid");

  const err = new Error("Maaf, Username anda salah");
  err.field = "username";
  throw err;
   
}

if (passwordValue !== "admin123") {
  password.classList.add("is-invalid");

  const err = new Error("Maaf, Password anda salah");
  err.field = "password";
  throw err;

}

    
} catch (error) {
    
    if (error.type === "bothwrong") {
        errorUsername.textContent = "maaf, Kolom username tidak boleh kosong";
        errorPassword.textContent = "maaf, Kolom password tidak boleh kosong";
    }
    else if (error.field === "username") {
      errorUsername.textContent = error.message;
    }
    else if (error.field === "password") {
      errorPassword.textContent = error.message;
    }
}


if(usernameValue == "admin" && passwordValue == "admin123") {
    setTimeout(function(){
        alertSukses.classList.remove("d-none");
        window.location.href="Transaksi.html"
    },2000)
}
})



