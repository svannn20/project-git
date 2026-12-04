const namaPelanggan = document.getElementById("namaPelanggan");
const menuMakan = document.getElementById("pilihMakanan");
const jumlahMakan = document.getElementById("jumlahMakanan");
const menuMinuman = document.getElementById("pilihMinuman");
const jumlahMinum = document.getElementById("jumlahMinuman");

const btnPesan = document.getElementById("pesanSekarang");
const daftarPesanan = document.getElementById("daftarPesanan");
const totalHarga = document.getElementById("totalPesanan");
const btnProsesBayar = document.getElementById("prosesPembayaran");

const namaError = document.getElementById("namaError");
const makananError = document.getElementById("makananError");
const jumlahMakananError = document.getElementById("jumlahMakananError");
const minumanError = document.getElementById("minumanError");
const jumlahMinumanError = document.getElementById("jumlahMinumanError");

const makanan = [
  { id: "Ayam-Goreng-Mentega", nama: "Ayam Goreng Mentega", harga: 25000 },
  { id: "Ayam-Bakar-Taliwang", nama: "Ayam Bakar Taliwang", harga: 23000 },
  { id: "Nasi-Uduk", nama: "Nasi Uduk", harga: 5000 },
  { id: "Ayam-Geprek-Sambal-Matah", nama: "Ayam Geprek Sambal Matah", harga: 19000 },
  { id: "Sate-Ayam", nama: "Sate Ayam", harga: 15000 },
];

const minuman = [
  { id: "es-jeruk-peras", nama: "Es Jeruk Peras", harga: 8000 },
  { id: "es-teh-manis", nama: "Es Teh Manis", harga: 7000 },
  { id: "air-mineral", nama: "Air Mineral", harga: 5000 },
];

let pesanan = [];

// Menampilkan pesanan
function tampilPesanan() {
  daftarPesanan.innerHTML = "";

  // Kalau belum ada pesanan
  if (pesanan.length === 0) {
    daftarPesanan.innerHTML = `
      <div class="text-center text-secondary">
        <i class="fa-solid fa-inbox fa-2x p-4"></i>
        <p>Belum ada pesanan</p>
      </div>
    `;

    totalHarga.classList.add("d-none");
    totalHarga.textContent = "Rp 0";
    return;
  }

  // Kalau sudah ada pesanan (Tombol hapus berada di bawah harga)
  pesanan.forEach(function (item, index) {
    daftarPesanan.innerHTML += `
      <div class="d-flex justify-content-between align-items-start border-bottom py-2">
        <div>
          <strong>${item.nama}</strong>
          <br>
          <small class="text-muted">
            ${item.jumlah} x Rp ${item.harga.toLocaleString("id-ID")}
          </small>
        </div>
        <div class="d-flex flex-column align-items-end">
          <strong>
            Rp ${item.total.toLocaleString("id-ID")}
          </strong>
          <button type="button" class="btn btn-sm text-danger p-0 mt-1 hapus-item" data-index="${index}" title="Hapus Pesanan" style="font-size: 0.85rem;">
            <i class="fa-solid fa-trash-can"></i> Hapus
          </button>
        </div>
      </div>
    `;
  });

  // Hitung total semua pesanan
  const total = pesanan.reduce(function (hasil, item) {
    return hasil + item.total;
  }, 0);

  totalHarga.classList.remove("d-none");
  totalHarga.textContent = "Rp " + total.toLocaleString("id-ID");

  // Tambahkan event listener untuk tombol hapus pada setiap item
  const tombolHapus = daftarPesanan.querySelectorAll(".hapus-item");
  tombolHapus.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const indexItem = btn.getAttribute("data-index");
      pesanan.splice(indexItem, 1);
      tampilPesanan();
    });
  });
}

// Reset validasi error
function resetError() {
  namaPelanggan.classList.remove("is-invalid");
  menuMakan.classList.remove("is-invalid");
  jumlahMakan.classList.remove("is-invalid");
  menuMinuman.classList.remove("is-invalid");
  jumlahMinum.classList.remove("is-invalid");

  namaError.textContent = "";
  makananError.textContent = "";
  jumlahMakananError.textContent = "";
  minumanError.textContent = "";
  jumlahMinumanError.textContent = "";
}

