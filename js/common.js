/* =====================================================
   js/common.js — Ortak Güvenlik, Tema, Navigasyon & XSS
   ===================================================== */

(function () {
  // 1. HTML Kaçış (XSS koruması)
  window.escapeHTML = function (str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  };

  // 2. Tema Yönetimi (Varsayılan: warm organic light)
  const THEME_KEY = "sfo_theme_v3";
  const savedTheme = localStorage.getItem(THEME_KEY) || "light";
  document.documentElement.setAttribute("data-theme", savedTheme);

  function updateThemeBtn(btn, theme) {
    if (!btn) return;
    btn.textContent = theme === "dark" ? "☀️" : "🌙";
    btn.setAttribute("aria-label", theme === "dark" ? "Aydınlık temaya geç" : "Gece moduna geç");
    btn.title = theme === "dark" ? "Aydınlık parşömen tema" : "Gece modu";
  }

  // 3. Hızlı Çıkış (Quick Exit) — Güvenlik standardı
  window.quickExit = function () {
    try {
      window.open("https://www.mgm.gov.tr", "_blank", "noopener,noreferrer");
    } catch (_) {}
    window.location.replace("https://www.google.com/search?q=hava+durumu");
  };

  // Çift ESC ile acil çıkış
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

  document.addEventListener("DOMContentLoaded", function () {
    // Mobil menü
    const navToggle = document.getElementById("navToggle");
    const navLinks = document.getElementById("navLinks");
    if (navToggle && navLinks) {
      navToggle.addEventListener("click", function () {
        const isOpen = navLinks.classList.toggle("open");
        navToggle.setAttribute("aria-expanded", String(isOpen));
      });
      navLinks.querySelectorAll("a").forEach(function (a) {
        a.addEventListener("click", function () {
          navLinks.classList.remove("open");
          navToggle.setAttribute("aria-expanded", "false");
        });
      });
    }

    // Tema butonu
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

    // Hızlı Çıkış butonları
    document.querySelectorAll("[data-quick-exit]").forEach(function (btn) {
      btn.addEventListener("click", window.quickExit);
    });

    // Gizlilik bilgi modalı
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

    // Tüm yerel verileri tek tıkla silme
    const wipeAllBtn = document.getElementById("wipeAllLocalData");
    if (wipeAllBtn) {
      wipeAllBtn.addEventListener("click", function () {
        if (confirm("Bu tarayıcıda kayıtlı tüm günlük, test ve güvenlik planı verileri silinsin mi?")) {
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
  });
})();
