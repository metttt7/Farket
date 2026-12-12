const STORE_KEY = "duyguTakipKayitlari";
const PIN_KEY = "sfo_pin";
const moodLabels = { 1: "Çok Kötü", 2: "Gergin", 3: "Nötr", 4: "İyi", 5: "Huzurlu" };
const etiketler = ["korku", "kaygı", "kafa karışıklığı", "çaresizlik", "yalnızlık", "öfke", "utanç", "uyuşma", "umut", "huzur"];
const DELETE_SVG = '<svg class="icon-svg" style="width:16px;height:16px" viewBox="0 0 24 24" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>';

let seciliMood = null;
const seciliEtiketler = new Set();

function kayitlariYukle() {
  try {
    const data = JSON.parse(localStorage.getItem(STORE_KEY));
    return Array.isArray(data) ? data : [];
  } catch (_) { return []; }
}
function kayitlariKaydet(liste) {
  localStorage.setItem(STORE_KEY, JSON.stringify(liste));
}

function nowLocalInput() {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 16);
}

function refreshPinUI(locked) {
  const pin = localStorage.getItem(PIN_KEY);
  const status = document.getElementById("pinStatusText");
  const setupBtn = document.getElementById("pinSetupBtn");
  const lockNowBtn = document.getElementById("pinLockNowBtn");
  const removeBtn = document.getElementById("pinRemoveBtn");
  const lockScreen = document.getElementById("pinLockScreen");
  const main = document.getElementById("journalMain");

  if (!pin) {
    status.textContent = "PIN aktif değil. İstersen günlüğünü bu tarayıcıda 4 haneli bir kodla gizleyebilirsin.";
    setupBtn.classList.remove("hidden");
    lockNowBtn.classList.add("hidden");
    removeBtn.classList.add("hidden");
    lockScreen.classList.add("hidden");
    main.classList.remove("hidden");
  } else {
    status.textContent = "Yerel PIN kilidi aktif. Sayfa yenilendiğinde günlük kilitli açılır.";
    setupBtn.classList.add("hidden");
    lockNowBtn.classList.remove("hidden");
    removeBtn.classList.remove("hidden");
    lockScreen.classList.toggle("hidden", !locked);
    main.classList.toggle("hidden", locked);
  }
}

function renderChart(liste) {
  const svg = document.getElementById("moodChart");
  if (!svg) return;

  const recent = liste.slice(0, 14).reverse();
  const w = 600, h = 195, padL = 36, padR = 22, padT = 20, padB = 32;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  let gridLines = "";
  for (let yv = 1; yv <= 5; yv++) {
    const y = padT + plotH - ((yv - 1) / 4) * plotH;
    gridLines += `
      <line x1="${padL}" y1="${y.toFixed(1)}" x2="${w - padR}" y2="${y.toFixed(1)}" stroke="rgba(108,116,100,0.22)" stroke-dasharray="3 4"/>
      <text x="${padL - 10}" y="${(y + 4).toFixed(1)}" text-anchor="end" fill="#6c7464" font-size="11">${yv}</text>
    `;
  }

  if (recent.length === 0) {
    svg.innerHTML = gridLines + `<text x="${w / 2}" y="${h / 2}" text-anchor="middle" fill="#6c7464" font-size="13">Grafik oluşturmak için ilk kaydını ekle</text>`;
    return;
  }

  const pts = recent.map(function (k, idx) {
    const x = recent.length === 1 ? padL + plotW / 2 : padL + (idx / (recent.length - 1)) * plotW;
    const y = padT + plotH - ((k.mood - 1) / 4) * plotH;
    return { x, y, k };
  });

  let linePath = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const cx = ((pts[i].x + pts[i + 1].x) / 2).toFixed(1);
    linePath += ` C ${cx} ${pts[i].y.toFixed(1)}, ${cx} ${pts[i + 1].y.toFixed(1)}, ${pts[i + 1].x.toFixed(1)} ${pts[i + 1].y.toFixed(1)}`;
  }
  const areaPath = `${linePath} L ${pts[pts.length - 1].x.toFixed(1)} ${padT + plotH} L ${pts[0].x.toFixed(1)} ${padT + plotH} Z`;

  const circles = pts.map(function (p, i) {
    const d = new Date(p.k.tarih);
    const label = d.toLocaleDateString("tr-TR", { day: "2-digit", month: "2-digit" });
    const isLast = i === pts.length - 1;
    return `
      <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${isLast ? 6 : 4.5}" fill="${isLast ? "#ffffff" : "#c5553b"}" stroke="${isLast ? "#22281d" : "#fbfaf6"}" stroke-width="${isLast ? 2.8 : 2}">
        <title>${label}: ${moodLabels[p.k.mood] || p.k.mood} (${p.k.mood}/5)</title>
      </circle>
      <text x="${p.x.toFixed(1)}" y="${h - 8}" text-anchor="middle" fill="#6c7464" font-size="10">${label}</text>
    `;
  }).join("");

  svg.innerHTML = `
    <defs>
      <linearGradient id="terraWaveGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#c5553b" stop-opacity="0.28"/>
        <stop offset="100%" stop-color="#c5553b" stop-opacity="0"/>
      </linearGradient>
    </defs>
    ${gridLines}
    <path d="${areaPath}" fill="url(#terraWaveGrad)"/>
    <path d="${linePath}" fill="none" stroke="#c5553b" stroke-width="2.6" stroke-linecap="round"/>
    ${circles}
  `;
}

