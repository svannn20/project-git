const formTambahReward = document.getElementById("formTambahReward");
const namaReward = document.getElementById("namaReward");
const deskripsiReward = document.getElementById("deskripsiReward");
const poinReward = document.getElementById("poinReward");
const stokReward = document.getElementById("stokReward");
const kategoriReward = document.getElementById("kategoriReward");
const statusReward = document.getElementById("statusReward");
const gambarReward = document.getElementById("gambarReward");
const btnSimpanReward = document.getElementById("btnSimpanReward");
const previewStatus = document.getElementById("previewStatus");
const previewNama = document.getElementById("previewNama");
const previewDeskripsi = document.getElementById("previewDeskripsi");
const previewPoin = document.getElementById("previewPoin");
const previewStok = document.getElementById("previewStok");
const previewKategori = document.getElementById("previewKategori");
const previewGambar = document.getElementById("previewGambar");
const previewIcon = document.getElementById("previewIcon");

let daftarReward = JSON.parse(localStorage.getItem("daftarReward")) || [];

let formSudahDiperiksa = false;

function buatObjectReward() {
  const rewardBaru = {
    id: Date.now(),
    nama: namaReward.value.trim(),
    deskripsi: deskripsiReward.value.trim(),
    poin: Number(poinReward.value),
    stok: Number(stokReward.value),
    kategori: kategoriReward.value,
    status: statusReward.value,
    gambar: "",
  };
  return rewardBaru;
}

function updatePreviewReward() {
  previewNama.textContent =
    namaReward.value.trim() || "Nama reward akan tampil di sini";
  previewDeskripsi.textContent =
    deskripsiReward.value.trim() ||
    "Deskripsi singkat reward akan ditampilkan di bagian ini.";
  previewPoin.textContent = poinReward.value.trim()
    ? `${poinReward.value} Poin`
    : "— Poin";

  previewStok.textContent = stokReward.value.trim() || "—";
  previewKategori.textContent = kategoriReward.value || "—";
  previewStatus.textContent = statusReward.value || "Pilih status";
  previewStatus.classList.remove(
    "bg-success-subtle",
    "text-success",
    "bg-danger-subtle",
    "text-danger",
    "bg-secondary-subtle",
    "text-secondary",
  );

  if (statusReward.value === "Tersedia") {
    previewStatus.classList.add("bg-success-subtle", "text-success");
  } else if (statusReward.value === "Habis") {
    previewStatus.classList.add("bg-danger-subtle", "text-danger");
  } else if (statusReward.value === "Nonaktif") {
    previewStatus.classList.add("bg-secondary-subtle", "text-secondary");
  }
}

function updatePreviewGambar() {
  const fileGambar = gambarReward.files[0];

  if (!fileGambar) {
    previewGambar.src = "";
    previewGambar.classList.add("d-none");
    previewIcon.classList.remove("d-none");
    return;
  }

  const urlGambar = URL.createObjectURL(fileGambar);

  previewGambar.src = urlGambar;
  previewGambar.classList.remove("d-none");
  previewIcon.classList.add("d-none");
}

namaReward.addEventListener("input", updatePreviewReward);
deskripsiReward.addEventListener("input", updatePreviewReward);
poinReward.addEventListener("input", updatePreviewReward);
stokReward.addEventListener("input", updatePreviewReward);
kategoriReward.addEventListener("change", updatePreviewReward);
statusReward.addEventListener("change", updatePreviewReward);
gambarReward.addEventListener("change", updatePreviewGambar);

function validasiNamaReward() {
  const nama = namaReward.value.trim();

  if (nama === "") {
    tampilkanError(namaReward, "Maaf, nama reward wajib diisi.");
    return false;
  }

  if (nama.length <= 3) {
    tampilkanError(
      namaReward,
      "Maaf, nama reward harus lebih dari 3 karakter.",
    );
    return false;
  }

  hapusError(namaReward);
  return true;
}

function validasiDeskripsiReward() {
  const deskripsi = deskripsiReward.value.trim();

  if (deskripsi === "") {
    tampilkanError(deskripsiReward, "Maaf, deskripsi reward wajib diisi.");
    return false;
  }

  if (deskripsi.length < 8) {
    tampilkanError(deskripsiReward, "maaf, deskripsi minimal 8 karakter.");
    return false;
  }

  const jumlahKata = deskripsi.split(/\s+/).length;

  if (jumlahKata < 2) {
    tampilkanError(
      deskripsiReward,
      "Maaf, deskripsi minimal terdiri dari 2 kata.",
    );
    return false;
  }

  hapusError(deskripsiReward);
  return true;
}

