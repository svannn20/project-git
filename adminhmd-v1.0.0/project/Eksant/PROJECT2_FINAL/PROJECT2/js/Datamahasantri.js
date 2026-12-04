"use strict";

document.addEventListener("DOMContentLoaded", function () {
  // 1. SINKRONISASI NAMA PROFIL YANG SEDANG LOGIN
  const sessionData = localStorage.getItem("ekSant_session");
  if (sessionData) {
    const user = JSON.parse(sessionData);
    const namaSantri = user.name || "Mahasantri";
    document.querySelectorAll(".profile-name").forEach(function (el) {
      el.textContent = namaSantri;
    });
    document.querySelectorAll(".avatar-img").forEach(function (img) {
      img.alt = namaSantri;
    });
  }

  // 2. DATA LENGKAP 50 MAHASANTRI PETIK TAHUN AKADEMIK 2026-2027
  const dataMahasantri = [
    // Jurusan: Pengembangan Perangkat Lunak | Peminatan: Pemrograman Mobile (15)[cite: 19]
    { nim: "2627003001", nama: "Aby Zein Ahmad Al-Ghazy", jurusan: "Pengembangan Perangkat Lunak", peminatan: "Pemrograman Mobile" },
    { nim: "2627003002", nama: "Adli Fathi Rayhan", jurusan: "Pengembangan Perangkat Lunak", peminatan: "Pemrograman Mobile" },
    { nim: "2627003003", nama: "Falaq Ibadur Rahman", jurusan: "Pengembangan Perangkat Lunak", peminatan: "Pemrograman Mobile" },
    { nim: "2627003004", nama: "Hamid Hasbullah", jurusan: "Pengembangan Perangkat Lunak", peminatan: "Pemrograman Mobile" },
    { nim: "2627003005", nama: "Ibnu Azka Hilal Arsyad", jurusan: "Pengembangan Perangkat Lunak", peminatan: "Pemrograman Mobile" },
    { nim: "2627003006", nama: "Igor Rayhan Zufri", jurusan: "Pengembangan Perangkat Lunak", peminatan: "Pemrograman Mobile" },
    { nim: "2627003007", nama: "Kurniawan", jurusan: "Pengembangan Perangkat Lunak", peminatan: "Pemrograman Mobile" },
    { nim: "2627003008", nama: "M. Fathir Rizki", jurusan: "Pengembangan Perangkat Lunak", peminatan: "Pemrograman Mobile" },
    { nim: "2627003009", nama: "Maulana Firzaki Ichwan", jurusan: "Pengembangan Perangkat Lunak", peminatan: "Pemrograman Mobile" },
    { nim: "2627003010", nama: "Muhammad Al Ayyubi Zami Ramadhan", jurusan: "Pengembangan Perangkat Lunak", peminatan: "Pemrograman Mobile" },
    { nim: "2627003011", nama: "Muhammad Al Fazari", jurusan: "Pengembangan Perangkat Lunak", peminatan: "Pemrograman Mobile" },
    { nim: "2627003012", nama: "Muhammad Alfatih Rianta", jurusan: "Pengembangan Perangkat Lunak", peminatan: "Pemrograman Mobile" },
    { nim: "2627003013", nama: "Muhammad Syafa'at Alfarij", jurusan: "Pengembangan Perangkat Lunak", peminatan: "Pemrograman Mobile" },
    { nim: "2627003014", nama: "Sabiq", jurusan: "Pengembangan Perangkat Lunak", peminatan: "Pemrograman Mobile" },
    { nim: "2627003015", nama: "Salman Al Farisy", jurusan: "Pengembangan Perangkat Lunak", peminatan: "Pemrograman Mobile" },

    // Jurusan: Pengembangan Perangkat Lunak | Peminatan: Pemrograman Web (20)[cite: 20]
    { nim: "2627002001", nama: "Abdirahman Mustakim", jurusan: "Pengembangan Perangkat Lunak", peminatan: "Pemrograman Web" },
    { nim: "2627002002", nama: "Adwamussyukur", jurusan: "Pengembangan Perangkat Lunak", peminatan: "Pemrograman Web" },
    { nim: "2627002003", nama: "Fadlu Rizal Haula Rosul", jurusan: "Pengembangan Perangkat Lunak", peminatan: "Pemrograman Web" },
    { nim: "2627002004", nama: "Faiq Altafazqiilah", jurusan: "Pengembangan Perangkat Lunak", peminatan: "Pemrograman Web" },
    { nim: "2627002005", nama: "Farras Dahyal Afkar", jurusan: "Pengembangan Perangkat Lunak", peminatan: "Pemrograman Web" },
    { nim: "2627002006", nama: "Farrel Syafiq Aidawan", jurusan: "Pengembangan Perangkat Lunak", peminatan: "Pemrograman Web" },
    { nim: "2627002007", nama: "Fatir Ziada Ramadhan", jurusan: "Pengembangan Perangkat Lunak", peminatan: "Pemrograman Web" },
    { nim: "2627002008", nama: "Mochamad Rafif Saputra", jurusan: "Pengembangan Perangkat Lunak", peminatan: "Pemrograman Web" },
    { nim: "2627002009", nama: "Muhamad Pandan Huza", jurusan: "Pengembangan Perangkat Lunak", peminatan: "Pemrograman Web" },
    { nim: "2627002010", nama: "Muhammad Abyan Ali", jurusan: "Pengembangan Perangkat Lunak", peminatan: "Pemrograman Web" },
    { nim: "2627002011", nama: "Muhammad Dani Hayyatullah", jurusan: "Pengembangan Perangkat Lunak", peminatan: "Pemrograman Web" },
    { nim: "2627002012", nama: "Muhammad Hasan Firmawan", jurusan: "Pengembangan Perangkat Lunak", peminatan: "Pemrograman Web" },
    { nim: "2627002013", nama: "Muhammad Ibrahim Annaqiib", jurusan: "Pengembangan Perangkat Lunak", peminatan: "Pemrograman Web" },
    { nim: "2627002014", nama: "Muhammad Iqbal Abdullah", jurusan: "Pengembangan Perangkat Lunak", peminatan: "Pemrograman Web" },
    { nim: "2627002015", nama: "Muhammad Iqbal Jauhar Multazam", jurusan: "Pengembangan Perangkat Lunak", peminatan: "Pemrograman Web" },
    { nim: "2627002016", nama: "Muhammad Maula Hafizh", jurusan: "Pengembangan Perangkat Lunak", peminatan: "Pemrograman Web" },
    { nim: "2627002017", nama: "Muhammad Zakiyy Nurhidayat", jurusan: "Pengembangan Perangkat Lunak", peminatan: "Pemrograman Web" },
    { nim: "2627002018", nama: "Rasya Rahman", jurusan: "Pengembangan Perangkat Lunak", peminatan: "Pemrograman Web" },
    { nim: "2627002019", nama: "Rizky Ramadhan Al Faruqi", jurusan: "Pengembangan Perangkat Lunak", peminatan: "Pemrograman Web" },
    { nim: "2627002020", nama: "Sulthan Malikussaleh", jurusan: "Pengembangan Perangkat Lunak", peminatan: "Pemrograman Web" },

    // Jurusan: Pengelolaan Sistem dan Jaringan (15)[cite: 21]
    { nim: "2627001001", nama: "Abdur Rahman Hafiz", jurusan: "Pengelolaan Sistem dan Jaringan", peminatan: "-" },
    { nim: "2627001002", nama: "Achmad Ramdani", jurusan: "Pengelolaan Sistem dan Jaringan", peminatan: "-" },
    { nim: "2627001003", nama: "Adit Aufa", jurusan: "Pengelolaan Sistem dan Jaringan", peminatan: "-" },
    { nim: "2627001004", nama: "Dzulqornain Syaiful Haq", jurusan: "Pengelolaan Sistem dan Jaringan", peminatan: "-" },
    { nim: "2627001005", nama: "Gibran Farid Afif", jurusan: "Pengelolaan Sistem dan Jaringan", peminatan: "-" },
    { nim: "2627001006", nama: "Hardi Firmansyah", jurusan: "Pengelolaan Sistem dan Jaringan", peminatan: "-" },
    { nim: "2627001007", nama: "Hummam Abdul Rosyiid", jurusan: "Pengelolaan Sistem dan Jaringan", peminatan: "-" },
    { nim: "2627001008", nama: "Ilham Mukharifin Al-Zen", jurusan: "Pengelolaan Sistem dan Jaringan", peminatan: "-" },
    { nim: "2627001009", nama: "Muhammad Axras Sulaiman", jurusan: "Pengelolaan Sistem dan Jaringan", peminatan: "-" },
    { nim: "2627001010", nama: "Muhammad Haikal Razzan", jurusan: "Pengelolaan Sistem dan Jaringan", peminatan: "-" },
    { nim: "2627001011", nama: "Muhammad Rasya Afkhar", jurusan: "Pengelolaan Sistem dan Jaringan", peminatan: "-" },
    { nim: "2627001012", nama: "Muhammad Ridwan Hidayatullah", jurusan: "Pengelolaan Sistem dan Jaringan", peminatan: "-" },
    { nim: "2627001013", nama: "Muhammad Rizqi Shalahuddin", jurusan: "Pengelolaan Sistem dan Jaringan", peminatan: "-" },
    { nim: "2627001014", nama: "Ridho Budiman", jurusan: "Pengelolaan Sistem dan Jaringan", peminatan: "-" },
    { nim: "2627001015", nama: "Salman Alfarisy", jurusan: "Pengelolaan Sistem dan Jaringan", peminatan: "-" }
  ];

  localStorage.setItem("eksant_daftar_mahasantri", JSON.stringify(dataMahasantri));

  const tbody = document.getElementById("mahasantriTableBody");
  const filterJurusan = document.getElementById("filterJurusan");
  const searchInput = document.getElementById("searchMahasantri");
  const jumlahTampilText = document.getElementById("jumlahTampilText");

  if (!tbody) return;

  function getInisial(nama) {
    const kata = nama.trim().split(" ");
    if (kata.length === 1) return kata[0].substring(0, 2).toUpperCase();
    return (kata[0][0] + kata[1][0]).toUpperCase();
  }

  function getBadgePeminatan(jurusan, peminatan) {
    if (peminatan === "Pemrograman Web") {
      return '<span class="badge text-bg-primary">Pemrograman Web</span>';
    } else if (peminatan === "Pemrograman Mobile") {
      return '<span class="badge text-bg-info">Pemrograman Mobile</span>';
    } else {
      return '<span class="badge text-bg-warning text-dark">Sistem & Jaringan</span>';
    }
  }

  function renderTabel() {
    const selectedFilter = filterJurusan.value;
    const keyword = searchInput.value.trim().toLowerCase();

    const hasilFilter = dataMahasantri.filter(function (item) {
      const cocokJurusan =
        selectedFilter === "all" ||
        item.peminatan === selectedFilter ||
        item.jurusan === selectedFilter;

      const cocokCari =
        keyword === "" ||
        item.nama.toLowerCase().includes(keyword) ||
        item.nim.toLowerCase().includes(keyword);

      return cocokJurusan && cocokCari;
    });

    jumlahTampilText.textContent = `Menampilkan ${hasilFilter.length} dari ${dataMahasantri.length} mahasantri`;

    if (hasilFilter.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="6" class="text-center py-4 text-muted">
            Data mahasantri tidak ditemukan.
          </td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = hasilFilter
      .map(function (santri, idx) {
        return `
          <tr>
            <td class="fw-semibold">${idx + 1}</td>
            <td><span class="font-monospace">${santri.nim}</span></td>
            <td>
              <div class="d-flex align-items-center gap-2">
                <span class="avatar-initial">${getInisial(santri.nama)}</span>
                <span class="fw-bold">${santri.nama}</span>
              </div>
            </td>
            <td>${santri.jurusan}</td>
            <td>${getBadgePeminatan(santri.jurusan, santri.peminatan)}</td>
            <td><span class="badge bg-success">Aktif</span></td>
          </tr>
        `;
      })
      .join("");
  }

  filterJurusan.addEventListener("change", renderTabel);
  searchInput.addEventListener("input", renderTabel);

  renderTabel();
});