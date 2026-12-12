/* =====================================================
   js/farkindalik.js — Duluth Çarkı, Sözlük,
                       Basamaklı Terracotta Veriler & Kaynakça
   ===================================================== */

const wheelData = [
  {
    short: "Duygusal İstismar",
    title: "Duygusal İstismar ve Aşağılama",
    desc: "Sürekli hakaret, lakap takma, görünüşle veya zekayla alay etme, utandırma ve suçluluk yükleyerek özsaygıyı sistematik biçimde çökertme.",
    bad: "“Senin gibi beceriksiz biriyle kim dayanır? Şanslısın ki yanındayım.”",
    good: "Eşitlik Çarkı (Saygı): Görüşlerine değer vermek, hakaret etmeden dinlemek, benlik saygısını desteklemek."
  },
  {
    short: "İzolasyon",
    title: "İzolasyon (Sosyal Koparma)",
    desc: "Kiminle görüşeceğini, nereye gideceğini, ne izleyeceğini denetleme; kıskançlığı gerekçe göstererek aile ve arkadaş bağlarını koparma.",
    bad: "“O arkadaşınla bir daha görüşmeni istemiyorum, seni bana karşı dolduruyor.”",
    good: "Eşitlik Çarkı (Güven & Destek): Bireysel arkadaşlıklara, aile bağlarına ve özel alana saygı göstermek."
  },
  {
    short: "İnkar & Suçlama",
    title: "Küçümseme, İnkar ve Suçlama",
    desc: "Şiddeti hafifletme ('abartıyorsun'), yaşandığını inkar etme (gaslighting) veya kendi davranışının suçunu mağdura yükleme.",
    bad: "“Sadece sesimi yükselttim, beni tahrik etmeseydin böyle olmazdı.”",
    good: "Eşitlik Çarkı (Sorumluluk): Kendi öfkesinin ve davranışlarının sorumluluğunu almak, şiddeti mazur göstermemek."
  },
  {
    short: "Yıldırma",
    title: "Yıldırma ve Gözdağı Verme",
    desc: "Bakışlar, jestler, bağırma, kapı çarpma, eşya kırma veya evcil hayvana zarar verme tehdidiyle sürekli bir korku atmosferi yaratma.",
    bad: "Tartışma sırasında duvara yumruk atmak veya telefonunu fırlatıp kırmak.",
    good: "Eşitlik Çarkı (Güvenli İletişim): Anlaşmazlıklarda korkutucu beden dili ve tehdit kullanmadan konuşmak."
  },
  {
    short: "Tehdit & Şantaj",
    title: "Baskı, Tehdit ve Şantaj",
    desc: "Terk etmekle, kendine zarar vermekle, özel bilgi/görüntüleri yaymakla veya şikayet ederse daha kötüsünü yapmakla tehdit ederek boyun eğdirme.",
    bad: "“Ayrılırsan fotoğraflarını ailene atarım / kendime zarar veririm, sorumlusu sensin.”",
    good: "Eşitlik Çarkı (Müzakere & Adalet): Zorlama veya korkutma olmadan ortak çözümler ve rıza aramak."
  },
  {
    short: "Ekonomik Baskı",
    title: "Ekonomik Kontrol ve Kısıtlama",
    desc: "Çalışmaya engel olma, gelire el koyma, harcamalar için hesap sorma veya maddi bağımlılık yaratarak ayrılmayı imkansız kılma.",
    bad: "“Çalışmana gerek yok, ben harçlık veririm; her fişi bana göstereceksin.”",
    good: "Eşitlik Çarkı (Ekonomik Ortaklık): Finansal kararları şeffaf biçimde birlikte almak, çalışma özgürlüğünü desteklemek."
  },
  {
    short: "Otorite Kurma",
    title: "Tek Taraflı Otorite ve Ayrıcalık",
    desc: "İlişkide tüm büyük kararları tek başına alma, karşı tarafa hizmetçi rolü biçme, çifte standart uygulama.",
    bad: "“Bu evde son sözü ben söylerim; sen izin alacaksın.”",
    good: "Eşitlik Çarkı (Paylaşılan Sorumluluk): Kararları eşit söz hakkıyla ve karşılıklı rızayla almak."
  },
  {
    short: "Yakınları Kullanma",
    title: "Çocukları veya Yakınları Araçlaştırma",
    desc: "Çocuklar üzerinden suçluluk hissettirme ('yuvayı sen yıkıyorsun'), onları mesaj taşıyıcı yapma veya aile onuru baskısı kurma.",
    bad: "“Ayrılırsan çocukların hayatını mahvedersin, herkes seni ayıplar.”",
    good: "Eşitlik Çarkı (Sorumlu Ebeveynlik): Çocukları ve yakınları çatışma ya da baskı aracı yapmamak."
  }
];

