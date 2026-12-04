
let performers = [
  { name: "Dedi Setiawan", score: 100 },
  { name: "Halwah Syaidah", score: 98 },
  { name: "Asep Santoso", score: 85 },
  { name: "Jamaludin", score: 80 },
  { name: "Adit Pratama", score: 79 },
];

const tableBody = document.getElementById("performerTableBody");
const username = document.getElementById("inputName");
const score = document.getElementById("inputScore");
const form = document.getElementById("performerForm");
const usernameError = document.getElementById("usernameError");
const scoreError = document.getElementById("scoreError");

function renderTable() {
  tableBody.innerHTML = "";

  performers.forEach(function (item, index) {
    let badgeText = "";
    let badgeClass = "";

    if (item.score >= 85) {
      badgeText = "Baik Sekali";
      badgeClass = "badge bg-info";
    } else if (item.score >= 80) {
      badgeText = "Baik";
      badgeClass = "badge bg-primary";
    } else {
      badgeText = "Cukup";
      badgeClass = "badge bg-success";
    }

    const row = document.createElement("tr");

    row.innerHTML = `
      <th scope="row">${index + 1}</th>
      <td>${item.name}</td>
      <td>${item.score}</td>
      <td><span class="${badgeClass}">${badgeText}</span></td>
      <td>
        <button type="button"
          class="btn btn-danger btn-delete"
          data-index="${index}">
          <i class="fa-solid fa-trash-can"></i>
        </button>
      </td>
    `;

    tableBody.appendChild(row);
  });
}

renderTable();

const swalWithBootstrapButtons = Swal.mixin({
  customClass: {
    confirmButton: "btn btn-success mx-2",
    cancelButton: "btn btn-danger mx-2",
  },
  buttonsStyling: false,
});

tableBody.addEventListener("click", function (event) {
  const tombolHapus = event.target.closest(".btn-delete");

  if (!tombolHapus) return;

  const index = Number(tombolHapus.dataset.index);

  swalWithBootstrapButtons.fire({
    title: "Are you sure?",
    text: "Data performer ini akan dihapus!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Yes, delete it!",
    cancelButtonText: "No, cancel!",
    reverseButtons: true,
  }).then((result) => {
    if (result.isConfirmed) {
      performers.splice(index, 1);
      renderTable();

      Swal.fire("Deleted!", "Data performer berhasil dihapus.", "success");
    } else if (result.dismiss === Swal.DismissReason.cancel) {
      Swal.fire("Cancelled", "Data performer tidak jadi dihapus.", "error");
    }
  });
});

function resetForm() {
  username.classList.remove("is-invalid");
  score.classList.remove("is-invalid");
  usernameError.textContent = "";
  scoreError.textContent = "";
}

form.addEventListener("submit", function (event) {
  event.preventDefault();
  resetForm();

  const usernameValue = username.value.trim();
  const scoreValue = score.value.trim();

  let valid = true;

  if (usernameValue === "") {
    username.classList.add("is-invalid");
    usernameError.textContent = "Nama performer wajib diisi";
    valid = false;
  }

  if (scoreValue === "") {
    score.classList.add("is-invalid");
    scoreError.textContent = "Score wajib diisi";
    valid = false;
  } else if (
    !Number.isFinite(Number(scoreValue)) ||
    Number(scoreValue) < 0 ||
    Number(scoreValue) > 100
  ) {
    score.classList.add("is-invalid");
    scoreError.textContent = "Score harus berupa angka 0–100";
    valid = false;
  }

  if (!valid) return;

  try {
    performers.push({
      name: usernameValue,
      score: Number(scoreValue),
    });

    renderTable();
    form.reset();
    resetForm();

    Swal.fire(
      "Berhasil!",
      "Performer berhasil ditambahkan!",
      "success"
    );
  } catch (error) {
    Swal.fire("Gagal!", error.message, "error");
  }
});

const logoutBtn = document.getElementById("logoutBtn");

logoutBtn.addEventListener("click", function () {
  Swal.fire({
    title: "Do you want to logout?",
    text: "Are you sure you want to leave?",
    icon: "warning",
    showDenyButton: true,
    showCancelButton: true,
    confirmButtonText: "Logout",
    denyButtonText: "Stay logged in",
    cancelButtonText: "Cancel",
  }).then((result) => {
    if (result.isConfirmed) {
      localStorage.removeItem("isLogin");

      Swal.fire("Logged out!", "You have been logged out.", "success")
        .then(() => {
          window.location.href = "tugasribetfarrel.html";
        });
    } else if (result.isDenied) {
      Swal.fire("Welcome back!", "You are still logged in.", "info");
    }
  });
});