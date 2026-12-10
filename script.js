const taskForm = document.getElementById("task-form");
const taskTitle = document.getElementById("task-title");
const taskCategory = document.getElementById("task-category");
const taskPriority = document.getElementById("task-priority");
const taskDate = document.getElementById("task-date");

const taskListContainer = document.getElementById("task-list-container");
const paginationContainer = document.getElementById("pagination-container");
const searchInput = document.getElementById("search-task");

const submitButton = document.getElementById("submit-button");
const cancelButton = document.getElementById("cancel-edit");

const totalTasks = document.getElementById("total-tasks");
const pendingTasks = document.getElementById("pending-tasks");
const completedTasks = document.getElementById("completed-tasks");

const filterCategory = document.getElementById("filter-category");
const filterPriority = document.getElementById("filter-priority");
const sortTasks = document.getElementById("sort-tasks");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let editingId = null;
let currentFilter = "Semua";
let currentPage = 1;
const TASKS_PER_PAGE = 5;

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function getFilteredAndSortedTasks() {
    const keyword = searchInput ? searchInput.value.toLowerCase().trim() : "";
    const selectedCategory = filterCategory ? filterCategory.value : "Semua";
    const selectedPriority = filterPriority ? filterPriority.value : "Semua";
    const selectedSort = sortTasks ? sortTasks.value : "default";

    const filtered = tasks.filter(task => {
        const matchesSearch = task.title.toLowerCase().includes(keyword);

        let matchesFilter = true;
        if (currentFilter === "Belum Selesai") {
            matchesFilter = !task.completed;
        } else if (currentFilter === "Selesai") {
            matchesFilter = task.completed;
        }

        const matchesCategory =
            selectedCategory === "Semua" || task.category === selectedCategory;

        const matchesPriority =
            selectedPriority === "Semua" || task.priority === selectedPriority;

        return matchesSearch && matchesFilter && matchesCategory && matchesPriority;
    });

    if (selectedSort === "deadline") {
        filtered.sort((a, b) => {
            if (!a.date && !b.date) return 0;
            if (!a.date) return 1;
            if (!b.date) return -1;
            return a.date.localeCompare(b.date);
        });
    } else if (selectedSort === "prioritas") {
        const urutan = { Tinggi: 1, Sedang: 2, Rendah: 3 };
        filtered.sort((a, b) => (urutan[a.priority] || 99) - (urutan[b.priority] || 99));
    }

    return filtered;
}

function renderPagination(totalItems) {
    if (!paginationContainer) return;
    paginationContainer.innerHTML = "";

    const totalPages = Math.ceil(totalItems / TASKS_PER_PAGE);
    if (totalPages <= 1) return;

    if (currentPage > totalPages) {
        currentPage = totalPages;
    }

    const prevBtn = document.createElement("button");
    prevBtn.type = "button";
    prevBtn.className = "page-btn";
    prevBtn.textContent = "Sebelumnya";
    prevBtn.disabled = currentPage === 1;
    prevBtn.addEventListener("click", () => {
        currentPage -= 1;
        renderTasks();
    });
    paginationContainer.appendChild(prevBtn);

    for (let page = 1; page <= totalPages; page++) {
        const pageBtn = document.createElement("button");
        pageBtn.type = "button";
        pageBtn.className = `page-btn ${page === currentPage ? "active" : ""}`;
        pageBtn.textContent = String(page);
        pageBtn.addEventListener("click", () => {
            currentPage = page;
            renderTasks();
        });
        paginationContainer.appendChild(pageBtn);
    }

    const nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.className = "page-btn";
    nextBtn.textContent = "Berikutnya";
    nextBtn.disabled = currentPage === totalPages;
    nextBtn.addEventListener("click", () => {
        currentPage += 1;
        renderTasks();
    });
    paginationContainer.appendChild(nextBtn);
}

function renderTasks() {
    if (!taskListContainer) return;

    taskListContainer.innerHTML = "";

    const filteredTasks = getFilteredAndSortedTasks();
    updateStatistics();

    if (filteredTasks.length === 0) {
        taskListContainer.innerHTML = `
            <div class="empty-state">
                Belum ada tugas yang ditemukan.
            </div>
        `;
        if (paginationContainer) paginationContainer.innerHTML = "";
        return;
    }

    const totalPages = Math.ceil(filteredTasks.length / TASKS_PER_PAGE);
    if (currentPage > totalPages) {
        currentPage = totalPages;
    }

    const startIndex = (currentPage - 1) * TASKS_PER_PAGE;
    const paginatedTasks = filteredTasks.slice(startIndex, startIndex + TASKS_PER_PAGE);

    paginatedTasks.forEach(task => {
        const taskElement = document.createElement("div");
        taskElement.className = "task-item";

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

        const actions = document.createElement("div");
        actions.className = "task-actions";

        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.className = "btn-edit";
        editButton.textContent = "Edit";
        editButton.addEventListener("click", () => editTask(task.id));

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "btn-delete";
        deleteButton.textContent = "Hapus";
        deleteButton.addEventListener("click", () => deleteTask(task.id));

        actions.append(editButton, deleteButton);
        taskElement.append(info, actions);
        taskListContainer.appendChild(taskElement);
    });

    renderPagination(filteredTasks.length);
}

