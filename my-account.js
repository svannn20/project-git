
const PROFILE_KEY = "taskflow_profile";

const defaultProfile = {
    name: "User TaskFlow",
    username: "username",
    email: "user@email.com",
    photo: "",
    joined: new Date().toLocaleDateString("id-ID")
};

let profile;

try {
    profile = JSON.parse(localStorage.getItem(PROFILE_KEY)) || defaultProfile;
} catch (error) {
    profile = defaultProfile;
}

const editButton = document.getElementById("edit-button");
const editCard = document.getElementById("edit-card");
const profileForm = document.getElementById("profile-form");
const cancelButton = document.getElementById("cancel-button");

// MENAMPILKAN PROFIL

function displayProfile() {

    document.getElementById("display-name").textContent = profile.name;

    document.getElementById("display-username").textContent =
        "@" + profile.username;

    document.getElementById("info-name").textContent = profile.name;
    document.getElementById("info-username").textContent = profile.username;
    document.getElementById("info-email").textContent = profile.email;
    document.getElementById("info-joined").textContent = profile.joined;

    const avatar = document.getElementById("profile-avatar");
    const topAvatar = document.getElementById("top-avatar");

    if (profile.photo) {

        const img = document.createElement("img");
        img.src = profile.photo;
        img.alt = "Foto profil";

        avatar.replaceChildren(img);

        const topImg = document.createElement("img");
        topImg.src = profile.photo;
        topImg.alt = "Foto profil";

        topAvatar.replaceChildren(topImg);

    } else {

        const initial = profile.name.charAt(0).toUpperCase();

        avatar.textContent = initial;
        topAvatar.textContent = initial;

    }
}

// MEMBUKA FORM EDIT

editButton.addEventListener("click", function() {

    document.getElementById("input-name").value = profile.name;
    document.getElementById("input-username").value = profile.username;
    document.getElementById("input-email").value = profile.email;

    document.getElementById("input-photo").value = "";

    editCard.classList.remove("hidden");

});

// MEMBATALKAN EDIT

cancelButton.addEventListener("click", function() {

    editCard.classList.add("hidden");

});

// MENYIMPAN PERUBAHAN

profileForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("input-name").value.trim();
    const username = document.getElementById("input-username").value.trim();
    const email = document.getElementById("input-email").value.trim();

    if (!name || !username || !email) {
        alert("Semua informasi wajib diisi!");
        return;
    }

    profile.name = name;
    profile.username = username;
    profile.email = email;

    const file = document.getElementById("input-photo").files[0];

    function saveProfile() {

        localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));

        displayProfile();

        editCard.classList.add("hidden");

        alert("Profil berhasil diperbarui!");

    }

    if (file) {

        if (!file.type.startsWith("image/")) {
            alert("File harus berupa gambar!");
            return;
        }

        if (file.size > 2 * 1024 * 1024) {
            alert("Ukuran foto maksimal 2 MB!");
            return;
        }

        const reader = new FileReader();

        reader.onload = function() {
            profile.photo = reader.result;
            saveProfile();
        };

        reader.onerror = function() {
            alert("Gagal membaca foto profil!");
        };

        reader.readAsDataURL(file);

    } else {

        saveProfile();

    }

});

// DARK MODE

const themeToggle = document.getElementById("theme-toggle");

function applyTheme(theme) {

    document.body.classList.toggle("dark", theme === "dark");

    themeToggle.textContent = theme === "dark" ? "☀️" : "🌙";

}

applyTheme(localStorage.getItem("theme") || "light");

themeToggle.addEventListener("click", function() {

    const newTheme = document.body.classList.contains("dark")
        ? "light"
        : "dark";

    localStorage.setItem("theme", newTheme);

    applyTheme(newTheme);

});

// INITIALIZE

displayProfile();
