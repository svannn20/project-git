const formTransaksi = document.getElementById("formTransaksi");
const jenisTransaksi = document.getElementById("jenisTransaksi");
const kategoriTransaksi = document.getElementById("kategoriTransaksi");
const namaTransaksi = document.getElementById("namaTransaksi");
const nominalTransaksi = document.getElementById("nominalTransaksi");
const tanggalTransaksi = document.getElementById("tanggalTransaksi");
const keteranganTransaksi = document.getElementById("keteranganTransaksi");
const isiTabelTransaksi = document.getElementById("isiTabelTransaksi");

const totalDonasi = document.getElementById("totalDonasi");
const totalPenyaluran = document.getElementById("totalPenyaluran");
const totalTersedia = document.getElementById("totalTersedia");
const jumlahTransaksi = document.getElementById("jumlahTransaksi");

function hitungRingkasan() {
  let donasi = 0;
  let penyaluran = 0;

  dataTransaksi.forEach(function (transaksi) {
    const jenis = String(transaksi.jenis || "")
      .trim()
      .toLowerCase();

    const nominal = Number(transaksi.nominal) || 0;

    if (jenis === "donasi") {
      donasi += nominal;
    } else if (jenis === "penyaluran") {
      penyaluran += nominal;
    }
  });

  document.getElementById("totalDonasi").textContent =
    "Rp " + donasi.toLocaleString("id-ID");

  document.getElementById("totalPenyaluran").textContent =
    "Rp " + penyaluran.toLocaleString("id-ID");

  document.getElementById("totalTersedia").textContent =
    "Rp " + (donasi - penyaluran).toLocaleString("id-ID");

  document.getElementById("jumlahTransaksi").textContent = dataTransaksi.length;
}

let dataTransaksi = [];

try {
  const dataTersimpan = JSON.parse(localStorage.getItem("dataTransaksi"));

  if (Array.isArray(dataTersimpan)) {
    dataTransaksi = dataTersimpan;
  }
} catch (error) {
  console.error("Gagal membaca data:", error);
}

// Validasi input
function validasinput(input, pesanError) {
  const pesan = input.nextElementSibling;

  if (pesanError !== "") {
    input.classList.add("is-invalid");

    if (pesan && pesan.classList.contains("invalid-feedback")) {
      pesan.textContent = pesanError;
    }

    return false;
  }

  input.classList.remove("is-invalid");

  if (pesan && pesan.classList.contains("invalid-feedback")) {
    pesan.textContent = "";
  }

  return true;
}

function tampilkanTransaksi() {
  isiTabelTransaksi.innerHTML = "";

  dataTransaksi.forEach(function (transaksi, index) {
    isiTabelTransaksi.innerHTML += `
      <tr>
        <td>${index + 1}</td>
        <td>${transaksi.tanggal || "-"}</td>
        <td>${transaksi.nama || "-"}</td>
        <td>${transaksi.kategori || "-"}</td>
        <td>Rp ${Number(transaksi.nominal || 0).toLocaleString("id-ID")}</td>
        <td><button
  type="button"
  class="btn btn-warning btn-sm"
  data-bs-toggle="modal"
  data-bs-target="#exampleModal"
  onclick="infoTransaksi(${index})"
>
  <i class="fa-solid fa-circle-info"></i>
</button>   
<button type="button" class="btn btn-danger"><i class="fa-solid fa-trash"></i></button></td>
      </tr>
    `;
  });
}

function hitungRingkasan() {
  let donasi = 0;
  let penyaluran = 0;

  dataTransaksi.forEach(function (transaksi) {
    const jenis = String(transaksi.jenis || "")
      .trim()
      .toLowerCase();

    const nominal = Number(transaksi.nominal) || 0;

    if (jenis === "donasi") {
      donasi += nominal;
    } else if (jenis === "penyaluran") {
      penyaluran += nominal;
    }
  });

  totalDonasi.textContent = "Rp " + donasi.toLocaleString("id-ID");

  totalPenyaluran.textContent = "Rp " + penyaluran.toLocaleString("id-ID");

  totalTersedia.textContent =
    "Rp " + (donasi - penyaluran).toLocaleString("id-ID");

  jumlahTransaksi.textContent = dataTransaksi.length;
}

    

// Menyimpan transaksi baru
formTransaksi.addEventListener("submit", function (event) {
  event.preventDefault();

  const jenis = jenisTransaksi.value;
  const kategori = kategoriTransaksi.value;
  const nama = namaTransaksi.value.trim();
  const nominal = Number(nominalTransaksi.value);
  const tanggal = tanggalTransaksi.value;

  const namaValid = validasinput(
    namaTransaksi,
    nama === "" ? "Nama wajib diisi." : "",
  );

  const jenisValid = validasinput(
    jenisTransaksi,
    jenis === "" ? "Jenis wajib diisi." : "",
  );

  const kategoriValid = validasinput(
    kategoriTransaksi,
    kategori === "" ? "Kategori wajib diisi." : "",
  );

  const nominalValid = validasinput(
    nominalTransaksi,
    nominalTransaksi.value.trim() === "" ||
      !Number.isFinite(nominal) ||
      nominal <= 0
      ? "Nominal harus lebih dari 0."
      : "",
  );

  const tanggalValid = validasinput(
    tanggalTransaksi,
    tanggal === "" ? "Tanggal wajib diisi." : "",
  );

  if (
    !namaValid ||
    !jenisValid ||
    !kategoriValid ||
    !nominalValid ||
    !tanggalValid
  ) {
    return;
  }

  const transaksiNew = {
    id: Date.now(),
    jenis: jenis,
    kategori: kategori,
    nama: nama,
    nominal: nominal,
    tanggal: tanggal,
    keterangan: keteranganTransaksi.value.trim(),
  };

  try {
    const dataBaru = [...dataTransaksi, transaksiNew];

    localStorage.setItem("dataTransaksi", JSON.stringify(dataBaru));

    dataTransaksi = dataBaru;

    tampilkanTransaksi();
    hitungRingkasan();

    formTransaksi.reset();

    document.querySelectorAll(".is-invalid").forEach(function (input) {
      input.classList.remove("is-invalid");
    });

    document.querySelectorAll(".invalid-feedback").forEach(function (pesan) {
      pesan.textContent = "";
    });
  } catch (error) {
    console.error("Gagal menyimpan transaksi:", error);
    alert("Data gagal disimpan. Periksa penyimpanan browser.");
  }
});
