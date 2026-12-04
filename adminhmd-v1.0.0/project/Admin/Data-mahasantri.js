"use strict";

// Mengambil elemen HTML
const tabelMahasantri = document.getElementById("tabelMahasantri");
const emptyMahasantri = document.getElementById("emptyMahasantri");
const searchMahasantri = document.getElementById("searchMahasantri");
const modalDetailMahasantri = document.getElementById("modalDetailMahasantri");
const detailIdMahasantri = document.getElementById("detailIdMahasantri");
const detailNamaMahasantri = document.getElementById("detailNamaMahasantri");
const detailJurusanMahasantri = document.getElementById(
  "detailJurusanMahasantri",
);
const detailStatusMahasantri = document.getElementById(
  "detailStatusMahasantri",
);
const detailTanggalMahasantri = document.getElementById(
  "detailTanggalMahasantri",
);
const modalEditMahasantri = document.getElementById("modalEditMahasantri");
const editIdMahasantri = document.getElementById("editIdMahasantri");
const editNamaMahasantri = document.getElementById("editNamaMahasantri");
const editJurusanMahasantri = document.getElementById("editJurusanMahasantri");
const editPeminatanMahasantri = document.getElementById(
  "editPeminatanMahasantri",
);
const editStatusMahasantri = document.getElementById("editStatusMahasantri");
const editTanggalMahasantri = document.getElementById("editTanggalMahasantri");

// Mengambil data Mahasantri
function ambilDataMahasantri() {
  try {
    const data = JSON.parse(
      localStorage.getItem("eksant_daftar_mahasantri") || "[]",
    );

    if (!Array.isArray(data)) {
      throw new Error("Format data Mahasantri tidak valid.");
    }

    return data;
  } catch (error) {
    throw new Error("Gagal mengambil data Mahasantri.");
  }
}

// Mengatur tanggal bergabung seluruh Mahasantri
function aturTanggalBergabung() {
  try {
    const dataMahasantri = ambilDataMahasantri();

    dataMahasantri.forEach((mahasantri) => {
      mahasantri.tanggalBergabung = "2026-08-14";
      mahasantri.status = "Mahasantri Aktif";
    });

    localStorage.setItem(
      "eksant_daftar_mahasantri",
      JSON.stringify(dataMahasantri),
    );
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Gagal Memperbarui Data",
      text: error.message,
    });
  }
}

// Mengatur jurusan dan peminatan Mahasantri
// Mengatur jurusan dan peminatan Mahasantri
function aturJurusanMahasantri() {
  try {
    const dataMahasantri = ambilDataMahasantri();

    // Pengelolaan Sistem dan Jaringan
    const daftarPSJ = [
      "Abdur Rahman Hafiz",
      "Achmad Ramdani",
      "Adit Aufa",
      "Dzulqornain Syaiful Haq",
      "Gibran Farid Afif",
      "Hardi Firmansyah",
      "Hummam Abdul Rosyiid",
      "Ilham Mukharifin Al-Zen",
      "Muhammad Axras Sulaiman",
      "Muhammad Haikal Razzan",
      "Muhammad Rasya Afkhar",
      "Muhammad Ridwan Hidayatullah",
      "Muhammad Rizqi Shalahuddin",
      "Ridho Budiman",
      "Salman Alfarisy",
    ];

    // Pengembangan Perangkat Lunak - Pemrograman Web
    const daftarWeb = [
      "Abdirahman Mustakim",
      "Adwamussyukur",
      "Fadlu Rizal Haula Rosul",
      "Faiq Altafazqiilah",
      "Farras Dahyal Afkar",
      "Farrel Syafiq Aidawan",
      "Fatir Ziada Ramadhan",
      "Mochamad Rafif Saputra",
      "Muhamad Pandan Huza",
      "Muhammad Abyan Ali",
      "Muhammad Dani Hayyatullah",
      "Muhammad Hasan Firmawan",
      "Muhammad Ibrahim Annaqiib",
      "Muhammad Iqbal Abdullah",
      "Muhammad Iqbal Jauhar Multazam",
      "Muhammad Maula Hafizh",
      "Muhammad Zakiyy Nurhidayat",
      "Rasya Rahman",
      "Rizky Ramadhan Al Faruqi",
      "Sulthan Malikussaleh",
    ];

    // Pengembangan Perangkat Lunak - Pemrograman Mobile
    const daftarMobile = [
      "Aby Zein Ahmad Al-Ghazy",
      "Adli Fathi Rayhan",
      "Falaq Ibadur Rahman",
      "Hamid Hasbullah",
      "Ibnu Azka Hilal Arsyad",
      "Igor Rayhan Zufri",
      "Kurniawan",
      "M. Fathir Rizki",
      "Maulana Firzaki Ichwan",
      "Muhammad Al Ayyubi Zami Ramadhan",
      "Muhammad Al Fazari",
      "Muhammad Alfatih Rianta",
      "Muhammad Syafa'at Alfarij",
      "Sabiq",
      "Salman Al Farisy",
    ];

    // Normalisasi nama
    const normalisasiNama = (nama) => {
      return nama.trim().replace(/\s+/g, " ").toLowerCase();
    };

    const daftarPSJNormal = daftarPSJ.map(normalisasiNama);
    const daftarWebNormal = daftarWeb.map(normalisasiNama);
    const daftarMobileNormal = daftarMobile.map(normalisasiNama);

    // Menghitung jumlah data setiap kelompok
    let jumlahPSJ = 0;
    let jumlahWeb = 0;
    let jumlahMobile = 0;
    let namaTidakDitemukan = [];

    // Mengelompokkan jurusan dan peminatan
    dataMahasantri.forEach((mahasantri) => {
      if (mahasantri.jurusan) return;
      const nama = normalisasiNama(mahasantri.nama);

      if (daftarPSJNormal.includes(nama)) {
        mahasantri.jurusan = "Pengelolaan Sistem dan Jaringan";
        mahasantri.peminatan = "-";
        jumlahPSJ++;
      } else if (daftarWebNormal.includes(nama)) {
        mahasantri.jurusan = "Pengembangan Perangkat Lunak";
        mahasantri.peminatan = "Pemrograman Web";
        jumlahWeb++;
      } else if (daftarMobileNormal.includes(nama)) {
        mahasantri.jurusan = "Pengembangan Perangkat Lunak";
        mahasantri.peminatan = "Pemrograman Mobile";
        jumlahMobile++;
      } else {
        namaTidakDitemukan.push(mahasantri.nama);
      }
    });

    // Simpan perubahan ke LocalStorage
    localStorage.setItem(
      "eksant_daftar_mahasantri",
      JSON.stringify(dataMahasantri),
    );

    // Tampilkan hasil pengelompokan
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Gagal Mengatur Jurusan",
      text: error.message,
    });
  }
}

