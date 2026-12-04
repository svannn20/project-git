const daftarBuku = [
  { id: 1, judul: "Belajar Javascript untuk pemula ", harga: 75000 },
  { id: 2, judul: "Mastering HTML & CSS", harga: 60000 },
  { id: 3, judul: "Belajar ReactJS Dasar", harga: 120000 },
];

let keranjangSaya = [];

const container = document.getElementById("daftarBukuContainer");

daftarBuku.forEach(buku => {
  const elemenBaru = document.createElement("div");
  elemenBaru.innerHTML = `${buku.judul} - Rp ${buku.harga}`;
  const tombolbaru = document.createElement("button");
  tombolbaru.innerHTML = "Beli";

  tombolbaru.addEventListener("click", () => {
    keranjangSaya.push(buku);
    console.log("keranjang saat ini:", keranjangSaya);

    localStorage.setItem("dataKeranjang", JSON.stringify(keranjangSaya))
  });


  container.appendChild(elemenBaru);
  elemenBaru.appendChild(tombolbaru);
});

try {
  const dataTersimpan = localStorage.getItem("dataKeranjang")
  if(dataTersimpan) {
    keranjangSaya = JSON.parse(dataTersimpan);
      console.log("data berhasil dimuat:", keranjangSaya);
  }
} catch (error) {
  console.log("data gagal dimuat", error.message);
  keranjangSaya = []
  
}

