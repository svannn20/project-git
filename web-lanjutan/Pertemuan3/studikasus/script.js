// data awal aplikasi
// misal punya tabel jurusan
const jurusan = [
  { id: 1, kode: "PPW", nama_jurusan: "Peminatan Pemrograman Web" },
  { id: 2, Kode: "PPM", nama_jurusan: "Peminatan Pemrograman Mobile" },
  { id: 3, Kode: "PSJ", nama_jurusan: "Pengelolaan Sistem dan Jaringan" },
];

//misal punya tabel mahasantri
const mahasantri = [
  { id: 1, nama_mahasantri: "Rasya Rahman", jurusanId: 1, nilai: 90 },
  { id: 2, nama_mahasantri: "Faras Dahyal Afkar", jurusanId: 2, nilai: 95 },
  { id: 3, nama_mahasantri: "Salmon", jurusanId: 3, nilai: 60 },
];

const jurusanSantri = document.getElementById("jurusanSelect");
const form = document.getElementById("formTambah");
const namaSantri = document.querySelectorAll("input.form-control")[0];
const nilaiSantri = document.querySelectorAll("input.form-control")[1];

const errorNama = document.getElementById("namaError");
const errorJurusan = document.getElementById("jurusanError");
const errorNilai = document.getElementById("nilaiError");

function resetForm() {
  errorNama.textContent = "";
  errorJurusan.textContent = "";
  errorNilai.textContent = "";

  // hapus class is-invalid
  namaSantri.classList.remove("is-invalid");
  jurusanSantri.classList.remove("is-invalid");
  nilaiSantri.classList.remove("is-invalid");
}

namaSantri.addEventListener("input", (event)=>{

    (namaSantri.value.trim() !== "") 
          namaSantri.classList.remove("is-invalid");
          errorNama.textContent = ""
    
})
jurusanSantri.addEventListener("change", (event)=>{

    (jurusanSantri.value !== "" || jurusanSantri.value !== 0) 
          jurusanSantri.classList.remove("is-invalid");
          errorJurusan.textContent = ""
    
})
nilaiSantri.addEventListener("input", (event)=>{

    (nilaiSantri.value.trim() !== "") 
          nilaiSantri.classList.remove("is-invalid");
          errorNilai.textContent = ""
    
})
// handle error
form.addEventListener("submit", (event) => {
  event.preventDefault();
  resetForm();

  const namaVal = namaSantri.value.trim();
  const jurusanVal = jurusanSantri.value.trim();
  const nilaiVal = nilaiSantri.value.trim();

  try {
    // ini untuk menampung semua pesan error yang ada
    let errors = {};
    if (namaVal === "") {
      namaSantri.classList.add("is-invalid");
      errors.nama = "Maaf, nama tidak boleh kosong";
    } else if (namaVal.length <= 3) {
      namaSantri.classList.add("is-invalid");
      errors.nama = "Maaf, nama kurang dari 3 karakter";
    }

    //jurusan
    if (jurusanVal === "" || jurusanVal === 0) {
      jurusanSantri.classList.add("is-invalid");
      errors.jurusan = "Maaf, jurusan tidak boleh kosong";
    }

    //nilai
    if (nilaiVal === "") {
      nilaiSantri.classList.add("is-invalid");
      errors.nilai = "Maaf, nilai tidak boleh kosong";
    } else if (
      isNaN(nilaiVal) ||
      Number(nilaiVal) < 0 ||
      Number(nilaiVal) > 100
    ) {
      nilaiSantri.classList.add("is-invalid");
      errors.nilai = "Maaf, nilai hanya bisa berisi angka 0-100";
    }
    // Lempar Error
    if (Object.keys(errors).length > 0) {
      const err = new Error("Validasi Gagal");
      err.errors = errors;
      throw err;
    }

    //jika validasi berhasil dilewati maka akan menambahkan data kedalam variable array objek mahasantri'
    // menggunakan fungsi push
    //
    const dataBaru = {
      //ini utk membuat id autoincrement
      // kita harus tahu jumlah data saat ini pada variabble mahasantri
      // ada berapa ?
      id: mahasantri.length + 1,
      nama_mahasantri: namaVal,
      jurusanId: Number(jurusanVal),
      nilai: Number(nilaiVal),
    };
    // eksekusi push data
    mahasantri.push(dataBaru);
    tampilTabel();
    alert("Data berhasil ditambahkan");
    form.reset();
  } catch (error) {
    if (error.errors.nama) {
      errorNama.textContent = error.errors.nama;
    }
    if (error.errors.jurusan) {
      errorJurusan.textContent = error.errors.jurusan;
    }
    if (error.errors.nilai) {
      errorNilai.textContent = error.errors.nilai;
    }
  }
});

//buat fungsi untuk looping data mahasantri kedalam bentuk table
function tampilTabel() {
  const tabelData = document.querySelector("tbody");
  tabelData.innerHTML = "";
  // akan mencocokkan id dari tabel jurusan dengan jurusan id yg ada di tabel mahasantri
  mahasantri.forEach((element, index) => {
    const jurusanCocok = jurusan.find((item) => item.id === element.jurusanId);
    const status = element.nilai >= 70 ? "Lulus" : "Tidak Lulus";
    tabelData.innerHTML += `
        <tr>
            <td>${index + 1}</td>
            <td>${element.nama_mahasantri}</td>
            <td>${jurusanCocok ? jurusanCocok.nama_jurusan : "-"}</td>
            <td>${element.nilai}</td>
            <td>${status}</td>
        </tr>
        `;
  });
}

function tampilJurusan() {
  //melooping data table jurusan
  jurusan.forEach((element) => {
    //ini untuk membuat tag option
    const option = document.createElement("option");
    option.value = element.id;
    option.textContent = element.nama_jurusan;
    jurusanSantri.appendChild(option);
  });
}
// memanggil fungsi (function) jurusanSantri
tampilJurusan();
tampilTabel();
