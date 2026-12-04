const daftarLeaderboard = document.getElementById("daftarLeaderboard");
const daftarRewardShop = document.getElementById("daftarRewardShop");
const saldoPoin = document.getElementById("saldoPoin");
const tabelRiwayatReward = document.getElementById("tabelRiwayatReward");

function ambilDataPoin() {
  try {
    const data = JSON.parse(
      localStorage.getItem("eksant_poin_mahasantri") || "[]",
    );

    if (!Array.isArray(data)) {
      throw new Error("Format data poin tidak valid.");
    }
    return data;
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Gagal Mengambil Data",
      text: error.message,
    });
    return [];
  }
}

function ambilPeriodeMinggu() {
  const sekarang = new Date();
  const hari = sekarang.getDay();
  const selisihSenin = hari === 0 ? 6 : hari - 1;
  const awalMinggu = new Date(sekarang);
  awalMinggu.setDate(sekarang.getDate() - selisihSenin);
  awalMinggu.setHours(0, 0, 0, 0);
  const akhirMinggu = new Date(awalMinggu);
  akhirMinggu.setDate(awalMinggu.getDate() + 7);
  akhirMinggu.setMilliseconds(-1);

  return {
    awalMinggu,
    akhirMinggu,
  };
}

function hitungPoinMingguan() {
  const daftarPoin = ambilDataPoin();
  const { awalMinggu, akhirMinggu } = ambilPeriodeMinggu();
  const hasilLeaderboard = daftarPoin.map((mahasantri) => {
    const riwayat = Array.isArray(mahasantri.riwayat) ? mahasantri.riwayat : [];
    const totalPoinMingguan = riwayat.reduce((total, transaksi) => {
      const tanggal = new Date(transaksi.tanggal);

      if (
        !isNaN(tanggal.getTime()) &&
        tanggal >= awalMinggu &&
        tanggal <= akhirMinggu
      ) {
        return total + Number(transaksi.poin || 0);
      }
      return total;
    }, 0);
    return {
      namaMahasantri: mahasantri.namaMahasantri,
      totalPoin: totalPoinMingguan,
    };
  });
  return hasilLeaderboard.sort((a, b) => b.totalPoin - a.totalPoin).slice(0, 6);
}

function tampilkanLeaderboard() {
  try {
    const hasilLeaderboard = hitungPoinMingguan();
    daftarLeaderboard.innerHTML = "";

    if (hasilLeaderboard.length === 0) {
      daftarLeaderboard.innerHTML = `
        <div class="text-center text-muted py-3">
          Belum ada data peringkat minggu ini.
        </div>
      `;

      return;
    }
    hasilLeaderboard.forEach((mahasantri, index) => {
      const baris = document.createElement("div");
      baris.innerHTML = `
        <span class="fw-bold">${index + 1}.</span>
        <span>${mahasantri.namaMahasantri}</span>
        <strong>${mahasantri.totalPoin} pts</strong>
      `;

      daftarLeaderboard.appendChild(baris);
    });
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Gagal Menampilkan Leaderboard",
      text: error.message,
    });
  }
}

function ambilDataReward() {
  try {
    const data = JSON.parse(localStorage.getItem("daftarReward") || "[]");
    if (!Array.isArray(data)) {
      throw new Error("Format data reward tidak valid.");
    }
    return data;
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Gagal Mengambil Reward",
      text: error.message,
    });
    return [];
  }
}

function tampilkanRewardShop() {
  try {
    const dataReward = ambilDataReward();
    const rewardAktif = dataReward.filter((reward) => {
      return String(reward.status).toLowerCase() === "tersedia";
    });
    daftarRewardShop.innerHTML = "";

    if (rewardAktif.length === 0) {
      daftarRewardShop.innerHTML = `
            <div class="text-center text-muted py-3">
            Belum ada reward yang tersedia.
            </div>
            `;
      return;
    }
    rewardAktif.forEach((reward) => {
      const item = document.createElement("div");
      item.className =
        "d-flex justify-content-between align-items-center gap-3 mb-3";
      const informasi = document.createElement("div");
      const nama = document.createElement("h6");
      nama.className = "fw-bold mb-1";
      nama.textContent = reward.nama;
      const deskripsi = document.createElement("p");
      deskripsi.className = "text-muted small mb-1";
      deskripsi.textContent = reward.deskripsi || "Tidak ada deskripsi.";
      const detail = document.createElement("small");
      detail.className = "text-muted";
      detail.textContent = `${reward.poin} pts • Stok: ${reward.stok}`;
      informasi.append(nama, deskripsi, detail);
      const tombol = document.createElement("button");
      tombol.type = "button";
      tombol.className = "btn btn-sm btn-primary btn-tukar-reward";
      tombol.textContent = "Tukar";
      tombol.dataset.rewardId = reward.id;

      if (Number(reward.stok) <= 0) {
        tombol.disabled = true;
        tombol.textContent = "Stok Habis";
      }
      item.append(informasi, tombol);
      daftarRewardShop.appendChild(item);
    });
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Gagal Menampilkan Reward",
      text: error.message,
    });
  }
}

