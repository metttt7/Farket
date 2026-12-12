const bayraklar = [
  { cat: "Kontrol ve Dijital", text: "Sürekli telefonunu, mesajlarını denetliyor veya sosyal medya şifrelerini istiyor." },
  { cat: "Kontrol ve Dijital", text: "Nerede olduğunu kanıtlaman için fotoğraf, görüntülü arama veya canlı konum talep ediyor." },
  { cat: "Kontrol ve Dijital", text: "Ne giydiğine, kiminle konuştuğuna veya doktora ya da dışarı tek başına çıkmana karışıyor." },
  { cat: "Kontrol ve Dijital", text: "Harcamalarını sıkı biçimde denetliyor, çalışmana veya ekonomik bağımsızlığına engel oluyor." },
  { cat: "İzolasyon", text: "'Kıskandığı için' arkadaşlarınla ve ailenle görüşmeni sınırlandırıyor." },
  { cat: "İzolasyon", text: "Çevrendekilerin seni kıskandığını veya ona karşı olduğunu söyleyerek seni yalnızlaştırıyor." },
  { cat: "İzolasyon", text: "Ailenle ya da arkadaşlarınla buluşacağın günler öncesinde mutlaka gerginlik veya kriz çıkarıyor." },
  { cat: "İzolasyon", text: "Yaşadıklarını başkasına anlatırsan 'aramızı bozarsın' diyerek susmanı istiyor." },
  { cat: "Söylem ve Manipülasyon", text: "Yaşananları hatırlamıyormuş gibi yapıp senin hafızanı ve gerçekliğini çürütüyor (gaslighting)." },
  { cat: "Söylem ve Manipülasyon", text: "Başkalarının yanında seni aşağılayıp tepki verdiğinde 'şaka yaptım, abartma' diyor." },
  { cat: "Söylem ve Manipülasyon", text: "Kendi öfkesinin ve hatalarının sorumluluğunu sana yüklüyor: 'Beni sen bu hale getirdin.'" },
  { cat: "Söylem ve Manipülasyon", text: "Başarılarını küçümsüyor ya da seni sürekli başkalarıyla kıyaslayarak yetersiz hissettiriyor." },
  { cat: "İhmal ve Tehdit", text: "Duygularını önemsiz buluyor: 'Ağlama, şımarıyorsun, hep drama çıkarıyorsun.'" },
  { cat: "İhmal ve Tehdit", text: "Sevgi ve iletişimi ceza veya ödül aracına çeviriyor; günlerce susarak duvar örüyor." },
  { cat: "İhmal ve Tehdit", text: "Tartışmalarda kapı çarpma, eşya kırma veya bağırma yoluyla korku iklimi yaratıyor." },
  { cat: "İhmal ve Tehdit", text: "Ayrılmakla, kendine zarar vermekle ya da seni ifşa etmekle tehdit ediyor." }
];

const CHECK_SVG = '<svg class="icon-svg" style="width:13px;height:13px" viewBox="0 0 24 24" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>';
const FLAGS_KEY = "sfo_flags_checked";
let checkedFlags = new Set();
try {
  const saved = JSON.parse(localStorage.getItem(FLAGS_KEY));
  if (Array.isArray(saved)) checkedFlags = new Set(saved);
} catch (_) {}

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
    ? "<strong>Öne çıkan alanlar:</strong><br>" + keys.map(k => `${escapeHTML(k)}: ${cats[k]} / 4`).join("<br>")
    : "";
}

document.addEventListener("DOMContentLoaded", function () {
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
      <span class="flag-check" aria-hidden="true">${CHECK_SVG}</span>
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
});
