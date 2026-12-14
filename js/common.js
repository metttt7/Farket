const EXIT_REDIRECT_URL = "https://docs.google.com/forms/d/e/1FAIpQLSes4w5YA5erR586PuHghWQsLYjZbu-JssexrdF8WBqRyoS0OQ/viewform?usp=dialog";
const VISITOR_API_BASE = "https://abacus.jasoncameron.dev";
const VISITOR_NAMESPACE = "metttt7-farket";
const VISITOR_KEY = "toplam-ziyaretci";

(function () {
  window.escapeHTML = function (str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  };

  const SUN_SVG = '<svg class="icon-svg" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"></path></svg>';
  const MOON_SVG = '<svg class="icon-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';

  const THEME_KEY = "farket_theme";
  const COOKIE_KEY = "farket_cookie_accepted";
  const VISITED_FLAG = "farket_visitor_counted";
  const VISITED_CACHE = "farket_visitor_last";
  const savedTheme = localStorage.getItem(THEME_KEY) || "light";
  document.documentElement.setAttribute("data-theme", savedTheme);

  function updateThemeBtn(btn, theme) {
    if (!btn) return;
    btn.innerHTML = theme === "dark" ? SUN_SVG : MOON_SVG;
    btn.setAttribute("aria-label", theme === "dark" ? "Aydınlık temaya geç" : "Gece moduna geç");
    btn.title = theme === "dark" ? "Aydınlık tema" : "Gece modu";
  }

  function renderVisitorValue(val) {
    const num = Number(val);
    if (!Number.isFinite(num) || num < 0) return;
    const formatted = num.toLocaleString("tr-TR");
    document.querySelectorAll("[data-visitor-count]").forEach(function (el) {
      el.textContent = formatted;
    });
  }

  function initVisitorCounter() {
    const targets = document.querySelectorAll("[data-visitor-count]");
    if (!targets.length) return;

    const cached = localStorage.getItem(VISITED_CACHE);
    if (cached) {
      renderVisitorValue(cached);
    }

    const alreadyCounted = localStorage.getItem(VISITED_FLAG) === "1";
    const action = alreadyCounted ? "get" : "hit";
    const primaryUrl = VISITOR_API_BASE + "/" + action + "/" + VISITOR_NAMESPACE + "/" + VISITOR_KEY;
    const fallbackUrl = VISITOR_API_BASE + "/hit/" + VISITOR_NAMESPACE + "/" + VISITOR_KEY;

    fetch(primaryUrl)
      .then(function (res) {
        if (!res.ok) throw new Error("status");
        return res.json();
      })
      .then(function (data) {
        if (typeof data.value !== "number") throw new Error("value");
        if (!alreadyCounted) {
          localStorage.setItem(VISITED_FLAG, "1");
        }
        localStorage.setItem(VISITED_CACHE, String(data.value));
        renderVisitorValue(data.value);
      })
      .catch(function () {
        if (alreadyCounted) {
          fetch(fallbackUrl)
            .then(function (r) { return r.ok ? r.json() : null; })
            .then(function (d) {
              if (d && typeof d.value === "number") {
                localStorage.setItem(VISITED_CACHE, String(d.value));
                renderVisitorValue(d.value);
              }
            })
            .catch(function () {});
        }
      });
  }

  window.quickExit = function () {
    if (EXIT_REDIRECT_URL && EXIT_REDIRECT_URL.trim() !== "") {
      window.location.replace(EXIT_REDIRECT_URL.trim());
    }
  };

  let lastEsc = 0;
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      const modal = document.getElementById("privacyModal");
      if (modal && modal.classList.contains("open")) {
        modal.classList.remove("open");
        return;
      }
      const now = Date.now();
      if (now - lastEsc < 700) {
        window.quickExit();
      }
      lastEsc = now;
    }
  });

  function mountCookieBanner() {
    if (localStorage.getItem(COOKIE_KEY) === "1") return;
    const banner = document.createElement("aside");
    banner.className = "cookie-banner no-print";
    banner.setAttribute("role", "region");
    banner.setAttribute("aria-label", "Çerez bilgilendirmesi");
    banner.innerHTML =
      '<p><strong>Çerez Bilgilendirmesi:</strong> Bu siteyi kullanarak, site deneyimini geliştirmek ve anonim ziyaretçi istatistikleri (Google Analytics vb.) oluşturmak amacıyla çerezlerin ve yerel tarayıcı depolamasının kullanılmasını kabul etmiş sayılırsınız. Günlük ve test yanıtlarınız hiçbir sunucuya gönderilmez.</p>' +
      '<button type="button" class="btn btn-primary btn-sm btn-plain" id="acceptCookiesBtn">Kabul Ediyorum</button>';
    document.body.appendChild(banner);
    document.getElementById("acceptCookiesBtn").addEventListener("click", function () {
      localStorage.setItem(COOKIE_KEY, "1");
      banner.remove();
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    const navToggle = document.getElementById("navToggle");
    const navLinks = document.getElementById("navLinks");
    if (navToggle && navLinks) {
      navToggle.addEventListener("click", function (e) {
        e.stopPropagation();
        const isOpen = navLinks.classList.toggle("open");
        navToggle.setAttribute("aria-expanded", String(isOpen));
      });
      navLinks.querySelectorAll("a").forEach(function (a) {
        a.addEventListener("click", function () {
          navLinks.classList.remove("open");
          navToggle.setAttribute("aria-expanded", "false");
        });
      });
      document.addEventListener("click", function (e) {
        if (navLinks.classList.contains("open") && !navLinks.contains(e.target) && !navToggle.contains(e.target)) {
          navLinks.classList.remove("open");
          navToggle.setAttribute("aria-expanded", "false");
        }
      });
    }

    const dropdown = document.getElementById("toolsDropdown");
    const dropBtn = document.getElementById("toolsDropdownBtn");
    if (dropdown && dropBtn) {
      dropBtn.addEventListener("click", function (e) {
        if (window.innerWidth > 1160) {
          e.preventDefault();
          const isOpen = dropdown.classList.toggle("open");
          dropBtn.setAttribute("aria-expanded", String(isOpen));
        }
      });
      document.addEventListener("click", function (e) {
        if (!dropdown.contains(e.target)) {
          dropdown.classList.remove("open");
          dropBtn.setAttribute("aria-expanded", "false");
        }
      });
    }

    const themeToggle = document.getElementById("themeToggle");
    updateThemeBtn(themeToggle, document.documentElement.getAttribute("data-theme"));
    if (themeToggle) {
      themeToggle.addEventListener("click", function () {
        const current = document.documentElement.getAttribute("data-theme");
        const next = current === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        localStorage.setItem(THEME_KEY, next);
        updateThemeBtn(themeToggle, next);
      });
    }

    document.querySelectorAll("[data-quick-exit]").forEach(function (btn) {
      btn.addEventListener("click", window.quickExit);
    });

    const openPrivacy = document.getElementById("openPrivacyModal");
    const privacyModal = document.getElementById("privacyModal");
    const closePrivacy = document.getElementById("closePrivacyModal");
    if (openPrivacy && privacyModal) {
      openPrivacy.addEventListener("click", function () {
        privacyModal.classList.add("open");
      });
    }
    if (closePrivacy && privacyModal) {
      closePrivacy.addEventListener("click", function () {
        privacyModal.classList.remove("open");
      });
    }
    if (privacyModal) {
      privacyModal.addEventListener("click", function (e) {
        if (e.target === privacyModal) privacyModal.classList.remove("open");
      });
    }

    const wipeAllBtn = document.getElementById("wipeAllLocalData");
    if (wipeAllBtn) {
      wipeAllBtn.addEventListener("click", function () {
        if (confirm("Bu tarayıcıda kayıtlı tüm günlük, kırmızı bayrak ve güvenlik planı verileri silinsin mi?")) {
          [
            "duyguTakipKayitlari",
            "sfo_pin",
            "sfo_safety_plan",
            "sfo_safety_checks",
            "sfo_flags_checked"
          ].forEach(function (k) { localStorage.removeItem(k); });
          alert("Tüm yerel kayıtlar temizlendi.");
          window.location.reload();
        }
      });
    }

    const navWrap = document.querySelector(".navbar-wrap");
    if (navWrap) {
      const syncNavScroll = function () {
        navWrap.classList.toggle("is-scrolled", window.scrollY > 36);
      };
      syncNavScroll();
      window.addEventListener("scroll", syncNavScroll, { passive: true });
    }

    initVisitorCounter();
    mountCookieBanner();
  });
})();
