let daftarMisi = JSON.parse(localStorage.getItem("daftarmisi")) || [];

const totalMisi = document.getElementById("totalMisi");
const misiAktif = document.getElementById("misiAktif");
const misiNonaktif = document.getElementById("misiNonaktif");
const tabelMisi = document.getElementById("daftarMisi");
const emptyStateMisi = document.getElementById("emptyStateMisi");
const formEditMisi = document.getElementById("formEditMisi");
const editNamaMisi = document.getElementById("editNamaMisi");
const editDeskripsiMisi = document.getElementById("editDeskripsiMisi");
const editPoinMisi = document.getElementById("editPoinMisi");
const editWaktuMulai = document.getElementById("editWaktuMulai");
const editWaktuBerakhir = document.getElementById("editWaktuBerakhir");
const editKategoriMisi = document.getElementById("editKategoriMisi");
const editStatusMisi = document.getElementById("editStatusMisi");
const cariMisiInput = document.getElementById("cariMisi");
const filterStatusMisi = document.getElementById("filterStatusMisi");

let idMisiSedangDiedit = null;

// WARNA BADGE KATEGORI
function warnaKategoriMisi(kategori) {
  switch (kategori) {
    case "Kebersihan":
      return "bg-primary";
    case "Ibadah":
      return "bg-info";
    case "Kedisiplinan":
      return "bg-warning text-dark";
    default:
      return "bg-secondary";
  }
}

function tampilkanMisi(dataMisi = daftarMisi) {
  tabelMisi.innerHTML = "";

  if (dataMisi.length === 0) {
    emptyStateMisi.style.display = "block";

    if (daftarMisi.length === 0) {
      emptyStateMisi.textContent = "Belum ada misi.";
    } else {
      emptyStateMisi.textContent = "Misi tidak ditemukan.";
    }
    return;
  }

  emptyStateMisi.style.display = "none";

  dataMisi.forEach((misi, index) => {
    const baris = document.createElement("tr");
    baris.innerHTML = `
      <td class="text-center">${index + 1}</td>
      <td>${misi.nama}</td>
      <td>
        <span class="badge ${warnaKategoriMisi(misi.kategori)}">
          ${misi.kategori}
        </span>
      </td>
      <td class="text-center">${misi.waktuMulai} - ${misi.waktuBerakhir}</td>
      <td class="text-center">${misi.poin} Poin</td>
      <td class="text-center">${misi.status}</td>
      <td class="text-center">
        <button class="btn btn-sm btn-info" data-aksi="detail" data-id="${misi.id}">
          <i class="bi bi-eye-fill"></i>
        </button>
        <button class="btn btn-sm btn-warning" data-aksi="edit" data-id="${misi.id}">
          <i class="bi bi-pencil-square"></i>
        </button>
        <button class="btn btn-sm btn-danger" data-aksi="hapus" data-id="${misi.id}">
          <i class="bi bi-trash-fill"></i>
        </button>
      </td>
    `;
    tabelMisi.appendChild(baris);
  });
}

function updateMisiMetrics() {
  totalMisi.textContent = daftarMisi.length;
  const jumlahAktif = daftarMisi.filter(
    (misi) => misi.status === "Aktif",
  ).length;

  misiAktif.textContent = jumlahAktif;
  const jumlahNonaktif = daftarMisi.filter(
    (misi) => misi.status === "Nonaktif",
  ).length;
  misiNonaktif.textContent = jumlahNonaktif;
}

tabelMisi.addEventListener("click", function (event) {
  const tombol = event.target.closest("button[data-aksi]");
  if (!tombol) return;

  const aksi = tombol.dataset.aksi;
  const id = tombol.dataset.id;

  if (aksi === "hapus") {
    hapusMisi(id);
  }

  if (aksi === "detail") {
    detailMisi(id);
  }

  if (aksi === "edit") {
    editMisi(id);
  }
});

function hapusMisi(id) {
  Swal.fire({
    title: "Apakah Anda yakin?",
    text: "Misi ini akan dihapus secara permanen.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Ya, hapus!",
    cancelButtonText: "Batal",
    confirmButtonColor: "#d33",
    cancelButtonColor: "#3085d6",
  }).then((result) => {
    if (result.isConfirmed) {
      daftarMisi = daftarMisi.filter((misi) => {
        return String(misi.id) !== String(id);
      });
      localStorage.setItem("daftarmisi", JSON.stringify(daftarMisi));
      tampilkanMisi();
      updateMisiMetrics();

      Swal.fire({
        title: "Misi Dihapus",
        text: "Misi telah berhasil dihapus.",
        icon: "success",
        showConfirmButton: false,
        timer: 2000,
      });
    }
  });
}

