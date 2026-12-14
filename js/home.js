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
