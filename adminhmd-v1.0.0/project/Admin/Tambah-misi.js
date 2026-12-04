const namaMisi = document.getElementById("namaMisi");
const deskripsiMisi = document.getElementById("deskripsiMisi");
const poinMisi = document.getElementById("poinMisi");
const waktuMulai = document.getElementById("waktuMulai");
const waktuBerakhir = document.getElementById("waktuBerakhir");
const kategoriMisi = document.getElementById("kategoriMisi");
const statusMisi = document.getElementById("statusMisi");
const btnSimpanMisi = document.getElementById("btnSimpanMisi");
const formTambahMisi = document.getElementById("formTambahMisi");
const previewNama = document.getElementById("previewNama");
const previewDeskripsi = document.getElementById("previewDeskripsi");
const previewPoints = document.getElementById("previewPoints");
const previewWaktu = document.getElementById("previewWaktu");
const previewKategori = document.getElementById("previewKategori");
const previewStatus = document.getElementById("previewStatus");

let daftarMisi = JSON.parse(localStorage.getItem("daftarmisi")) || [];

function buatObjectMisi() {
  const misiBaru = {
    id: Date.now(),
    nama: namaMisi.value.trim(),
    deskripsi: deskripsiMisi.value.trim(),
    poin: Number(poinMisi.value),
    waktuMulai: waktuMulai.value,
    waktuBerakhir: waktuBerakhir.value,
    kategori: kategoriMisi.value,
    status: statusMisi.value,
  };

  return misiBaru;
}

function simpanMisi() {
  localStorage.setItem("daftarmisi", JSON.stringify(daftarMisi));
}

function cekMisiDuplikat() {
  const nama = namaMisi.value.trim().toLowerCase();
  const mulai = waktuMulai.value;
  const berakhir = waktuBerakhir.value;

  return daftarMisi.some((misi) => {
    return (
      misi.nama.trim().toLowerCase() === nama &&
      misi.waktuMulai === mulai &&
      misi.waktuBerakhir === berakhir
    );
  });
}

function tampilkanError(input, pesan) {
  input.classList.add("is-invalid");

  const pembungkus = input.closest(".mb-3, .col-md-6, .col-md-3");
  const feedback = pembungkus?.querySelector(".invalid-feedback");

  if (feedback) {
    feedback.textContent = pesan;
  }
}

function validasiMisi() {
  let valid = true;

  semuaInput.forEach((input) => {
    input.classList.remove("is-invalid");
  });

  if (namaMisi.value.trim() === "") {
    tampilkanError(namaMisi, "Maaf, nama misi wajib diisi!");
    valid = false;
  } else if (namaMisi.value.trim().length <= 3) {
    tampilkanError(namaMisi, "Maaf, nama misi harus lebih dari 3 karakter!");
    valid = false;
  }

  const deskripsi = deskripsiMisi.value.trim();
  const jumlahKata = deskripsi.split(/\s+/).filter(Boolean).length;

  if (deskripsi === "") {
    tampilkanError(deskripsiMisi, "Maaf, deskripsi misi wajib diisi!");
    valid = false;
  } else if (deskripsi.length < 8 || jumlahKata < 2) {
    tampilkanError(
      deskripsiMisi,
      "Maaf, deskripsi minimal 8 karakter dan terdiri dari 2 kata!",
    );
    valid = false;
  }

  const poin = Number(poinMisi.value);

  if (poinMisi.value.trim() === "") {
    tampilkanError(poinMisi, "Maaf, jumlah poin wajib diisi!");
    valid = false;
  } else if (!Number.isInteger(poin) || poin <= 0) {
    tampilkanError(
      poinMisi,
      "Maaf, poin harus berupa bilangan bulat lebih dari 0!",
    );
    valid = false;
  }

  if (waktuMulai.value === "") {
    tampilkanError(waktuMulai, "Maaf, waktu mulai wajib diisi!");
    valid = false;
  }

  if (waktuBerakhir.value === "") {
    tampilkanError(waktuBerakhir, "Maaf, waktu berakhir wajib diisi!");
    valid = false;
  }

  if (kategoriMisi.value === "") {
    tampilkanError(
      kategoriMisi,
      "Maaf, silahkan pilih kategori misi terlebih dahulu!",
    );
    valid = false;
  }

  if (
    namaMisi.value.trim() !== "" &&
    waktuMulai.value !== "" &&
    waktuBerakhir.value !== "" &&
    cekMisiDuplikat()
  ) {
    tampilkanError(
      namaMisi,
      "Maaf, misi dengan nama dan jadwal tersebut sudah tersedia!",
    );

    valid = false;
  }

  return valid;
}

let formSudahDiperiksa = false;

const semuaInput = [
  namaMisi,
  deskripsiMisi,
  poinMisi,
  waktuMulai,
  waktuBerakhir,
  kategoriMisi,
];

semuaInput.forEach((input) => {
  input.addEventListener("input", function () {
    if (formSudahDiperiksa) {
      validasiMisi();
    }
  });

  input.addEventListener("change", function () {
    if (formSudahDiperiksa) {
      validasiMisi();
    }
  });
});

formTambahMisi.addEventListener("submit", function (event) {
  event.preventDefault();

  formSudahDiperiksa = true;

  if (!validasiMisi()) {
    return;
  }

  const misiBaru = buatObjectMisi();
  daftarMisi.push(misiBaru);
  simpanMisi();

  Swal.fire({
    icon: "success",
    title: "Misi berhasil ditambahkan!",
    showConfirmButton: false,
    timer: 3000,
  });

  formTambahMisi.reset();

  formSudahDiperiksa = false;

  semuaInput.forEach((input) => {
    input.classList.remove("is-invalid");
  });

  updatePratinjau();
});

function updatePratinjau() {
  previewNama.textContent =
    namaMisi.value.trim() || "Nama misi akan tampil di sini";
  previewDeskripsi.textContent =
    deskripsiMisi.value.trim() ||
    "Deskripsi misi akan ditampilkan sebagai panduan bagi mahasantri.";
  previewPoints.textContent = poinMisi.value
    ? `${poinMisi.value} Poin`
    : "— Poin";
  if (waktuMulai.value && waktuBerakhir.value) {
    previewWaktu.textContent = `${waktuMulai.value} - ${waktuBerakhir.value}`;
  } else {
    previewWaktu.textContent = "Belum ditentukan";
  }
  previewKategori.textContent = kategoriMisi.value || "—";

  const statusAktif = statusMisi.value === "Aktif";
  previewStatus.textContent = statusAktif ? "Misi Aktif" : "Misi Nonaktif";
  previewStatus.className = statusAktif
    ? "badge bg-success-subtle text-success mb-2"
    : "badge bg-danger-subtle text-secondary mb-2";
}

namaMisi.addEventListener("input", updatePratinjau);
deskripsiMisi.addEventListener("input", updatePratinjau);
poinMisi.addEventListener("input", updatePratinjau);
waktuMulai.addEventListener("input", updatePratinjau);
waktuBerakhir.addEventListener("input", updatePratinjau);
kategoriMisi.addEventListener("change", updatePratinjau);
statusMisi.addEventListener("change", updatePratinjau);

formTambahMisi.reset();
updatePratinjau();
