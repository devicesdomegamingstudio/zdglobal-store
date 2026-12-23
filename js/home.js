// A small celebratory burst on interactive elements, respecting reduced motion.
document.addEventListener('click', event => {
  if (!event.target.closest('a, button') || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  for (let i = 0; i < 5; i++) {
    const spark = document.createElement('span');
    spark.className = 'click-spark';
    spark.textContent = i % 2 ? '✦' : '✳';
    spark.style.left = `${event.clientX}px`;
    spark.style.top = `${event.clientY}px`;
    const angle = i * Math.PI * 2 / 5;
    spark.style.setProperty('--x', `${Math.cos(angle) * 50}px`);
    spark.style.setProperty('--y', `${Math.sin(angle) * 50}px`);
    document.body.appendChild(spark);
    spark.addEventListener('animationend', () => spark.remove());
  }
});

// Category links remain usable even when animation is paused.
const track = document.getElementById('categoryTrack');
if (track) {
  const link = (c, i) => `<a class="category-pill category-color-${i % 5}" href="products.html?category=${encodeURIComponent(c.id)}"><span>✳</span> ${c.name} <b>↗</b></a>`;
  track.innerHTML = SHOP_CATEGORIES.map(link).join('');
}

// Pause or replay the animated clothes.
const heroMotion = document.getElementById('heroMotion');
const motionToggle = document.querySelector('.hero-motion-toggle');
if (heroMotion && motionToggle) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let paused = reduced;
  const update = () => {
    motionToggle.textContent = paused ? '▶  PLAY MOTION' : '❚❚  PAUSE MOTION';
    motionToggle.setAttribute('aria-pressed', String(paused));
  };
  motionToggle.addEventListener('click', () => {
    if (reduced) return;
    paused = !paused;
    heroMotion.classList.toggle('motion-paused', paused);
    if (!paused) {
      heroMotion.querySelectorAll('.hanging-item').forEach(item => { item.style.animation = 'none'; void item.getBoundingClientRect(); item.style.animation = ''; });
    }
    update();
  });
  if (reduced) motionToggle.hidden = true;
  update();
}

// BIG SALE — spinning countdown ring (ends 2027-01-06 23:59 PKT).
(function () {
  const end = new Date('2027-01-06T23:59:59+05:00').getTime();
  const units = { d: document.getElementById('saleDays'), h: document.getElementById('saleHours'), m: document.getElementById('saleMins'), s: document.getElementById('saleSecs') };
  if (!units.d) return;
  const pad = n => String(Math.max(0, n)).padStart(2, '0');
  const tick = () => {
    const left = Math.max(0, end - Date.now());
    units.d.textContent = pad(Math.floor(left / 86400000));
    units.h.textContent = pad(Math.floor(left / 3600000) % 24);
    units.m.textContent = pad(Math.floor(left / 60000) % 60);
    units.s.textContent = pad(Math.floor(left / 1000) % 60);
  };
  tick();
  setInterval(tick, 1000);
})();