// Tombol tambah pesanan
btnPesan.addEventListener("click", function () {
  resetError();

  const nama = namaPelanggan.value.trim();
  const idMakanan = menuMakan.value;
  const qtyMakanan = Number(jumlahMakan.value);
  const idMinuman = menuMinuman.value;
  const qtyMinuman = Number(jumlahMinum.value);

  let valid = true;

  // 1. Validasi Nama Pelanggan
  if (nama === "") {
    namaPelanggan.classList.add("is-invalid");
    namaError.textContent = "Nama pelanggan tidak boleh kosong";
    valid = false;
  } 

  const adaMakanan = idMakanan !== "";
  const adaMinuman = idMinuman !== "";

  // 2. Validasi: Wajib isi minimal salah satu (Makanan atau Minuman)
  if (!adaMakanan && !adaMinuman) {
    menuMakan.classList.add("is-invalid");
    menuMinuman.classList.add("is-invalid");
    makananError.textContent = "Pilih minimal satu makanan atau minuman terlebih dahulu";
    minumanError.textContent = "Pilih minimal satu makanan atau minuman terlebih dahulu";
    valid = false;
  } else {
    if (adaMakanan && qtyMakanan <= 0) {
      jumlahMakan.classList.add("is-invalid");
      jumlahMakananError.textContent = "Jumlah makanan harus lebih dari 0";
      valid = false;
    }
    if (!adaMakanan && qtyMakanan > 0) {
      menuMakan.classList.add("is-invalid");
      makananError.textContent = "Pilih menu makanan terlebih dahulu";
      valid = false;
    }

    if (adaMinuman && qtyMinuman <= 0) {
      jumlahMinum.classList.add("is-invalid");
      jumlahMinumanError.textContent = "Jumlah minuman harus lebih dari 0";
      valid = false;
    }
    if (!adaMinuman && qtyMinuman > 0) {
      menuMinuman.classList.add("is-invalid");
      minumanError.textContent = "Pilih menu minuman terlebih dahulu";
      valid = false;
    }
  }

  if (!valid) {
    return;
  }

  // Cari dan masukkan makanan jika valid
  const makananDipilih = makanan.find(function (item) {
    return item.id === idMakanan;
  });

  if (makananDipilih && qtyMakanan > 0) {
    pesanan.push({
      nama: makananDipilih.nama,
      harga: makananDipilih.harga,
      jumlah: qtyMakanan,
      total: makananDipilih.harga * qtyMakanan,
    });
  }

  // Cari dan masukkan minuman jika valid
  const minumanDipilih = minuman.find(function (item) {
    return item.id === idMinuman;
  });

  if (minumanDipilih && qtyMinuman > 0) {
    pesanan.push({
      nama: minumanDipilih.nama,
      harga: minumanDipilih.harga,
      jumlah: qtyMinuman,
      total: minumanDipilih.harga * qtyMinuman,
    });
  }

  // Tampilkan pesanan
  tampilPesanan();

  // SWEETALERT: Berhasil Tambah Pesanan
  Swal.fire({
    icon: 'success',
    title: 'Berhasil!',
    text: 'Pesanan berhasil ditambahkan ke daftar.',
    showConfirmButton: false,
    timer: 1500
  });

  // Reset form input & pilihan menu setelah berhasil ditambahkan
  namaPelanggan.value = "";
  menuMakan.selectedIndex = 0;
  jumlahMakan.value = "";
  menuMinuman.selectedIndex = 0;
  jumlahMinum.value = "";
});

// Reset error saat pengguna mengubah input
namaPelanggan.addEventListener("input", resetError);
menuMakan.addEventListener("change", resetError);
jumlahMakan.addEventListener("input", resetError);
menuMinuman.addEventListener("change", resetError);
jumlahMinum.addEventListener("input", resetError);

// Tombol proses pembayaran
btnProsesBayar.addEventListener("click", function () {
  if (pesanan.length === 0) {
    menuMakan.classList.add("is-invalid");
    menuMinuman.classList.add("is-invalid");

    makananError.textContent = "Belum ada pesanan yang harus dibayar";
    return;
  }

  let dataTransaksi = JSON.parse(localStorage.getItem("dataTransaksi")) || [];
  const totalBayar = pesanan.reduce(function (total, item) {
    return total + item.total;
  }, 0);

  const transaksiBaru = {
    id: dataTransaksi.length + 1,
    tanggal: new Date().toLocaleString("id-ID"),
    namaPelanggan: namaPelanggan.value.trim(),
    pesanan: pesanan,
    totalBayar: totalBayar,
  };

  dataTransaksi.push(transaksiBaru);
  localStorage.setItem("dataTransaksi", JSON.stringify(dataTransaksi));

  Swal.fire({
    icon: 'success',
    title: 'Pembayaran Berhasil!',
    text: 'Transaksi disimpan, mengalihkan ke dashboard...',
    showConfirmButton: false,
    timer: 1500
  }).then(() => {
    window.location.href = "Dashboard.html";
  });
});

// SWEETALERT: Konfirmasi Logout
document.addEventListener("DOMContentLoaded", function () {
  const logoutButtons = document.querySelectorAll("a[href='login.html']");
  logoutButtons.forEach(btn => {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      Swal.fire({
        title: 'Konfirmasi Logout',
        text: 'Apakah Anda yakin ingin keluar?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#295e00',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Ya, Logout',
        cancelButtonText: 'Batal'
      }).then((result) => {
        if (result.isConfirmed) {
          window.location.href = "login.html";
        }
      });
    });
  });
});

// Tampilkan kondisi awal
tampilPesanan();