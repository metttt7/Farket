/* =====================================================
   js/araclar.js — 4 Boyutlu Test, Kırmızı Bayraklar,
                   Senaryo Simülatörü & Nefes/Topraklanma
   ===================================================== */

function activateTab(tabId) {
  const valid = ["test", "bayraklar", "senaryo", "nefes"];
  const target = valid.includes(tabId) ? tabId : "test";
  document.querySelectorAll(".tab-btn").forEach(function (b) {
    const isAct = b.dataset.tab === target;
    b.classList.toggle("active", isAct);
    b.setAttribute("aria-selected", String(isAct));
  });
  document.querySelectorAll(".tab-panel").forEach(function (p) {
    p.classList.toggle("active", p.id === "panel-" + target);
  });
}

/* NeuroFlow ilhamlı dairesel düğümlü ilerleme çubuğu */
function renderNodeTrack(containerId, current, total, showCount) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const nodes = showCount || total;
  let html = "";
  for (let i = 0; i < nodes; i++) {
    const ratio = nodes === total ? i : Math.floor((i / nodes) * total);
    const nextRatio = nodes === total ? i + 1 : Math.floor(((i + 1) / nodes) * total);
    let cls = "";
    if (current >= nextRatio) cls = "done";
    else if (current >= ratio) cls = "current";
    html += `<span class="node-dot ${cls}">${cls === "done" ? "✓" : i + 1}</span>`;
    if (i < nodes - 1) {
      html += `<span class="node-line ${current >= nextRatio ? "done" : ""}"></span>`;
    }
  }
  el.innerHTML = html;
}

/* ---------- 1. 4 BOYUTLU ÖZ-DEĞERLENDİRME TESTİ ---------- */
const boyutlar = {
  kontrol: {
    ad: "Kıskanç Kontrol & İzolasyon",
    aciklama: "Konum, iletişim, kıyafet veya sosyal çevre üzerinde baskı kurma. Sackett & Saunders (1999) bulgularına göre kıskanç kontrol, ilerleyen dönemde fiziksel şiddetle en güçlü ilişkiyi gösteren psikolojik şiddet boyutudur."
  },
  ihmal: {
    ad: "Görmezden Gelme & Duygusal İhmal",
    aciklama: "Sessizlikle cezalandırma, duyguları yok sayma, ihtiyaç anında kayıtsız kalma. Araştırmalar bu boyutun düşük özsaygının en güçlü yordayıcısı olduğunu göstermektedir."
  },
  alay: {
    ad: "Özelliklerle Alay & Küçük Düşürme",
    aciklama: "Kişiliğe, dış görünüşe, zekaya veya başarılara saldırı. Literatürde benlik algısını doğrudan hedef aldığı için maruz kalanlarca en ağır psikolojik şiddet türü olarak değerlendirilmiştir."
  },
  tehdit: {
    ad: "Yıkıcı Eleştiri, Suçlama & Korku",
    aciklama: "Hata arama, gerçekliği inkar etme (gaslighting), tehdit ve 'yumurta kabukları üzerinde yürüme' hali. İlişkideki sürekli korkunun yarıdan fazlası (%53) bu tür psikolojik şiddetle açıklanır."
  }
};