// Mengatur pilihan peminatan berdasarkan jurusan
function aturPilihanPeminatan(peminatanTerpilih = "") {
  try {
    const jurusan = editJurusanMahasantri.value;

    // Kosongkan pilihan sebelumnya
    editPeminatanMahasantri.innerHTML = "";

    // Jika memilih PSJ
    if (jurusan === "Pengelolaan Sistem dan Jaringan") {
      const pilihan = document.createElement("option");

      pilihan.value = "-";
      pilihan.textContent = "Tidak ada peminatan";

      editPeminatanMahasantri.appendChild(pilihan);
      editPeminatanMahasantri.value = "-";
      editPeminatanMahasantri.disabled = true;

      return;
    }

    // Jika memilih PPL
    if (jurusan === "Pengembangan Perangkat Lunak") {
      editPeminatanMahasantri.disabled = false;

      const pilihanAwal = document.createElement("option");
      pilihanAwal.value = "";
      pilihanAwal.textContent = "Pilih Peminatan";

      const pilihanWeb = document.createElement("option");
      pilihanWeb.value = "Pemrograman Web";
      pilihanWeb.textContent = "Pemrograman Web";

      const pilihanMobile = document.createElement("option");
      pilihanMobile.value = "Pemrograman Mobile";
      pilihanMobile.textContent = "Pemrograman Mobile";

      editPeminatanMahasantri.append(pilihanAwal, pilihanWeb, pilihanMobile);

      editPeminatanMahasantri.value = peminatanTerpilih;

      return;
    }

    // Jika belum memilih jurusan
    const pilihanAwal = document.createElement("option");
    pilihanAwal.value = "";
    pilihanAwal.textContent = "Pilih Peminatan";

    editPeminatanMahasantri.appendChild(pilihanAwal);
    editPeminatanMahasantri.disabled = true;
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Gagal Mengatur Peminatan",
      text: error.message,
    });
  }
}

