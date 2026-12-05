const taskForm = document.getElementById("task-form");
const taskTitle = document.getElementById("task-title");
const taskCategory = document.getElementById("task-category");
const taskPriority = document.getElementById("task-priority");
const taskDate = document.getElementById("task-date");

const taskListContainer = document.getElementById("task-list-container");
const searchInput = document.getElementById("search-task");

const submitButton = document.getElementById("submit-button");
const cancelButton = document.getElementById("cancel-edit");

const totalTasks = document.getElementById("total-tasks");
const pendingTasks = document.getElementById("pending-tasks");
const completedTasks = document.getElementById("completed-tasks");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let editingId = null;

let currentFilter = "Semua";

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
  taskListContainer.innerHTML = "";

  const keyword = searchInput.value.toLowerCase();

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title.toLowerCase().includes(keyword);

    let matchesFilter = true;

    if (currentFilter === "Belum Selesai") {
      matchesFilter = !task.completed;
    }

    if (currentFilter === "Selesai") {
      matchesFilter = task.completed;
    }

    return matchesSearch && matchesFilter;
  });

  if (filteredTasks.length === 0) {
    taskListContainer.innerHTML = `
            <div class="empty-state">
                Belum ada tugas yang ditemukan.
            </div>
        `;

    updateStatistics();
    return;
  }

  filteredTasks.forEach((task) => {
    const taskElement = document.createElement("div");

    taskElement.className = "task-item";

    // Menggunakan textContent untuk menampilkan input pengguna
    const info = document.createElement("div");
    info.className = "task-info";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "task-checkbox";
    checkbox.checked = task.completed;
    checkbox.addEventListener("change", () => toggleTask(task.id));

    const details = document.createElement("div");
    details.className = "task-details";

    const title = document.createElement("h3");
    title.textContent = task.title;

    if (task.completed) {
      title.classList.add("task-completed");
    }

    const meta = document.createElement("div");
    meta.className = "task-meta";

    const category = document.createElement("span");
    category.textContent = task.category;

    const date = document.createElement("span");
    date.textContent = task.date ? `Deadline: ${task.date}` : "Tanpa deadline";

    const priority = document.createElement("span");
    priority.className = `priority ${task.priority}`;
    priority.textContent = task.priority;

    meta.append(category, date, priority);
    details.append(title, meta);
    info.append(checkbox, details);

    // Tombol aksi
    const actions = document.createElement("div");
    actions.className = "task-actions";

    const editButton = document.createElement("button");
    editButton.className = "btn-edit";
    editButton.textContent = "Edit";
    editButton.addEventListener("click", () => editTask(task.id));

    const deleteButton = document.createElement("button");
    deleteButton.className = "btn-delete";
    deleteButton.textContent = "Hapus";
    deleteButton.addEventListener("click", () => deleteTask(task.id));

    actions.append(editButton, deleteButton);

    taskElement.append(info, actions);

    taskListContainer.appendChild(taskElement);
  });

  updateStatistics();
}

// =================================
// CREATE TASK
// =================================

taskForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const title = taskTitle.value.trim();

  if (!title) {
    alert("Nama tugas tidak boleh kosong!");
    return;
  }

  if (editingId !== null) {
    // UPDATE TASK
    const taskIndex = tasks.findIndex((task) => task.id === editingId);

    if (taskIndex !== -1) {
      tasks[taskIndex] = {
        ...tasks[taskIndex],
        title: title,
        category: taskCategory.value,
        priority: taskPriority.value,
        date: taskDate.value,
      };
    }

    editingId = null;

    submitButton.textContent = "+ Tambah Tugas";
    cancelButton.classList.add("hidden");
  } else {
    // CREATE TASK
    const newTask = {
      id: Date.now(),
      title: title,
      category: taskCategory.value,
      priority: taskPriority.value,
      date: taskDate.value,
      completed: false,
    };

    tasks.push(newTask);
  }

  saveTasks();
  renderTasks();

  taskForm.reset();
});

// =================================
// UPDATE TASK STATUS
// =================================

function toggleTask(id) {
  tasks = tasks.map((task) => {
    if (task.id === id) {
      return {
        ...task,
        completed: !task.completed,
      };
    }

    return task;
  });

  saveTasks();
  renderTasks();
}

// =================================
// EDIT TASK
// =================================

function editTask(id) {
  const task = tasks.find((task) => task.id === id);

  if (!task) return;

  editingId = id;

  taskTitle.value = task.title;
  taskCategory.value = task.category;
  taskPriority.value = task.priority;
  taskDate.value = task.date;

  submitButton.textContent = "Simpan Perubahan";
  cancelButton.classList.remove("hidden");

  taskTitle.focus();

  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}

// =================================
// CANCEL EDIT
// =================================

cancelButton.addEventListener("click", function () {
  editingId = null;

  taskForm.reset();

  submitButton.textContent = "+ Tambah Tugas";
  cancelButton.classList.add("hidden");
});

// =================================
// DELETE TASK
// =================================

function deleteTask(id) {
  const confirmation = confirm("Apakah kamu yakin ingin menghapus tugas ini?");

  if (!confirmation) return;

  tasks = tasks.filter((task) => task.id !== id);

  saveTasks();
  renderTasks();
}

// =================================
// SEARCH TASK
// =================================

searchInput.addEventListener("input", renderTasks);

// =================================
// FILTER TASK
// =================================

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach((button) => {
  button.addEventListener("click", function () {
    filterButtons.forEach((btn) => {
      btn.classList.remove("active");
    });

    this.classList.add("active");

    currentFilter = this.dataset.filter;

    renderTasks();
  });
});