const quizSorulari = [
  { dim: "kontrol", q: "Telefonumu, mesajlarımı veya sosyal medya hesaplarımı denetliyor; şifre ya da sürekli konum bilgisi istiyor." },
  { dim: "kontrol", q: "Ailemle, arkadaşlarımla veya çevremle görüşmemi zorlaştırıyor; görüştüğümde surat asıyor ya da kavga çıkarıyor." },
  { dim: "kontrol", q: "Ne giyeceğime, nereye gideceğime veya kimlerle konuşabileceğime kıskançlık gerekçesiyle karışıyor." },
  { dim: "kontrol", q: "Gün içinde saat saat nerede olduğumun ve ne yaptığımın hesabını vermemi bekliyor." },
  { dim: "ihmal", q: "Konuşmak istediğimde beni duymazdan geliyor, yüzüme bakmıyor ya da günlerce sessiz kalarak cezalandırıyor." },
  { dim: "ihmal", q: "Üzgün, hasta veya çok yorgun olduğumda destek olmak yerine şikayet ediyor ya da tamamen kayıtsız kalıyor." },
  { dim: "ihmal", q: "Duygularımı ve kaygılarımı paylaştığımda 'abartıyorsun, çok hassassın' diyerek geçiştiriyor." },
  { dim: "ihmal", q: "Sevgi, ilgi ve normal iletişim ancak onun istediği gibi davrandığımda ödül olarak geri geliyor." },
  { dim: "alay", q: "Kişilik özelliklerimle, görünüşümle veya değer verdiğim yönlerimle alay ediyor; sonra 'şaka yaptım' diyor." },
  { dim: "alay", q: "Başarılarımı, planlarımı veya emeklerimi küçümsüyor; kendimi yetersiz ve değersiz hissettiriyor." },
  { dim: "alay", q: "Bana hakaret ediyor, kırıcı lakaplar takıyor ya da başkalarının yanında küçük düşürüyor." },
  { dim: "alay", q: "Bana sık sık 'beceriksiz', 'saçmalıyorsun' veya 'senin kafan basmaz' gibi benliğimi hedef alan sözler söylüyor." },
  { dim: "tehdit", q: "Yaşanan olayları veya kendi söylediklerini inkar edip hafızamdan şüphe etmeme yol açıyor (gaslighting)." },
  { dim: "tehdit", q: "Yaptığım işleri sürekli denetleyip kusur buluyor; öfkesinin ve sorunların suçunu her seferinde bana yüklüyor." },
  { dim: "tehdit", q: "Yanındayken onu kızdırmamak için sürekli tetikte, 'yumurta kabukları üzerinde yürüyormuş gibi' hissediyorum." },
  { dim: "tehdit", q: "Ayrılmakla, eşyalarıma/sevdiklerime/kendine zarar vermekle veya özel bilgilerimi yaymakla gözdağı veriyor." }
];

const likert = [
  { label: "Hiçbir zaman", val: 0 },
  { label: "Nadiren (yılda birkaç kez)", val: 1 },
  { label: "Bazen (ayda birkaç kez)", val: 2 },
  { label: "Sık sık (haftada birkaç kez)", val: 3 },
  { label: "Neredeyse her zaman / Her gün", val: 4 }
];

let qIdx = 0;
const qAnswers = new Array(quizSorulari.length).fill(null);

function renderQuizQuestion() {
  const s = quizSorulari[qIdx];
  renderNodeTrack("quizNodes", qIdx, quizSorulari.length, 8);
  document.getElementById("quizCounter").textContent = `Soru ${qIdx + 1} / ${quizSorulari.length}`;
  document.getElementById("quizDimBadge").textContent = boyutlar[s.dim].ad;
  document.getElementById("quizQuestion").textContent = s.q;

  const opts = document.getElementById("quizOptions");
  opts.innerHTML = "";
  likert.forEach(function (c) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "quiz-option" + (qAnswers[qIdx] === c.val ? " selected" : "");
    btn.innerHTML = `<span>${escapeHTML(c.label)}</span><span style="opacity:.58;font-size:.8rem">${c.val} puan</span>`;
    btn.addEventListener("click", function () {
      qAnswers[qIdx] = c.val;
      if (qIdx + 1 < quizSorulari.length) {
        qIdx++;
        renderQuizQuestion();
      } else {
        finishQuiz();
      }
    });
    opts.appendChild(btn);
  });

  document.getElementById("quizPrev").classList.toggle("hidden", qIdx === 0);
}

