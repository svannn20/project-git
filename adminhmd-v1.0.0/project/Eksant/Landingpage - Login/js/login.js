"use strict";

(function () {
  var sidebarStorageKey = "adminHMD.sidebarMini";
  var themeStorageKey = "EkSant.colorTheme";
  var desktopMedia = "(min-width: 992px)";

  function onReady(callback) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", callback);
      return;
    }

    callback();
  }

  function isDesktop() {
    return window.matchMedia(desktopMedia).matches;
  }

  function canUseStorage() {
    try {
      var testKey = sidebarStorageKey + ".test";
      window.localStorage.setItem(testKey, "1");
      window.localStorage.removeItem(testKey);
      return true;
    } catch (error) {
      return false;
    }
  }

  function getSavedMiniState(storageAvailable) {
    if (!storageAvailable) {
      return false;
    }

    return window.localStorage.getItem(sidebarStorageKey) === "true";
  }

  function saveMiniState(storageAvailable, isMini) {
    if (storageAvailable) {
      window.localStorage.setItem(sidebarStorageKey, String(isMini));
    }
  }

  function getPreferredTheme(storageAvailable) {
    var savedTheme = storageAvailable
      ? window.localStorage.getItem(themeStorageKey)
      : "";

    if (savedTheme === "dark" || savedTheme === "light") {
      return savedTheme;
    }

    if (
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
    ) {
      return "dark";
    }

    return "light";
  }

  onReady(function () {
    var body = document.body;
    var sidebarToggle = document.querySelector("[data-sidebar-toggle]");
    var themeToggles = document.querySelectorAll("[data-theme-toggle]");
    var themeIcons = document.querySelectorAll("[data-theme-icon]");
    var closeButtons = document.querySelectorAll("[data-sidebar-close]");
    var sidebarLinks = document.querySelectorAll(".sidebar-nav .nav-link");
    var mediaQuery = window.matchMedia(desktopMedia);
    var storageAvailable = canUseStorage();

    function initValidation() {
      var forms = document.querySelectorAll(".needs-validation");

      Array.prototype.forEach.call(forms, function (form) {
        // Jangan intercept submit disini untuk LoginForm, kita pisahkan di bawah
        if (form.id === "LoginForm") return;

        form.addEventListener("submit", function (event) {
          if (!form.checkValidity()) {
            event.preventDefault();
            event.stopPropagation();
          }
          form.classList.add("was-validated");
        });
      });
    }

    function initTableSearch() {
      var searchInputs = document.querySelectorAll("[data-table-search]");

      Array.prototype.forEach.call(searchInputs, function (input) {
        var tableId = input.getAttribute("data-table-search");
        var table = document.getElementById(tableId);

        if (!table) {
          return;
        }

        input.addEventListener("input", function () {
          var query = input.value.trim().toLowerCase();
          var rows = table.querySelectorAll("tbody tr");

          Array.prototype.forEach.call(rows, function (row) {
            row.hidden =
              query !== "" &&
              row.textContent.toLowerCase().indexOf(query) === -1;
          });
        });
      });
    }

    function updateThemeControls(theme) {
      var nextTheme = theme === "dark" ? "light" : "dark";
      var label = "Switch to " + nextTheme + " mode";
      var iconClass =
        theme === "dark" ? "bi bi-brightness-high" : "bi bi-moon-stars";

      Array.prototype.forEach.call(themeToggles, function (button) {
        button.setAttribute("aria-label", label);
        button.setAttribute("title", label);
      });

      Array.prototype.forEach.call(themeIcons, function (icon) {
        icon.className = iconClass;
      });
    }

    function applyTheme(theme) {
      document.documentElement.setAttribute("data-theme", theme);
      document.documentElement.setAttribute("data-bs-theme", theme);

      if (storageAvailable) {
        window.localStorage.setItem(themeStorageKey, theme);
      }

      updateThemeControls(theme);
    }

    function initThemeToggle() {
      applyTheme(getPreferredTheme(storageAvailable));

      Array.prototype.forEach.call(themeToggles, function (button) {
        button.addEventListener("click", function () {
          var currentTheme =
            document.documentElement.getAttribute("data-theme") === "dark"
              ? "dark"
              : "light";
          applyTheme(currentTheme === "dark" ? "light" : "dark");
        });
      });
    }

    initValidation();
    initTableSearch();
    initThemeToggle();

    // Initialize user profile values in UI.
    function initUserProfile() {
      var user = window.adminHMDUser || {
        name: "",
        workspace: "Active Workspace",
        avatar: "../assets/images/avatar/avatar.jpg",
      };

      var sidebarNameEl = document.querySelector(".sidebar-user strong");
      var sidebarWorkspaceEl = document.querySelector(".sidebar-user small");
      var sidebarAvatar = document.querySelector(".sidebar-user .avatar-img");
      var profileNameEls = document.querySelectorAll(".profile-name");
      var profileAvatarEls = document.querySelectorAll(
        ".profile-button .avatar-img, .profile-button img",
      );

      if (sidebarNameEl) sidebarNameEl.textContent = user.name;
      if (sidebarWorkspaceEl) sidebarWorkspaceEl.textContent = user.workspace;
      if (sidebarAvatar && user.avatar) {
        sidebarAvatar.src = user.avatar;
        sidebarAvatar.alt = user.name;
      }

      Array.prototype.forEach.call(profileNameEls, function (el) {
        el.textContent = user.name;
      });
      Array.prototype.forEach.call(profileAvatarEls, function (img) {
        if (user.avatar) img.src = user.avatar;
        if (user.name) img.alt = user.name;
      });
    }

    initUserProfile();

    if (sidebarToggle) {
      function setClass(element, className, enabled) {
        if (enabled) {
          element.classList.add(className);
        } else {
          element.classList.remove(className);
        }
      }

      function setToggleExpanded() {
        var expanded = isDesktop()
          ? !body.classList.contains("sidebar-mini")
          : body.classList.contains("sidebar-open");

        sidebarToggle.setAttribute("aria-expanded", String(expanded));
      }

      function closeMobileSidebar() {
        body.classList.remove("sidebar-open");
        setToggleExpanded();
      }

      function toggleSidebar() {
        if (isDesktop()) {
          body.classList.toggle("sidebar-mini");
          saveMiniState(
            storageAvailable,
            body.classList.contains("sidebar-mini"),
          );
        } else {
          body.classList.toggle("sidebar-open");
        }

        setToggleExpanded();
      }

      function addCloseHandlers(items) {
        Array.prototype.forEach.call(items, function (item) {
          item.addEventListener("click", function () {
            if (!isDesktop()) {
              closeMobileSidebar();
            }
          });
        });
      }

      if (getSavedMiniState(storageAvailable) && isDesktop()) {
        body.classList.add("sidebar-mini");
      }

      sidebarToggle.addEventListener("click", toggleSidebar);
      addCloseHandlers(closeButtons);
      addCloseHandlers(sidebarLinks);
      setToggleExpanded();

      function handleBreakpointChange() {
        if (isDesktop()) {
          body.classList.remove("sidebar-open");
          setClass(body, "sidebar-mini", getSavedMiniState(storageAvailable));
        } else {
          body.classList.remove("sidebar-mini");
        }

        setToggleExpanded();
      }

      if (mediaQuery.addEventListener) {
        mediaQuery.addEventListener("change", handleBreakpointChange);
      } else if (mediaQuery.addListener) {
        mediaQuery.addListener(handleBreakpointChange);
      }
    }

    /* ==================================================================
       LOGIKA LOGIN MAHASANTRI & ADMIN (LOCALSTORAGE & DATALIST)
       ================================================================== */

    // 1. Data 50 Mahasantri
    const listMahasantri = [
      "Abdirahman Mustakim",
      "Abdur Rahman Hafiz",
      "Aby Zein Ahmad Al-Ghazy",
      "Achmad Ramdani",
      "Adit Aufa",
      "Adli Fathi Rayhan",
      "Adwamussyukur",
      "Dzulqornain Syaiful Haq",
      "Fadlu Rizal Haula Rosul",
      "Faiq Altafazqiilah",
      "Falaq Ibadur Rahman",
      "Farras Dahyal Afkar",
      "Farrel Syafiq Aidawan",
      "Fatir Ziada Ramadhan",
      "Gibran Farid Afif",
      "Hamid Hasbullah",
      "Hardi Firmansyah",
      "Hummam Abdul Rosyiid",
      "Ibnu Azka Hilal Arsyad",
      "Igor Rayhan Zufri",
      "Ilham Mukharifin Al-Zen",
      "Kurniawan",
      "M. Fathir Rizki",
      "Maulana Firzaki Ichwan",
      "Mochamad Rafif Saputra",
      "Muhamad Pandan Huza",
      "Muhammad Abyan Ali",
      "Muhammad Al Ayyubi Zami Ramadhan",
      "Muhammad Al Fazari",
      "Muhammad Alfatih Rianta",
      "Muhammad Axras Sulaiman",
      "Muhammad Dani Hayyatullah",
      "Muhammad Haikal Razzan",
      "Muhammad Hasan Firmawan",
      "Muhammad Ibrahim Annaqiib",
      "Muhammad Iqbal Abdullah",
      "Muhammad Iqbal Jauhar Multazam",
      "Muhammad Maula Hafizh",
      "Muhammad Rasya Afkhar",
      "Muhammad Ridwan Hidayatullah",
      "Muhammad Rizqi Shalahuddin",
      "Muhammad Syafa'at Alfarij",
      "Muhammad Zakiyy Nurhidayat",
      "Rasya Rahman",
      "Ridho Budiman",
      "Rizky Ramadhan Al Faruqi",
      "Sabiq",
      "Salman Al Farisy",
      "Salman Alfarisy",
      "Sulthan Malikussaleh",
    ];

    // Inisialisasi data Mahasantri
    function inisialisasiDataMahasantri() {
      try {
        const dataTersimpan = localStorage.getItem("eksant_daftar_mahasantri");

        // Jika data sudah tersedia, jangan menimpanya
        if (dataTersimpan !== null) return;

        const dataMahasantri = listMahasantri.map((nama, index) => ({
          id: "mahasantri_" + (index + 1),
          nama: nama,
          jurusan: "",
          status: "Belum diatur",
          tanggalBergabung: null,
        }));

        localStorage.setItem(
          "eksant_daftar_mahasantri",
          JSON.stringify(dataMahasantri),
        );
      } catch (error) {
        Swal.fire({
          icon: "error",
          title: "Gagal Menyiapkan Data",
          text: "Data Mahasantri tidak dapat disimpan.",
        });
      }
    }

    inisialisasiDataMahasantri();

    const loginForm = document.getElementById("LoginForm");
    const emailInput = document.getElementById("loginEmail");
    const passwordInput = document.getElementById("loginPassword");

    if (loginForm && emailInput && passwordInput) {
      // 2. Buat Datalist Otomatis untuk fitur "Memilih Nama"
      const dataList = document.createElement("datalist");
      dataList.id = "list-nama";

      let optionsHTML = `<option value="admin">`;
      listMahasantri.forEach(function (nama) {
        optionsHTML += `<option value="${nama}">`;
      });

      dataList.innerHTML = optionsHTML;
      document.body.appendChild(dataList);

      // Sambungkan input dengan datalist
      emailInput.setAttribute("list", "list-nama");
      emailInput.setAttribute("autocomplete", "off"); // Matikan riwayat browser agar bersih
      emailInput.setAttribute("placeholder", "Pilih atau ketik nama Anda");

      // 3. Intersep aksi Submit Form
      loginForm.addEventListener("submit", function (e) {
        e.preventDefault(); // Mencegah reload halaman standar

        // Validasi input kosong bawaan Bootstrap
        if (!loginForm.checkValidity()) {
          loginForm.classList.add("was-validated");
          return;
        }

        const username = emailInput.value.trim();
        const password = passwordInput.value;

        // Logika Akses Admin
        if (username === "admin" && password === "admin123") {
          localStorage.setItem(
            "ekSant_session",
            JSON.stringify({
              role: "admin",
              name: "Administrator",
            }),
          );
          // Redirect ke halaman admin
          // Redirect ke Dashboard Admin
          window.location.href = "../../Admin/Dashboard-admin.html"; // Halaman admin
          return;
        }

        // Logika Akses User (Mahasantri)
        if (listMahasantri.indexOf(username) !== -1 && password === "user123") {
          localStorage.setItem(
            "ekSant_session",
            JSON.stringify({
              role: "user",
              name: username,
            }),
          );
          // Redirect ke halaman user
          window.location.href =
            "../PROJECT2_FINAL/PROJECT2/html/dashboard.html"; // Dashboard mahasantri
          return;
        }

        // Jika kredensial salah (Berikan feedback error)
        alert(
          "Login gagal! Pastikan nama dipilih dari daftar dan password sudah benar.",
        );
      });
    }
  });
})();