function detailMisi(id) {
  const misi = daftarMisi.find((misi) => String(misi.id) === String(id));
  if (!misi) return;

  document.getElementById("detailNamaMisi").textContent = misi.nama;
  document.getElementById("detailDeskripsi").textContent = misi.deskripsi;
  document.getElementById("detailPoin").textContent = misi.poin;
  document.getElementById("detailWaktuMulai").textContent = misi.waktuMulai;
  document.getElementById("detailWaktuBerakhir").textContent =
    misi.waktuBerakhir;
  document.getElementById("detailKategori").textContent = misi.kategori;
  document.getElementById("detailStatus").textContent = misi.status;

  const modal = new bootstrap.Modal(document.getElementById("modalDetailMisi"));
  modal.show();
}

function editMisi(id) {
  const misi = daftarMisi.find((misi) => String(misi.id) === String(id));
  if (!misi) return;

  idMisiSedangDiedit = id;
  editNamaMisi.value = misi.nama;
  editDeskripsiMisi.value = misi.deskripsi;
  editPoinMisi.value = misi.poin;
  editWaktuMulai.value = misi.waktuMulai;
  editWaktuBerakhir.value = misi.waktuBerakhir;
  editKategoriMisi.value = misi.kategori;
  editStatusMisi.value = misi.status;

  const modal = bootstrap.Modal.getOrCreateInstance(
    document.getElementById("modalEditMisi"),
  );
  modal.show();
}

formEditMisi.addEventListener("submit", function (event) {
  event.preventDefault();

  const nama = editNamaMisi.value.trim();
  const deskripsi = editDeskripsiMisi.value.trim();
  const poin = Number(editPoinMisi.value);
  const waktuMulai = editWaktuMulai.value;
  const waktuBerakhir = editWaktuBerakhir.value;
  const kategori = editKategoriMisi.value.trim();
  const status = editStatusMisi.value;
  const kataDeskripsi = deskripsi.split(/\s+/);

  if (
    nama.length < 3 ||
    deskripsi.length < 8 ||
    kataDeskripsi.length < 2 ||
    !Number.isInteger(poin) ||
    poin <= 0 ||
    !waktuMulai ||
    !waktuBerakhir ||
    waktuMulai === waktuBerakhir ||
    !kategori ||
    !status
  ) {
    Swal.fire({
      title: "Data Tidak Valid",
      text: "Periksa kembali seluruh data misi sebelum menyimpan.",
      icon: "warning",
    });
    return;
  }

  if (!Number.isFinite(poin) || poin <= 0) {
    Swal.fire({
      title: "Poin Tidak Valid",
      text: "Poin harus berupa angka lebih dari 0.",
      icon: "warning",
    });
    return;
  }

  if (waktuMulai === waktuBerakhir) {
    Swal.fire({
      title: "Waktu Tidak Valid",
      text: "Waktu mulai dan berakhir tidak boleh sama.",
      icon: "warning",
    });
    return;
  }

  const indexMisi = daftarMisi.findIndex(
    (misi) => String(misi.id) === String(idMisiSedangDiedit),
  );

  if (indexMisi === -1) return;

  daftarMisi[indexMisi] = {
    ...daftarMisi[indexMisi],
    nama: nama,
    deskripsi: deskripsi,
    poin: poin,
    waktuMulai: waktuMulai,
    waktuBerakhir: waktuBerakhir,
    kategori: kategori,
    status: status,
  };

  localStorage.setItem("daftarmisi", JSON.stringify(daftarMisi));

  tampilkanMisi();
  updateMisiMetrics();

  const modal = bootstrap.Modal.getInstance(
    document.getElementById("modalEditMisi"),
  );

  modal.hide();

  Swal.fire({
    title: "Berhasil!",
    text: "Data misi berhasil diperbarui.",
    icon: "success",
    showConfirmButton: false,
    timer: 2000,
  });

  idMisiSedangDiedit = null;
});

tampilkanMisi();
updateMisiMetrics();

function cariMisi() {
  const kunci = cariMisiInput.value.toLowerCase().trim();
  const status = filterStatusMisi.value;

  const hasilPencarian = daftarMisi.filter((misi) => {
    const cocokKunci =
      misi.nama.toLowerCase().includes(kunci) ||
      misi.kategori.toLowerCase().includes(kunci);

    const cocokStatus = status === "Semua" || misi.status === status;

    return cocokKunci && cocokStatus;
  });

  tampilkanMisi(hasilPencarian);
}

cariMisiInput.addEventListener("input", cariMisi);
filterStatusMisi.addEventListener("change", cariMisi);