function finishQuiz() {
  document.getElementById("quizBox").classList.add("hidden");
  document.getElementById("quizResult").classList.remove("hidden");

  const totals = { kontrol: 0, ihmal: 0, alay: 0, tehdit: 0 };
  let totalScore = 0;
  quizSorulari.forEach(function (s, i) {
    const v = qAnswers[i] || 0;
    totals[s.dim] += v;
    totalScore += v;
  });

  document.getElementById("quizScore").textContent = totalScore;

  const titleEl = document.getElementById("quizLevelTitle");
  const textEl = document.getElementById("quizResultText");

  if (totalScore <= 10) {
    titleEl.textContent = "Düşük Düzeyde Uyarı İşareti";
    textEl.textContent = "Yanıtların mevcut durumda belirgin ve sistematik bir psikolojik şiddet desenine işaret etmiyor. Yine de herhangi bir maddede 'Bazen' veya üzeri işaretlediysen sınırlarını gözden geçirmen faydalıdır.";
  } else if (totalScore <= 26) {
    titleEl.textContent = "Orta Düzeyde Uyarı İşaretleri";
    textEl.textContent = "İlişkide veya çevrende tekrarlayan manipülasyon, ihmal veya kontrol kalıpları görülüyor. Tek başına önemsiz duran davranışlar biriktiğinde özgüveni aşındırır. Olayları tarihli kaydetmeye başlaman ve güvendiğin biriyle paylaşman önerilir.";
  } else if (totalScore <= 44) {
    titleEl.textContent = "Yüksek Düzeyde Psikolojik Şiddet Deseni";
    textEl.textContent = "Yanıtların belirgin ve sistematik bir psikolojik şiddet ortamına işaret ediyor. Bu senin suçun değil. Bir psikolog, sosyal hizmet uzmanı veya destek danışma merkeziyle görüşmen ve güvenlik planı hazırlaman güçlü biçimde önerilir.";
  } else {
    titleEl.textContent = "Kritik Düzeyde Risk ve Yıldırma";
    textEl.textContent = "Yoğun korku, kontrol veya duygusal yıpranma altındasın. Güvenliğini önceliklendirmen hayati önem taşır. Alo 183, ŞÖNİM, TKDF (0212 656 96 96) veya acil tehlike varsa 112 ile iletişime geçmekten çekinme.";
  }

  const subGrid = document.getElementById("subscaleGrid");
  subGrid.innerHTML = "";
  let topDim = "kontrol";
  let topVal = -1;

  Object.keys(boyutlar).forEach(function (key) {
    const score = totals[key];
    if (score > topVal) { topVal = score; topDim = key; }
    const pct = Math.round((score / 16) * 100);
    const card = document.createElement("div");
    card.className = "subscale-card";
    card.innerHTML = `
      <h4><span>${escapeHTML(boyutlar[key].ad)}</span><strong style="color:var(--terra)">${score} / 16</strong></h4>
      <div class="data-bar-track"><div class="data-bar-fill" style="width:${pct}%"></div></div>
      <p>${escapeHTML(boyutlar[key].aciklama)}</p>
    `;
    subGrid.appendChild(card);
  });

  const insight = document.getElementById("quizInsightBox");
  if (totalScore > 10) {
    insight.className = "callout callout-danger mt-2";
    insight.innerHTML = `
      <h4>En Belirgin Boyutun: ${escapeHTML(boyutlar[topDim].ad)} (${topVal}/16)</h4>
      <p>${escapeHTML(boyutlar[topDim].aciklama)} Yaşadığın somut olayları tarih ve saatle <a href="gunluk.html">Duygusal Günlük</a> sayfasında kaydederek gerçeklik çapanı güçlendirebilirsin.</p>
    `;
  } else {
    insight.className = "callout callout-ok mt-2";
    insight.innerHTML = `
      <h4>Sağlıklı Sınırları Korumak</h4>
      <p>Farkındalık, şiddet başlamadan önce koruyucu bir kalkandır. <a href="farkindalik.html">Farkındalık &amp; Bilim</a> sayfasındaki Eşitlik Çarkı ve manipülasyon sözlüğüne göz atarak bilgini taze tutabilirsin.</p>
    `;
  }
}

