/* =====================================================
   js/home.js — Ana Sayfa Kartları & Canlı Sparkline
   ===================================================== */

const turler = [
  {
    icon: "🕳️",
    badge: "Bilişsel Manipülasyon",
    title: "Gaslighting",
    desc: "Hafızanı, algını ve duygularını sistematik biçimde sorgulatır.",
    detail: "Karşı taraf yaşanan olayları inkar eder, sözlerini çarpıtır ve seni 'aşırı hassas' olmakla suçlar. Uzun vadede kişi kendi hafızasına ve muhakemesine güvenemez hale gelir.",
    example: "“Ben öyle bir şey demedim, yine kafanda kuruyorsun. Çok alıngansın.”"
  },
  {
    icon: "🔗",
    badge: "Kıskanç Kontrol",
    title: "Kontrol ve Denetim",
    desc: "Aşırı kıskançlık ve kısıtlama 'sevgi' kılıfına sokulur.",
    detail: "KSGM araştırmasına göre kadınların %61,2'si partnerinin sürekli nerede olduğunu bilmek istediğini, %33,6'sı kıyafetine karışıldığını bildirir. Sackett & Saunders (1999), kıskanç kontrolün fiziksel şiddetle en yüksek ilişkiye sahip boyut olduğunu gösterir.",
    example: "“Çok sevdiğim için merak ediyorum; kiminleysen hemen konum ve fotoğraf at.”"
  },
  {
    icon: "🚪",
    badge: "Sosyal Koparma",
    title: "İzolasyon",
    desc: "Seni koruyan aile ve arkadaş destek ağını adım adım keser.",
    detail: "Yakın çevren hakkında şüphe uyandırır, buluşmalar öncesi kriz çıkarır. Sosyal destek şiddete karşı en güçlü koruyucu faktördür; kişi yalnızlaştıkça yardım istemesi zorlaşır (Orbay, 2022).",
    example: "“Arkadaşların seni kıskanıyor, ailen de aramızı bozuyor; bir tek ben yanındayım.”"
  },
  {
    icon: "😶",
    badge: "Karakter Saldırısı",
    title: "Özelliklerle Alay",
    desc: "Hakaret ve aşağılama çoğu zaman 'şaka' arkasına saklanır.",
    detail: "Sackett & Saunders (1999) araştırmasında kişilik özellikleriyle alay etme, şiddete maruz kalan kadınlarca en ağır psikolojik şiddet türü olarak değerlendirilmiştir. Davranışı değil doğrudan benliği hedef alır.",
    example: "“Sen zaten hiçbir işi beceremezsin — ne büyüttün, şaka yapıyoruz şurada.”"
  },
  {
    icon: "🧊",
    badge: "Eylemsizlik Şiddeti",
    title: "Görmezden Gelme",
    desc: "Varlığını, acını ve konuşma çabanı yok sayarak cezalandırır.",
    detail: "Günlerce küs kalma, soruları cevapsız bırakma, hastayken veya üzgünken kayıtsız kalma. Araştırmalar görmezden gelmenin (ignoring) düşük özsaygının en güçlü yordayıcısı olduğunu gösterir.",
    example: "“Seninle konuşmaya bile değmez.” (Günlerce duvar örme ve sessizlik cezası)"
  },
  {
    icon: "⚖️",
    badge: "Sorumluluk Aktarımı",
    title: "Yıkıcı Eleştiri & Suçlama",
    desc: "Her olumsuzluğun ve kendi öfkesinin sorumluluğunu sana yükler.",
    detail: "Geliştirici geri bildirim yerine sürekli kusur arama ve kendi saldırganlığını 'sen beni bu hale getirdin' diyerek meşrulaştırma desenidir (Brown, 2012; Orbay, 2022).",
    example: "“Beni çileden çıkarmasaydın bağırmazdım, her şeyi yanlış yapıyorsun.”"
  },
  {
    icon: "⚠️",
    badge: "Korku İklimi",
    title: "Tehdit ve Şantaj",
    desc: "Fiziksel temas olmadan da korku yaratarak boyun eğdirir.",
    detail: "Eşyalara zarar verme, sevdiklerine/evcil hayvana gözdağı verme, ayrılırsan kendine zarar vereceğini söyleme veya özel görüntüleri ifşa etmekle tehdit etme. Psikolojik şiddet korkunun en güçlü kaynağıdır.",
    example: "“Ayrılırsan kendine de çevrene de hayatı zehir ederim / kendime zarar veririm.”"
  },
  {
    icon: "📱",
    badge: "Dijital Baskı",
    title: "Dijital Israrlı Takip",
    desc: "Telefon, sosyal medya ve konum üzerinden kesintisiz gözetim kurar.",
    detail: "Şifre isteme, sosyal medya hesaplarını kapatmaya zorlama, aralıksız arama/mesaj yağmuru. TÜİK (2024) verilerine göre 15–24 yaş genç kadınlarda son 12 ayda dijital şiddet oranı %7,3'tür. TCK m. 123/A uyarınca suçtur.",
    example: "“Şifreni vermiyorsan sakladığın bir şey var demektir, hemen aç telefonu.”"
  }
];