function validasiPoinReward() {
  const poin = poinReward.value.trim();

  if (poin === "") {
    tampilkanError(poinReward, "Maaf, poin reward wajib diisi.");
    return false;
  }

  if (!Number.isInteger(Number(poin)) || Number(poin) <= 0) {
    tampilkanError(
      poinReward,
      "maaf, poin harus berupa bilangan bulat lebih dari 0.",
    );
    return false;
  }

  hapusError(poinReward);
  return true;
}

function validasiStokReward() {
  const stok = stokReward.value.trim();

  if (stok === "") {
    tampilkanError(stokReward, "Maaf, stok reward wajib diisi.");
    return false;
  }

  if (!Number.isInteger(Number(stok)) || Number(stok) < 0) {
    tampilkanError(
      stokReward,
      "Maaf, stok harus berupa bilangan bulat minimal 0.",
    );
    return false;
  }

  hapusError(stokReward);
  return true;
}

function validasiKategoriReward() {
  if (kategoriReward.value === "") {
    tampilkanError(
      kategoriReward,
      "Maaf, pilih kategori reward terlebih dahulu.",
    );
    return false;
  }

  hapusError(kategoriReward);
  return true;
}

function validasiStatusReward() {
  if (statusReward.value === "") {
    tampilkanError(statusReward, "Maaf, pilih status reward terlebih dahulu.");
    return false;
  }

  hapusError(statusReward);
  return true;
}

function tampilkanError(input, pesan) {
  input.classList.add("is-invalid");

  const feedback = input
    .closest(".mb-3, .col-md-6, .col-md-4")
    ?.querySelector(".invalid-feedback");

  if (feedback) {
    feedback.textContent = pesan;
  }
}

function validasiReward() {
  const namaValid = validasiNamaReward();
  const namaTidakDuplikat = namaValid ? validasiDuplikatReward() : false;
  const deskripsiValid = validasiDeskripsiReward();
  const poinValid = validasiPoinReward();
  const stokValid = validasiStokReward();
  const kategoriValid = validasiKategoriReward();
  const statusValid = validasiStatusReward();

  return (
    namaValid &&
    namaTidakDuplikat &&
    deskripsiValid &&
    poinValid &&
    stokValid &&
    kategoriValid &&
    statusValid
  );
}

function validasiDuplikatReward() {
  const nama = namaReward.value.trim().toLowerCase();
  const rewardSudahAda = daftarReward.some(function (reward) {
    return reward.nama.toLowerCase() === nama;
  });

  if (rewardSudahAda) {
    tampilkanError(namaReward, "Nama reward ini sudah terdaftar.");
    return false;
  }

  hapusError(namaReward);
  return true;
}

function simpanReward() {
  const rewardBaru = buatObjectReward();

  daftarReward.push(rewardBaru);

  localStorage.setItem("daftarReward", JSON.stringify(daftarReward));
}

function hapusError(input) {
  input.classList.remove("is-invalid");
}

function resetValidasiReward() {
  const semuaInput = [
    namaReward,
    deskripsiReward,
    poinReward,
    stokReward,
    kategoriReward,
    statusReward,
  ];

  semuaInput.forEach(function (input) {
    hapusError(input);
  });
}
formTambahReward.addEventListener("submit", function (event) {
  event.preventDefault();

  formSudahDiperiksa = true;

  if (!validasiReward()) {
    return;
  }

  simpanReward();

  formTambahReward.reset();
  formSudahDiperiksa = false;

  resetValidasiReward();
  updatePreviewReward();
  updatePreviewGambar();

  Swal.fire({
    icon: "success",
    title: "Berhasil!",
    text: "Reward berhasil ditambahkan!",
    showConfirmButton: false,
    timer: 3000,
  });
});

namaReward.addEventListener("input", function () {
  if (formSudahDiperiksa) {
    const namaValid = validasiNamaReward();

    if (namaValid) {
    validasiDuplikatReward();
    }
  }
  updatePreviewReward();
});

deskripsiReward.addEventListener("input", function () {
  if (formSudahDiperiksa) {
    validasiDeskripsiReward();
  }
});

poinReward.addEventListener("input", function () {
  if (formSudahDiperiksa) {
    validasiPoinReward();
  }
});

stokReward.addEventListener("input", function () {
  if (formSudahDiperiksa) {
    validasiStokReward();
  }
});

kategoriReward.addEventListener("change", function () {
  if (formSudahDiperiksa) {
    validasiKategoriReward();
  }
});

statusReward.addEventListener("change", function () {
  if (formSudahDiperiksa) {
    validasiStatusReward();
  }
});


updatePreviewReward();