/* ---------- 2. 16 KIRMIZI BAYRAK ---------- */
const bayraklar = [
  { cat: "Kontrol & Dijital", text: "Sürekli telefonunu, mesajlarını denetliyor veya sosyal medya şifrelerini istiyor." },
  { cat: "Kontrol & Dijital", text: "Nerede olduğunu kanıtlaman için fotoğraf, görüntülü arama veya canlı konum talep ediyor." },
  { cat: "Kontrol & Dijital", text: "Ne giydiğine, kiminle konuştuğuna veya doktora/dışarı tek başına çıkmana karışıyor." },
  { cat: "Kontrol & Dijital", text: "Harcamalarını sıkı biçimde denetliyor, çalışmana veya ekonomik bağımsızlığına engel oluyor." },
  { cat: "İzolasyon", text: "'Kıskandığı için' arkadaşlarınla ve ailenle görüşmeni sınırlandırıyor." },
  { cat: "İzolasyon", text: "Çevrendekilerin seni kıskandığını veya ona karşı olduğunu söyleyerek seni yalnızlaştırıyor." },
  { cat: "İzolasyon", text: "Ailenle ya da arkadaşlarınla buluşacağın günler öncesinde mutlaka gerginlik veya kriz çıkarıyor." },
  { cat: "İzolasyon", text: "Yaşadıklarını başkasına anlatırsan 'aramızı bozarsın' diyerek susmanı istiyor." },
  { cat: "Söylem & Manipülasyon", text: "Yaşananları hatırlamıyormuş gibi yapıp senin hafızanı ve gerçekliğini çürütüyor (gaslighting)." },
  { cat: "Söylem & Manipülasyon", text: "Başkalarının yanında seni aşağılayıp tepki verdiğinde 'şaka yaptım, abartma' diyor." },
  { cat: "Söylem & Manipülasyon", text: "Kendi öfkesinin ve hatalarının sorumluluğunu sana yüklüyor: 'Beni sen bu hale getirdin.'" },
  { cat: "Söylem & Manipülasyon", text: "Başarılarını küçümsüyor ya da seni sürekli başkalarıyla kıyaslayarak yetersiz hissettiriyor." },
  { cat: "İhmal & Tehdit", text: "Duygularını önemsiz buluyor: 'Ağlama, şımarıyorsun, hep drama çıkarıyorsun.'" },
  { cat: "İhmal & Tehdit", text: "Sevgi ve iletişimi ceza/ödül aracına çeviriyor; günlerce susarak duvar örüyor." },
  { cat: "İhmal & Tehdit", text: "Tartışmalarda kapı çarpma, eşya kırma veya bağırma yoluyla korku iklimi yaratıyor." },
  { cat: "İhmal & Tehdit", text: "Ayrılmakla, kendine zarar vermekle ya da seni ifşa etmekle tehdit ediyor." }
];

const FLAGS_KEY = "sfo_flags_checked";
let checkedFlags = new Set();
try {
  const saved = JSON.parse(localStorage.getItem(FLAGS_KEY));
  if (Array.isArray(saved)) checkedFlags = new Set(saved);
} catch (_) {}

function initFlags() {
  const list = document.getElementById("flagsList");
  if (!list) return;
  list.innerHTML = "";

  bayraklar.forEach(function (b, i) {
    const item = document.createElement("div");
    item.className = "flag-item" + (checkedFlags.has(i) ? " checked" : "");
    item.setAttribute("tabindex", "0");
    item.setAttribute("role", "checkbox");
    item.setAttribute("aria-checked", String(checkedFlags.has(i)));
    item.innerHTML = `
      <span class="flag-check" aria-hidden="true">✓</span>
      <div>
        <span class="flag-cat">${escapeHTML(b.cat)}</span>
        <p>${escapeHTML(b.text)}</p>
      </div>
    `;
    function toggle() {
      if (checkedFlags.has(i)) checkedFlags.delete(i);
      else checkedFlags.add(i);
      item.classList.toggle("checked", checkedFlags.has(i));
      item.setAttribute("aria-checked", String(checkedFlags.has(i)));
      localStorage.setItem(FLAGS_KEY, JSON.stringify([...checkedFlags]));
      updateFlagsSummary();
    }
    item.addEventListener("click", toggle);
    item.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); }
    });
    list.appendChild(item);
  });

  document.getElementById("flagReset").addEventListener("click", function () {
    checkedFlags.clear();
    localStorage.removeItem(FLAGS_KEY);
    list.querySelectorAll(".flag-item").forEach(function (el) {
      el.classList.remove("checked");
      el.setAttribute("aria-checked", "false");
    });
    updateFlagsSummary();
  });

  updateFlagsSummary();
}