function renderLog() {
  const liste = kayitlariYukle();
  liste.sort((a, b) => new Date(b.tarih) - new Date(a.tarih));

  const logCountEl = document.getElementById("logCount");
  const logClearBtn = document.getElementById("logClear");
  const logList = document.getElementById("logList");
  const logStats = document.getElementById("logStats");
  const patternAlert = document.getElementById("patternAlert");

  logCountEl.textContent = `(${liste.length} kayıt)`;
  logClearBtn.classList.toggle("hidden", liste.length === 0);

  renderChart(liste);

  if (liste.length === 0) {
    logList.innerHTML = '<p style="color:var(--muted);font-size:.9rem;padding:10px 0">Henüz kayıt yok. İlk girdini bugün ekle; desenler zaman içinde veriyle görünür hale gelir.</p>';
    logStats.textContent = "Kayıt eklendikçe ruh hali ortalaması ve en sık tekrarlanan duygular burada hesaplanır.";
    patternAlert.classList.add("hidden");
    return;
  }

  logList.innerHTML = "";
  liste.forEach(function (k, i) {
    const d = new Date(k.tarih);
    const dateStr = d.toLocaleDateString("tr-TR", { year: "numeric", month: "long", day: "numeric" });
    const timeStr = d.toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" });
    const div = document.createElement("div");
    div.className = "log-entry";

    const m = Number(k.mood) || 3;
    const moodTag = `<span class="mood-badge mood-${m}">${m}/5 · ${escapeHTML(moodLabels[m] || "")}</span>`;
    const tagsHtml = (k.etiketler || []).map(e => "#" + escapeHTML(e)).join(" ");
    const catBadge = k.kategori ? `<span class="card-badge badge-terra" style="margin:0 0 0 6px">${escapeHTML(k.kategori)}</span>` : "";
    const noteHtml = k.not ? `<div class="log-note">${escapeHTML(k.not)}</div>` : "";

    div.innerHTML = `
      <div>
        <div>${moodTag}<strong>${escapeHTML(dateStr)}</strong> · ${escapeHTML(timeStr)} ${catBadge}</div>
        ${tagsHtml ? `<div class="log-tags">${tagsHtml}</div>` : ""}
        ${noteHtml}
      </div>
      <button type="button" class="log-delete no-print" data-i="${i}" title="Kaydı sil" aria-label="Kaydı sil">${DELETE_SVG}</button>
    `;
    logList.appendChild(div);
  });

  const ort = (liste.reduce((t, k) => t + k.mood, 0) / liste.length).toFixed(1);
  const son7 = liste.filter(k => (Date.now() - new Date(k.tarih)) < 7 * 864e5);
  const ort7 = son7.length ? (son7.reduce((t, k) => t + k.mood, 0) / son7.length).toFixed(1) : "-";

  const tagFreq = {};
  liste.forEach(k => (k.etiketler || []).forEach(e => { tagFreq[e] = (tagFreq[e] || 0) + 1; }));
  const topTags = Object.entries(tagFreq).sort((a, b) => b[1] - a[1]).slice(0, 3).map(x => `#${x[0]} (${x[1]})`);

  logStats.innerHTML = `
    Toplam <strong>${liste.length}</strong> kayıt · Genel ortalama: <strong>${ort} / 5</strong> · Son 7 gün: <strong>${ort7}</strong>
    ${topTags.length ? `<br>En sık hissedilenler: <strong>${escapeHTML(topTags.join(", "))}</strong>` : ""}
  `;

  const last5 = liste.slice(0, 5);
  const lowCount = last5.filter(k => k.mood <= 2).length;
  const fearCount = last5.filter(k => (k.etiketler || []).some(e => ["korku", "çaresizlik", "uyuşma"].includes(e))).length;

  if (last5.length >= 3 && (lowCount >= 3 || fearCount >= 2)) {
    patternAlert.className = "callout callout-danger mt-2";
    patternAlert.innerHTML = `
      <h4>Desen Farkındalığı</h4>
      <p>Son kayıtlarında düşük ruh hali, korku veya duygusal uyuşma dikkat çekiyor. Yaşadıklarını yalnız taşımak zorunda değilsin; <a href="nefes-ve-topraklanma.html">nefes egzersiziyle</a> soluklanabilir ya da <a href="haklar-ve-destek.html">ücretsiz destek hatlarına</a> göz atabilirsin.</p>
    `;
  } else {
    patternAlert.classList.add("hidden");
  }
}

