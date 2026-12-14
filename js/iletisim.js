document.addEventListener("DOMContentLoaded", function () {
  const copyBtn = document.getElementById("copyEmailBtn");
  const feedback = document.getElementById("copyEmailFeedback");
  const emailAddress = "tdpfarket@gmail.com";

  if (!copyBtn) return;
  copyBtn.addEventListener("click", function () {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(emailAddress).then(function () {
        if (feedback) feedback.textContent = "E-posta adresi panoya kopyalandı.";
        setTimeout(function () { if (feedback) feedback.textContent = ""; }, 3500);
      }).catch(function () {
        prompt("E-posta adresini kopyalayabilirsin:", emailAddress);
      });
    } else {
      prompt("E-posta adresini kopyalayabilirsin:", emailAddress);
    }
  });
});