function updateFlagsSummary() {
  const n = checkedFlags.size;
  document.getElementById("flagCount").textContent = n;
  document.getElementById("flagFill").style.width = ((n / bayraklar.length) * 100) + "%";
  const msg = document.getElementById("flagMsg");
  if (n === 0) msg.textContent = "Henüz işaretleme yapmadın.";
  else if (n <= 3) msg.textContent = "Az sayıda işaret var; ancak tehdit veya izleme gibi tek bir bayrak bile ciddiye alınmalıdır.";
  else if (n <= 7) msg.textContent = "Orta düzeyde kırmızı bayrak. Tekrarlayan bu davranışları günlükte not etmeyi ve güvendiğin biriyle konuşmayı düşün.";
  else if (n <= 11) msg.textContent = "Yüksek sayıda kırmızı bayrak. Bu belirgin bir psikolojik şiddet deseni; profesyonel destek alman önerilir.";
  else msg.textContent = "Kritik düzeyde uyarı işaretleri. Güvenliğini önceliklendir; Alo 183, ŞÖNİM veya acil durumda 112'yi ara.";

  const cats = {};
  checkedFlags.forEach(function (i) {
    const c = bayraklar[i].cat;
    cats[c] = (cats[c] || 0) + 1;
  });
  const bd = document.getElementById("flagCategoryBreakdown");
  const keys = Object.keys(cats);
  bd.innerHTML = keys.length
    ? "<strong>Öne çıkan alanlar:</strong><br>" + keys.map(k => `• ${escapeHTML(k)}: ${cats[k]} / 4`).join("<br>")
    : "";
}

/* ---------- 3. SENARYO SİMÜLATÖRÜ ---------- */
const scenarios = [
  {
    title: "Kıskançlık ve Konum İsteği",
    quote: "“Sana güvenmediğimden değil, çevredeki insanlara güvenmiyorum. Çok sevdiğim için merak ediyorum; kafeye varınca hemen fotoğraf ve canlı konum at, kapatma.”",
    correct: 2,
    explain: "Bu bir 'Kıskanç Kontrol ve Dijital İzleme' örneğidir. Kıskançlığın sevgi göstergesi olarak sunulması psikolojik şiddeti normalleştirir (Orbay, 2022). Sürekli konum ve fotoğraf kanıtı talep etmek kontroldür."
  },
  {
    title: "Şaka Arkasına Saklanan Aşağılama",
    quote: "Arkadaş grubunun içinde: “Bizimki yine yolu şaşırmış, zaten haritaya baksa da anlamaz haha! Ya ne asıyorsun suratını, iki dakika şaka da mı yapmayalım?”",
    correct: 2,
    explain: "Topluluk önünde küçük düşürme ve tepki verildiğinde 'şaka yaptım, alıngansın' diyerek karşı tarafı suçlama klasik bir 'Özelliklerle Alay' ve gaslighting bileşimidir."
  },
  {
    title: "Sakinleşmek İçin Mola İsteme",
    quote: "“Şu an ikimiz de çok gerginiz ve kırıcı konuşmak istemiyorum. Bir saat yürüyüş yapıp sakinleşeyim, akşam 8'de oturup bunu sakince konuşalım.”",
    correct: 0,
    explain: "Bu sağlıklı bir sınır koyma örneğidir! Süresiz sessizlikle cezalandırmanın (stonewalling) aksine, burada net bir geri dönüş zamanı verilir ve iletişime açık kalınır."
  },
  {
    title: "Yüzleşme Sonrası Rol Değiştirme (DARVO)",
    quote: "“Dün bana bağırdığın için çok kırıldım” dediğinde: “Ben bağırmadım! Sen hep eski defterleri açıp beni hasta ediyorsun, şu an ne kadar üzüldüğümü görmüyor musun? Özür dilemesi gereken sensin!”",
    correct: 2,
    explain: "Bu, Jennifer Freyd'in tanımladığı DARVO taktiğidir (İnkar et → Saldır → Mağdur ve Faili Tersine Çevir). Konu senin yaşadığın kırgınlıktan koparılır ve sen fail konumuna itilirsin."
  },
  {
    title: "Ayrılık Kararına Duygusal Şantaj",
    quote: "“Eğer bu ilişkiyi bitirirsen yaşamanın anlamı kalmaz, kendime ne yaparım bilmem. Başıma bir şey gelirse vicdanın rahat edecek mi?”",
    correct: 2,
    explain: "Kendine zarar verme tehdidi, ayrılma özgürlüğünü engellemek için kullanılan ağır bir duygusal şantajdır. Başka bir yetişkinin yaşam güvenliğinden sen sorumlu değilsin; böyle bir tehditte 112'yi veya ailesini bilgilendirmek gerekir."
  },
  {
    title: "Aile ve Arkadaşlardan Koparma",
    quote: "“En yakın arkadaşın seni hep kıskanıyor, annen de bana hiç ısınamadı. Onlarla görüştükten sonra bana soğuk oluyorsun; benim hatırım için artık görüşmesen olmaz mı?”",
    correct: 2,
    explain: "Sistematik 'Sosyal İzolasyon' girişimidir. 'Kendi kararınla' çevrenden uzaklaşman hedeflenir; sosyal destek ağı kesildiğinde şiddet ortamından çıkmak çok daha zorlaşır."
  },
  {
    title: "Sessizlikle Cezalandırma",
    quote: "İstediği gibi davranmadığın için üç gündür aynı evde yüzüne bakmıyor, sorduğun sorulara cevap vermiyor ve ancak sen gidip suçun olmadığı halde özür dileyince konuşmaya başlıyor.",
    correct: 2,
    explain: "Bu 'Görmezden Gelme / Sessizlikle Cezalandırma'dır. Sackett & Saunders (1999) araştırması, görmezden gelmenin düşük özsaygının en güçlü yordayıcısı olduğunu göstermiştir."
  },
  {
    title: "Şifre ve Özel Alan Talebi",
    quote: "“Sevgililer arasında gizli saklı olmaz, Instagram ve WhatsApp şifreni ver. Vermiyorsan kesin benden sakladığın bir şey var.”",
    correct: 2,
    explain: "Dijital şiddet ve özel hayatın ihlalidir. Güven, şifre denetimiyle değil saygıyla kurulur; dijital mahremiyet her bireyin temel hakkıdır."
  }
];

