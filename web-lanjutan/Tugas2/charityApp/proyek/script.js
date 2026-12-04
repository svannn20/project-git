function inisiasiDataAwal() {
  if (!localStorage.getItem("kategori")) {
    const defaultKategori = [
      { id: "1", kategori: "Pendidikan" },
      { id: "2", kategori: "Kesehatan" },
      { id: "3", kategori: "Sosial & Kemanusiaan" },
      { id: "4", kategori: "Bencana Alam" },
    ];
    localStorage.setItem("kategori", JSON.stringify(defaultKategori));
  }

  if (!localStorage.getItem("jenis_transaksi")) {
    const defaultJenis = [
      { id: "masuk", jenis: "Pemasukan" },
      { id: "keluar", jenis: "Penyaluran" },
    ];
    localStorage.setItem("jenis_transaksi", JSON.stringify(defaultJenis));
  }

  if (!localStorage.getItem("charityapp")) {
    localStorage.setItem("charityapp", JSON.stringify([]));
  }
}

function loadDropdown() {
  const selectKategori = document.getElementById("kategori");
  const kategoriData = JSON.parse(localStorage.getItem("kategori")) || [];

  if (selectKategori) {
    selectKategori.innerHTML =
      '<option value="" hidden>-- Kategori --</option>';
    kategoriData.forEach((item) => {
      const option = document.createElement("option");
      option.value = item.id;
      option.textContent = item.kategori;
      selectKategori.appendChild(option);
    });
  }

  const selectJenis = document.getElementById("jenis");
  const jenisData = JSON.parse(localStorage.getItem("jenis_transaksi")) || [];

  if (selectJenis) {
    selectJenis.innerHTML =
      '<option value="" hidden>-- Jenis Transaksi --</option>';
    jenisData.forEach((item) => {
      const option = document.createElement("option");
      option.value = item.id;
      option.textContent = item.jenis;
      selectJenis.appendChild(option);
    });
  }
}

function hapusError() {
  const error = document.querySelectorAll('[id^="error"]');
  const isinvalid = document.querySelectorAll(".is-invalid");
  error.forEach((el) => {
    el.textContent = "";
  });
  isinvalid.forEach((input) => {
    input.classList.remove("is-invalid");
  });
}

document
  .getElementById("formTransaksi")
  .addEventListener("submit", function (e) {
    e.preventDefault();

    hapusError();

    const jenis = document.getElementById("jenis").value;
    const nama = document.getElementById("nama").value.trim();
    const kategori = document.getElementById("kategori").value;
    const jumlah = document.getElementById("jumlah").value;
    const tanggal = document.getElementById("tanggal").value;
    const keterangan = document.getElementById("keterangan").value.trim();

    try {
      let errors = {};

      if (!jenis) {
        document.getElementById("jenis").classList.add("is-invalid");
        errors.jenis = "Jenis transaksi wajib dipilih";
      }
      if (!nama) {
        document.getElementById("nama").classList.add("is-invalid");
        errors.nama = "Nama donatur atau penerima wajib diisi";
      }
      if (!kategori) {
        document.getElementById("kategori").classList.add("is-invalid");
        errors.kategori = "Kategori wajib dipilih";
      }
      if (!jumlah || isNaN(jumlah) || Number(jumlah) <= 0) {
        document.getElementById("jumlah").classList.add("is-invalid");
        errors.jumlah = "Jumlah harus berupa angka yang valid dan lebih dari 0";
      }
      if (!tanggal) {
        document.getElementById("tanggal").classList.add("is-invalid");
        errors.tanggal = "Tanggal transaksi wajib diisi";
      }
      if (!keterangan) {
        document.getElementById("keterangan").classList.add("is-invalid");
        errors.keterangan = "Keterangan transaksi wajib diisi";
      }

      if (Object.keys(errors).length > 0) {
        let err = new Error("Validasi form gagal");
        err.errors = errors;
        throw err;
      }

      let transaksi = JSON.parse(localStorage.getItem("charityapp")) || [];

      const newTransaction = {
        id: Date.now(),
        jenis,
        nama,
        kategori,
        jumlah: Number(jumlah),
        tanggal,
        keterangan,
      };

      transaksi.push(newTransaction);
      localStorage.setItem("charityapp", JSON.stringify(transaksi));

      document.getElementById("formTransaksi").reset();

      updateDashboard();
      renderTabelTransaksi();

      Swal.fire({
        icon: "success",
        title: "Berhasil!",
        text: "Data transaksi berhasil ditambahkan",
        timer: 3000,
        showConfirmButton: false,
      });
    } catch (error) {
      if (error.errors) {
        if (error.errors.nama) {
          const errorUsername =
            document.getElementById("errorUsername") ||
            document.getElementById("errorNama");
          if (errorUsername) {
            errorUsername.textContent = error.errors.nama;
          }
        }
        if (error.errors.jenis) {
          const errorJenis = document.getElementById("errorJenis");
          if (errorJenis) {
            errorJenis.textContent = error.errors.jenis;
          }
        }
        if (error.errors.kategori) {
          const errorKategori = document.getElementById("errorKategori");
          if (errorKategori) {
            errorKategori.textContent = error.errors.kategori;
          }
        }
        if (error.errors.jumlah) {
          const errorJumlah = document.getElementById("errorJumlah");
          if (errorJumlah) {
            errorJumlah.textContent = error.errors.jumlah;
          }
        }
        if (error.errors.tanggal) {
          const errorTanggal = document.getElementById("errorTanggal");
          if (errorTanggal) {
            errorTanggal.textContent = error.errors.tanggal;
          }
        }
        if (error.errors.keterangan) {
          const errorKeterangan = document.getElementById("errorKeterangan");
          if (errorKeterangan) {
            errorKeterangan.textContent = error.errors.keterangan;
          }
        }
      } else {
        console.error("Terjadi kesalahan sistem:", error.message);
      }
    }
  });

