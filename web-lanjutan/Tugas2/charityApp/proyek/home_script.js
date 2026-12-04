KEY_BANTUAN = "daftar_charity";
if (!localStorage.getItem(KEY_BANTUAN)) {
  const data_bantuan = [
    {
      judul: "Bantuan Alat Sekolah",
      deskripsi:
        "Sediakan buku dan alat tulis lengkap untuk anak-anak kurang mampu di pelosok negeri.",
      img: "1.jpg",
    },
    {
      judul: "Paket Pangan Keluarga",
      deskripsi:
        "Salurkan bantuan bahan pokok makanan untuk keluarga prasejahtera yang membutuhkan.",
      img: "2.jpg",
    },
    {
      judul: "Bantuan Biaya Medis",
      deskripsi:
        "Ulurkan tangan untuk meringankan biaya pengobatan pasien dhuafa yang sakit keras.",
      img: "3.jpg",
    },
    {
      judul: "Aksi Tanam Pohon",
      deskripsi:
        "Mari hijaukan kembali bumi kita melalui donasi bibit pohon dan perawatan hutan.",
      img: "4.jpg",
    },
    {
      judul: "Tanggap Bencana Alam",
      deskripsi:
        "Berikan bantuan darurat evakuasi, tenda, dan logistik bagi korban bencana.",
      img: "5.jpg",
    },
    {
      judul: "Santunan Anak Yatim",
      deskripsi:
        "Bagikan kebahagiaan dan santunan rutin untuk anak-anak yatim piatu.",
      img: "6.jpg",
    },
    {
      judul: "Sumur & Air Bersih",
      deskripsi:
        "Wujudkan pembangunan sumur bor dan sarana air bersih untuk desa kekeringan.",
      img: "7.jpg",
    },
    {
      judul: "Renovasi Fasilitas Umum",
      deskripsi:
        "Dukung perbaikan sarana ibadah dan fasilitas umum yang layak di perkampungan.",
      img: "8.jpg",
    },
  ];
  localStorage.setItem(KEY_BANTUAN, JSON.stringify(data_bantuan));
}

const tampilBantuan = () => {
  let rowCard = document.getElementById("rowCard");
  const getBantuan = localStorage.getItem(KEY_BANTUAN);
  const parseBantuan = JSON.parse(getBantuan);

  parseBantuan.forEach((element) => {
    let col = `
    <div class="col-md-3">
          <div class="card h-100 shadow-sm">
            <img
              src="card/${element.img}"
              class="card-img-top"
              alt="Donasi Pendidikan"
            />
            <div class="card-body d-flex flex-column">
              <h5 class="card-title fw-bold">${element.judul}</h5>
              <p class="card-text text-muted small">
                ${element.deskripsi}
              </p>
              <a href="#" class="btn btn-custom-green mt-auto w-100"
                >Donasi Sekarang</a
              >
            </div>
          </div>
        </div>
    `;

    rowCard.innerHTML += col;
  });
};

tampilBantuan();