// CREATE & UPDATE TASK
if (taskForm) {
    taskForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const title = taskTitle.value.trim();
        if (!title) {
            alert("Nama tugas tidak boleh kosong!");
            return;
        }

        if (editingId !== null) {
            const taskIndex = tasks.findIndex(task => task.id === editingId);
            if (taskIndex !== -1) {
                tasks[taskIndex] = {
                    ...tasks[taskIndex],
                    title: title,
                    category: taskCategory.value,
                    priority: taskPriority.value,
                    date: taskDate.value
                };
            }

            editingId = null;
            if (submitButton) submitButton.textContent = "+ Tambah Tugas";
            if (cancelButton) cancelButton.classList.add("hidden");
        } else {
            const newTask = {
                id: Date.now(),
                title: title,
                category: taskCategory.value,
                priority: taskPriority.value,
                date: taskDate.value,
                completed: false
            };
            tasks.push(newTask);
        }

        saveTasks();
        renderTasks();
        taskForm.reset();
    });
}

function toggleTask(id) {
    tasks = tasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
    );
    saveTasks();
    renderTasks();
}

function editTask(id) {
    const task = tasks.find(task => task.id === id);
    if (!task || !taskTitle) return;

    editingId = id;
    taskTitle.value = task.title;
    if (taskCategory) taskCategory.value = task.category;
    if (taskPriority) taskPriority.value = task.priority;
    if (taskDate) taskDate.value = task.date || "";

    if (submitButton) submitButton.textContent = "Simpan Perubahan";
    if (cancelButton) cancelButton.classList.remove("hidden");

    taskTitle.focus();
    window.scrollTo({ top: 0, behavior: "smooth" });
}

if (cancelButton) {
    cancelButton.addEventListener("click", function() {
        editingId = null;
        if (taskForm) taskForm.reset();
        if (submitButton) submitButton.textContent = "+ Tambah Tugas";
        cancelButton.classList.add("hidden");
    });
}

function deleteTask(id) {
    const confirmation = confirm("Apakah kamu yakin ingin menghapus tugas ini?");
    if (!confirmation) return;

    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    renderTasks();
}

if (searchInput) {
    searchInput.addEventListener("input", function() {
        currentPage = 1;
        renderTasks();
    });
}

const filterButtons = document.querySelectorAll(".filter-btn");
filterButtons.forEach(button => {
    button.addEventListener("click", function() {
        filterButtons.forEach(btn => btn.classList.remove("active"));
        this.classList.add("active");
        currentFilter = this.dataset.filter;
        currentPage = 1;
        renderTasks();
    });
});

function updateStatistics() {
    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;
    const pending = total - completed;

    if (totalTasks) totalTasks.textContent = total;
    if (completedTasks) completedTasks.textContent = completed;
    if (pendingTasks) pendingTasks.textContent = pending;
}

[filterCategory, filterPriority, sortTasks].forEach(element => {
    if (element) {
        element.addEventListener("change", function() {
            currentPage = 1;
            renderTasks();
        });
    }
});

// DARK MODE
const themeToggle = document.getElementById("theme-toggle");

function applyTheme(theme) {
    document.body.classList.toggle("dark", theme === "dark");
    if (themeToggle) {
        themeToggle.textContent = theme === "dark" ? "☀️" : "🌙";
    }
}

applyTheme(localStorage.getItem("theme") || "light");

if (themeToggle) {
    themeToggle.addEventListener("click", function() {
        const newTheme = document.body.classList.contains("dark") ? "light" : "dark";
        localStorage.setItem("theme", newTheme);
        applyTheme(newTheme);
    });
}

const ACTIVITY_KEY = "taskflow_activities";
const activityListContainer = document.getElementById("activity-list-container");
const clearActivityBtn = document.getElementById("clear-activity-btn");

function loadActivities() {
    try {
        const parsed = JSON.parse(localStorage.getItem(ACTIVITY_KEY));
        return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
        return [];
    }
}

function saveActivities(logs) {
    localStorage.setItem(ACTIVITY_KEY, JSON.stringify(logs.slice(0, 20)));
}

function addActivity(message) {
    const logs = loadActivities();
    logs.unshift({
        id: Date.now() + Math.random(),
        message,
        time: new Date().toLocaleString("id-ID")
    });
    saveActivities(logs);
    renderActivities();
}

function renderActivities() {
    if (!activityListContainer) return;

    const logs = loadActivities();
    activityListContainer.innerHTML = "";

    if (logs.length === 0) {
        activityListContainer.innerHTML = `
            <div class="empty-state">
                Belum ada aktivitas tercatat.
            </div>
        `;
        return;
    }

    logs.forEach(item => {
        const row = document.createElement("div");
        row.className = "activity-item";

        const text = document.createElement("p");
        text.textContent = item.message;

        const time = document.createElement("span");
        time.className = "activity-time";
        time.textContent = item.time;

        row.append(text, time);
        activityListContainer.appendChild(row);
    });
}

if (clearActivityBtn) {
    clearActivityBtn.addEventListener("click", function () {
        localStorage.removeItem(ACTIVITY_KEY);
        renderActivities();
    });
}

// INITIALIZE APPLICATION
updateStatistics();
renderTasks();