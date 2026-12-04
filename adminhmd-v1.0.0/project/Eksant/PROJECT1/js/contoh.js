(function () {
  "use strict";

  // 1. PENGATURAN
  var JAM_SIMULASI = null;
  var MIN_CATATAN = 10;

  // 2. FUNGSI BANTU

  function dua(angka) {
    return String(angka).padStart(2, "0");
  }

  function jamKeDetik(teks) {
    var bagian = teks.split(":");
    return Number(bagian[0]) * 3600 + Number(bagian[1]) * 60;
  }

  function formatWaktu(totalDetik) {
    var jam = Math.floor(totalDetik / 3600);
    var menit = Math.floor((totalDetik % 3600) / 60);
    var detik = totalDetik % 60;
    return dua(jam) + ":" + dua(menit) + ":" + dua(detik);
  }

  var selisihMs = 0;
  if (JAM_SIMULASI) {
    var p = JAM_SIMULASI.split(":");
    var simulasi = new Date();
    simulasi.setHours(Number(p[0]), Number(p[1]), Number(p[2] || 0), 0);
    selisihMs = simulasi.getTime() - Date.now();
  }

  function detikSekarang() {
    var d = new Date(Date.now() + selisihMs);
    return d.getHours() * 3600 + d.getMinutes() * 60 + d.getSeconds();
  }

  // 3. CEK ELEMEN HTML (agar error-nya jelas)
  var idWajib = [
    "bannerLabel",
    "bannerTitle",
    "timerLabel",
    "countdown",
    "timeBar",
    "liveDot",
    "modalLapor",
    "laporNamaMisi",
    "laporCatatan",
    "laporSetuju",
    "laporError",
    "laporKirim",
  ];
  for (var i = 0; i < idWajib.length; i++) {
    if (!document.getElementById(idWajib[i])) {
      console.error(
        'misi.js: elemen dengan id="' + idWajib[i] + '" tidak ada di HTML.',
      );
      return;
    }
  }

  // Elemen banner
  var elBannerLabel = document.getElementById("bannerLabel");
  var elBannerJudul = document.getElementById("bannerTitle");

  var elTimerLabel = document.getElementById("timerLabel");
  var elHitungMundur = document.getElementById("countdown");
  var elBarWaktu = document.getElementById("timeBar");
  var elTitikLive = document.getElementById("liveDot");

  // Elemen modal
  var modalEl = document.getElementById("modalLapor");
  var modalLapor = new bootstrap.Modal(modalEl); // dari bootstrap.bundle.min.js
  var elNamaMisi = document.getElementById("laporNamaMisi");
  var inputCatatan = document.getElementById("laporCatatan");
  var kotakSetuju = document.getElementById("laporSetuju");
  var elError = document.getElementById("laporError");
  var tombolKirim = document.getElementById("laporKirim");

  // 4. DATA MISI (dibaca dari atribut data-* di HTML)
  var daftarMisi = [];
  var semuaKartu = document.querySelectorAll("[data-mission]");

  for (var k = 0; k < semuaKartu.length; k++) {
    var kartu = semuaKartu[k];
    daftarMisi.push({
      el: kartu,
      nama: kartu.querySelector(".mission-name").textContent.trim(),
      jadwal: kartu.querySelector(".mission-time").textContent.trim(),
      mulai: jamKeDetik(kartu.dataset.start),
      selesai: jamKeDetik(kartu.dataset.end),
      kuotaMaks: Number(kartu.dataset.quotaMax),
      kuotaSisa: Number(kartu.dataset.quotaLeft),

      // Status laporan milik santri: "belum" atau "menunggu"

      laporan: "belum",

      // Bagian-bagian kartu yang akan diubah
      blokPoin: kartu.querySelector(".mission-point"),
      elStatus: kartu.querySelector("[data-status]"),
      elKuota: kartu.querySelector("[data-quota]"),
      isiKuota: kartu.querySelector(".quota-bar-fill"),
      tombol: kartu.querySelector("[data-action]"),
    });
  }

  if (daftarMisi.length === 0) {
    console.error("misi.js: tidak ada elemen [data-mission] di HTML.");
    return;
  }

  // Waktu sebuah misi: "akan" (belum mulai), "buka", atau "tutup"
  function cekWaktu(misi, sekarang) {
    if (sekarang < misi.mulai) return "akan";
    if (sekarang >= misi.selesai) return "tutup";
    return "buka";
  }

  // 5. TAMPILKAN SATU KARTU
  function tampilkanKartu(misi, sekarang) {
    var waktu = cekWaktu(misi, sekarang);

    // a) Warna blok poin
    misi.blokPoin.classList.remove(
      "mission-point-danger",
      "mission-point-success",
      "mission-point-muted",
    );
    if (waktu === "tutup") misi.blokPoin.classList.add("mission-point-danger");
    else if (waktu === "buka")
      misi.blokPoin.classList.add("mission-point-success");
    else misi.blokPoin.classList.add("mission-point-muted");

    // b) Sorotan kartu yang sedang aktif
    if (waktu === "buka") misi.el.classList.add("mission-card-active");
    else misi.el.classList.remove("mission-card-active");

    // c) Tentukan teks status dan tombol
    var kelasStatus, teksStatus, teksTombol;
    var tombolAktif = false;

    if (misi.laporan === "menunggu") {
      kelasStatus = "status-pending";
      teksStatus =
        '<i class="bi bi-hourglass-split" aria-hidden="true"></i> Menunggu verifikasi admin';
      teksTombol =
        '<i class="bi bi-hourglass-split" aria-hidden="true"></i> Menunggu verifikasi';
    } else if (waktu === "tutup") {
      kelasStatus = "status-danger";
      teksStatus =
        '<i class="bi bi-x-circle-fill" aria-hidden="true"></i> Tutup • waktu berakhir';
      teksTombol =
        '<i class="bi bi-slash-circle" aria-hidden="true"></i> Tidak tersedia';
    } else if (waktu === "akan") {
      kelasStatus = "status-pending";
      teksStatus =
        '<i class="bi bi-hourglass-split" aria-hidden="true"></i> Belum dimulai';
      teksTombol =
        '<i class="bi bi-slash-circle" aria-hidden="true"></i> Tidak tersedia';
    } else if (misi.kuotaSisa <= 0) {
      kelasStatus = "status-danger";
      teksStatus =
        '<i class="bi bi-exclamation-circle-fill" aria-hidden="true"></i> Kuota habis';
      teksTombol =
        '<i class="bi bi-slash-circle" aria-hidden="true"></i> Kuota penuh';
    } else {
      kelasStatus = "status-success";
      teksStatus =
        '<i class="bi bi-check-circle-fill" aria-hidden="true"></i> Kuota tersedia: ' +
        misi.kuotaSisa +
        " / " +
        misi.kuotaMaks;
      teksTombol =
        '<i class="bi bi-send-fill" aria-hidden="true"></i> Kirim laporan';

      tombolAktif = true;
    }

    // d) Pasang ke kartu
    misi.elStatus.classList.remove(
      "status-danger",
      "status-success",
      "status-pending",
    );
    misi.elStatus.classList.add(kelasStatus);
    misi.elStatus.innerHTML = teksStatus;

    misi.tombol.disabled = !tombolAktif;
    misi.tombol.innerHTML = teksTombol;
    if (tombolAktif) {
      misi.tombol.classList.add("btn-mission-active");
      misi.tombol.classList.remove("btn-mission-disabled");
    } else {
      misi.tombol.classList.add("btn-mission-disabled");
      misi.tombol.classList.remove("btn-mission-active");
    }

    // e) Bar kuota: hanya tampil saat misi sedang buka
    misi.elKuota.hidden = waktu !== "buka";
    var persen =
      misi.kuotaMaks > 0 ? (misi.kuotaSisa / misi.kuotaMaks) * 100 : 0;
    misi.isiKuota.style.width = persen + "%";
  }

  // 6. TAMPILKAN BANNER
  function tampilkanBanner(sekarang) {
    var misiBuka = null; 
    var misiBerikut = null; 

    for (var i = 0; i < daftarMisi.length; i++) {
      var m = daftarMisi[i];
      if (cekWaktu(m, sekarang) === "buka") {
        misiBuka = m;
      } else if (m.mulai > sekarang) {
        if (misiBerikut === null || m.mulai < misiBerikut.mulai)
          misiBerikut = m;
      }
    }

    if (misiBuka) {
      elBannerLabel.textContent = "Misi aktif saat ini";
      elBannerJudul.textContent = misiBuka.nama + " • " + misiBuka.jadwal;
      elTimerLabel.textContent = "Sisa waktu";
      elHitungMundur.textContent = formatWaktu(misiBuka.selesai - sekarang);
      var lama = misiBuka.selesai - misiBuka.mulai;
      elBarWaktu.style.width = ((sekarang - misiBuka.mulai) / lama) * 100 + "%";
      elTitikLive.hidden = false;
    } else if (misiBerikut) {
      elBannerLabel.textContent = "Misi berikutnya";
      elBannerJudul.textContent = misiBerikut.nama + " • " + misiBerikut.jadwal;
      elTimerLabel.textContent = "Mulai dalam";
      elHitungMundur.textContent = formatWaktu(misiBerikut.mulai - sekarang);
      elBarWaktu.style.width = "0%";
      elTitikLive.hidden = true;
    } else {
      elBannerLabel.textContent = "Misi hari ini";
      elBannerJudul.textContent = "Semua misi hari ini telah berakhir";
      elTimerLabel.textContent = "Sisa waktu";
      elHitungMundur.textContent = "--:--:--";
      elBarWaktu.style.width = "0%";
      elTitikLive.hidden = true;
    }
  }

  // Dijalankan setiap detik dan setiap ada perubahan
  function perbarui() {
    var sekarang = detikSekarang();
    for (var i = 0; i < daftarMisi.length; i++) {
      tampilkanKartu(daftarMisi[i], sekarang);
    }
    tampilkanBanner(sekarang);
  }

  // 7. MODAL LAPORAN
  var misiDipilih = null; // misi yang sedang dilaporkan

  function tampilkanError(pesan) {
    elError.textContent = pesan;
    elError.hidden = pesan === "";
  }

  // Kosongkan form (dipanggil setiap modal ditutup)
  function bersihkanForm() {
    inputCatatan.value = "";
    kotakSetuju.checked = false;
    tampilkanError("");
  }

  function bukaModal(misi) {
    misiDipilih = misi;
    elNamaMisi.textContent = misi.nama;
    modalLapor.show();
  }

  // Saat tombol "Kirim" di modal diklik
  tombolKirim.addEventListener("click", function () {
    var catatan = inputCatatan.value.trim();

    // Cek bukti satu per satu
    if (catatan.length < MIN_CATATAN) {
      tampilkanError("Catatan minimal " + MIN_CATATAN + " karakter.");
      return;
    }
    if (!kotakSetuju.checked) {
      tampilkanError("Centang pernyataan terlebih dahulu.");
      return;
    }
    // Waktu dicek lagi: misi bisa saja berakhir saat modal masih terbuka
    if (cekWaktu(misiDipilih, detikSekarang()) !== "buka") {
      tampilkanError("Waktu misi sudah berakhir.");
      return;
    }

    var dataLaporan = {
      misi: misiDipilih.nama,
      catatan: catatan,
      pernyataan: true,
      waktuKirim: new Date().toISOString(),
    };

    // TODO: kirim ke server. Untuk sekarang hanya dicetak di Console.
    console.log("Data laporan (nanti dikirim ke server):", dataLaporan);

    misiDipilih.laporan = "menunggu";
    misiDipilih.kuotaSisa = Math.max(0, misiDipilih.kuotaSisa - 1);

    modalLapor.hide();
    perbarui();
  });

  // Setiap modal tertutup (Kirim, Batal, atau klik di luar), form dikosongkan
  modalEl.addEventListener("hidden.bs.modal", bersihkanForm);

  // Klik tombol "Kirim laporan" di kartu -> buka modal
  daftarMisi.forEach(function (misi) {
    misi.tombol.addEventListener("click", function () {
      if (misi.tombol.disabled) return;
      bukaModal(misi);
    });
  });

  // 8. JALANKAN
  perbarui();
  setInterval(perbarui, 1000);
})();
