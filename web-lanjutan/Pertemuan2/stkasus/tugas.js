const username = document.getElementById("Username");
const password = document.getElementById("Password");
const form = document.getElementById("formLogin")
const errorUsername = document.getElementById("UsernameError");
const errorPassword = document.getElementById("PasswordError");
const Loginbtn = document.getElementById("loginBtn")
const alertSukses = document.getElementById("alertSukses");

function cekInput () {
    if (
        username.value.trim() === "" ||
        password.value.trim() === ""
    ) {
        Loginbtn.disabled = true
    }else {
        Loginbtn.disabled = false
    }
    
}
username.addEventListener("input", cekInput)
password.addEventListener("input", cekInput)

cekInput()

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
    
   if (usernameValue !== "admin" && passwordValue !== "admin123") {
        username.classList.add("is-invalid");
        password.classList.add("is-invalid");
        const err = new Error();
        err.type = "bothWrong";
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
    if (error.type === "bothWrong") {
        errorUsername.textContent = "maaf, username tidak terdaftar";
        errorPassword.textContent = "maaf, password yang anda masukan salah";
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
        window.location.href="wayground.html"
    },2000)
}
})



