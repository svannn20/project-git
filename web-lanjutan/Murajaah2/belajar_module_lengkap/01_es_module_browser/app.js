// Aku mengambil dataUser dan keterangan dari file data.js.
// Karena keduanya named export, aku menuliskan namanya di dalam kurung kurawal.
import { dataUser, keterangan } from "./data.js";

console.log(dataUser);
console.log(dataUser[0].nama);
console.log(keterangan);