function renderHeroSparkline() {
  const svg = document.getElementById("homeSparkSvg");
  const titleEl = document.getElementById("homeSparkTitle");
  const daysEl = document.getElementById("homeSparkDays");
  if (!svg) return;

  let vals = [2.2, 3.8, 2.6, 3.2, 2.8, 3.9, 3.5];
  let labels = ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"];
  let hasReal = false;

  try {
    const stored = JSON.parse(localStorage.getItem("duyguTakipKayitlari"));
    if (Array.isArray(stored) && stored.length >= 2) {
      const recent = stored
        .slice()
        .sort((a, b) => new Date(a.tarih) - new Date(b.tarih))
        .slice(-7);
      vals = recent.map(k => Number(k.mood) || 3);
      labels = recent.map(k => new Date(k.tarih).toLocaleDateString("tr-TR", { weekday: "short" }));
      hasReal = true;
    }
  } catch (_) {}

  if (titleEl) {
    titleEl.textContent = hasReal ? "Son Günlük Kayıtların" : "Duygusal Denge Önizlemesi";
  }
  if (daysEl) {
    daysEl.innerHTML = labels.map(l => `<span>${escapeHTML(l)}</span>`).join("");
  }

  const w = 280, h = 82, padX = 12, padY = 12;
  const pts = vals.map((v, i) => {
    const x = vals.length === 1 ? w / 2 : padX + (i / (vals.length - 1)) * (w - padX * 2);
    const y = padY + (1 - (v - 1) / 4) * (h - padY * 2);
    return [x, y];
  });

  // Smooth cubic Bezier path (NeuroFlow style wave)
  let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i];
    const [x1, y1] = pts[i + 1];
    const cx = ((x0 + x1) / 2).toFixed(1);
    d += ` C ${cx} ${y0.toFixed(1)}, ${cx} ${y1.toFixed(1)}, ${x1.toFixed(1)} ${y1.toFixed(1)}`;
  }
  const area = `${d} L ${pts[pts.length - 1][0].toFixed(1)} ${h} L ${pts[0][0].toFixed(1)} ${h} Z`;
  const focus = pts[Math.floor(pts.length * 0.65)] || pts[pts.length - 1];

  svg.innerHTML = `
    <defs>
      <linearGradient id="sparkFill" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#c9583e" stop-opacity="0.28"/>
        <stop offset="100%" stop-color="#c9583e" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <path d="${area}" fill="url(#sparkFill)"/>
    <path d="${d}" fill="none" stroke="#c9583e" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="${focus[0].toFixed(1)}" cy="${focus[1].toFixed(1)}" r="4.8" fill="#ffffff" stroke="#22281d" stroke-width="2.6"/>
  `;
}

document.addEventListener("DOMContentLoaded", function () {
  renderHeroSparkline();

  const grid = document.getElementById("turlerGrid");
  if (!grid) return;

  turler.forEach(function (t) {
    const card = document.createElement("article");
    card.className = "type-card";
    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");
    card.setAttribute("aria-expanded", "false");
    card.innerHTML = `
      <div class="type-head">
        <span class="type-icon" aria-hidden="true">${t.icon}</span>
        <span class="card-badge">${escapeHTML(t.badge)}</span>
      </div>
      <h3>${escapeHTML(t.title)}</h3>
      <p>${escapeHTML(t.desc)}</p>
      <span class="card-toggle">Detay ve örnek ▾</span>
      <div class="card-detail">
        <div class="card-detail-inner">
          <p>${escapeHTML(t.detail)}</p>
          <div class="example-quote">${escapeHTML(t.example)}</div>
        </div>
      </div>
    `;
    function toggle() {
      const open = card.classList.toggle("open");
      card.setAttribute("aria-expanded", String(open));
      card.querySelector(".card-toggle").textContent = open ? "Kapat ▴" : "Detay ve örnek ▾";
    }
    card.addEventListener("click", toggle);
    card.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); }
    });
    grid.appendChild(card);
  });
});
