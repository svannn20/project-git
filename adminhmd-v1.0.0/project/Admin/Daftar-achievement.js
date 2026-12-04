const totalAchievement = document.getElementById("totalAchievement");
const achievementAktif = document.getElementById("achievementAktif");
const achievementDiperoleh = document.getElementById("achievementDiperoleh");
const cariAchievement = document.getElementById("cariAchievement");
const filterKategori = document.getElementById("filterKategori");
const modalDetailAchievement = document.getElementById(
  "modalDetailAchievement",
);
const detailGambarAchievement = document.getElementById(
  "detailGambarAchievement",
);
const detailNamaAchievement = document.getElementById("detailNamaAchievement");
const detailDeskripsiAchievement = document.getElementById(
  "detailDeskripsiAchievement",
);
const detailSyaratAchievement = document.getElementById(
  "detailSyaratAchievement",
);
const detailKategoriAchievement = document.getElementById(
  "detailKategoriAchievement",
);
const detailStatusAchievement = document.getElementById(
  "detailStatusAchievement",
);
const detailPerolehanAchievement = document.getElementById(
  "detailPerolehanAchievement",
);
const detailPoinAchievement = document.getElementById("detailPoinAchievement");
const inputPoinAchievement = document.getElementById("inputPoinAchievement");
const btnSimpanPoinAchievement = document.getElementById(
  "btnSimpanPoinAchievement",
);
let achievementTerpilih = null;
const dataAwalAchievement = [
  {
    id: 1,
    nama: "The Newbie",
    deskripsi: "Dia yang bergabung kedalam medan perang",
    syarat: "Menyelesaikan misi untuk pertama kalinya",
    kategori: "Umum",
    gambar: "/tamplate/assets/images/achievement_badges/the newbie.png",
    status: "Aktif",
    kelompok: null,
    tingkatan: 1,
    diperoleh: false,
  },
  {
    id: 2,
    nama: "Veteran Warfield",
    deskripsi: "Jangan tanyakan pengalamannya",
    syarat: "Menyelesaikan semua misi",
    kategori: "Umum",
    gambar: "/tamplate/assets/images/achievement_badges/veteran warfield.png",
    status: "Aktif",
    kelompok: null,
    tingkatan: 1,
    diperoleh: false,
  },
  {
    id: 3,
    nama: "Dawn Knight",
    deskripsi: "Dia yang selalu menyambut subuh dengan badan yang bersih",
    syarat: "Mandi sebelum subuh selama seminggu",
    kategori: "Kebersihan",
    gambar: "/tamplate/assets/images/achievement_badges/dawn_knight.png",
    status: "Aktif",
    kelompok: "dawn-knight",
    tingkatan: 1,
    diperoleh: false,
  },
  {
    id: 4,
    nama: "The Morning Star",
    deskripsi: "Kamu adalah penyejuk bagi sekitarmu",
    syarat: "Mandi sebelum subuh selama sebulan",
    kategori: "Kebersihan",
    gambar: "/tamplate/assets/images/achievement_badges/the_morning_star.png",
    status: "Aktif",
    kelompok: "dawn-knight",
    tingkatan: 2,
    diperoleh: false,
  },
  {
    id: 5,
    nama: "Emperor of the Sacred Night",
    deskripsi: "Kamu bagai malaikat",
    syarat: "Mandi sebelum subuh selama 3 bulan tanpa putus",
    kategori: "Kebersihan",
    gambar:
      "/tamplate/assets/images/achievement_badges/emperor_of_the_sacred_night.png",
    status: "Aktif",
    kelompok: "dawn-knight",
    tingkatan: 3,
    diperoleh: false,
  },
  {
    id: 6,
    nama: "The Point Hunter",
    deskripsi: "Poin adalah segalanyaaa!!!",
    syarat: "Menyelesaikan 7 misi dalam satu hari",
    kategori: "Umum",
    gambar: "/tamplate/assets/images/achievement_badges/the_point_hunter.png",
    status: "Aktif",
    kelompok: null,
    tingkatan: 1,
    diperoleh: false,
  },
  {
    id: 7,
    nama: "Qur'an Buddy",
    deskripsi: "Tak pernah sekalipun berhenti bersamanya",
    syarat: "Membaca 1 juz perhari selama seminggu tanpa putus",
    kategori: "Ibadah",
    gambar: "/tamplate/assets/images/achievement_badges/quran_buddy.png",
    status: "Aktif",
    kelompok: "quran",
    tingkatan: 1,
    diperoleh: false,
  },
  {
    id: 8,
    nama: "Guardian of the Verse",
    deskripsi: "Jika tak bersama maka muncullah rindu",
    syarat: "Membaca 1 juz perhari selama sebulan tanpa putus",
    kategori: "Ibadah",
    gambar: "/tamplate/assets/images/achievement_badges/guardian_of_verse.png",
    status: "Aktif",
    kelompok: "quran",
    tingkatan: 2,
    diperoleh: false,
  },
  {
    id: 9,
    nama: "Ahlul Qur'an",
    deskripsi: "Hidup semati dengannya",
    syarat: "Membaca 1 juz perhari selama 6 bulan tanpa putus",
    kategori: "Ibadah",
    gambar: "/tamplate/assets/images/achievement_badges/ahlul_quran.png",
    status: "Aktif",
    kelompok: "quran",
    tingkatan: 3,
    diperoleh: false,
  },
  {
    id: 10,
    nama: "The Number One",
    deskripsi: "Dia ada di atas teman-temannya",
    syarat: "Berada di puncak leaderboard selama seminggu",
    kategori: "Umum",
    gambar: "/tamplate/assets/images/achievement_badges/the_number_one.png",
    status: "Aktif",
    kelompok: "leaderboard",
    tingkatan: 1,
    diperoleh: false,
  },
  {
    id: 11,
    nama: "Win Streak",
    deskripsi: "Dia yang tak tergoyahkan",
    syarat: "Berada di puncak leaderboard selama sebulan",
    kategori: "Umum",
    gambar: "/tamplate/assets/images/achievement_badges/win_streak.png",
    status: "Aktif",
    kelompok: "leaderboard",
    tingkatan: 2,
    diperoleh: false,
  },
  {
    id: 12,
    nama: "The Undefeat",
    deskripsi: "Dia yang tak mengenal arti kekalahan",
    syarat: "Berada di puncak leaderboard selama 2 bulan berturut-turut",
    kategori: "Umum",
    gambar: "/tamplate/assets/images/achievement_badges/the_undefeat.png",
    status: "Aktif",
    kelompok: "leaderboard",
    tingkatan: 3,
    diperoleh: false,
  },
  {
    id: 13,
    nama: "Guardian of the Night",
    deskripsi: "Malam yang selalu ia lalui dengan sujud",
    syarat: "Tak pernah putus tahajud selama seminggu",
    kategori: "Ibadah",
    gambar:
      "/tamplate/assets/images/achievement_badges/guardian_of_the_night.png",
    status: "Aktif",
    kelompok: "tahajud",
    tingkatan: 1,
    diperoleh: false,
  },
  {
    id: 14,
    nama: "Archon Abyss",
    deskripsi: "Malam adalah dirinya dan dirinya adalah malam itu sendiri",
    syarat: "Tak pernah putus tahajud selama sebulan",
    kategori: "Ibadah",
    gambar: "/tamplate/assets/images/achievement_badges/archon_abyss.png",
    status: "Aktif",
    kelompok: "tahajud",
    tingkatan: 2,
    diperoleh: false,
  },
  {
    id: 15,
    nama: "Si Aqua",
    deskripsi: "Tak mandi maka tak bersih",
    syarat: "Selalu mandi sore sebelum jam 17.30 selama 12 hari",
    kategori: "Kebersihan",
    gambar: "/tamplate/assets/images/achievement_badges/si_aqua.png",
    status: "Aktif",
    kelompok: "mandi-sore",
    tingkatan: 1,
    diperoleh: false,
  },
  {
    id: 16,
    nama: "Si Paling Wangi",
    deskripsi: "Tak mandi maka mati",
    syarat: "Selalu mandi sore sebelum jam 17.30 selama 30 hari",
    kategori: "Kebersihan",
    gambar: "/tamplate/assets/images/achievement_badges/si_paling_wangi.png",
    status: "Aktif",
    kelompok: "mandi-sore",
    tingkatan: 2,
    diperoleh: false,
  },
  {
    id: 17,
    nama: "Tukang Makan",
    deskripsi: "Porsimu sesuai dengan beratmu",
    syarat:
      "Berada di dapur sebelum lewat 15 menit selama seminggu berturut-turut",
    kategori: "Kedisiplinan",
    gambar: "/tamplate/assets/images/achievement_badges/tukang_makan.png",
    status: "Aktif",
    kelompok: "makan",
    tingkatan: 1,
    diperoleh: false,
  },
  {
    id: 18,
    nama: "Rakus",
    deskripsi: "Selamat kamu menjadi orang gemuk, wkwkwkwk.",
    syarat:
      "Berada di dapur sebelum lewat 15 menit selama 15 hari berturut-turut",
    kategori: "Kedisiplinan",
    gambar: "/tamplate/assets/images/achievement_badges/rakus.png",
    status: "Aktif",
    kelompok: "makan",
    tingkatan: 2,
    diperoleh: false,
  },
  {
    id: 19,
    nama: "Zombi",
    deskripsi: "Awas. Pemakan segalanya lewat!",
    syarat:
      "Berada di dapur sebelum lewat 15 menit selama sebulan berturut-turut",
    kategori: "Kedisiplinan",
    gambar: "/tamplate/assets/images/achievement_badges/zombi.png",
    status: "Aktif",
    kelompok: "makan",
    tingkatan: 3,
    diperoleh: false,
  },
];