const glossaryItems = [
  {
    term: "Gaslighting",
    cat: "gerceklik",
    catLabel: "Gerçeklik Çarpıtma",
    says: "“Öyle bir şey yaşanmadı, sen paranoyaksın. Her şeyi yanlış hatırlıyorsun.”",
    means: "Kişinin hafızasını, algısını ve muhakemesini sistematik biçimde sorgulatarak kendi gerçekliğine yabancılaştırma taktiğidir.",
    boundary: "Olayları sıcağı sıcağına tarihli not al. Hafızana ve duygularına güven; gerçekliğin tartışmaya açık değildir."
  },
  {
    term: "DARVO",
    cat: "gerceklik",
    catLabel: "Gerçeklik Çarpıtma",
    says: "“Ben bağırmadım! Asıl sen beni kışkırtıp psikolojimi bozuyorsun, asıl mağdur benim!”",
    means: "Psikolog Jennifer Freyd'in tanımladığı döngü: İnkar Et (Deny), Saldır (Attack) ve Mağdur ile Fail Rollerını Tersine Çevir.",
    boundary: "Konunun dağılmasına izin verme: 'Şu an yaşanan somut davranış hakkında konuşuyoruz; sorumluluk tersine çevrilemez.'"
  },
  {
    term: "Love Bombing (Aşk Bombardımanı)",
    cat: "kontrol",
    catLabel: "Kontrol & İzolasyon",
    says: "“Hayatımda kimseyi böyle sevmedim, hep birlikte olalım; kimseye ihtiyacımız yok.”",
    means: "İlişkinin başında veya bir şiddet olayının hemen ardından aşırı övgü ve yoğun ilgiyle sınırları ve savunmayı devre dışı bırakma.",
    boundary: "Sağlıklı sevgi sınırlarına saygı duyar ve zamanla olgunlaşır; seni çevrenden koparan aceleci yoğunluğa dikkat et."
  },
  {
    term: "Stonewalling (Duvar Örme)",
    cat: "ceza",
    catLabel: "Duygusal Ceza",
    says: "Konuşmaya çalıştığında odayı terk etme, telefona bakıp seni yok sayma, yüzüne bakmama.",
    means: "Çözüm gerektiren konuşmalardan kasıtlı olarak çekilerek karşı tarafı çaresiz, görünmez ve onay arayan konuma itme.",
    boundary: "Sakinleşmek için net süreli mola istemek sağlıklıdır ('30 dk ara verelim'); süresiz yok saymak duygusal cezadır."
  },
  {
    term: "Silent Treatment (Sessizlik Cezası)",
    cat: "ceza",
    catLabel: "Duygusal Ceza",
    says: "Günlerce mesajlara dönmeme, evde tek kelime etmeme — ta ki sen özür dileyip boyun eğene kadar.",
    means: "Sackett & Saunders (1999) bulgularına göre görmezden gelme, düşük benlik saygısının en güçlü yordayıcısıdır; temel mesajı 'varlığın önemsiz'dir.",
    boundary: "Suçsuz olduğun bir konuda sessizliği bitirmek için özür dilemek zorunda değilsin."
  },
  {
    term: "Breadcrumbing (Kırıntı Verme)",
    cat: "ceza",
    catLabel: "Duygusal Ceza",
    says: "Haftalarca soğuk ve ilgisiz kalıp tam uzaklaşacakken aniden sıcak, umut veren bir mesaj atma.",
    means: "İlişkide kalmanı sağlayacak kadar minimal ilgi kırıntıları sunarak sürekli beklenti ve kaygı döngüsü yaratma.",
    boundary: "Sözlere ve nadir sıcak anlara değil, davranışların uzun vadeli tutarlılığına bak."
  },
  {
    term: "Triangulation (Üçgenleme)",
    cat: "kontrol",
    catLabel: "Kontrol & İzolasyon",
    says: "“Eski sevgilim/arkadaşım hiç böyle sorun çıkarmazdı” veya “Herkes senin zor biri olduğunu söylüyor.”",
    means: "İlişkiye üçüncü bir kişiyi (gerçek veya hayali kıyaslama) sokarak güvensizlik, kıskançlık ve yetersizlik duygusu üretme.",
    boundary: "Üçüncü kişilerin üzerinden kurulan kıyaslamaları reddet; bu bir kontrol aracıdır."
  },
  {
    term: "Moving the Goalposts (Çıta Yükseltme)",
    cat: "gerceklik",
    catLabel: "Gerçeklik Çarpıtma",
    says: "İstediği şeyi yaptığında bile yeni bir kusur bulma: “Yaptın ama geç yaptın / içten yapmadın.”",
    means: "Asla yeterince iyi hissetmemeni sağlayarak sürekli onay arayan, savunmada kalan bir konumda tutma.",
    boundary: "Mükemmel olsan bile eleştiri bitmiyorsa sorun senin çaban değil, karşı tarafın kontrol ihtiyacıdır."
  },
  {
    term: "Reactive Abuse (Tepkisel Öfke Tuzağı)",
    cat: "gerceklik",
    catLabel: "Gerçeklik Çarpıtma",
    says: "Saatlerce kışkırtıp seni patlama noktasına getirdikten sonra sakinleşip: “Bak işte, asıl dengesiz olan sensin!”",
    means: "Sürekli provokasyonla savunma tepkisi üretip, o tepkiyi mağduru suçlamak ve utandırmak için delil olarak kullanma.",
    boundary: "Uzun süreli baskıya verilen anlık bunalma tepkisi seni şiddet faili yapmaz; olayın tamamına ve öncesine bak."
  },
  {
    term: "Dijital İzleme & Israrlı Takip",
    cat: "dijital",
    catLabel: "Dijital Baskı",
    says: "“Son görülmeni aç, şifreni ver, günde 30 kere aradığımda hemen açacaksın.”",
    means: "Teknoloji üzerinden 7/24 gözetim kurma ve özel alanı ortadan kaldırma. TCK m. 123/A kapsamında ısrarlı takip suç oluşturabilir.",
    boundary: "Dijital mahremiyet temel haktır; ekran görüntülerini tarihli olarak sakla ve şifre güvenliğini koru."
  }
];