function downloadFile(content, filename, mime) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

document.addEventListener("DOMContentLoaded", function () {
  const dateInput = document.getElementById("trackerDate");
  if (dateInput) dateInput.value = nowLocalInput();

  const tagPicker = document.getElementById("tagPicker");
  etiketler.forEach(function (et) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "tag-pick";
    b.textContent = et;
    b.addEventListener("click", function () {
      if (seciliEtiketler.has(et)) seciliEtiketler.delete(et);
      else seciliEtiketler.add(et);
      b.classList.toggle("active");
    });
    tagPicker.appendChild(b);
  });

  const moodPicker = document.getElementById("moodPicker");
  moodPicker.querySelectorAll("button").forEach(function (b) {
    b.addEventListener("click", function () {
      moodPicker.querySelectorAll("button").forEach(x => x.classList.remove("active"));
      b.classList.add("active");
      seciliMood = Number(b.dataset.mood);
    });
  });

  document.getElementById("trackerForm").addEventListener("submit", function (e) {
    e.preventDefault();
    if (!seciliMood) { alert("Lütfen önce ruh halini seç (1–5)."); return; }
    const dtVal = dateInput.value ? new Date(dateInput.value).toISOString() : new Date().toISOString();
    const liste = kayitlariYukle();
    liste.unshift({
      tarih: dtVal,
      mood: seciliMood,
      kategori: document.getElementById("trackerCategory").value,
      etiketler: [...seciliEtiketler],
      not: document.getElementById("trackerNote").value.trim()
    });
    kayitlariKaydet(liste);
    this.reset();
    dateInput.value = nowLocalInput();
    seciliMood = null;
    seciliEtiketler.clear();
    moodPicker.querySelectorAll("button").forEach(x => x.classList.remove("active"));
    tagPicker.querySelectorAll(".tag-pick").forEach(x => x.classList.remove("active"));
    renderLog();
  });

  document.getElementById("logList").addEventListener("click", function (e) {
    const btn = e.target.closest(".log-delete");
    if (!btn) return;
    const liste = kayitlariYukle();
    liste.sort((a, b) => new Date(b.tarih) - new Date(a.tarih));
    liste.splice(Number(btn.dataset.i), 1);
    kayitlariKaydet(liste);
    renderLog();
  });

  document.getElementById("logClear").addEventListener("click", function () {
    if (confirm("Tüm günlük kayıtları kalıcı olarak silinsin mi?")) {
      localStorage.removeItem(STORE_KEY);
      renderLog();
    }
  });

  document.getElementById("exportJsonBtn").addEventListener("click", function () {
    downloadFile(JSON.stringify(kayitlariYukle(), null, 2), "duygusal-gunluk-yedek.json", "application/json;charset=utf-8");
  });

  document.getElementById("exportCsvBtn").addEventListener("click", function () {
    const data = kayitlariYukle();
    const escCsv = v => '"' + String(v ?? "").replace(/"/g, '""') + '"';
    const rows = [["Tarih", "Ruh Hali (1-5)", "Olay Türü", "Duygular", "Not"]];
    data.forEach(k => rows.push([
      new Date(k.tarih).toLocaleString("tr-TR"),
      k.mood,
      k.kategori || "",
      (k.etiketler || []).join("; "),
      k.not || ""
    ]));
    downloadFile("\uFEFF" + rows.map(r => r.map(escCsv).join(",")).join("\n"), "duygusal-gunluk.csv", "text/csv;charset=utf-8");
  });

  document.getElementById("printReportBtn").addEventListener("click", function () { window.print(); });

  document.getElementById("importJsonInput").addEventListener("change", function (e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function () {
      try {
        const parsed = JSON.parse(reader.result);
        if (!Array.isArray(parsed)) throw new Error("Geçersiz format");
        const merged = parsed.filter(x => x && x.tarih && x.mood).concat(kayitlariYukle());
        kayitlariKaydet(merged);
        renderLog();
        alert("Yedek başarıyla yüklendi.");
      } catch (_) {
        alert("Yedek dosyası okunamadı. Lütfen geçerli bir JSON dosyası seç.");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  });

  document.getElementById("pinSetupBtn").addEventListener("click", function () {
    const code = prompt("Günlüğün için 4 haneli sayısal bir PIN gir:");
    if (code && /^\d{4}$/.test(code.trim())) {
      localStorage.setItem(PIN_KEY, code.trim());
      refreshPinUI(false);
      alert("Yerel PIN ayarlandı.");
    } else if (code !== null) {
      alert("Lütfen tam 4 rakam gir (ör. 2580).");
    }
  });
  document.getElementById("pinLockNowBtn").addEventListener("click", function () { refreshPinUI(true); });
  document.getElementById("pinRemoveBtn").addEventListener("click", function () {
    if (confirm("PIN kilidi kaldırılsın mı?")) {
      localStorage.removeItem(PIN_KEY);
      refreshPinUI(false);
    }
  });
  document.getElementById("pinUnlockBtn").addEventListener("click", function () {
    const inp = document.getElementById("pinUnlockInput");
    if (inp.value === localStorage.getItem(PIN_KEY)) {
      inp.value = "";
      refreshPinUI(false);
    } else {
      alert("PIN hatalı.");
      inp.value = "";
    }
  });
  document.getElementById("pinForgotBtn").addEventListener("click", function () {
    if (confirm("PIN kaldırılacak ve gizlilik nedeniyle kayıtlar temizlenecektir. Devam edilsin mi?")) {
      localStorage.removeItem(PIN_KEY);
      localStorage.removeItem(STORE_KEY);
      refreshPinUI(false);
      renderLog();
    }
  });

  refreshPinUI(Boolean(localStorage.getItem(PIN_KEY)));
  renderLog();
});
