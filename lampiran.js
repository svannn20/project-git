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