// =================================
// STATISTICS
// =================================

function updateStatistics() {
  const total = tasks.length;

  const completed = tasks.filter((task) => task.completed).length;

  const pending = total - completed;

  totalTasks.textContent = total;
  completedTasks.textContent = completed;
  pendingTasks.textContent = pending;
}

// =================================
// INITIALIZE APPLICATION
// =================================

renderTasks();

// =================================
// MY ACCOUNT
// =================================

const accountPage = document.getElementById("account-page");

const dashboardMenu = document.getElementById("dashboard-menu");
const accountMenu = document.getElementById("account-menu");
const profileLink = document.getElementById("profile-link");

const dashboardTitle = document.querySelector(".topbar h1");
const dashboardSubtitle = document.querySelector(".topbar p");

const dashboardSections = document.querySelectorAll(
  ".stats-container, .task-form-card, .task-list-card, .footer",
);

const accountForm = document.getElementById("account-form");

const accountName = document.getElementById("account-name");
const accountEmail = document.getElementById("account-email");
const accountUsername = document.getElementById("account-username");

const accountAvatar = document.getElementById("account-avatar");
const accountDisplayName = document.getElementById("account-display-name");

const profileAvatar = document.getElementById("profile-avatar");
const profileName = document.getElementById("profile-name");

// Data profil
let profile = JSON.parse(localStorage.getItem("taskflow_profile")) || {
  name: "Hasan",
  email: "hasan@email.com",
  username: "hasan",
  role: "Mahasiswa",
};

// Menampilkan data profil
function renderProfile() {
  accountName.value = profile.name;
  accountEmail.value = profile.email;
  accountUsername.value = profile.username;

  accountDisplayName.textContent = profile.name;

  const initial = profile.name.charAt(0).toUpperCase();

  setAvatar(accountAvatar, initial, profile.photo);
  setAvatar(profileAvatar, initial, profile.photo);

  document.getElementById("account-role").value = profile.role;
}

// Berpindah halaman
function showPage(page) {
  const isAccount = page === "account";

  dashboardSections.forEach((section) => {
    section.classList.toggle("hidden", isAccount);
  });

  accountPage.classList.toggle("hidden", !isAccount);

  dashboardMenu.classList.toggle("active", !isAccount);
  accountMenu.classList.toggle("active", isAccount);

  dashboardTitle.textContent = isAccount ? "My Account" : "Dashboard";

  dashboardSubtitle.textContent = isAccount
    ? "Kelola informasi profil akun kamu."
    : "Kelola semua tugasmu dengan mudah.";
}

// Menu Dashboard
dashboardMenu.addEventListener("click", function (event) {
  event.preventDefault();
  showPage("dashboard");
});

// Menu My Account
accountMenu.addEventListener("click", function (event) {
  event.preventDefault();
  showPage("account");
});

// Klik profil di bagian header
profileLink.addEventListener("click", function (event) {
  event.preventDefault();
  showPage("account");
});

// Simpan perubahan profil
accountForm.addEventListener("submit", function (event) {
  event.preventDefault();

  profile.name = accountName.value.trim();
  profile.email = accountEmail.value.trim();
  profile.username = accountUsername.value.trim();

  if (!profile.name || !profile.email || !profile.username) {
    alert("Semua data harus diisi!");
    return;
  }

  // Validasi nama
  if (profile.name.length < 3) {
    alert("Nama minimal 3 karakter!");
    return;
  }

  // Validasi username
  if (/\s/.test(profile.username)) {
    alert("Username tidak boleh menggunakan spasi!");
    return;
  }

  // Validasi username minimal 3 karakter
  if (profile.username.length < 3) {
    alert("Username minimal 3 karakter!");
    return;
  }

  profile.photo = pendingPhoto;
  localStorage.setItem("taskflow_profile", JSON.stringify(profile));

  renderProfile();

  alert("Profil berhasil diperbarui!");
});

// Tampilkan profil saat halaman dibuka
renderProfile();

// =================================
// CANCEL EDIT ACCOUNT
// =================================

const cancelAccountButton = document.getElementById("cancel-account");

cancelAccountButton.addEventListener("click", function () {
  pendingPhoto = profile.photo || "";
  photoInput.value = "";

  renderProfile();

  alert("Perubahan dibatalkan.");
});

let pendingPhoto = profile.photo || "";

const photoInput = document.getElementById("account-photo-input");

// Mengatur tampilan avatar
function setAvatar(element, initial, photo) {
  element.innerHTML = "";

  if (photo) {
    const image = document.createElement("img");
    image.src = photo;
    image.alt = "Foto profil";
    element.appendChild(image);
  } else {
    element.textContent = initial;
  }
}

// =================================
// UPLOAD FOTO PROFIL
// =================================

photoInput.addEventListener("change", function () {
  const file = this.files[0];

  if (!file) return;

  if (!file.type.startsWith("image/")) {
    alert("File harus berupa gambar!");
    this.value = "";
    return;
  }

  if (file.size > 2 * 1024 * 1024) {
    alert("Ukuran foto maksimal 2 MB!");
    this.value = "";
    return;
  }

  const reader = new FileReader();

  reader.onload = function (event) {
    pendingPhoto = event.target.result;

    const initial = profile.name.charAt(0).toUpperCase();

    setAvatar(accountAvatar, initial, pendingPhoto);
    setAvatar(profileAvatar, initial, pendingPhoto);
  };

  reader.readAsDataURL(file);
});
