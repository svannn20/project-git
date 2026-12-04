// data adalah nama yang aku pilih sendiri untuk menerima default export.
// KEY_STATE tetap ditulis di dalam kurung kurawal karena merupakan named export.
import data, { KEY_STATE } from "./default-named.js";

console.log(data);
console.log(KEY_STATE);

// Alias: nilai bernama KEY_STATE di file asal dipanggil sebagai kunciStatus di sini.
// import data, { KEY_STATE as kunciStatus } from "./default-named.js";
// console.log(kunciStatus);
