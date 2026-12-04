const dataMakanan = [
  {
    no: 1,
    kode: "BCAG",
    menu: "Ayam Goreng Mentege",
    harga: 25000,
    terlaris: false
  },
  {
    no: 2,
    kode: "BCAB",
    menu: "Ayam Bakar Taliwang",
    harga: 23000,
    terlaris: true
  },
  {
    no: 3,
    kode: "BCNU",
    menu: "Nasi Uduk",
    harga: 5000,
    terlaris: false
  },
  {
    no: 4,
    kode: "BCGP",
    menu: "Ayam Geprek Sambal Matah",
    harga: 19000,
    terlaris: false
  },
  {
    no: 5,
    kode: "BCSA",
    menu: "Sate Ayam",
    harga: 15000,
    terlaris: true
  }
];

const dataMinuman = [
{
    no: 1,
    kode: "BCEJ",
    menu: "Es Jeruk Peras",
    harga: 8000,
    terlaris: true
},
{
    no: 2,
    kode: "BCET",
    menu: "Es Teh Manis",
    harga: 7000,
    terlaris: false
},
{
    no: 3,
    kode: "BCAM",
    menu: "Air Mineral",
    harga: 5000,
    terlaris: false
}

]

const tabelmakanan = document.getElementById("daftarMakanan");
const tabelminuman = document.getElementById("daftarMinuman");


const findmakanan = dataMakanan.forEach((menu, index)=> {
    let row = `
    <tr>
        <th scope="row">${index + 1}</th>
        <td>${menu.kode}</td>
        <td>${menu.menu}</td>
        <td>Rp. ${menu.harga.toLocaleString("id-ID")}</td>
        <td>${menu.terlaris ? '<span class="badge text-bg-success">Terlaris</span>'
          : ""}</td>
    </tr>`
    tabelmakanan.innerHTML += row;
})
const findminuman = dataMinuman.forEach((menu, index)=> {
    let row = `
    <tr>
        <th scope="row">${index + 1}</th>
        <td>${menu.kode}</td>
        <td>${menu.menu}</td>
        <td>Rp. ${menu.harga.toLocaleString("id-ID")}</td>
        <td>${menu.terlaris ? '<span class="badge text-bg-success">Terlaris</span>'
          : ""}</td>
    </tr>`
    tabelminuman.innerHTML += row;
})


const makanan = {
  "Ayam-Goreng-Mentega": ["Ayam Goreng Mentega", 25000],
  "Ayam-Bakar-Taliwang": ["Ayam Bakar Taliwang", 23000],
  "Nasi-Uduk": ["Nasi Uduk", 5000],
  "Ayam-Geprek-Sambal-Matah": ["Ayam Geprek Sambal Matah", 19000],
  "Sate-Ayam": ["Sate Ayam", 15000]

};

const minuman = {
    "es-jeruk-peras": ["Es Jeruk Peras", 8000],
    "es-teh-manis": ["Es Teh Manis", 7000],
  "air-mineral": ["Air Mineral", 5000],
};

let pesanan = [];

document.getElementById("pesanSekarang").addEventListener("click", function () {
  const pilihMakan = document.getElementById("pilihMakanan").value;
  const pilihMinum = document.getElementById("pilihMinuman").value;
  const jmlMakan = Number(document.getElementById("jumlahMakanan").value);
  const jmlMinum = Number(document.getElementById("jumlahMinuman").value);
  const alertSukses = document.getElementById("alertSukses");

  if (pilihMakan && jmlMakan > 0) {
    pesanan.push({
      nama: makanan[pilihMakan][0],
      harga: makanan[pilihMakan][1],
      jumlah: jmlMakan
    });
  }

  if (pilihMinum && jmlMinum > 0) {
    pesanan.push({
      nama: minuman[pilihMinum][0],
      harga: minuman[pilihMinum][1],
      jumlah: jmlMinum
    });
  }

  let isi = "";
  let total = 0;

  pesanan.forEach((item, index) => {
  let subtotal = item.harga * item.jumlah;
  total += subtotal;

  isi += `
    <tr>
      <td>${index + 1}</td>
      <td>${item.nama}</td>
      <td>${item.jumlah}</td>
      <td>Rp ${subtotal.toLocaleString("id-ID")}</td>
      
    </tr>
  `;
});

  tampilkanPesanan();

  document.getElementById("pilihMakanan").value = "";
  document.getElementById("pilihMinuman").value = "";
  document.getElementById("jumlahMakanan").value = "";
  document.getElementById("jumlahMinuman").value = "";
  
});

function tampilkanPesanan() {
  let isi = "";
  let subtotal = 0;

  pesanan.forEach((item, index) => {
    const harga = item.harga * item.jumlah;
    subtotal += harga;

    isi += `
      <tr>
        <td>${index + 1}</td>
        <td>${item.nama}</td>
        <td>${item.jumlah}</td>
        <td>Rp ${harga.toLocaleString("id-ID")}</td>
      </tr>
    `;
  });

  document.getElementById("daftarPesanan").innerHTML = isi;

  let diskon = 0;

  if (subtotal > 200000) {
    diskon = subtotal * 0.20;
  }

  const totalBayar = subtotal - diskon;

  document.getElementById("ringkasanPesanan").innerHTML = `
    <tr>
      <td colspan="2"></td>
      <th>Subtotal</th>
      <th>Rp ${subtotal.toLocaleString("id-ID")}</th>
    </tr>

    <tr>
      <td colspan="2"></td>
      <th class="text-danger">Potongan Harga</th>
      <th class="text-danger">Rp ${diskon.toLocaleString("id-ID")}</th>
    </tr>

    <tr>
      <td colspan="2"></td>
      <th>Total Bayar</th>
      <th>Rp ${totalBayar.toLocaleString("id-ID")}</th>
    </tr>
  `;

  try {
  alertSukses.classList.remove("d-none");
    setTimeout(function () {
      alertSukses.classList.add("d-none");
    }, 3000);
} catch (error) {
  
}
}


