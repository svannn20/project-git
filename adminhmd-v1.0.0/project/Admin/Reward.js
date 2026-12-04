const tabelReward = document.getElementById("tabelReward");
const emptyReward = document.getElementById("emptyReward");
const cariReward = document.getElementById("cariReward");
const modalDetailReward = document.getElementById("modalDetailReward");
const detailNamaReward = document.getElementById("detailNamaReward");
const detailDeskripsiReward = document.getElementById("detailDeskripsiReward");
const detailPoinReward = document.getElementById("detailPoinReward");
const detailStokReward = document.getElementById("detailStokReward");
const detailKategoriReward = document.getElementById("detailKategoriReward");
const detailStatusReward = document.getElementById("detailStatusReward");

let daftarReward = JSON.parse(localStorage.getItem("daftarReward")) || [];

function tampilkanReward(dataReward = daftarReward) {
  tabelReward.innerHTML = "";

  if (daftarReward.length === 0) {
    emptyReward.style.display = "block";

    emptyReward.querySelector("span").textContent =
      daftarReward.length === 0 ? "Belum ada reward" : "Reward tidak ditemukan";
    return;
  }

  emptyReward.style.display = "none";

  dataReward.forEach((reward, index) => {
    const baris = document.createElement("tr");

    baris.innerHTML = `
      <td class="text-center">${index + 1}</td>
      <td>${reward.nama}</td>
      <td>${reward.deskripsi}</td>
      <td class="text-center">${reward.poin}</td>
      <td class="text-center">${reward.stok}</td>
      <td class="text-center">${reward.status}</td>
      <td class="text-center">
      <button
      class="btn btn-sm btn-info"
      onclick="detailReward(${reward.id})"
      >
      <i class="bi bi-eye-fill"></i>
      </button>
      <button
      class="btn btn-sm btn-danger"
      onclick="hapusReward(${reward.id})"
      >
      <i class="bi bi-trash-fill"></i>
      </button>
      </td>
      `;
    tabelReward.appendChild(baris);
  });
}

function cariDataReward() {
  const kataKunci = cariReward.value.toLowerCase().trim();

  const hasilPencarian = daftarReward.filter((reward) => {
    return (
      reward.nama.toLowerCase().includes(kataKunci) ||
      reward.deskripsi.toLowerCase().includes(kataKunci) ||
      reward.kategori.toLowerCase().includes(kataKunci) ||
      reward.status.toLowerCase().includes(kataKunci)
    );
  });

  tampilkanReward(hasilPencarian);
}

function detailReward(id) {
  const reward = daftarReward.find((item) => item.id === id);

  if (!reward) {
    Swal.fire({
      icon: "error",
      title: "Reward Tidak Ditemukan",
      text: "Data reward tidak tersedia.",
    });

    return;
  }

  detailNamaReward.textContent = reward.nama;
  detailDeskripsiReward.textContent = reward.deskripsi;
  detailPoinReward.textContent = reward.poin;
  detailStokReward.textContent = reward.stok;
  detailKategoriReward.textContent = reward.kategori;
  detailStatusReward.textContent = reward.status;

  const modal = bootstrap.Modal.getOrCreateInstance(modalDetailReward);
  modal.show();
}

function hapusReward(id) {
  const reward = daftarReward.find((item) => item.id === id);

  if (!reward) {
    Swal.fire({
      icon: "error",
      title: "Reward Tidak Ditemukan",
      text: "Data reward tidak tersedia.",
    });

    return;
  }

  Swal.fire({
    title: "Hapus Reward?",
    text: `Apakah kamu yakin ingin menghapus ${reward.nama}?`,
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#6c757d",
    confirmButtonText: "Ya, Hapus",
    cancelButtonText: "Batal",
  }).then((result) => {
    if (result.isConfirmed) {
      daftarReward = daftarReward.filter((item) => item.id !== id);

      localStorage.setItem("daftarReward", JSON.stringify(daftarReward));

      tampilkanReward();

      Swal.fire({
        icon: "success",
        title: "Berhasil!",
        text: "Reward berhasil dihapus.",
        showConfirmButton: false,
        timer: 2000,
      });
    }
  });
}

tampilkanReward();
cariReward.addEventListener('input', cariDataReward);