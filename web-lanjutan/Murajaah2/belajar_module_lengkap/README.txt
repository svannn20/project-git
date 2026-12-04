CATATAN BELAJAR JAVASCRIPT MODULE
=================================

Di folder ini saya mengumpulkan materi dan contoh penggunaan module di JavaScript.
Tujuannya supaya kode tidak harus ditulis dalam satu file besar. saya bisa memisahkan
data, fungsi, dan bagian lain ke file berbeda, lalu menggunakannya kembali ketika
dibutuhkan.

Ada dua sistem module yang dipelajari di sini:
1. ES Module (ESM), menggunakan export dan import.
2. CommonJS (CJS), menggunakan module.exports dan require().

CARA MEMBUKA CONTOH
-------------------

1. Contoh browser:
   Buka folder 01_es_module_browser. Jalankan melalui server lokal, bukan dengan
   membuka file HTML langsung jika browser memblokir module karena aturan keamanan.
   Bisa memakai ekstensi Live Server di VS Code.

2. Contoh ES Module di Node.js:
   Buka terminal di folder 02_es_module_node, lalu jalankan:
   node app.mjs

3. Contoh CommonJS:
   Buka terminal di folder 03_commonjs, lalu jalankan:
   node app.cjs

CATATAN PENTING
---------------

- Nama file dan jalur import harus sesuai.
- Pada ES Module, file .mjs dikenali sebagai module. File .js juga bisa menjadi
  ES Module jika project menggunakan "type": "module" di package.json.
- Pada CommonJS, file .cjs dikenali sebagai CommonJS. File .js biasanya memakai
  CommonJS jika package.json tidak mengatur "type": "module".
- ES Module bisa digunakan di browser dengan <script type="module">.
- CommonJS tidak bisa langsung dijalankan di browser biasa karena require() dan
  module.exports merupakan sistem module dari lingkungan Node.js.

sebaiknya mencoba contoh-contohnya sendiri dan mengubah data atau nama fungsi
untuk memastikan apakah saya benar-benar paham, bukan hanya menyalin kodenya.