// Membuka modal Edit Mahasantri
function bukaModalEditMahasantri(id) {
  try {
    const dataMahasantri = ambilDataMahasantri();

    const mahasantriDipilih = dataMahasantri.find(
      (mahasantri) => String(mahasantri.id) === String(id),
    );

    if (!mahasantriDipilih) {
      throw new Error("Data Mahasantri tidak ditemukan.");
    }

    // Mengisi identitas Mahasantri
    editIdMahasantri.value = mahasantriDipilih.id;
    editNamaMahasantri.value = mahasantriDipilih.nama;

    // Mengisi jurusan
    editJurusanMahasantri.value = mahasantriDipilih.jurusan || "";

    // Mengatur sekaligus mengisi peminatan
    aturPilihanPeminatan(mahasantriDipilih.peminatan || "");

    // Mengisi status dan tanggal
    editStatusMahasantri.value = mahasantriDipilih.status || "Mahasantri Aktif";
    editTanggalMahasantri.value = mahasantriDipilih.tanggalBergabung || "";

    // Membuka modal
    const modal = bootstrap.Modal.getOrCreateInstance(modalEditMahasantri);
    modal.show();
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Gagal Membuka Edit",
      text: error.message,
    });
  }
}

// Menyimpan perubahan data Mahasantri
function simpanPerubahanMahasantri(event) {
  event.preventDefault();

  try {
    const id = editIdMahasantri.value;
    const nama = editNamaMahasantri.value.trim();
    const jurusan = editJurusanMahasantri.value;
    const peminatan = editPeminatanMahasantri.value;
    const status = editStatusMahasantri.value;
    const tanggal = editTanggalMahasantri.value;

    // Validasi input
    if (!nama || !jurusan || !status || !tanggal) {
      throw new Error("Pastikan seluruh data wajib sudah diisi.");
    }

    // Validasi peminatan
    if (
      jurusan === "Pengembangan Perangkat Lunak" &&
      !["Pemrograman Web", "Pemrograman Mobile"].includes(peminatan)
    ) {
      throw new Error("Silakan pilih peminatan terlebih dahulu.");
    }

    // Menentukan peminatan berdasarkan jurusan
    const peminatanFinal =
      jurusan === "Pengelolaan Sistem dan Jaringan" ? "-" : peminatan;

    // Mengambil data terbaru
    const dataMahasantri = ambilDataMahasantri();

    // Mencari Mahasantri berdasarkan ID
    const indexMahasantri = dataMahasantri.findIndex(
      (mahasantri) => String(mahasantri.id) === String(id),
    );

    if (indexMahasantri === -1) {
      throw new Error("Data Mahasantri tidak ditemukan.");
    }

    // Memperbarui data
    dataMahasantri[indexMahasantri] = {
      ...dataMahasantri[indexMahasantri],
      jurusan: jurusan,
      peminatan: peminatanFinal,
      status: status,
      tanggalBergabung: tanggal,
    };

    // Menyimpan ke LocalStorage
    localStorage.setItem(
      "eksant_daftar_mahasantri",
      JSON.stringify(dataMahasantri),
    );

    // Menutup modal
    const modal = bootstrap.Modal.getInstance(modalEditMahasantri);

    if (modal) {
      modal.hide();
    }

    // Memperbarui tabel
    if (searchMahasantri.value.trim()) {
      cariMahasantri();
    } else {
      tampilkanDataMahasantri();
    }

    // Notifikasi berhasil
    Swal.fire({
      icon: "success",
      title: "Berhasil!",
      text: "Data Mahasantri berhasil diperbarui.",
      confirmButtonColor: "#c65a00",
    });
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Gagal Menyimpan Data",
      text: error.message,
    });
  }
}

