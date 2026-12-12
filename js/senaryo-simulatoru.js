const scenarios = [
  {
    title: "Kıskançlık ve Konum İsteği",
    quote: "“Sana güvenmediğimden değil, çevredeki insanlara güvenmiyorum. Çok sevdiğim için merak ediyorum; kafeye varınca hemen fotoğraf ve canlı konum at, kapatma.”",
    correct: 2,
    explain: "Bu bir 'Kıskanç Kontrol ve Dijital İzleme' örneğidir. Kıskançlığın sevgi göstergesi olarak sunulması psikolojik şiddeti normalleştirir (Orbay, 2022). Sürekli konum ve fotoğraf kanıtı talep etmek kontroldür."
  },
  {
    title: "Şaka Arkasına Saklanan Aşağılama",
    quote: "Arkadaş grubunun içinde: “Bizimki yine yolu şaşırmış, zaten haritaya baksa da anlamaz! Ya ne asıyorsun suratını, iki dakika şaka da mı yapmayalım?”",
    correct: 2,
    explain: "Topluluk önünde küçük düşürme ve tepki verildiğinde 'şaka yaptım, alıngansın' diyerek karşı tarafı suçlama klasik bir 'Özelliklerle Alay' ve gaslighting bileşimidir."
  },
  {
    title: "Sakinleşmek İçin Mola İsteme",
    quote: "“Şu an ikimiz de çok gerginiz ve kırıcı konuşmak istemiyorum. Bir saat yürüyüş yapıp sakinleşeyim, akşam 8'de oturup bunu sakince konuşalım.”",
    correct: 0,
    explain: "Bu sağlıklı bir sınır koyma örneğidir. Süresiz sessizlikle cezalandırmanın (stonewalling) aksine, burada net bir geri dönüş zamanı verilir ve iletişime açık kalınır."
  },
  {
    title: "Yüzleşme Sonrası Rol Değiştirme (DARVO)",
    quote: "“Dün bana bağırdığın için çok kırıldım” dediğinde: “Ben bağırmadım! Sen hep eski defterleri açıp beni hasta ediyorsun, şu an ne kadar üzüldüğümü görmüyor musun? Özür dilemesi gereken sensin!”",
    correct: 2,
    explain: "Bu, Jennifer Freyd tarafından tanımlanan DARVO taktiğidir (İnkar et, Saldır, Mağdur ve Faili Tersine Çevir). Konu senin yaşadığın kırgınlıktan koparılır ve sen fail konumuna itilirsin."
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
    explain: "Sistematik 'Sosyal İzolasyon' girişimidir. Kişinin kendi kararıyla çevresinden uzaklaşması hedeflenir; sosyal destek ağı kesildiğinde şiddet ortamından çıkmak çok daha zorlaşır."
  },
  {
    title: "Sessizlikle Cezalandırma",
    quote: "İstediği gibi davranmadığın için üç gündür aynı evde yüzüne bakmıyor, sorduğun sorulara cevap vermiyor ve ancak sen gidip suçun olmadığı halde özür dileyince konuşmaya başlıyor.",
    correct: 2,
    explain: "Bu 'Görmezden Gelme ve Sessizlikle Cezalandırma'dır. Sackett ve Saunders (1999) araştırması, görmezden gelmenin düşük özsaygının en güçlü yordayıcısı olduğunu göstermiştir."
  },
  {
    title: "Şifre ve Özel Alan Talebi",
    quote: "“Sevgililer arasında gizli saklı olmaz, sosyal medya ve mesajlaşma şifreni ver. Vermiyorsan kesin benden sakladığın bir şey var.”",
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

function renderScenarioNodes(current, total) {
  const el = document.getElementById("scenarioNodes");
  if (!el) return;
  let html = "";
  for (let i = 0; i < total; i++) {
    let cls = "";
    if (current > i) cls = "done";
    else if (current === i) cls = "current";
    html += `<span class="node-dot ${cls}">${i + 1}</span>`;
    if (i < total - 1) {
      html += `<span class="node-line ${current > i ? "done" : ""}"></span>`;
    }
  }
  el.innerHTML = html;
}

function renderScenario() {
  const s = scenarios[scIdx];
  scAnswered = false;
  renderScenarioNodes(scIdx, scenarios.length);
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
      fb.innerHTML = `<strong>${isRight ? "Doğru tespit" : "Değerlendirme"}</strong><p class="mt-1">${escapeHTML(s.explain)}</p>`;
      fb.classList.remove("hidden");

      if (scIdx + 1 < scenarios.length) {
        document.getElementById("scenarioNext").classList.remove("hidden");
      } else {
        renderScenarioNodes(scenarios.length, scenarios.length);
        document.getElementById("scenarioRestart").classList.remove("hidden");
        fb.innerHTML += `<p class="mt-1"><strong>Simülatör tamamlandı:</strong> ${scenarios.length} senaryodan ${scCorrect} tanesini doğru değerlendirdin.</p>`;
      }
    });
    opts.appendChild(btn);
  });
}

document.addEventListener("DOMContentLoaded", function () {
  renderScenario();
  document.getElementById("scenarioNext").addEventListener("click", function () {
    scIdx++;
    renderScenario();
  });
  document.getElementById("scenarioRestart").addEventListener("click", function () {
    scIdx = 0; scCorrect = 0;
    renderScenario();
  });
});
