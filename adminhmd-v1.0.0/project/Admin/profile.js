"use strict";
// 1. KONFIGURASI STORAGE
const KEY_PROFIL_ADMIN = "eksant_profil_admin";
// 2. DATA PROFIL DEFAULT
const profilDefault = {
  nama: "Administrator",
  email: "admin@example.com",
  bio: "Pengelola sistem EkSant",
  foto: "",
};

// 3. MENGAMBIL DATA PROFIL
function ambilProfilAdmin() {
  try {
    const data = localStorage.getItem(KEY_PROFIL_ADMIN);

    // Jika belum ada data, gunakan profil default.
    if (!data) {
      localStorage.setItem(KEY_PROFIL_ADMIN, JSON.stringify(profilDefault));

      return profilDefault;
    }

    const profil = JSON.parse(data);

    // Memastikan data profil berbentuk objek.
    if (!profil || typeof profil !== "object" || Array.isArray(profil)) {
      throw new Error("Format data profil tidak valid.");
    }

    return {
      ...profilDefault,
      ...profil,
    };
  } catch (error) {
    console.error("Gagal mengambil profil:", error);

    return profilDefault;
  }
}

// 4. MENGAMBIL ELEMEN HTML
const namaProfilTampilan = document.getElementById("namaProfilTampilan");
const formProfilAdmin = document.getElementById("formProfilAdmin");
const emailProfilTampilan = document.getElementById("emailProfilTampilan");
const profileName = document.getElementById("profileName");
const profileEmail = document.getElementById("profileEmail");
const profileBio = document.getElementById("profileBio");

// 5. MENAMPILKAN DATA PROFIL
function tampilkanProfilAdmin() {
  const profil = ambilProfilAdmin();

  // Menampilkan identitas pada kartu profil.
  if (namaProfilTampilan) {
    namaProfilTampilan.textContent = profil.nama;
  }

  if (emailProfilTampilan) {
    emailProfilTampilan.textContent = profil.email;
  }

  // Mengisi formulir dengan data tersimpan.
  if (profileName) {
    profileName.value = profil.nama;
  }

  if (profileEmail) {
    profileEmail.value = profil.email;
  }

  if (profileBio) {
    profileBio.value = profil.bio;
  }
}

// 6. MENYIMPAN PERUBAHAN PROFIL
function simpanProfilAdmin(event) {
  event.preventDefault();

  try {
    // Memeriksa validitas formulir.
    if (!formProfilAdmin.checkValidity()) {
      formProfilAdmin.classList.add("was-validated");
      return;
    }

    // Mengambil data dari input.
    const nama = profileName.value.trim();
    const email = profileEmail.value.trim();
    const bio = profileBio.value.trim();

    // Mengambil data profil sebelumnya.
    const profilLama = ambilProfilAdmin();

    // Membuat objek profil baru.
    const profilBaru = {
      ...profilLama,
      nama,
      email,
      bio,
    };

    // Menyimpan data ke LocalStorage.
    localStorage.setItem(KEY_PROFIL_ADMIN, JSON.stringify(profilBaru));

    // Memperbarui tampilan profil.
    tampilkanProfilAdmin();

    // Menghapus status validasi formulir.
    formProfilAdmin.classList.remove("was-validated");

    // Menampilkan notifikasi berhasil.
    Swal.fire({
      icon: "success",
      title: "Profil Berhasil Diperbarui",
      text: "Perubahan profil Admin berhasil disimpan.",
      confirmButtonText: "Oke",
    });
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Gagal Menyimpan Profil",
      text: error.message,
      confirmButtonText: "Oke",
    });
  }
}

tampilkanProfilAdmin();
formProfilAdmin.addEventListener("submit", simpanProfilAdmin);