// Menampilkan data Mahasantri ke tabel
function tampilkanDataMahasantri(dataMahasantri = ambilDataMahasantri()) {
  try {
    // Kosongkan tabel sebelum menampilkan data
    tabelMahasantri.innerHTML = "";

    // Jika belum ada data
    if (dataMahasantri.length === 0) {
      emptyMahasantri.style.display = "block";
      return;
    }

    // Sembunyikan pesan data kosong
    emptyMahasantri.style.display = "none";

    // Tampilkan setiap Mahasantri
    dataMahasantri.forEach((mahasantri, index) => {
      const baris = document.createElement("tr");

      // Nomor
      const kolomNomor = document.createElement("td");
      kolomNomor.textContent = index + 1;

      // Nama
      const kolomNama = document.createElement("td");
      kolomNama.textContent = mahasantri.nama;

      // Jurusan
      const kolomJurusan = document.createElement("td");
      kolomJurusan.textContent = mahasantri.jurusan || "Belum diatur";
      // Peminatan
      const kolomPeminatan = document.createElement("td");
      kolomPeminatan.textContent = mahasantri.peminatan || "-";

      // Status
      const kolomStatus = document.createElement("td");
      const badgeStatus = document.createElement("span");

      // Menyesuaikan warna badge berdasarkan status
      if (mahasantri.status === "Mahasantri Aktif") {
        badgeStatus.className = "badge bg-success";
      } else if (mahasantri.status === "Mahasantri Nonaktif") {
        badgeStatus.className = "badge bg-secondary";
      } else {
        badgeStatus.className = "badge bg-warning text-dark";
      }
      badgeStatus.textContent = mahasantri.status || "Belum diatur";

      kolomStatus.appendChild(badgeStatus);

      // Tanggal bergabung
      const kolomTanggal = document.createElement("td");

      if (mahasantri.tanggalBergabung) {
        kolomTanggal.textContent = new Date(
          mahasantri.tanggalBergabung + "T00:00:00",
        ).toLocaleDateString("id-ID");
      } else {
        kolomTanggal.textContent = "Belum diatur";
      }

      // Aksi
      const kolomAksi = document.createElement("td");
      // Tombol Detail
      const tombolDetail = document.createElement("button");
      tombolDetail.type = "button";
      tombolDetail.className =
        "btn btn-sm btn-outline-primary btn-detail-mahasantri me-1";
      tombolDetail.innerHTML = '<i class="bi bi-eye"></i>';
      tombolDetail.dataset.id = mahasantri.id;
      tombolDetail.title = "Lihat Detail";

      // Tombol Edit
      const tombolEdit = document.createElement("button");
      tombolEdit.type = "button";
      tombolEdit.className =
        "btn btn-sm btn-outline-warning btn-edit-mahasantri";
      tombolEdit.innerHTML = '<i class="bi bi-pencil-square"></i>';
      tombolEdit.dataset.id = mahasantri.id;
      tombolEdit.title = "Edit Data";

      kolomAksi.append(tombolDetail, tombolEdit);

      // Gabungkan seluruh kolom
      baris.append(
        kolomNomor,
        kolomNama,
        kolomJurusan,
        kolomPeminatan,
        kolomStatus,
        kolomTanggal,
        kolomAksi,
      );

      tabelMahasantri.appendChild(baris);
    });
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Gagal Memuat Data",
      text: error.message,
    });
  }
}

// Mencari data Mahasantri
function cariMahasantri() {
  try {
    const kataKunci = searchMahasantri.value.toLowerCase().trim();

    const semuaMahasantri = ambilDataMahasantri();

    const hasilPencarian = semuaMahasantri.filter((mahasantri) => {
      const nama = mahasantri.nama.toLowerCase();
      const jurusan = (mahasantri.jurusan || "").toLowerCase();
      const status = (mahasantri.status || "").toLowerCase();

      return (
        nama.includes(kataKunci) ||
        jurusan.includes(kataKunci) ||
        status.includes(kataKunci)
      );
    });

    tampilkanDataMahasantri(hasilPencarian);
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Pencarian Gagal",
      text: error.message,
    });
  }
}

// Menampilkan detail Mahasantri
function tampilkanDetailMahasantri(id) {
  try {
    const dataMahasantri = ambilDataMahasantri();

    const mahasantriDipilih = dataMahasantri.find(
      (mahasantri) => mahasantri.id === id,
    );

    if (!mahasantriDipilih) {
      throw new Error("Data Mahasantri tidak ditemukan.");
    }

    detailIdMahasantri.textContent = mahasantriDipilih.id;
    detailNamaMahasantri.textContent = mahasantriDipilih.nama;
    detailJurusanMahasantri.textContent =
      mahasantriDipilih.jurusan || "Belum diatur";

    detailStatusMahasantri.textContent =
      mahasantriDipilih.status || "Belum diatur";

    detailTanggalMahasantri.textContent = mahasantriDipilih.tanggalBergabung
      ? new Date(
          mahasantriDipilih.tanggalBergabung + "T00:00:00",
        ).toLocaleDateString("id-ID")
      : "Belum diatur";

    const modal = bootstrap.Modal.getOrCreateInstance(modalDetailMahasantri);

    modal.show();
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Gagal Menampilkan Detail",
      text: error.message,
    });
  }
}

aturJurusanMahasantri();
searchMahasantri.addEventListener("input", cariMahasantri);
tampilkanDataMahasantri();
// Event klik tombol Detail
// Event klik tombol Detail dan Edit
tabelMahasantri.addEventListener("click", (event) => {
  const tombolDetail = event.target.closest(".btn-detail-mahasantri");
  const tombolEdit = event.target.closest(".btn-edit-mahasantri");

  if (tombolDetail) {
    tampilkanDetailMahasantri(tombolDetail.dataset.id);
  }

  if (tombolEdit) {
    // Akan kita hubungkan dengan fungsi edit pada tahap berikutnya.
    bukaModalEditMahasantri(tombolEdit.dataset.id);
  }
});

editJurusanMahasantri.addEventListener("change", () => {
  aturPilihanPeminatan();
});

const formEditMahasantri = document.getElementById("formEditMahasantri");

formEditMahasantri.addEventListener("submit", simpanPerubahanMahasantri);
