/* =====================================================
   js/haklar.js — Kişisel & Dijital Güvenlik Planı (Yerel)
   ===================================================== */

const CHECKS_KEY = "sfo_safety_checks";
const PLAN_KEY = "sfo_safety_plan";

const digitalItems = [
  "Telefon, e-posta ve sosyal medya şifrelerimi yeniledim ve iki adımlı doğrulamayı (2FA) açtım.",
  "Cihazımda 'Konum Paylaşımı' (Google, Apple Bul, WhatsApp canlı konum) ayarlarını kontrol edip kapattım.",
  "Ortak kullanılan bilgisayar, tablet veya bulut (iCloud/Google Drive) hesaplarından çıkış yaptım.",
  "Tehdit, hakaret ve ısrarlı takip mesajlarının tarih-saat görünür ekran görüntülerini güvenli bir yerde yedekledim.",
  "Güvenlik araştırmalarımı mümkünse gizli sekmede (Incognito) yapıyorum."
];

const emergencyItems = [
  "Kimlik, pasaport, varsa çocukların belgeleri, banka kartı ve önemli evrakların fotokopisi/dijital yedeği güvende.",
  "Acil durum için ulaşabileceğim bir miktar nakit ve yedek anahtarı güvenli bir yerde veya yakınımda tutuyorum.",
  "Düzenli kullandığım ilaçlar ve temel ihtiyaçlar kolay ulaşılabilir durumda.",
  "Güvendiğim bir kişiyle acil durum 'kod kelimesi' ve buluşma noktası belirledim.",
  "KADES uygulamasını telefonuma kurdum ve 112 / Alo 183 numaralarını biliyorum."
];

function loadChecks() {
  try { return JSON.parse(localStorage.getItem(CHECKS_KEY)) || {}; }
  catch (_) { return {}; }
}

function renderChecklist(containerId, items, prefix) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const state = loadChecks();
  el.innerHTML = "";
  items.forEach(function (text, i) {
    const key = prefix + "_" + i;
    const checked = Boolean(state[key]);
    const label = document.createElement("label");
    label.className = "checklist-item" + (checked ? " checked" : "");
    label.innerHTML = `<input type="checkbox" ${checked ? "checked" : ""}><span>${escapeHTML(text)}</span>`;
    const cb = label.querySelector("input");
    cb.addEventListener("change", function () {
      const cur = loadChecks();
      cur[key] = cb.checked;
      localStorage.setItem(CHECKS_KEY, JSON.stringify(cur));
      label.classList.toggle("checked", cb.checked);
    });
    el.appendChild(label);
  });
}

document.addEventListener("DOMContentLoaded", function () {
  renderChecklist("digitalChecks", digitalItems, "dig");
  renderChecklist("emergencyChecks", emergencyItems, "emg");

  const fields = ["spTrusted", "spCodeword", "spSafePlace", "spEvidence"];
  try {
    const saved = JSON.parse(localStorage.getItem(PLAN_KEY)) || {};
    fields.forEach(function (id) {
      const el = document.getElementById(id);
      if (el && saved[id]) el.value = saved[id];
    });
  } catch (_) {}

  document.getElementById("safetyPlanForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const data = {};
    fields.forEach(function (id) { data[id] = document.getElementById(id).value.trim(); });
    localStorage.setItem(PLAN_KEY, JSON.stringify(data));
    const msg = document.getElementById("spSavedMsg");
    msg.textContent = "✓ Güvenlik planın yalnızca bu tarayıcıya kaydedildi.";
    setTimeout(() => { msg.textContent = ""; }, 4000);
  });

  document.getElementById("spPrint").addEventListener("click", function () { window.print(); });

  document.getElementById("spClear").addEventListener("click", function () {
    if (confirm("Kaydedilen güvenlik planı ve kontrol listesi temizlensin mi?")) {
      localStorage.removeItem(PLAN_KEY);
      localStorage.removeItem(CHECKS_KEY);
      fields.forEach(id => { document.getElementById(id).value = ""; });
      renderChecklist("digitalChecks", digitalItems, "dig");
      renderChecklist("emergencyChecks", emergencyItems, "emg");
      document.getElementById("spSavedMsg").textContent = "Plan temizlendi.";
    }
  });
});
