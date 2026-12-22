// Runa Salón — menú móvil y visor de fotos
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');
if (burger && menu) burger.addEventListener('click', () => menu.classList.toggle('open'));

// Trabajos: para cambiar una foto, reemplazá el archivo en img/ con el mismo nombre.
const trabajos = [
  ["img/01.jpg", "Butter blonde"],
  ["img/02.jpg", "Reflejos con luz y dimensión"],
  ["img/03.jpg", "Castaño oscuro con brillo espejo"],
  ["img/04.jpg", "Degradé luminoso"],
  ["img/05.jpg", "Reflejitos en castaño"],
  ["img/06.jpg", "Lacio con brillo y salud"],
  ["img/07.jpg", "Renovación de color"],
  ["img/08.jpg", "Clienta feliz con su cambio"]
];

const gal = document.getElementById('gallery');
if (gal) {
  const limite = parseInt(gal.dataset.limite || trabajos.length, 10);
  const visibles = trabajos.slice(0, limite);
  gal.innerHTML = visibles.map((t, i) =>
    `<figure data-i="${i}"><span class="badge despues">Después</span><img src="${t[0]}" alt="${t[1]}" loading="lazy"><figcaption>${t[1]}</figcaption></figure>`
  ).join('');

  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  const lbCap = document.getElementById('lbCap');
  let cur = 0;
  const openLb = i => {
    cur = i;
    lbImg.src = visibles[i][0];
    lbImg.alt = visibles[i][1];
    lbCap.textContent = visibles[i][1] + ' · ' + (i + 1) + ' / ' + visibles.length;
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
  };
  const closeLb = () => { lb.classList.remove('open'); document.body.style.overflow = ''; };
  const step = d => openLb((cur + d + visibles.length) % visibles.length);

  gal.querySelectorAll('figure').forEach(f => f.addEventListener('click', () => openLb(+f.dataset.i)));
  document.getElementById('lbClose').onclick = closeLb;
  document.getElementById('lbPrev').onclick = () => step(-1);
  document.getElementById('lbNext').onclick = () => step(1);
  lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });
}

// Videos: se reproducen solos (sin sonido) solo cuando se ven en pantalla.
const vids = document.querySelectorAll('video[data-autoplay]');
if (vids.length && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) e.target.play().catch(() => {});
      else e.target.pause();
    });
  }, { threshold: 0.35 });
  vids.forEach(v => io.observe(v));
}