const scenarioChoices = [
  "Sağlıklı iletişim ve sınır koyma",
  "Sadece ufak bir yanlış anlaşılma",
  "Psikolojik şiddet / manipülasyon taktiği"
];

let scIdx = 0, scCorrect = 0, scAnswered = false;

function renderScenario() {
  const s = scenarios[scIdx];
  scAnswered = false;
  renderNodeTrack("scenarioNodes", scIdx, scenarios.length, scenarios.length);
  document.getElementById("scenarioCounter").textContent = `Senaryo ${scIdx + 1} / ${scenarios.length}`;
  document.getElementById("scenarioScoreBadge").textContent = `Doğru: ${scCorrect}`;
  document.getElementById("scenarioTitle").textContent = s.title;
  document.getElementById("scenarioQuote").textContent = s.quote;

  const fb = document.getElementById("scenarioFeedback");
  fb.classList.add("hidden");
  document.getElementById("scenarioNext").classList.add("hidden");
  document.getElementById("scenarioRestart").classList.add("hidden");

  const opts = document.getElementById("scenarioOptions");
  opts.innerHTML = "";
  scenarioChoices.forEach(function (label, i) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "quiz-option";
    btn.textContent = label;
    btn.addEventListener("click", function () {
      if (scAnswered) return;
      scAnswered = true;
      const isRight = i === s.correct;
      if (isRight) scCorrect++;
      document.getElementById("scenarioScoreBadge").textContent = `Doğru: ${scCorrect}`;
      opts.querySelectorAll("button").forEach(function (b, bi) {
        b.disabled = true;
        if (bi === s.correct) b.style.borderColor = "var(--ok)";
        else if (bi === i && !isRight) b.style.borderColor = "var(--danger)";
      });
      fb.className = "scenario-feedback " + (isRight ? "correct" : "info");
      fb.innerHTML = `<strong>${isRight ? "✓ Doğru tespit!" : "ℹ İnceleme:"}</strong><p class="mt-1">${escapeHTML(s.explain)}</p>`;
      fb.classList.remove("hidden");

      if (scIdx + 1 < scenarios.length) {
        document.getElementById("scenarioNext").classList.remove("hidden");
      } else {
        renderNodeTrack("scenarioNodes", scenarios.length, scenarios.length, scenarios.length);
        document.getElementById("scenarioRestart").classList.remove("hidden");
        fb.innerHTML += `<p class="mt-1"><strong>Simülatör tamamlandı:</strong> ${scenarios.length} senaryodan ${scCorrect} tanesini doğru değerlendirdin.</p>`;
      }
    });
    opts.appendChild(btn);
  });
}