/* Biomass of Life ilhamlı kademeli terracotta ton skalası */
const turkeyStats = [
  { label: "Boşanmış kadınlarda yaşam boyu psikolojik şiddet (TÜİK, 2024)", pct: 62.1, val: "%62,1", color: "#9c3520" },
  { label: "Partnerinin nerede olduğunu her zaman bilmek istemesi (KSGM, 2015)", pct: 61.2, val: "%61,2", color: "#b2432b" },
  { label: "Yaşadığı son şiddeti kimseye anlatmayan kadınlar (TÜİK, 2024)", pct: 47.7, val: "%47,7", color: "#c45339" },
  { label: "Bir erkekle konuşmasına partnerinin sinirlenmesi (KSGM, 2015)", pct: 43.4, val: "%43,4", color: "#d16549" },
  { label: "Küfür ve hakaret içeren sözlere maruz kalma (KSGM, 2015)", pct: 37.0, val: "%37,0", color: "#da785a" },
  { label: "Giyilecek kıyafete karışılması (KSGM, 2015)", pct: 33.6, val: "%33,6", color: "#e18b6e" },
  { label: "Türkiye genelinde yaşam boyu psikolojik şiddet (TÜİK, 2024)", pct: 28.2, val: "%28,2", color: "#e79e82" },
  { label: "Sağlık kuruluşuna giderken izin alma zorunluluğu hissetme (KSGM, 2015)", pct: 23.7, val: "%23,7", color: "#9a9f74" },
  { label: "15–24 yaş genç kadınlarda son 12 ayda dijital şiddet (TÜİK, 2024)", pct: 7.3, val: "%7,3", color: "#6d7d54" }
];