function updateDashboard() {
  const transaksi = JSON.parse(localStorage.getItem("charityapp")) || [];

  let totalPemasukan = 0;
  let totalKeluar = 0;

  transaksi.forEach((element) => {
    if (
      element.jenis === "masuk" ||
      element.jenis.toLowerCase().includes("masuk") ||
      element.jenis.toLowerCase().includes("pemasukan")
    ) {
      totalPemasukan += element.jumlah;
    } else {
      totalKeluar += element.jumlah;
    }
  });

  const saldoAkhir = totalPemasukan - totalKeluar;

  const elTotal = document.getElementById("total");
  const elSaldo = document.getElementById("saldo");
  const elTotalPenyaluran = document.getElementById("totalPenyaluran");
  const elJumlahTransaksi = document.getElementById("jumlahTransaksi");

  if (elTotal) {
    elTotal.textContent = `Rp ${totalPemasukan.toLocaleString("id-ID")}`;
  }
  if (elSaldo) {
    elSaldo.textContent = `Rp ${saldoAkhir.toLocaleString("id-ID")}`;
  }
  if (elTotalPenyaluran) {
    elTotalPenyaluran.textContent = `Rp ${totalKeluar.toLocaleString("id-ID")}`;
  }
  if (elJumlahTransaksi) {
    elJumlahTransaksi.textContent = transaksi.length;
  }
}

