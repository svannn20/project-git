"use strict";

(function () {
  // Kunci tema SAMA dengan halaman login, jadi pilihan tema terbawa antar halaman.
  const themeStorageKey = "adminHMD.colorTheme";
  const desktopMedia = "(min-width: 992px)";
  const testimonialIntervalMs = 7000;
  const root = document.documentElement;
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  function onReady(callback) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", callback);
      return;
    }

    callback();
  }

  function canUseStorage() {
    try {
      const testKey = themeStorageKey + ".test";
      window.localStorage.setItem(testKey, "1");
      window.localStorage.removeItem(testKey);
      return true;
    } catch (error) {
      return false;
    }
  }

  // Dukungan browser lama yang belum punya MediaQueryList.addEventListener
  function onMediaChange(mediaQuery, handler) {
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", handler);
    } else if (mediaQuery.addListener) {
      mediaQuery.addListener(handler);
    }
  }

  const storageAvailable = canUseStorage();

  /*  TEMA (gelap / terang)  */
  function getCurrentTheme() {
    return root.getAttribute("data-theme") === "light" ? "light" : "dark";
  }

  function syncThemeButton(button, theme) {
    const isDark = theme === "dark";

    button.setAttribute("aria-checked", String(isDark));
    button.setAttribute(
      "title",
      isDark ? "Ganti ke mode terang" : "Ganti ke mode gelap",
    );
  }

  function applyTheme(button, theme) {
    root.setAttribute("data-theme", theme);
    root.setAttribute("data-bs-theme", theme);

    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) {
      themeColor.setAttribute(
        "content",
        theme === "dark" ? "#171321" : "#F3EBFC",
      );
    }

    if (storageAvailable) {
      window.localStorage.setItem(themeStorageKey, theme);
    }

    syncThemeButton(button, theme);
  }

  function initThemeToggle() {
    const button = document.getElementById("themeToggle");

    if (!button) {
      return;
    }

    syncThemeButton(button, getCurrentTheme());

    button.addEventListener("click", function () {
      applyTheme(button, getCurrentTheme() === "dark" ? "light" : "dark");
    });
  }

  /*  HEADER & MENU SELULER  */
  function initHeader() {
    const header = document.getElementById("siteHeader");
    const toggle = document.getElementById("navToggle");
    const menu = document.getElementById("mobileMenu");

    if (!header) {
      return;
    }

    function updateScrolledState() {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    }

    updateScrolledState();
    window.addEventListener("scroll", updateScrolledState, { passive: true });

    if (!toggle || !menu) {
      return;
    }

    function setMenuOpen(isOpen) {
      menu.hidden = !isOpen;
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Tutup menu" : "Buka menu");
      header.classList.toggle("menu-open", isOpen);
    }

    toggle.addEventListener("click", function () {
      setMenuOpen(menu.hidden);
    });

    Array.prototype.forEach.call(menu.querySelectorAll("a"), function (link) {
      link.addEventListener("click", function () {
        setMenuOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !menu.hidden) {
        setMenuOpen(false);
        toggle.focus();
      }
    });

    onMediaChange(window.matchMedia(desktopMedia), function (event) {
      if (event.matches) {
        setMenuOpen(false);
      }
    });
  }

  /*  SCROLL-SPY: tandai menu sesuai bagian yang sedang dilihat  */
  function initScrollSpy() {
    const links = Array.prototype.slice.call(
      document.querySelectorAll("#mainNav .nav-link"),
    );
    const sections = Array.prototype.slice.call(
      document.querySelectorAll("[data-nav]"),
    );

    if (!links.length || !sections.length) {
      return;
    }

    // Menu turunan (Misi/Leaderboard/Shop) yang diklik, aktif selama masih di bagian Fitur
    let pinnedLink = null;
    let ticking = false;

    function setActive(activeLink) {
      links.forEach(function (link) {
        const isActive = link === activeLink;

        link.classList.toggle("is-active", isActive);

        if (isActive) {
          link.setAttribute("aria-current", "true");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }

    function findCurrentSection() {
      const readingLine = window.innerHeight * 0.35;
      let current = null;

      sections.forEach(function (section) {
        const rect = section.getBoundingClientRect();

        if (rect.top <= readingLine && rect.bottom > readingLine) {
          current = section;
        }
      });

      return current;
    }

    function update() {
      ticking = false;

      const section = findCurrentSection();

      if (!section || !section.dataset.nav) {
        pinnedLink = null;
        setActive(null);
        return;
      }

      if (pinnedLink && pinnedLink.dataset.section !== section.id) {
        pinnedLink = null;
      }

      const key = section.dataset.nav;
      const mainLink = links.find(function (link) {
        return link.dataset.spy === key && !link.hasAttribute("data-sub");
      });

      setActive(pinnedLink || mainLink || null);
    }

    function requestUpdate() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    }

    links.forEach(function (link) {
      link.addEventListener("click", function () {
        pinnedLink = link.hasAttribute("data-sub") ? link : null;
        setActive(link);
      });
    });

    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    update();
  }

  /*  ANIMASI MUNCUL SAAT SCROLL  */
  function initReveal() {
    const items = document.querySelectorAll(".reveal");

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      Array.prototype.forEach.call(items, function (item) {
        item.classList.add("in");
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    Array.prototype.forEach.call(items, function (item) {
      observer.observe(item);
    });
  }

  /*  ANGKA STATISTIK (hitung naik saat terlihat)  */
  function initCounters() {
    const counters = document.querySelectorAll("[data-count]");

    if (
      !counters.length ||
      prefersReducedMotion ||
      !("IntersectionObserver" in window)
    ) {
      return; // teks statis di HTML sudah berisi nilai akhir
    }

    function formatNumber(value, decimals) {
      return new Intl.NumberFormat("id-ID", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      }).format(value);
    }

    function animateCounter(element) {
      const target = parseFloat(element.dataset.count);
      const decimals = parseInt(element.dataset.decimals || "0", 10);
      const suffix = element.dataset.suffix || "";
      const duration = 1400;
      const startTime = performance.now();

      function frame(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = progress < 1 ? target * eased : target;

        element.textContent = formatNumber(value, decimals) + suffix;

        if (progress < 1) {
          window.requestAnimationFrame(frame);
        }
      }

      window.requestAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.6 },
    );

    Array.prototype.forEach.call(counters, function (counter) {
      observer.observe(counter);
    });
  }

  /*  CAROUSEL TESTIMONI  */
  function initTestimonials() {
    const container = document.getElementById("testimoni");

    if (!container) {
      return;
    }

    const stage = container.querySelector(".t-stage");
    const slides = Array.prototype.slice.call(
      container.querySelectorAll(".t-slide"),
    );
    const dots = Array.prototype.slice.call(
      container.querySelectorAll(".t-dot"),
    );
    const prevButton = container.querySelector("[data-t-prev]");
    const nextButton = container.querySelector("[data-t-next]");
    let activeIndex = 0;
    let timerId = null;

    if (slides.length < 2) {
      return;
    }

    function showSlide(index) {
      activeIndex = (index + slides.length) % slides.length;

      slides.forEach(function (slide, position) {
        const isActive = position === activeIndex;

        slide.classList.toggle("is-active", isActive);
        slide.setAttribute("aria-hidden", String(!isActive));
      });

      dots.forEach(function (dot, position) {
        const isActive = position === activeIndex;

        dot.classList.toggle("is-active", isActive);
        dot.setAttribute("aria-current", String(isActive));
      });
    }

    function stopAutoplay() {
      window.clearInterval(timerId);
      timerId = null;
    }

    function startAutoplay() {
      if (prefersReducedMotion || document.hidden) {
        return;
      }

      stopAutoplay();
      timerId = window.setInterval(function () {
        showSlide(activeIndex + 1);
      }, testimonialIntervalMs);
    }

    // Setelah pengguna berinteraksi, pembaca layar boleh membacakan perubahan slide
    function goTo(index) {
      stage.setAttribute("aria-live", "polite");
      showSlide(index);
      startAutoplay();
    }

    if (prevButton) {
      prevButton.addEventListener("click", function () {
        goTo(activeIndex - 1);
      });
    }

    if (nextButton) {
      nextButton.addEventListener("click", function () {
        goTo(activeIndex + 1);
      });
    }

    dots.forEach(function (dot, position) {
      dot.addEventListener("click", function () {
        goTo(position);
      });
    });

    container.addEventListener("mouseenter", stopAutoplay);
    container.addEventListener("mouseleave", startAutoplay);
    container.addEventListener("focusin", stopAutoplay);
    container.addEventListener("focusout", startAutoplay);
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        stopAutoplay();
      } else {
        startAutoplay();
      }
    });

    showSlide(0);
    startAutoplay();
  }

  /*  FAQ: hanya satu jawaban terbuka (cadangan untuk browser tanpa details[name])  */
  function initFaq() {
    const items = document.querySelectorAll("#faq details");

    Array.prototype.forEach.call(items, function (item) {
      item.addEventListener("toggle", function () {
        if (!item.open) {
          return;
        }

        Array.prototype.forEach.call(items, function (other) {
          if (other !== item) {
            other.open = false;
          }
        });
      });
    });
  }

  /*  LAIN-LAIN  */
  function initFooterYear() {
    const year = String(new Date().getFullYear());

    Array.prototype.forEach.call(
      document.querySelectorAll("[data-year]"),
      function (element) {
        element.textContent = year;
      },
    );
  }

  // Tautan sosial media masih placeholder (href="#"): jangan lompat ke atas halaman
  function initPlaceholderLinks() {
    Array.prototype.forEach.call(
      document.querySelectorAll('a[href="#"]'),
      function (link) {
        link.addEventListener("click", function (event) {
          event.preventDefault();
        });
      },
    );
  }

  onReady(function () {
    initThemeToggle();
    initHeader();
    initScrollSpy();
    initReveal();
    initCounters();
    initTestimonials();
    initFaq();
    initFooterYear();
    initPlaceholderLinks();
  });
})();