function tampilkanSaldoPoin() {
  try {
    const session = JSON.parse(localStorage.getItem("ekSant_session"));

    if (!session || session.role !== "user") {
      throw new Error("Sesi Mahasantri tidak ditemukan.");
    }

    const daftarPoin = ambilDataPoin();

    const dataMahasantri = daftarPoin.find((mahasantri) => {
      return mahasantri.namaMahasantri === session.name;
    });

    const totalPoin = dataMahasantri
      ? Number(dataMahasantri.totalPoin) || 0
      : 0;

    saldoPoin.textContent = totalPoin.toLocaleString("id-ID");
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Gagal Memuat Saldo",
      text: error.message,
    });
  }
}

function prosesPenukaranReward(idReward) {
  try {
    // 1. Mengambil sesi Mahasantri
    const session = JSON.parse(localStorage.getItem("ekSant_session"));

    if (!session || session.role !== "user") {
      throw new Error("Sesi Mahasantri tidak ditemukan.");
    }

    // 2. Mengambil ulang data terbaru
    const daftarPoin = ambilDataPoin();
    const daftarReward = ambilDataReward();

    const dataMahasantri = daftarPoin.find((mahasantri) => {
      return mahasantri.namaMahasantri === session.name;
    });

    const rewardDipilih = daftarReward.find((reward) => {
      return String(reward.id) === String(idReward);
    });

    if (!dataMahasantri || !rewardDipilih) {
      throw new Error("Data Mahasantri atau reward tidak ditemukan.");
    }

    // 3. Memeriksa saldo, harga, dan stok terbaru
    const saldo = Number(dataMahasantri.totalPoin);
    const harga = Number(rewardDipilih.poin);
    const stok = Number(rewardDipilih.stok);

    if (!Number.isFinite(saldo) || saldo < 0) {
      throw new Error("Data saldo tidak valid.");
    }

    if (!Number.isFinite(harga) || harga <= 0) {
      throw new Error("Harga reward tidak valid.");
    }

    if (!Number.isFinite(stok) || stok <= 0) {
      throw new Error("Stok reward sudah habis.");
    }

    if (saldo < harga) {
      throw new Error("Saldo poin tidak mencukupi.");
    }

    if (String(rewardDipilih.status).toLowerCase() !== "tersedia") {
      throw new Error("Reward sudah tidak tersedia.");
    }

    // 4. Mengambil riwayat penukaran
    const riwayatReward = JSON.parse(
      localStorage.getItem("eksant_riwayat_reward") || "[]",
    );

    if (!Array.isArray(riwayatReward)) {
      throw new Error("Format riwayat penukaran tidak valid.");
    }

    // 5. Menghitung saldo dan stok baru
    dataMahasantri.totalPoin = saldo - harga;
    rewardDipilih.stok = stok - 1;

    // 6. Membuat catatan transaksi
    const transaksiBaru = {
      idTransaksi: "tukar_" + Date.now(),
      idReward: rewardDipilih.id,
      namaReward: rewardDipilih.nama,
      namaMahasantri: session.name,
      poinDigunakan: harga,
      tanggalPenukaran: new Date().toISOString(),
      status: "Berhasil",
    };

    riwayatReward.push(transaksiBaru);

    // 7. Menyimpan seluruh perubahan
    localStorage.setItem("eksant_poin_mahasantri", JSON.stringify(daftarPoin));

    localStorage.setItem("daftarReward", JSON.stringify(daftarReward));

    localStorage.setItem(
      "eksant_riwayat_reward",
      JSON.stringify(riwayatReward),
    );

    // 8. Memperbarui tampilan
    tampilkanSaldoPoin();
    tampilkanRewardShop();
    tampilkanLeaderboard();

    Swal.fire({
      icon: "success",
      title: "Penukaran Berhasil!",
      text: `Kamu berhasil menukarkan ${rewardDipilih.nama}.`,
      confirmButtonText: "Selesai",
    });
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Penukaran Gagal",
      text: error.message,
    });
  }
}

