const menu = [
  {
    id: 1,
    kode: "BCAG",
    kategoriId: 1,
    nama_menu: "Ayam Goreng Mentega",
    harga: 25000,
  },
  {
    id: 2,
    kode: "BCAB",
    kategoriId: 1,
    nama_menu: "Ayam Bakar Taliwang",
    harga: 23000,
  },

  {
    id: 3,
    kode: "BCEJ",
    kategoriId: 2,
    nama_menu: "Es Jeruk Peras",
    harga: 8000,
  },
  {
    id: 4,
    kode: "BCET",
    kategoriId: 2,
    nama_menu: "Es Teh Manis",
    harga: 7000,
  },
  {
    id: 5,
    kode: "BCAM",
    kategoriId: 2,
    nama_menu: "Air Mineral",
    harga: 5000,
  },

  {
    id: 6,
    kode: "BCNU",
    kategoriId: 1,
    nama_menu: "Nasi Uduk",
    harga: 5000,
  },
  {
    id: 7,
    kode: "BCGP",
    kategoriId: 1,
    nama_menu: "Ayam Geprek Sambal Matah",
    harga: 19000,
  },
  {
    id: 8,
    kode: "BCSA",
    kategoriId: 1,
    nama_menu: "Sate Ayam",
    harga: 15000,
  },
];

const kategori = [
  { id: 1, kode: "BCMK", kategori: "Makanan" },
  { id: 2, kode: "BCMN", kategori: "Minuman" },
];

const makanan = document.getElementById("makanan");
const minuman = document.getElementById("minuman");
const pilihmakan = document.getElementById("pilihmakan");
const pilihminum = document.getElementById("pilihminum");
const total = document.getElementById("total");

const tabelMakanan = () => {
  makanan.innerHTML = "";
  const filterMakanan = menu.filter((data) => data.kategoriId === 1);
  filterMakanan.forEach((data, index) => {
    makanan.innerHTML += `
    <tr>
        <td align='center'>${index + 1}</td>
        <td>${data.kode}</td>
        <td>${data.nama_menu}</td>
        <td>Rp ${data.harga.toLocaleString()}</td>
        <td>${
          data.kode === "BCAB" || data.kode === "BCSA"
            ? "<span class='badge bg-success'>terlaris</span>"
            : ""
        }</td>
    </tr>
    `;
  });
};

const tabelMinuman = () => {
  const filterMinuman = menu.filter((data) => data.kategoriId === 2);
  filterMinuman.forEach((data, index) => {
    minuman.innerHTML += `
    <tr>
        <td align='center'>${index + 1}</td>
        <td>${data.kode}</td>
        <td>${data.nama_menu}</td>
        <td>Rp ${data.harga.toLocaleString()}</td>
        <td>${
          data.kode === "BCEJ"
            ? "<span class='badge bg-success'>terlaris</span>"
            : ""
        }</td>
    </tr>
    `;
  });
};

const tampilMakanan = () => {
  const filterMakanan = menu.filter((data) => data.kategoriId === 1);
  filterMakanan.forEach((data) => {
    const option = document.createElement("option");
    option.value = data.nama_menu;
    option.textContent = data.nama_menu;
    pilihmakan.appendChild(option);
  });
};

const tampilMinuman = () => {
  const filterMinuman = menu.filter((data) => data.kategoriId === 2);
  filterMinuman.forEach((data) => {
    const option = document.createElement("option");
    option.value = data.nama_menu;
    option.textContent = data.nama_menu;
    pilihminum.appendChild(option);
  });
};

const arrPesanMakan = [];
const arrPesanMinum = [];

const formPemesanan = document.getElementById("formPemesanan");

formPemesanan.addEventListener("submit", function (e) {
  e.preventDefault();

  let menuMakan = document.getElementById("pilihmakan").value;
  let menuMinum = document.getElementById("pilihminum").value;

  let jmlmakan = document.getElementById("jmlmakan").value;
  let jmlminum = document.getElementById("jmlminum").value;

  const parseMakan = parseInt(jmlmakan) || 0;
  const parseMinum = parseInt(jmlminum) || 0;

  const tidakAdaPilihan = menuMakan === "" && menuMinum === "";

  const errorMakanan =
    (menuMakan !== "" && jmlmakan < 1) || (menuMakan === "" && jmlmakan > 0);
  const errorMinuman =
    (menuMinum !== "" && jmlminum < 1) || (menuMinum === "" && jmlminum > 0);

  if (tidakAdaPilihan || errorMakanan || errorMinuman) {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Pastikan anda memilih menu dan mengisi jumlah dengan benar (minimal 1)",
      showConfirmButton: false,
      timer: 3000,
    });
    return;
  }

  const pushMakanan = menu.find((data) => data.nama_menu === menuMakan);
  const pushMinum = menu.find((data) => data.nama_menu === menuMinum);

  if (pushMakanan && parseMakan > 0) {
    arrPesanMakan.push({
      nama_menu: menuMakan,
      jml: parseMakan,
      total: pushMakanan.harga * parseMakan,
    });
  }

  if (pushMinum && parseMinum > 0) {
    arrPesanMinum.push({
      nama_menu: menuMinum,
      jml: parseMinum,
      total: pushMinum.harga * parseMinum,
    });
  }

  const semuaPesanan = [...arrPesanMakan, ...arrPesanMinum];

  const alertSukses = document.getElementById("alertSukses");
  if (semuaPesanan.length > 0) {
    alertSukses.innerHTML = `
      <div class="alert alert-success alert-dismissible fade show" role="alert">
        <strong>Sukses..!!</strong> Pesanan berhasil ditambahkan
      </div>
    `;

    setTimeout(() => {
      alertSukses.innerHTML = "";
    }, 3000);
  }

  tampilPesanan(semuaPesanan);

  formPemesanan.reset();

  const ambilTotal = semuaPesanan.map((semua) => semua.total);
  const hitungTotal = ambilTotal.reduce((acc, current) => acc + current, 0);

  if (hitungTotal > 200000) {
    const diskon = 20 / 100;
    const potongan = hitungTotal * diskon;
    hitungDiskon(potongan, hitungTotal);
    const setelahDiskon = hitungTotal - potongan;

    total.innerHTML = `<b>Rp ${setelahDiskon.toLocaleString()}</b>`;
  } else {
    total.innerHTML = `<b>Rp ${hitungTotal.toLocaleString()}</b>`;
  }
});
const tampilPesanan = (arrayHasil) => {
  const tabelpesan = document.getElementById("tampilPesanan");
  tabelpesan.innerHTML = "";
  arrayHasil.forEach((data, index) => {
    tabelpesan.innerHTML += `
    <tr>
      <td class='text-center'>${index + 1}</td>
      <td>${data.nama_menu}</td>
      <td class='text-center'>${data.jml}</td>
      <td>Rp ${data.total.toLocaleString()}</td>
    </tr>`;
  });
};

const hitungDiskon = (hasilDiskon, hasilSubTotal) => {
  const trDiskon = document.getElementById("trDiskon");
  const trSubtotal = document.getElementById("trSubtotal");
  const diskon = document.getElementById("diskon");
  const subtotal = document.getElementById("subtotal");

  trDiskon.classList.remove("d-none");
  trSubtotal.classList.remove("d-none");
  diskon.innerHTML = `<b>Rp ${hasilDiskon.toLocaleString()}</b>`;
  subtotal.innerHTML = `<b>Rp ${hasilSubTotal.toLocaleString()}</b>`;
};

tabelMinuman();
tabelMakanan();

tampilMakanan();
tampilMinuman();