const researchPapers = [
  {
    title: "Orbay, İ. (2022). Görünmeyene Işık Tutmak: Psikolojik Şiddet",
    meta: "Toplum ve Sosyal Hizmet, 33(1), 267–290 · DOI: 10.33417/tsh.975139",
    note: "Türkiye bağlamında psikolojik şiddetin söylem ve eylem boyutlarını, fizyolojik/psikolojik sonuçlarını, 6284 sayılı Kanun'u ve sosyal hizmet uygulamalarını inceleyen kapsamlı derleme."
  },
  {
    title: "Sackett, L. A. & Saunders, D. G. (1999). The Impact of Different Forms of Psychological Abuse on Battered Women",
    meta: "Violence and Victims, 14(1), 105–117",
    note: "Psikolojik şiddeti 4 faktöre ayırır (Özelliklerle Alay, Kıskanç Kontrol, Görmezden Gelme, Davranışı Eleştirme). Korkunun %53'ünün psikolojik şiddetle açıklandığını gösterir."
  },
  {
    title: "TÜİK & Aile ve Sosyal Hizmetler Bakanlığı (2025). Türkiye Kadına Yönelik Şiddet Araştırması, 2024",
    meta: "15–59 yaş grubu 18.275 kadınla ulusal saha araştırması (Yayın: 7 Ekim 2025)",
    note: "Psikolojik şiddetin %28,2 ile en yaygın şiddet türü olduğunu, genç kadınlarda dijital şiddetin %7,3'e ulaştığını ve %47,7'nin kimseye anlatmadığını belgeler."
  },
  {
    title: "Hacettepe Üniversitesi NEE & KSGM (2015). Türkiye'de Kadına Yönelik Aile İçi Şiddet Araştırması (2014)",
    meta: "Ulusal kapsamlı aile içi şiddet araştırması",
    note: "Konum denetimi (%61,2), kıyafete müdahale (%33,6), ihmal (%17,9) ve ŞÖNİM başvurularının %45'inin psikolojik şiddet temelli olduğunu ortaya koyar."
  },
  {
    title: "Follingstad, D. R. vd. (1990). The Role of Emotional Abuse in Physically Abusive Relationships",
    meta: "Journal of Family Violence, 5(2), 107–120",
    note: "Fiziksel şiddete uğrayan kadınların %99'unun aynı zamanda psikolojik şiddete maruz kaldığını ve %72'sinin duygusal şiddeti daha yıkıcı bulduğunu saptamıştır."
  },
  {
    title: "Freyd, J. J. (1997). Violations of Power, Adaptive Blindness and Betrayal Trauma Theory (DARVO)",
    meta: "Feminism & Psychology, 7(1), 22–32",
    note: "Failin yüzleştirildiğinde inkar etme, saldırma ve mağdur-fail rollerini tersine çevirme mekanizmasını (DARVO) tanımlar."
  }
];

function renderWheel() {
  const svg = document.getElementById("duluthWheel");
  const detail = document.getElementById("wheelDetail");
  if (!svg || !detail) return;

  const cx = 200, cy = 200, rOuter = 182, rInner = 64;
  const n = wheelData.length;
  const colors = ["#4b5a36", "#66774d"];

  function polar(r, deg) {
    const rad = (deg - 90) * Math.PI / 180;
    return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
  }

  function updateDetail(idx) {
    const item = wheelData[idx];
    svg.querySelectorAll(".wheel-slice").forEach(function (g, i) {
      g.classList.toggle("active", i === idx);
    });
    detail.innerHTML = `
      <span class="card-badge badge-terra">Dilim ${idx + 1} / ${n} · Güç ve Kontrol</span>
      <h3 class="mt-1">${escapeHTML(item.title)}</h3>
      <p class="mt-1" style="color:var(--ink-soft)">${escapeHTML(item.desc)}</p>
      <div class="wheel-compare">
        <div class="compare-box compare-bad">
          <strong style="color:var(--terra-deep)">⚠ Şiddet Örneği</strong>
          <p>${escapeHTML(item.bad)}</p>
        </div>
        <div class="compare-box compare-good">
          <strong style="color:var(--ok)">✓ Sağlıklı Karşılığı</strong>
          <p>${escapeHTML(item.good)}</p>
        </div>
      </div>
    `;
  }

  let markup = "";
  for (let i = 0; i < n; i++) {
    const start = (360 / n) * i;
    const end = (360 / n) * (i + 1);
    const mid = (start + end) / 2;
    const [x1, y1] = polar(rOuter, start);
    const [x2, y2] = polar(rOuter, end);
    const [x3, y3] = polar(rInner, end);
    const [x4, y4] = polar(rInner, start);
    const [tx, ty] = polar((rOuter + rInner) / 2 + 6, mid);

    const d = [
      `M ${x1.toFixed(1)} ${y1.toFixed(1)}`,
      `A ${rOuter} ${rOuter} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`,
      `L ${x3.toFixed(1)} ${y3.toFixed(1)}`,
      `A ${rInner} ${rInner} 0 0 0 ${x4.toFixed(1)} ${y4.toFixed(1)}`,
      "Z"
    ].join(" ");

    const words = wheelData[i].short.split(" ");
    const line1 = words[0] || "";
    const line2 = words.slice(1).join(" ");

    markup += `
      <g class="wheel-slice" data-idx="${i}" tabindex="0" role="button" aria-label="${escapeHTML(wheelData[i].title)}">
        <path d="${d}" fill="${colors[i % 2]}" stroke="#f6f4ee" stroke-width="2"></path>
        <text x="${tx.toFixed(1)}" y="${(ty - (line2 ? 4 : 0)).toFixed(1)}" text-anchor="middle" fill="#f7f6f0" font-size="11" font-weight="600">${escapeHTML(line1)}</text>
        ${line2 ? `<text x="${tx.toFixed(1)}" y="${(ty + 10).toFixed(1)}" text-anchor="middle" fill="#dfe5ce" font-size="10.2" font-weight="500">${escapeHTML(line2)}</text>` : ""}
      </g>
    `;
  }

  markup += `
    <circle cx="${cx}" cy="${cy}" r="${rInner}" fill="#c9583e" stroke="#f6f4ee" stroke-width="3"></circle>
    <text x="${cx}" y="${cy - 5}" text-anchor="middle" fill="#ffffff" font-size="11.5" font-weight="700" letter-spacing="0.06em">GÜÇ VE</text>
    <text x="${cx}" y="${cy + 12}" text-anchor="middle" fill="#ffffff" font-size="11.5" font-weight="700" letter-spacing="0.06em">KONTROL</text>
  `;
  svg.innerHTML = markup;

  svg.querySelectorAll(".wheel-slice").forEach(function (el) {
    const idx = Number(el.dataset.idx);
    el.addEventListener("click", function () { updateDetail(idx); });
    el.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); updateDetail(idx); }
    });
  });

  updateDetail(0);
}

