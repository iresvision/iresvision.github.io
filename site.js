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

// Ekranın altında kalan parçalar görününce süzülerek yerine gelir
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const gozcu = new IntersectionObserver(kayitlar => kayitlar.forEach(k => {
    if (!k.isIntersecting) return;
    k.target.classList.add('geldi');
    k.target.classList.remove('gelecek');
    gozcu.unobserve(k.target);
  }), { rootMargin: '0px 0px -6% 0px' });
  document.querySelectorAll('.ic > *, .hakkimda .metin').forEach(e => {
    if (e.getBoundingClientRect().top < innerHeight) return;
    e.classList.add('gelecek');
    gozcu.observe(e);
  });
}
