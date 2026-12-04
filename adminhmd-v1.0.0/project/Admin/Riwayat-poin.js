// Mengambil elemen HTML
const totalPoin = document.getElementById("totalPoin");
const poinMasuk = document.getElementById("poinMasuk");
const poinKeluar = document.getElementById("poinKeluar");
const tabelRiwayatPoin = document.getElementById("tabelRiwayatPoin");
const emptyRiwayatPoin = document.getElementById("emptyRiwayatPoin");

// Mengambil data poin Mahasantri
function ambilDataPoin() {
  try {
    const data = JSON.parse(
      localStorage.getItem("eksant_poin_mahasantri") || "[]",
    );

    if (!Array.isArray(data)) {
      throw new Error("Format data poin Mahasantri tidak valid.");
    }

    return data;
  } catch (error) {
    throw new Error("Gagal mengambil data poin Mahasantri.");
  }
}

// Mengambil data penukaran reward
function ambilDataPenukaran() {
  try {
    const data = JSON.parse(
      localStorage.getItem("eksant_riwayat_reward") || "[]",
    );

    if (!Array.isArray(data)) {
      throw new Error("Format data penukaran reward tidak valid.");
    }

    return data;
  } catch (error) {
    throw new Error("Gagal mengambil data penukaran reward.");
  }
}

// Menggabungkan riwayat poin masuk dan keluar
function gabungkanRiwayatPoin() {
  try {
    const dataPoin = ambilDataPoin();
    const dataPenukaran = ambilDataPenukaran();

    let daftarRiwayat = [];

    // Mengambil riwayat poin masuk
    dataPoin.forEach((mahasantri) => {
      if (!Array.isArray(mahasantri.riwayat)) return;

      mahasantri.riwayat.forEach((riwayat) => {
        daftarRiwayat.push({
          id: riwayat.idLaporan,
          namaMahasantri: mahasantri.namaMahasantri,
          tanggal: riwayat.tanggal,
          keterangan: riwayat.namaMisi,
          jenis: "Masuk",
          jumlah: Number(riwayat.poin) || 0,
        });
      });
    });

    // Mengambil riwayat poin keluar
    dataPenukaran.forEach((riwayat) => {
      daftarRiwayat.push({
        id: riwayat.idTransaksi,
        namaMahasantri: riwayat.namaMahasantri,
        tanggal: riwayat.tanggalPenukaran,
        keterangan: riwayat.namaReward,
        jenis: "Keluar",
        jumlah: Number(riwayat.poinDigunakan) || 0,
      });
    });

    // Mengurutkan berdasarkan tanggal terbaru
    daftarRiwayat.sort((a, b) => {
      return new Date(b.tanggal) - new Date(a.tanggal);
    });

    return daftarRiwayat;
  } catch (error) {
    throw new Error("Gagal menggabungkan riwayat poin.");
  }
}

// Menghitung statistik riwayat poin
function hitungStatistikPoin(daftarRiwayat) {
  try {
    const totalPoinMasuk = daftarRiwayat
      .filter((item) => item.jenis === "Masuk")
      .reduce((total, item) => total + item.jumlah, 0);

    const totalPoinKeluar = daftarRiwayat
      .filter((item) => item.jenis === "Keluar")
      .reduce((total, item) => total + item.jumlah, 0);

    const totalSaldo = totalPoinMasuk - totalPoinKeluar;

    return {
      totalPoinMasuk,
      totalPoinKeluar,
      totalSaldo,
    };
  } catch (error) {
    throw new Error("Gagal menghitung statistik poin.");
  }
}

// Menampilkan statistik poin
function tampilkanStatistikPoin(daftarRiwayat) {
  try {
    const statistik = hitungStatistikPoin(daftarRiwayat);

    const formatPoin = (jumlah) => {
      return new Intl.NumberFormat("id-ID").format(jumlah);
    };

    totalPoin.textContent = formatPoin(statistik.totalSaldo);
    poinMasuk.textContent = formatPoin(statistik.totalPoinMasuk);
    poinKeluar.textContent = formatPoin(statistik.totalPoinKeluar);
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Gagal Menampilkan Statistik",
      text: error.message,
    });
  }
}

// Menampilkan riwayat poin ke tabel
function tampilkanTabelRiwayatPoin(daftarRiwayat) {
  try {
    tabelRiwayatPoin.innerHTML = "";

    // Mengatur tampilan ketika belum ada transaksi
    if (daftarRiwayat.length === 0) {
      emptyRiwayatPoin.style.display = "block";
      return;
    }

    emptyRiwayatPoin.style.display = "none";

    daftarRiwayat.forEach((item, index) => {
      const baris = document.createElement("tr");

      const dataBaris = [
        index + 1,
        item.namaMahasantri,
        formatTanggalPoin(item.tanggal),
        item.keterangan,
        item.jenis,
        `${new Intl.NumberFormat("id-ID").format(item.jumlah)} Pts`,
      ];

      dataBaris.forEach((nilai, posisi) => {
        const kolom = document.createElement("td");
        kolom.textContent = nilai;

        if ([0, 2, 4, 5].includes(posisi)) {
          kolom.classList.add("text-center");
        }

        baris.appendChild(kolom);
      });

      // Memberikan warna berdasarkan jenis transaksi
      const kolomJenis = baris.children[4];

      if (item.jenis === "Masuk") {
        kolomJenis.innerHTML = '<span class="badge bg-success">Masuk</span>';
      } else {
        kolomJenis.innerHTML = '<span class="badge bg-danger">Keluar</span>';
      }

      tabelRiwayatPoin.appendChild(baris);
    });
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Gagal Menampilkan Riwayat",
      text: error.message,
    });
  }
}

// Mengubah format tanggal transaksi
function formatTanggalPoin(tanggal) {
  const waktu = new Date(tanggal);

  if (Number.isNaN(waktu.getTime())) {
    return "Tanggal tidak valid";
  }

  return new Intl.DateTimeFormat("id-ID", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(waktu);
}

// Menjalankan seluruh proses riwayat poin
function tampilkanRiwayatPoin() {
  try {
    const daftarRiwayat = gabungkanRiwayatPoin();

    tampilkanStatistikPoin(daftarRiwayat);
    tampilkanTabelRiwayatPoin(daftarRiwayat);
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Gagal Memuat Riwayat Poin",
      text: error.message,
    });
  }
}

// Menjalankan fungsi saat halaman dibuka
tampilkanRiwayatPoin();