function tampilkanRiwayatReward() {
  try {
    const session = JSON.parse(localStorage.getItem("ekSant_session"));

    if (!session || session.role !== "user") {
      throw new Error("Sesi Mahasantri tidak ditemukan.");
    }

    const semuaRiwayat = JSON.parse(
      localStorage.getItem("eksant_riwayat_reward") || "[]",
    );

    if (!Array.isArray(semuaRiwayat)) {
      throw new Error("Format data riwayat reward tidak valid.");
    }

    const riwayatSaya = semuaRiwayat
      .filter((item) => item.namaMahasantri === session.name)
      .sort(
        (a, b) => new Date(b.tanggalPenukaran) - new Date(a.tanggalPenukaran),
      );

    tabelRiwayatReward.innerHTML = "";

    // Jika belum ada riwayat
    if (riwayatSaya.length === 0) {
      const baris = document.createElement("tr");
      const kolom = document.createElement("td");

      kolom.colSpan = 5;
      kolom.className = "text-center text-muted py-4";
      kolom.textContent = "Belum ada riwayat penukaran.";

      baris.appendChild(kolom);
      tabelRiwayatReward.appendChild(baris);

      return;
    }

    // Tampilkan seluruh riwayat pengguna
    riwayatSaya.forEach((item, index) => {
      const baris = document.createElement("tr");

      const tanggal = new Date(item.tanggalPenukaran);
      const tanggalFormat = Number.isNaN(tanggal.getTime())
        ? "Tanggal tidak valid"
        : new Intl.DateTimeFormat("id-ID", {
            dateStyle: "medium",
            timeStyle: "short",
          }).format(tanggal);

      const dataBaris = [
        index + 1,
        item.namaReward,
        `${Number(item.poinDigunakan) || 0} Pts`,
        tanggalFormat,
        item.status || "Tidak diketahui",
      ];

      dataBaris.forEach((isi) => {
        const kolom = document.createElement("td");
        kolom.textContent = isi;
        baris.appendChild(kolom);
      });

      tabelRiwayatReward.appendChild(baris);
    });
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Gagal Memuat Riwayat",
      text: error.message,
    });
  }
}

window.addEventListener("storage", (event) => {
  if (event.key === "eksant_poin_mahasantri") {
    tampilkanLeaderboard();
    tampilkanSaldoPoin();
  }

  if (event.key === "daftarReward") {
    tampilkanRewardShop();
  }

  if (event.key === "eksant_riwayat_reward") {
    tampilkanRiwayatReward();
  }
});

daftarRewardShop.addEventListener("click", function (event) {
  const tombol = event.target.closest(".btn-tukar-reward");

  if (!tombol) {
    return;
  }

  const idReward = tombol.dataset.rewardId;

  const dataReward = ambilDataReward();

  const rewardDipilih = dataReward.find((reward) => {
    return String(reward.id) === String(idReward);
  });

  if (!rewardDipilih) {
    Swal.fire({
      icon: "error",
      title: "Reward Tidak Ditemukan",
      text: "Data reward mungkin sudah dihapus oleh Admin.",
    });

    return;
  }

  // Mengambil sesi Mahasantri
  const session = JSON.parse(localStorage.getItem("ekSant_session"));

  // Mengambil data saldo
  const daftarPoin = ambilDataPoin();

  const dataMahasantri = daftarPoin.find((mahasantri) => {
    return mahasantri.namaMahasantri === session.name;
  });

  // Mengambil nilai saldo, harga, dan stok
  const saldo = Number(dataMahasantri?.totalPoin) || 0;
  const harga = Number(rewardDipilih.poin);
  const stok = Number(rewardDipilih.stok);

  // Validasi harga dan stok
  if (!Number.isFinite(harga) || harga <= 0) {
    Swal.fire({
      icon: "error",
      title: "Harga Tidak Valid",
      text: "Harga reward tidak dapat diproses.",
    });

    return;
  }

  if (!Number.isFinite(stok) || stok <= 0) {
    Swal.fire({
      icon: "warning",
      title: "Stok Habis",
      text: "Maaf, reward ini sudah tidak tersedia.",
    });

    tampilkanRewardShop();
    return;
  }

  // Validasi saldo
  if (saldo < harga) {
    Swal.fire({
      icon: "warning",
      title: "Poin Tidak Mencukupi",
      text: `Saldo kamu ${saldo} poin, sedangkan reward ini membutuhkan ${harga} poin.`,
    });

    return;
  }

  // Konfirmasi penukaran
  Swal.fire({
    icon: "question",
    title: "Konfirmasi Penukaran",
    text: `Kamu akan menukarkan ${rewardDipilih.nama} seharga ${harga} poin. Saldo setelah penukaran menjadi ${saldo - harga} poin.`,
    showCancelButton: true,
    confirmButtonText: "Ya, Tukarkan",
    cancelButtonText: "Batal",
    confirmButtonColor: "#198754",
    cancelButtonColor: "#6c757d",
  }).then((hasil) => {
    if (hasil.isConfirmed) {
      prosesPenukaranReward(idReward);
    }
  });
});

tampilkanLeaderboard();
tampilkanRewardShop();
tampilkanSaldoPoin();
tampilkanRiwayatReward();