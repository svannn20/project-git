// Array
// tanda array salah satunya adalah []
const data = ["adam,", 90, true];

// menamoilkan nilai 90
console.log(data[1]);

// menampilkan semua nilai 
// looping
for (let i = 0; i < data.length; i++)
    
// menambahkan key baru
perserta.nilai = 60;
console.log(perserta.nilai);

// ARRAY OBJECT
// ini adlaah representasi dari sebuah tabel database
const akun = [
  { username: "adam", password: "adam123" },
  { username: "admin", password: "admin123" },
  { username: "manager", password: "manager123" },
];
akun.forEach((element, index) => {
  console.log(`${index + 1}. ${element.username} , ${element.password}`);
});
