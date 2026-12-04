// Aku mengambil active dan data dari lib.mjs.
// Karena keduanya named export, nama import harus sesuai.
import { active, data } from "./lib.mjs";

console.log("Status aktif:", active);

// find() mencari satu data pertama yang cocok dengan kondisi.
const findData = data.find((e) => e.nama === "Adwam");

console.log("Data ditemukan:", findData);
