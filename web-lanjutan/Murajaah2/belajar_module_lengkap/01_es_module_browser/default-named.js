// Satu file bisa memiliki satu default export dan beberapa named export.
const dataUtama = [
  { id: 1, nama: "Adwam", skor: 90 },
  { id: 2, nama: "Asep", skor: 80 },
  { id: 3, nama: "Akmal", skor: 70 },
];

const KEY_STATE = "state_login";

// Default export untuk nilai utama dari file ini.
export default dataUtama;

// Named export untuk nilai tambahan.
export { KEY_STATE };