/* ---------- 4. NEFES & 5-4-3-2-1 TOPRAKLANMA ---------- */
let breathTimer = null;
let breathRunning = false;

function stopBreath() {
  breathRunning = false;
  clearTimeout(breathTimer);
  const circle = document.getElementById("breathCircle");
  const inst = document.getElementById("breathInstruction");
  circle.className = "breath-circle";
  circle.textContent = "Hazır";
  inst.textContent = "Başlamak için butona tıkla";
  document.getElementById("breathStart").classList.remove("hidden");
  document.getElementById("breathStop").classList.add("hidden");
}

function runBreathCycle() {
  if (!breathRunning) return;
  const circle = document.getElementById("breathCircle");
  const inst = document.getElementById("breathInstruction");

  circle.className = "breath-circle inhale";
  circle.textContent = "Al (4 sn)";
  inst.textContent = "Burnundan yavaşça ve derin nefes al...";

  breathTimer = setTimeout(function () {
    if (!breathRunning) return;
    circle.className = "breath-circle hold";
    circle.textContent = "Tut (7 sn)";
    inst.textContent = "Nefesini zorlamadan nazikçe tut...";

    breathTimer = setTimeout(function () {
      if (!breathRunning) return;
      circle.className = "breath-circle exhale";
      circle.textContent = "Ver (8 sn)";
      inst.textContent = "Ağzından uzun ve sakin biçimde nefesini bırak...";

      breathTimer = setTimeout(runBreathCycle, 8000);
    }, 7000);
  }, 4000);
}

function initGrounding() {
  const steps = [
    { n: "5", text: "Etrafında gördüğün 5 nesneyi içinden adlandır (ör. lamba, pencere, masa...)." },
    { n: "4", text: "Dokunabildiğin 4 şeyi hisset (ayaklarının yere teması, koltuğun dokusu, kıyafetin...)." },
    { n: "3", text: "Şu an duyabildiğin 3 farklı sesi fark et (uzaktaki trafik, saat sesi, nefesin...)." },
    { n: "2", text: "Alabildiğin 2 kokuyu fark et veya sevdiğin 2 kokuyu hatırla." },
    { n: "1", text: "Ağzındaki 1 tadı fark et (veya bir yudum su iç) ve şu an güvende olduğun bu ana dön." }
  ];
  const container = document.getElementById("groundingList");
  if (!container) return;
  steps.forEach(function (st) {
    const el = document.createElement("div");
    el.className = "grounding-step";
    el.setAttribute("tabindex", "0");
    el.setAttribute("role", "checkbox");
    el.setAttribute("aria-checked", "false");
    el.innerHTML = `<span class="grounding-num">${st.n}</span><span style="font-size:.89rem">${escapeHTML(st.text)}</span>`;
    function toggle() {
      const done = el.classList.toggle("done");
      el.setAttribute("aria-checked", String(done));
    }
    el.addEventListener("click", toggle);
    el.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); }
    });
    container.appendChild(el);
  });
}

document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll(".tab-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      activateTab(btn.dataset.tab);
      history.replaceState(null, "", "#" + btn.dataset.tab);
    });
  });

  if (window.location.hash) {
    activateTab(window.location.hash.replace("#", ""));
  }

  renderQuizQuestion();
  document.getElementById("quizPrev").addEventListener("click", function () {
    if (qIdx > 0) { qIdx--; renderQuizQuestion(); }
  });
  document.getElementById("quizRestart").addEventListener("click", function () {
    qIdx = 0;
    qAnswers.fill(null);
    document.getElementById("quizResult").classList.add("hidden");
    document.getElementById("quizBox").classList.remove("hidden");
    renderQuizQuestion();
  });

  initFlags();

  renderScenario();
  document.getElementById("scenarioNext").addEventListener("click", function () {
    scIdx++;
    renderScenario();
  });
  document.getElementById("scenarioRestart").addEventListener("click", function () {
    scIdx = 0; scCorrect = 0;
    renderScenario();
  });

  document.getElementById("breathStart").addEventListener("click", function () {
    breathRunning = true;
    document.getElementById("breathStart").classList.add("hidden");
    document.getElementById("breathStop").classList.remove("hidden");
    runBreathCycle();
  });
  document.getElementById("breathStop").addEventListener("click", stopBreath);
  initGrounding();
});