if (localStorage.getItem("daftarAchievement") === null) {
  localStorage.setItem(
    "daftarAchievement",
    JSON.stringify(dataAwalAchievement),
  );
}
let daftarAchievement = JSON.parse(localStorage.getItem("daftarAchievement"));
daftarAchievement = daftarAchievement.map((achievement) => ({
  ...achievement,
  gambar: achievement.gambar.startsWith("/")
    ? achievement.gambar
    : `/${achievement.gambar}`,
  diperoleh: achievement.diperoleh ?? false,
  poin:
    Number.isInteger(Number(achievement.poin)) && Number(achievement.poin) > 0
      ? Number(achievement.poin)
      : 10,
}));
localStorage.setItem("daftarAchievement", JSON.stringify(daftarAchievement));
localStorage.setItem("daftarAchievement", JSON.stringify(daftarAchievement));
const tabelAchievement = document.getElementById("tabelAchievement");
function warnaKategori(kategori) {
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

function tampilkanAchievement(data = daftarAchievement) {
  tabelAchievement.innerHTML = "";
  if (data.length === 0) {
    tabelAchievement.innerHTML = `
    <tr>
      <td colspan="6" class="text-center py-4 text-muted">
        Achievement tidak ditemukan.
      </td>
    </tr>
  `;
    return;
  }
  data.forEach((achievement) => {
    tabelAchievement.innerHTML += `
        <tr>
        <td>
          <img 
            src="${achievement.gambar}" 
            alt="${achievement.nama}"
            width="45"
            height="45"
            style="object-fit: contain;"
          >
        </td>
        <td>
          <div class="fw-semibold">${achievement.nama}</div>
          <small class="text-muted">${achievement.deskripsi}</small>
        </td>
        <td>${achievement.syarat}</td>
        <td>
          <span class="badge ${warnaKategori(achievement.kategori)}">
          ${achievement.kategori}
          </span>
        </td>
        <td>
          <span class="badge bg-success">
            ${achievement.status}
          </span>
        </td>
        <td class="text-end">
          <button 
            type="button"
            class="btn btn-sm btn-dark"
            onclick="detailAchievement(${achievement.id})"
          >
            Detail
          </button>
        </td>
      </tr>
        `;
  });
}

function hitungStatistikAchievement() {
  const total = daftarAchievement.length;

  const aktif = daftarAchievement.filter(
    (achievement) => achievement.status === "Aktif",
  ).length;

  const diperoleh = daftarAchievement.filter(
    (achievement) => achievement.diperoleh === true,
  ).length;

  totalAchievement.textContent = total;
  achievementAktif.textContent = aktif;
  achievementDiperoleh.textContent = diperoleh;
}

function cariDanFilterAchievement() {
  const kataKunci = cariAchievement.value.toLowerCase().trim();
  const kategoriDipilih = filterKategori.value;
  const hasilFilter = daftarAchievement.filter((achievement) => {
    const cocokPencarian =
      achievement.nama.toLowerCase().includes(kataKunci) ||
      achievement.deskripsi.toLowerCase().includes(kataKunci) ||
      achievement.syarat.toLowerCase().includes(kataKunci) ||
      achievement.kategori.toLowerCase().includes(kataKunci);

    const cocokKategori =
      kategoriDipilih === "" || achievement.kategori === kategoriDipilih;
    return cocokPencarian && cocokKategori;
  });

  tampilkanAchievement(hasilFilter);
}

function detailAchievement(id) {
  const achievement = daftarAchievement.find((item) => item.id === id);

  if (!achievement) {
    Swal.fire({
      icon: "error",
      title: "Achievement tidak ditemukan",
      text: "Data achievement tidak tersedia.",
    });

    return;
  }

  detailGambarAchievement.src = achievement.gambar;
  detailGambarAchievement.alt = achievement.nama;

  detailNamaAchievement.textContent = achievement.nama;
  detailDeskripsiAchievement.textContent = achievement.deskripsi;
  detailSyaratAchievement.textContent = achievement.syarat;
  detailKategoriAchievement.textContent = achievement.kategori;
  detailStatusAchievement.textContent = achievement.status;

  detailPerolehanAchievement.textContent = achievement.diperoleh
    ? "Diperoleh"
    : "Belum Diperoleh";

    achievementTerpilih = achievement.id;
    detailPoinAchievement.textContent = `${achievement.poin} Poin`;
    inputPoinAchievement.value = achievement.poin;

  const modal = bootstrap.Modal.getOrCreateInstance(modalDetailAchievement);

  modal.show();
}

function simpanPoinAchievement() {
  try {
    if (achievementTerpilih === null) {
      throw new Error("Pilih achievement terlebih dahulu.");
    }

    const nilaiPoin = Number(inputPoinAchievement.value);

    if (
      inputPoinAchievement.value.trim() === "" ||
      !Number.isInteger(nilaiPoin) ||
      nilaiPoin <= 0
    ) {
      throw new Error("Nilai poin harus berupa bilangan bulat positif.");
    }

    const indexAchievement = daftarAchievement.findIndex(
      (item) => item.id === achievementTerpilih,
    );

    if (indexAchievement === -1) {
      throw new Error("Achievement tidak ditemukan.");
    }

    daftarAchievement[indexAchievement].poin = nilaiPoin;

    localStorage.setItem(
      "daftarAchievement",
      JSON.stringify(daftarAchievement),
    );

    detailPoinAchievement.textContent = `${nilaiPoin} Poin`;

    Swal.fire({
      toast: true,
      position: "top-end",
      icon: "success",
      title: "Nilai poin berhasil diperbarui!",
      showConfirmButton: false,
      timer: 2000,
    });
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Gagal Menyimpan Poin",
      text: error.message,
    });
  }
}

btnSimpanPoinAchievement.addEventListener("click", simpanPoinAchievement);
cariAchievement.addEventListener("input", cariDanFilterAchievement);
filterKategori.addEventListener("change", cariDanFilterAchievement);
tampilkanAchievement();
hitungStatistikAchievement();
