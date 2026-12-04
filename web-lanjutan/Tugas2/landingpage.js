const dataAwal = [
  {
    id: 1,
    foto: "img/photo1.jpg",
    title: "Bantuan Alat Sekolah",
    deskripsi:
      "Sediakan buku dan alat tulis lengkap untuk anak-anak kurang mampu di pelosok negeri.",
  },

  {
    id: 2,
    foto: "img/photo2.jpg",
    title: "Paket pangan keluarga",
    deskripsi:
      "Salurkan bantuan bahan pokok makanan untuk keluarga prasejahtera yang membutuhkan.",
  },

  {
    id: 3,
    foto: "img/photo3.jpg",
    title: "Bantuan biaya medis",
    deskripsi:
      "Ulurkan tangan untuk meringankan biaya pengobatan pasien dhuafa yang sakit keras.",
  },

  {
    id: 4,
    foto: "img/photo4.jpg",
    title: "Aksi Tanam Pohon",
    deskripsi:
      "Mari hijaukan kembali bumi kita melalui donasi bibit dan perawatan hutan.",
  },
  {
    id: 5,
    foto: "img/photo5.jpg",
    title: "Tanggap Bencana Alam",
    deskripsi:
      "Berikan bantuan darurat evakuasi, tenda, dan logistik bagi korban bencana.",
  },
  {
    id: 6,
    foto: "img/photo6.jpg",
    title: "Santunan Anak Yatim",
    deskripsi:
      "Bagikan kebahagiaan dan santunan rutin untuk anak-anak yatim piatu.",
  },
  {
    id: 7,
    foto: "img/photo7.jpg",
    title: "Sumur & Air Bersih",
    deskripsi:
      "Wujudkan pembangunan sumur bor dan sarana air bersih untuk desa yang mengalami kekeringan.",
  },
  {
    id: 8,
    foto: "img/photo8.jpg",
    title: "Renovasi Fasilitas Umum",
    deskripsi:
      "Dukung perbaikan sarana ibadah dan fasilitas umum yang layak di perkampungan.",
  },
];

const kunciStorage = "dataDonasi";

if (localStorage.getItem(kunciStorage) === null) {
  localStorage.setItem(kunciStorage, JSON.stringify(dataAwal));
}

function tampilkanDonasi() {
  const dataDonasi = JSON.parse(localStorage.getItem(kunciStorage));

  dataDonasi.forEach(function (donasi) {
    const card = document.getElementById(`cardDonasi${donasi.id}`);

    if (card === null) {
      return;
    }

    const gambar = card.querySelector(".card-img-top");
    const judul = card.querySelector(".card-title");
    const deskripsi = card.querySelector(".card-text");

    gambar.src = donasi.foto;
    gambar.alt = donasi.title;
    judul.textContent = donasi.title;
    deskripsi.textContent = donasi.deskripsi;
  });
}
tampilkanDonasi();
