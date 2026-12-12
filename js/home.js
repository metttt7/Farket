const turler = [
  {
    icon: '<svg class="icon-svg icon-svg-lg" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M12 8v4"></path><path d="M12 16h.01"></path></svg>',
    badge: "Bilişsel Manipülasyon",
    title: "Gaslighting",
    desc: "Hafızanı, algını ve duygularını sistematik biçimde sorgulatır.",
    detail: "Karşı taraf yaşanan olayları inkar eder, sözlerini çarpıtır ve seni 'aşırı hassas' olmakla suçlar. Uzun vadede kişi kendi hafızasına ve muhakemesine güvenemez hale gelir.",
    example: "“Ben öyle bir şey demedim, yine kafanda kuruyorsun. Çok alıngansın.”"
  },
  {
    icon: '<svg class="icon-svg icon-svg-lg" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>',
    badge: "Kıskanç Kontrol",
    title: "Kontrol ve Denetim",
    desc: "Aşırı kıskançlık ve kısıtlama 'sevgi' kılıfına sokulur.",
    detail: "KSGM araştırmasına göre kadınların %61,2'si partnerinin sürekli nerede olduğunu bilmek istediğini, %33,6'sı kıyafetine karışıldığını bildirir. Sackett ve Saunders (1999), kıskanç kontrolün fiziksel şiddetle en yüksek ilişkiye sahip boyut olduğunu gösterir.",
    example: "“Çok sevdiğim için merak ediyorum; kiminleysen hemen konum ve fotoğraf at.”"
  },
  {
    icon: '<svg class="icon-svg icon-svg-lg" viewBox="0 0 24 24" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="8.5" cy="7" r="4"></circle><line x1="18" y1="8" x2="23" y2="13"></line><line x1="23" y1="8" x2="18" y2="13"></line></svg>',
    badge: "Sosyal Koparma",
    title: "İzolasyon",
    desc: "Seni koruyan aile ve arkadaş destek ağını adım adım keser.",
    detail: "Yakın çevren hakkında şüphe uyandırır, buluşmalar öncesi kriz çıkarır. Sosyal destek şiddete karşı en güçlü koruyucu faktördür; kişi yalnızlaştıkça yardım istemesi zorlaşır (Orbay, 2022).",
    example: "“Arkadaşların seni kıskanıyor, ailen de aramızı bozuyor; bir tek ben yanındayım.”"
  },
  {
    icon: '<svg class="icon-svg icon-svg-lg" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path><line x1="9" y1="10" x2="15" y2="10"></line></svg>',
    badge: "Karakter Saldırısı",
    title: "Özelliklerle Alay",
    desc: "Hakaret ve aşağılama çoğu zaman 'şaka' arkasına saklanır.",
    detail: "Sackett ve Saunders (1999) araştırmasında kişilik özellikleriyle alay etme, şiddete maruz kalan kadınlarca en ağır psikolojik şiddet türü olarak değerlendirilmiştir. Davranışı değil doğrudan benliği hedef alır.",
    example: "“Sen zaten hiçbir işi beceremezsin; ne büyüttün, şaka yapıyoruz şurada.”"
  },
  {
    icon: '<svg class="icon-svg icon-svg-lg" viewBox="0 0 24 24" aria-hidden="true"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"></path><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>',
    badge: "Eylemsizlik Şiddeti",
    title: "Görmezden Gelme",
    desc: "Varlığını, acını ve konuşma çabanı yok sayarak cezalandırır.",
    detail: "Günlerce küs kalma, soruları cevapsız bırakma, hastayken veya üzgünken kayıtsız kalma. Araştırmalar görmezden gelmenin düşük özsaygının en güçlü yordayıcısı olduğunu gösterir.",
    example: "“Seninle konuşmaya bile değmez.” (Günlerce duvar örme ve sessizlik cezası)"
  },
  {
    icon: '<svg class="icon-svg icon-svg-lg" viewBox="0 0 24 24" aria-hidden="true"><line x1="12" y1="3" x2="12" y2="21"></line><path d="M5 7h14"></path><path d="M5 7l-2 7h4l-2-7z"></path><path d="M19 7l-2 7h4l-2-7z"></path></svg>',
    badge: "Sorumluluk Aktarımı",
    title: "Yıkıcı Eleştiri ve Suçlama",
    desc: "Her olumsuzluğun ve kendi öfkesinin sorumluluğunu sana yükler.",
    detail: "Geliştirici geri bildirim yerine sürekli kusur arama ve kendi saldırganlığını 'sen beni bu hale getirdin' diyerek meşrulaştırma desenidir (Brown, 2012; Orbay, 2022).",
    example: "“Beni çileden çıkarmasaydın bağırmazdım, her şeyi yanlış yapıyorsun.”"
  },
  {
    icon: '<svg class="icon-svg icon-svg-lg" viewBox="0 0 24 24" aria-hidden="true"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>',
    badge: "Korku İklimi",
    title: "Tehdit ve Şantaj",
    desc: "Fiziksel temas olmadan da korku yaratarak boyun eğdirir.",
    detail: "Eşyalara zarar verme, sevdiklerine veya evcil hayvana gözdağı verme, ayrılırsan kendine zarar vereceğini söyleme ya da özel görüntüleri ifşa etmekle tehdit etme. Psikolojik şiddet korkunun en güçlü kaynağıdır.",
    example: "“Ayrılırsan kendine de çevrene de hayatı zehir ederim.”"
  },
  {
    icon: '<svg class="icon-svg icon-svg-lg" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>',
    badge: "Dijital Baskı",
    title: "Dijital Israrlı Takip",
    desc: "Telefon, sosyal medya ve konum üzerinden kesintisiz gözetim kurar.",
    detail: "Şifre isteme, sosyal medya hesaplarını kapatmaya zorlama, aralıksız arama veya mesaj yağmuru. TÜİK (2024) verilerine göre 15–24 yaş genç kadınlarda son 12 ayda dijital şiddet oranı %7,3'tür. TCK m. 123/A uyarınca suçtur.",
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

  const w = 280, h = 80, padX = 12, padY = 12;
  const pts = vals.map((v, i) => {
    const x = vals.length === 1 ? w / 2 : padX + (i / (vals.length - 1)) * (w - padX * 2);
    const y = padY + (1 - (v - 1) / 4) * (h - padY * 2);
    return [x, y];
  });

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
        <stop offset="0%" stop-color="#c5553b" stop-opacity="0.26"/>
        <stop offset="100%" stop-color="#c5553b" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <path d="${area}" fill="url(#sparkFill)"/>
    <path d="${d}" fill="none" stroke="#c5553b" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="${focus[0].toFixed(1)}" cy="${focus[1].toFixed(1)}" r="4.8" fill="#ffffff" stroke="#22281d" stroke-width="2.5"/>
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
        <span class="type-icon">${t.icon}</span>
        <span class="card-badge">${escapeHTML(t.badge)}</span>
      </div>
      <h3>${escapeHTML(t.title)}</h3>
      <p>${escapeHTML(t.desc)}</p>
      <span class="card-toggle">Detay ve örnek</span>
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
      card.querySelector(".card-toggle").textContent = open ? "Detayı kapat" : "Detay ve örnek";
    }
    card.addEventListener("click", toggle);
    card.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); }
    });
    grid.appendChild(card);
  });
});
