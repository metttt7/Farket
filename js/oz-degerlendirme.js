const boyutlar = {
  kontrol: {
    ad: "Kıskanç Kontrol ve İzolasyon",
    aciklama: "Konum, iletişim, kıyafet veya sosyal çevre üzerinde baskı kurma. Sackett ve Saunders (1999) bulgularına göre kıskanç kontrol, ilerleyen dönemde fiziksel şiddetle en güçlü ilişkiyi gösteren psikolojik şiddet boyutudur."
  },
  ihmal: {
    ad: "Görmezden Gelme ve Duygusal İhmal",
    aciklama: "Sessizlikle cezalandırma, duyguları yok sayma, ihtiyaç anında kayıtsız kalma. Araştırmalar bu boyutun düşük özsaygının en güçlü yordayıcısı olduğunu göstermektedir."
  },
  alay: {
    ad: "Özelliklerle Alay ve Küçük Düşürme",
    aciklama: "Kişiliğe, dış görünüşe, zekaya veya başarılara saldırı. Literatürde benlik algısını doğrudan hedef aldığı için maruz kalanlarca en ağır psikolojik şiddet türü olarak değerlendirilmiştir."
  },
  tehdit: {
    ad: "Yıkıcı Eleştiri, Suçlama ve Korku",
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
  { dim: "tehdit", q: "Ayrılmakla, eşyalarıma, sevdiklerime veya kendine zarar vermekle ya da özel bilgilerimi yaymakla gözdağı veriyor." }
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

function renderNodeTrack(containerId, current, total, showCount) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const nodes = showCount || total;
  let html = "";
  for (let i = 0; i < nodes; i++) {
    const ratio = Math.floor((i / nodes) * total);
    const nextRatio = Math.floor(((i + 1) / nodes) * total);
    let cls = "";
    if (current >= nextRatio) cls = "done";
    else if (current >= ratio) cls = "current";
    html += `<span class="node-dot ${cls}">${i + 1}</span>`;
    if (i < nodes - 1) {
      html += `<span class="node-line ${current >= nextRatio ? "done" : ""}"></span>`;
    }
  }
  el.innerHTML = html;
}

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
    btn.innerHTML = `<span>${escapeHTML(c.label)}</span><span style="opacity:.6;font-size:.8rem">${c.val} puan</span>`;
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
      <p>Farkındalık, şiddet başlamadan önce koruyucu bir kalkandır. <a href="farkindalik.html">Farkındalık</a> sayfasındaki Eşitlik Çarkı ve manipülasyon sözlüğüne göz atarak bilgini taze tutabilirsin.</p>
    `;
  }
}

document.addEventListener("DOMContentLoaded", function () {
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
});
