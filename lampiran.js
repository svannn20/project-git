// ===== KONFIGURASI: sesuaikan dengan script.js =====
const LC_TASKS_KEY = "tasks";
function lcIdTugas(t, i) { return String(t.id !== undefined ? t.id : i); }
function lcJudulTugas(t) {
  return t.title || t.judul || t.nama || t.text || t.task || ("Tugas " + (Number(t.id) || 0));
}
// ====================================================

const LC_KEY = "lampiran_catatan";
const LC_MAX = 1024 * 1024;

function lcMuatData() {
  try { return JSON.parse(localStorage.getItem(LC_KEY)) || {}; } catch (e) { return {}; }
}
function lcSimpanData(d) {
  try { localStorage.setItem(LC_KEY, JSON.stringify(d)); return true; } catch (e) { return false; }
}
function lcAmbilTugas() {
  try {
    var a = JSON.parse(localStorage.getItem(LC_TASKS_KEY));
    return Array.isArray(a) ? a : [];
  } catch (e) { return []; }
}
function lcTugasAktif() { return document.getElementById("lc-tugas").value; }
function lcDataTugas(d, id) {
  if (!d[id]) d[id] = { files: [], comments: [] };
  return d[id];
}
function lcIsiPilihan() {
  var sel = document.getElementById("lc-tugas");
  var terpilih = sel.value;
  sel.innerHTML = "";
  var tugas = lcAmbilTugas();
  if (tugas.length === 0) {
    var kosong = document.createElement("option");
    kosong.value = "";
    kosong.textContent = "(belum ada tugas)";
    sel.appendChild(kosong);
    return;
  }
  tugas.forEach(function (t, i) {
    var o = document.createElement("option");
    o.value = lcIdTugas(t, i);
    o.textContent = lcJudulTugas(t);
    sel.appendChild(o);
  });
  if (terpilih) sel.value = terpilih;
}

function lcTampilFile() {
  var ul = document.getElementById("lc-daftar-file");
  ul.innerHTML = "";
  var id = lcTugasAktif();
  if (!id) return;
  var d = lcMuatData();
  lcDataTugas(d, id).files.forEach(function (f, i) {
    var li = document.createElement("li");
    var a = document.createElement("a");
    a.href = f.data;
    a.download = f.nama;
    a.textContent = f.nama + " (" + Math.round(f.ukuran / 1024) + " KB)";
    var hapus = document.createElement("button");
    hapus.type = "button";
    hapus.textContent = "Hapus";
    hapus.addEventListener("click", function () {
      var dd = lcMuatData();
      lcDataTugas(dd, id).files.splice(i, 1);
      lcSimpanData(dd);
      lcTampilFile();
    });
    var waktu = document.createElement("span");
    waktu.className = "lc-waktu";
    waktu.textContent = new Date(f.waktu).toLocaleString("id-ID");
    li.appendChild(a);
    li.appendChild(hapus);
    li.appendChild(waktu);
    ul.appendChild(li);
  });
}

function lcUpload() {
  var pesan = document.getElementById("lc-pesan-file");
  var input = document.getElementById("lc-file");
  var id = lcTugasAktif();
  var file = input.files[0];
  if (!id) { pesan.textContent = "Pilih tugas dulu."; return; }
  if (!file) { pesan.textContent = "Pilih file dulu."; return; }
  if (file.size > LC_MAX) { pesan.textContent = "Ukuran file maksimal 1 MB."; return; }
  var reader = new FileReader();
  reader.onload = function () {
    var d = lcMuatData();
    lcDataTugas(d, id).files.push({
      nama: file.name, tipe: file.type, ukuran: file.size,
      data: reader.result, waktu: new Date().toISOString()
    });
    if (lcSimpanData(d)) {
      pesan.textContent = "File berhasil diupload.";
      input.value = "";
      lcTampilFile();
    } else {
      pesan.textContent = "Penyimpanan browser penuh. Hapus file lama.";
    }
  };
  reader.readAsDataURL(file);
}

function lcTampilKomentar() {
  var ul = document.getElementById("lc-daftar-komentar");
  ul.innerHTML = "";
  var id = lcTugasAktif();
  if (!id) return;
  var d = lcMuatData();
  lcDataTugas(d, id).comments.forEach(function (k, i) {
    var li = document.createElement("li");
    var teks = document.createElement("span");
    teks.textContent = k.teks;
    var hapus = document.createElement("button");
    hapus.type = "button";
    hapus.textContent = "Hapus";
    hapus.addEventListener("click", function () {
      var dd = lcMuatData();
      lcDataTugas(dd, id).comments.splice(i, 1);
      lcSimpanData(dd);
      lcTampilKomentar();
    });
    var waktu = document.createElement("span");
    waktu.className = "lc-waktu";
    waktu.textContent = new Date(k.waktu).toLocaleString("id-ID");
    li.appendChild(teks);
    li.appendChild(hapus);
    li.appendChild(waktu);
    ul.appendChild(li);
  });
}

function lcKirimKomentar() {
  var pesan = document.getElementById("lc-pesan-komentar");
  var kotak = document.getElementById("lc-teks");
  var id = lcTugasAktif();
  var teks = kotak.value.trim();
  if (!id) { pesan.textContent = "Pilih tugas dulu."; return; }
  if (!teks) { pesan.textContent = "Catatan tidak boleh kosong."; return; }
  var d = lcMuatData();
  lcDataTugas(d, id).comments.push({ teks: teks, waktu: new Date().toISOString() });
  lcSimpanData(d);
  kotak.value = "";
  pesan.textContent = "Catatan tersimpan.";
  lcTampilKomentar();
}

function lcSegarkan() {
  lcTampilFile();
  lcTampilKomentar();
}

document.addEventListener("DOMContentLoaded", function () {
  lcIsiPilihan();
  lcSegarkan();
  var sel = document.getElementById("lc-tugas");
  sel.addEventListener("focus", lcIsiPilihan);
  sel.addEventListener("change", lcSegarkan);
  document.getElementById("lc-upload").addEventListener("click", lcUpload);
  document.getElementById("lc-kirim").addEventListener("click", lcKirimKomentar);
});
