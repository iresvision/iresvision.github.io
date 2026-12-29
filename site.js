// Kapaktaki soba düğmesi: odayı gündüz ve akşam arasında değiştirir
const soba = document.getElementById('soba');
soba.addEventListener('click', () => {
  const yandi = document.documentElement.classList.toggle('yandi');
  soba.setAttribute('aria-pressed', yandi);
  soba.textContent = yandi ? soba.dataset.sondur : soba.dataset.yak;
});

// Oynanış kaydı yalnızca ekrandayken oynar
const oynanis = document.querySelector('.oynanis');
if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
  oynanis.controls = true;
} else {
  new IntersectionObserver(([g]) => {
    if (g.isIntersecting) oynanis.play().catch(() => { oynanis.controls = true; });
    else oynanis.pause();
  }, { threshold: 0.3 }).observe(oynanis);
}

// Bir video başlayınca diğeri durur
const videolar = document.querySelectorAll('.video');
videolar.forEach(v => v.addEventListener('play', () => videolar.forEach(d => d !== v && d.pause())));