function renderGlossary() {
  const filtersEl = document.getElementById("glossaryFilters");
  const grid = document.getElementById("glossaryGrid");
  if (!filtersEl || !grid) return;

  const cats = [
    { id: "hepsi", label: "Tümü (10)" },
    { id: "gerceklik", label: "Gerçeklik Çarpıtma" },
    { id: "kontrol", label: "Kontrol & İzolasyon" },
    { id: "ceza", label: "Duygusal Ceza" },
    { id: "dijital", label: "Dijital Baskı" }
  ];

  let activeCat = "hepsi";

  function draw() {
    grid.innerHTML = "";
    const filtered = activeCat === "hepsi" ? glossaryItems : glossaryItems.filter(i => i.cat === activeCat);
    filtered.forEach(function (item) {
      const card = document.createElement("article");
      card.className = "translator-card";
      card.innerHTML = `
        <div>
          <span class="card-badge">${escapeHTML(item.catLabel)}</span>
          <h3 class="mt-1">${escapeHTML(item.term)}</h3>
        </div>
        <div class="t-says">${escapeHTML(item.says)}</div>
        <div class="t-means"><strong>Aslında ne oluyor?</strong> ${escapeHTML(item.means)}</div>
        <div class="t-boundary"><strong>Sağlıklı sınır:</strong> ${escapeHTML(item.boundary)}</div>
      `;
      grid.appendChild(card);
    });
  }

  cats.forEach(function (c) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "filter-chip" + (c.id === activeCat ? " active" : "");
    btn.textContent = c.label;
    btn.addEventListener("click", function () {
      activeCat = c.id;
      filtersEl.querySelectorAll(".filter-chip").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      draw();
    });
    filtersEl.appendChild(btn);
  });

  draw();
}

function renderStatsAndPapers() {
  const statsEl = document.getElementById("turkeyStats");
  const papersEl = document.getElementById("researchList");
  if (statsEl) {
    turkeyStats.forEach(function (s) {
      const row = document.createElement("div");
      row.className = "biomass-row";
      row.innerHTML = `
        <span class="biomass-pill" style="background:${s.color}">${escapeHTML(s.val)}</span>
        <div class="biomass-meta">
          <span class="biomass-label">${escapeHTML(s.label)}</span>
          <div class="biomass-bar-track"><div class="biomass-bar-fill" style="width:${s.pct}%;background:${s.color}"></div></div>
        </div>
      `;
      statsEl.appendChild(row);
    });
  }
  if (papersEl) {
    researchPapers.forEach(function (p) {
      const row = document.createElement("div");
      row.className = "paper-row";
      row.innerHTML = `
        <div class="paper-title">${escapeHTML(p.title)}</div>
        <small class="paper-meta">${escapeHTML(p.meta)}</small>
        <p class="paper-note">${escapeHTML(p.note)}</p>
      `;
      papersEl.appendChild(row);
    });
  }
}

document.addEventListener("DOMContentLoaded", function () {
  renderWheel();
  renderGlossary();
  renderStatsAndPapers();
});
