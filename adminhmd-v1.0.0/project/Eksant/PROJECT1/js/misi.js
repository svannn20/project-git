(function () {
  // 1. PENGATURAN
  const JAM_UJI = null;
  const MIN_CATATAN = 10;
  const STORAGE_KEY = "eksant_misi_harian_v1";

  // 2. ALAT BANTU KECIL
  function el(id) {
    const elemen = document.getElementById(id);
    if (!elemen) console.error('contoh.js: id "' + id + '" tidak ada di HTML.');
    return elemen;
  }

  function dua(angka) {
    return String(angka).padStart(2, "0");
  }

  function jamKeDetik(teks) {
    const bagian = teks.split(":");
    return (
      Number(bagian[0]) * 3600 + Number(bagian[1]) * 60 + Number(bagian[2] || 0)
    );
  }

  function formatWaktu(detik) {
    return (
      dua(Math.floor(detik / 3600)) +
      ":" +
      dua(Math.floor((detik % 3600) / 60)) +
      ":" +
      dua(detik % 60)
    );
  }

  function detikAsli() {
    const d = new Date();
    return d.getHours() * 3600 + d.getMinutes() * 60 + d.getSeconds();
  }

  const geser = JAM_UJI ? jamKeDetik(JAM_UJI) - detikAsli() : 0;
  function detikSekarang() {
    return (detikAsli() + geser + 86400) % 86400;
  }

  function ikon(nama) {
    return '<i class="bi bi-' + nama + '" aria-hidden="true"></i> ';
  }

  function tanggalHariIni() {
    return new Date().toLocaleDateString("id-ID");
  }

  function muatDariStorage() {
    try {
      const mentah = localStorage.getItem(STORAGE_KEY);
      if (!mentah) return {};

      const data = JSON.parse(mentah);
      if (data.tanggal !== tanggalHariIni()) {
        localStorage.removeItem(STORAGE_KEY);
        return {};
      }
      return data.misi || {};
    } catch (err) {
      console.error("Gagal memuat dari localStorage:", err);
      return {};
    }
  }

  function simpanKeStorage() {
    try {
      const dataMisi = {};

      daftarMisi.forEach(function (m) {
        dataMisi[m.id] = {
          peserta: m.peserta,
          mahasantri: m.mahasantri,
        };
      });

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          tanggal: tanggalHariIni(),
          misi: dataMisi,
        }),
      );
    } catch (err) {
      console.error("Gagal menyimpan ke localStorage:", err);
    }
  }

  // 3. ELEMEN HTML
  const daftarKartuMisi = el("daftarKartuMisi");

  const banner = {
    label: el("bannerLabel"),
    judul: el("bannerTitle"),
    labelWaktu: el("timerLabel"),
    waktu: el("countdown"),
    bar: el("timeBar"),
    live: el("liveDot"),
  };

  const modalEl = el("modalLapor");
  const modal = new bootstrap.Modal(modalEl);
  const elNamaMisi = el("laporNamaMisi");
  const inputCatatan = el("laporCatatan");
  const kotakSetuju = el("laporSetuju");

  const elError = el("laporError");
  const tombolKirim = el("laporKirim");

  // 4. DATA MISI
  const daftarMisi = [];
  const sessionAktif = JSON.parse(localStorage.getItem("ekSant_session"));
  const namaMahasantri = sessionAktif?.name;
  const dataTersimpan = muatDariStorage();
  const dataAdmin = JSON.parse(localStorage.getItem("daftarmisi")) || [];
  const misiAktif = dataAdmin.filter(function (misi) {
    return misi.status === "Aktif";
  });
  function buatKartuMisi(misi) {
    const kartu = document.createElement("div");
    kartu.className = "col-12 col-md-6 col-xl-4";
    kartu.innerHTML = `
        <article class="card mission-card h-100">
            <div class="card-body d-flex flex-column">
                <div class="mission-point mission-point-muted">
                    <span class="mission-point-icon">
                        <i class="bi bi-star-fill" aria-hidden="true"></i>
                    </span>
                    <span class="mission-point-text">
                        +${misi.poin} POIN
                    </span>
                </div>
                <h5 class="mission-name">${misi.nama}</h5>
                <p class="mission-time">
                    <i class="bi bi-clock" aria-hidden="true"></i>
                    ${misi.waktuMulai}–${misi.waktuBerakhir}
                </p>
                <div class="mt-auto">
                    <p class="mission-status status-pending" data-status>
                        Memuat status…
                    </p>
                    <div data-quota hidden>
                        <div class="quota-bar">
                            <div class="quota-bar-fill"></div>
                        </div>
                    </div>
                    <button
                        class="btn btn-mission btn-mission-disabled w-100"
                        type="button"
                        data-action
                        disabled>
                        Memuat…
                    </button>
                </div>
            </div>
        </article>
    `;
    daftarKartuMisi.appendChild(kartu);
    const riwayat = dataTersimpan[misi.id] || {};
    const dataPengguna = riwayat.mahasantri?.[namaMahasantri] || {};
    daftarMisi.push({
      id: misi.id,
      kartu: kartu.querySelector(".mission-card"),
      nama: misi.nama,
      poin: misi.poin,
      jadwal: misi.waktuMulai + "–" + misi.waktuBerakhir,
      mulai: jamKeDetik(misi.waktuMulai),
      selesai: jamKeDetik(misi.waktuBerakhir),
      kuotaMaks: 15,
      peserta: riwayat.peserta || 0,
      laporan: dataPengguna.laporan || "belum",
      mahasantri: riwayat.mahasantri || {},
      blokPoin: kartu.querySelector(".mission-point"),
      status: kartu.querySelector("[data-status]"),
      kuota: kartu.querySelector("[data-quota]"),
      isiKuota: kartu.querySelector(".quota-bar-fill"),
      tombol: kartu.querySelector("[data-action]"),
    });
  }
  daftarKartuMisi.innerHTML = "";
  misiAktif.forEach(function (misi) {
    buatKartuMisi(misi);
  });
  if (daftarMisi.length === 0) {
    daftarKartuMisi.innerHTML = `
        <div class="col-12 text-center">
            <p class="text-muted">
                Belum ada misi aktif saat ini.
            </p>
        </div>
    `;
  }
  function cekWaktu(misi, sekarang) {
    // Misi yang melewati tengah malam
    if (misi.selesai < misi.mulai) {
      if (sekarang >= misi.mulai || sekarang < misi.selesai) {
        return "buka";
      }
      if (sekarang >= misi.selesai && sekarang < misi.mulai) {
        return "akan";
      }
    }
    // Misi dengan jadwal normal
    if (sekarang < misi.mulai) return "akan";
    if (sekarang >= misi.selesai) return "tutup";
    return "buka";
  }

  // 5. KARTU
  const WARNA_POIN = {
    tutup: "mission-point-danger",
    buka: "mission-point-success",
    akan: "mission-point-muted",
  };

  function infoKartu(misi, waktu) {
    if (misi.laporan === "menunggu") {
      return {
        kelas: "status-pending",
        ikonStatus: "hourglass-split",
        teksStatus: "Menunggu verifikasi admin",
        ikonTombol: "hourglass-split",
        teksTombol: "Menunggu verifikasi",
        aktif: false,
      };
    }

    if (misi.laporan === "disetujui") {
      return {
        kelas: "status-success",
        ikonStatus: "check-circle-fill",
        teksStatus: "Misi telah diselesaikan",
        ikonTombol: "check-circle-fill",
        teksTombol: "Sudah diselesaikan",
        aktif: false,
      };
    }

    if (waktu === "tutup") {
      return {
        kelas: "status-danger",
        ikonStatus: "x-circle-fill",
        teksStatus: "Tutup • waktu berakhir",
        ikonTombol: "slash-circle",
        teksTombol: "Tidak tersedia",
        aktif: false,
      };
    }
    if (waktu === "akan") {
      return {
        kelas: "status-pending",
        ikonStatus: "hourglass-split",
        teksStatus: "Belum dimulai",
        ikonTombol: "slash-circle",
        teksTombol: "Tidak tersedia",
        aktif: false,
      };
    }
    if (misi.peserta >= misi.kuotaMaks) {
      return {
        kelas: "status-danger",
        ikonStatus: "exclamation-circle-fill",
        teksStatus: "Kuota habis",
        ikonTombol: "slash-circle",
        teksTombol: "Kuota penuh",
        aktif: false,
      };
    }
    return {
      kelas: "status-success",
      ikonStatus: "check-circle-fill",
      teksStatus: "peserta: " + misi.peserta + " / " + misi.kuotaMaks,
      ikonTombol: "send-fill",
      teksTombol: "Kirim laporan",
      aktif: true,
    };
  }

  function tampilkanKartu(misi, sekarang) {
    const waktu = cekWaktu(misi, sekarang);
    const info = infoKartu(misi, waktu);

    misi.blokPoin.classList.remove(
      "mission-point-danger",
      "mission-point-success",
      "mission-point-muted",
    );
    misi.blokPoin.classList.add(WARNA_POIN[waktu]);

    misi.kartu.classList.toggle("mission-card-active", waktu === "buka");

    misi.status.classList.remove(
      "status-danger",
      "status-success",
      "status-pending",
    );
    misi.status.classList.add(info.kelas);
    misi.status.innerHTML = ikon(info.ikonStatus) + info.teksStatus;

    misi.tombol.disabled = !info.aktif;
    misi.tombol.innerHTML = ikon(info.ikonTombol) + info.teksTombol;
    misi.tombol.classList.toggle("btn-mission-active", info.aktif);
    misi.tombol.classList.toggle("btn-mission-disabled", !info.aktif);

    misi.kuota.hidden = waktu !== "buka";
    const persen =
      misi.kuotaMaks > 0 ? (misi.peserta / misi.kuotaMaks) * 100 : 0;
    misi.isiKuota.style.width = persen + "%";
  }

  // 6. BANNER
  function isiBanner(label, judul, labelWaktu, waktu, persen, live) {
    banner.label.textContent = label;
    banner.judul.textContent = judul;
    banner.labelWaktu.textContent = labelWaktu;
    banner.waktu.textContent = waktu;
    banner.bar.style.width = persen + "%";
    banner.live.hidden = !live;
  }

  function tampilkanBanner(sekarang) {
    const buka = daftarMisi.find((m) => cekWaktu(m, sekarang) === "buka");
    const berikut = daftarMisi
      .filter((m) => cekWaktu(m, sekarang) === "akan")
      .map((m) => ({
        misi: m,
        selisih: (m.mulai - sekarang + 86400) % 86400,
      }))
      .sort((a, b) => a.selisih - b.selisih)[0];

    if (buka) {
      let durasi = buka.selesai - buka.mulai;

      if (durasi < 0) {
        durasi += 86400;
      }

      let berlalu = sekarang - buka.mulai;
      if (berlalu < 0) {
        berlalu += 86400;
      }

      const sisaWaktu = durasi - berlalu;
      const persen = (berlalu / durasi) * 100;

      isiBanner(
        "Misi aktif saat ini",
        buka.nama + " • " + buka.jadwal,
        "Sisa waktu",
        formatWaktu(sisaWaktu),
        persen,
        true,
      );
    } else if (berikut) {
      isiBanner(
        "Misi berikutnya",
        berikut.misi.nama + " • " + berikut.misi.jadwal,
        "Mulai dalam",
        formatWaktu(berikut.selisih),
        0,
        false,
      );
    } else {
      isiBanner(
        "Misi hari ini",
        "Semua misi hari ini telah berakhir",
        "Sisa waktu",
        "--:--:--",
        0,
        false,
      );
    }
  }

  function perbarui() {
    const sekarang = detikSekarang();
    daftarMisi.forEach((misi) => tampilkanKartu(misi, sekarang));
    tampilkanBanner(sekarang);
  }

  // 7. MODAL LAPORAN
  let misiDipilih = null;

  function tampilkanError(pesan) {
    elError.textContent = pesan;
    elError.hidden = pesan === "";
  }

  daftarMisi.forEach(function (misi) {
    misi.tombol.addEventListener("click", function () {
      if (misi.tombol.disabled) return;
      misiDipilih = misi;
      elNamaMisi.textContent = misi.nama;
      modal.show();
    });
  });

  tombolKirim.addEventListener("click", function () {
    const catatan = inputCatatan.value.trim();

    if (catatan.length < MIN_CATATAN) {
      tampilkanError("Catatan minimal " + MIN_CATATAN + " karakter.");
      return;
    }
    if (!kotakSetuju.checked) {
      tampilkanError("Centang pernyataan terlebih dahulu.");
      return;
    }
    if (cekWaktu(misiDipilih, detikSekarang()) !== "buka") {
      tampilkanError("Waktu misi sudah berakhir.");
      return;
    }
    if (misiDipilih.peserta >= misiDipilih.kuotaMaks) {
      tampilkanError("Kuota misi ini sudah penuh.");
      return;
    }

    const session = JSON.parse(localStorage.getItem("ekSant_session"));

    if (!session || session.role !== "user") {
      tampilkanError("Sesi login tidak ditemukan. Silakan login kembali.");
      return;
    }

    const daftarLaporan =
      JSON.parse(localStorage.getItem("eksant_laporan_misi")) || [];
    const laporanBaru = {
      id: "laporan_" + Date.now(),
      idMisi: misiDipilih.id,
      namaMisi: misiDipilih.nama,
      namaMahasantri: session.name,
      poin: misiDipilih.poin,
      catatan: catatan,
      tanggalKirim: new Date().toISOString(),
      status: "menunggu",
      tanggalVerifikasi: null,
    };

    daftarLaporan.push(laporanBaru);

    console.log("A. Data laporan sebelum disimpan:", daftarLaporan);

    localStorage.setItem("eksant_laporan_misi", JSON.stringify(daftarLaporan));

    console.log(
      "B. Data laporan setelah disimpan:",
      localStorage.getItem("eksant_laporan_misi"),
    );

    // Simpan status laporan milik Mahasantri
    misiDipilih.mahasantri[namaMahasantri] = {
      laporan: "menunggu",
      idLaporan: laporanBaru.id,
    };

    // Tambahkan jumlah peserta secara global
    misiDipilih.peserta = Math.min(
      misiDipilih.kuotaMaks,
      misiDipilih.peserta + 1,
    );

    // Simpan perubahan
    simpanKeStorage();

    modal.hide();
    perbarui();
  });

  modalEl.addEventListener("hidden.bs.modal", function () {
    inputCatatan.value = "";
    kotakSetuju.checked = false;
    tampilkanError("");
  });

  // 8. JALANKAN
  perbarui();
  setInterval(perbarui, 1000);

  // 9. SINKRONISASI DATA MISI
  window.addEventListener("storage", function (event) {
    if (event.key === "daftarmisi" || event.key === STORAGE_KEY) {
      window.location.reload();
    }
  });
})();
