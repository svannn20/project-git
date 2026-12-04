// VERSI ARRAY
// isi tabel masih kosng
const tblMakanan = []

// untk menambahkan data 
tblMakanan.push("cireng")
console.log(tblMakanan);

// LOCAL STORAGE 
// menambahkan key dengan valur pada local storage 
// struktur sintaks setItem(key, value)

// menambahkan data pada localstorage
const strJSON = localStorage.setItem("mode", "dark")
// console.log(typeof strJSON);

// iniadalah dataarray objek nya javascript
const dataSantri = [
    {nama: "Asep", nilai: 90},
    {nama: "Atep", nilai: 80},
    {nama: "Adam", nilai: 70},
]

// untuk menambahkan data ke local storagr mak harus diubah menjadi String JSON
const santriJSON =localStorage.setItem (
    "tblSantri",
    JSON.stringify(dataSantri),
)

// mendapatkan data berdasarkan key maka gunakan getItem
const getsantri = localStorage.getItem("tblSantri")
// ini data string JSON
console.log("HASIL STRING JSON :",getsantri);
console.log(typeof getsantri);

// ubah menjadi objek java script
const objSantri = JSON.parse(getsantri)
console.log("HASIL OBJEK JS :", objSantri);
console.log((typeof objSantri));

const data = document.getElementById("data")
objSantri.forEach((element)=>{
    const li = `
    <li>${element.nama} = ${element.nilai}</li>

    `
    data.innerHTML += li
})