function renderTabelTransaksi(keyword = "") {
  const tbody = document.getElementById("tabelTransaksi");
  if (!tbody) return;

  tbody.innerHTML = "";

  const transaksi = JSON.parse(localStorage.getItem("charityapp")) || [];
  const kategoriData = JSON.parse(localStorage.getItem("kategori")) || [];

  const filterTransaksi = transaksi.filter((element) => {
    const cariKategori = kategoriData.find(
      (kat) => kat.id === element.kategori,
    );
    const namaKategori = cariKategori
      ? cariKategori.kategori.toLowerCase()
      : "";

    return namaKategori.startsWith(keyword.toLowerCase().trim());
  });

  if (filterTransaksi.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" class="text-secondary"  style="text-align: center;">
       <i class="mt-3 fa-solid fa-inbox fa-2x"></i>
       <p>Tidak ada data riwayat transaksi yang ditemukan</p>
       </td></tr>`;
    return;
  }

  filterTransaksi.forEach((element, index) => {
    const cariKategori = kategoriData.find(
      (kat) => kat.id === element.kategori,
    );
    const namaKategori = cariKategori
      ? cariKategori.kategori
      : element.kategori;

    const tr = document.createElement("tr");

    tr.innerHTML = `
            <td>${index + 1}</td>
            <td>${element.tanggal}</td>
            <td>${element.nama}</td>
            <td>${namaKategori}</td>
            <td>Rp ${element.jumlah.toLocaleString("id-ID")}</td>
            <td>
                <button class="btn btn-warning btn-sm me-1" onclick="detailData(${element.id})"><i class="fa-solid fa-circle-info"></i></button>
                <button class="btn btn-danger btn-sm" onclick="deleteData(${element.id})"><i class="fa-solid fa-trash"></i></button>
            </td>
        `;

    tbody.appendChild(tr);
  });
}

function detailData(id) {
  const transaksi = JSON.parse(localStorage.getItem("charityapp")) || [];
  const kategoriData = JSON.parse(localStorage.getItem("kategori")) || [];
  const jenisData = JSON.parse(localStorage.getItem("jenis_transaksi")) || [];

  const findKategori = transaksi.find((item) => item.id === id);
  if (!findKategori) return;

  const foundKat = kategoriData.find((k) => k.id === findKategori.kategori);
  const namaKategori = foundKat ? foundKat.kategori : findKategori.kategori;

  const foundJenis = jenisData.find((j) => j.id === findKategori.jenis);
  const namaJenis = foundJenis ? foundJenis.jenis : findKategori.jenis;

  // Masukkan data ke elemen penampung di dalam Modal (Pastikan ID elemen-elemen ini ada di HTML Modal Anda)
  if (document.getElementById("detailTanggal"))
    document.getElementById("detailTanggal").textContent = findKategori.tanggal;
  if (document.getElementById("detailJenis"))
    document.getElementById("detailJenis").textContent = namaJenis;
  if (document.getElementById("detailNama"))
    document.getElementById("detailNama").textContent = findKategori.nama;
  if (document.getElementById("detailKategori"))
    document.getElementById("detailKategori").textContent = namaKategori;
  if (document.getElementById("detailJumlah"))
    document.getElementById("detailJumlah").textContent =
      `Rp ${findKategori.jumlah.toLocaleString("id-ID")}`;
  if (document.getElementById("detailKeterangan"))
    document.getElementById("detailKeterangan").textContent =
      findKategori.keterangan || "-";

  const modalElement = document.getElementById("modalDetail");
  if (modalElement) {
    const bootstrapModal = new bootstrap.Modal(modalElement);
    bootstrapModal.show();
  }
}

function deleteData(id) {
  Swal.fire({
    title: "Apakah Anda yakin?",
    text: "Data transaksi yang dihapus tidak dapat dikembalikan!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#3085d6",
    confirmButtonText: "Ya, hapus!",
    cancelButtonText: "Batal",
  }).then((result) => {
    if (result.isConfirmed) {
      let transaksi = JSON.parse(localStorage.getItem("charityapp")) || [];

      transaksi = transaksi.filter((data) => data.id !== id);

      localStorage.setItem("charityapp", JSON.stringify(transaksi));

      updateDashboard();
      renderTabelTransaksi();

      Swal.fire({
        icon: "success",
        title: "Berhasil!",
        text: "Data transaksi berhasil dihapus",
        timer: 3000,
        showConfirmButton: false,
      });
    }
  });
}

function cariData() {
  const inputCari = document.getElementById("cariData");
  if (!inputCari) return;

  inputCari.addEventListener("input", function () {
    renderTabelTransaksi(this.value);
  });
}

function handleLogout() {
  Swal.fire({
    title: "Konfirmasi Keluar",
    text: "Apakah Anda yakin ingin keluar dari sistem?",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#14532d",
    cancelButtonColor: "#d33",
    confirmButtonText: "Ya, Keluar",
    cancelButtonText: "Batal",
  }).then((result) => {
    if (result.isConfirmed) {
      window.location.href = "home.html";
    }
  });
}

window.addEventListener("DOMContentLoaded", () => {
  inisiasiDataAwal();
  loadDropdown();
  updateDashboard();
  renderTabelTransaksi();
  cariData();
});
