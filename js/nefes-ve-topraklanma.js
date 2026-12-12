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
    { n: "5", text: "Etrafında gördüğün 5 nesneyi içinden adlandır (ör. lamba, pencere, masa)." },
    { n: "4", text: "Dokunabildiğin 4 şeyi hisset (ayaklarının yere teması, koltuğun dokusu, kıyafetin)." },
    { n: "3", text: "Şu an duyabildiğin 3 farklı sesi fark et (uzaktaki trafik, saat sesi, nefesin)." },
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
  document.getElementById("breathStart").addEventListener("click", function () {
    breathRunning = true;
    document.getElementById("breathStart").classList.add("hidden");
    document.getElementById("breathStop").classList.remove("hidden");
    runBreathCycle();
  });
  document.getElementById("breathStop").addEventListener("click", stopBreath);
  initGrounding();
});
