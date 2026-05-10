/* ── NAV SCROLL ─────────────────────────────── */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

/* ── CURSOR ──────────────────────────────────── */
const dot = document.getElementById('cursor-dot');
const ring = document.getElementById('cursor-ring');
let mx = 0, my = 0, rx = 0, ry = 0;
document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
(function animCursor() {
  const lerp = (a, b, t) => a + (b - a) * t;
  dot.style.left = mx + 'px'; dot.style.top = my + 'px';
  rx = lerp(rx, mx, 0.1); ry = lerp(ry, my, 0.1);
  ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
  requestAnimationFrame(animCursor);
})();

/* ── SCRUB VIDEO ─────────────────────────────── */
const video = document.getElementById('scrub-video');
const wrapper = document.getElementById('scrub-wrapper');
const st1 = document.getElementById('st1');
const st2 = document.getElementById('st2');
const st3 = document.getElementById('st3');
let raf;

video.addEventListener('loadedmetadata', () => {
  video.pause();
  video.currentTime = 0;
});

function updateScrub() {
  const top = wrapper.getBoundingClientRect().top + window.scrollY;
  const height = wrapper.offsetHeight;
  const winH = window.innerHeight;
  const scrolled = window.scrollY - top;
  const progress = Math.min(1, Math.max(0, scrolled / (height - winH)));

  if (video.duration) {
    video.currentTime = progress * video.duration;
  }

  // Overlay text milestones
  setTextVis(st1, progress, 0.0, 0.28);
  setTextVis(st2, progress, 0.38, 0.68);
  setTextVis(st3, progress, 0.78, 1.0);
}

function setTextVis(el, p, start, end) {
  const mid = (start + end) / 2;
  const fadeIn = start + (mid - start) * 0.3;
  const fadeOut = end - (end - mid) * 0.3;
  if (p < start || p > end) {
    el.classList.remove('visible'); el.classList.remove('exit');
  } else if (p >= start && p < fadeIn) {
    el.classList.add('visible'); el.classList.remove('exit');
  } else if (p >= fadeIn && p <= fadeOut) {
    el.classList.add('visible'); el.classList.remove('exit');
  } else {
    el.classList.add('exit'); el.classList.remove('visible');
  }
}

window.addEventListener('scroll', () => {
  cancelAnimationFrame(raf);
  raf = requestAnimationFrame(updateScrub);
}, { passive: true });

/* ── MARQUEE POPULATION ──────────────────────── */
const specs = [
  '48MP Adaptive Sensor', 'f/1.6 Ultra Aperture', 'ProRAW Capture',
  '8K Video', '32-Hour Battery', 'A19 Bionic Core', 'Wi-Fi 7',
  'Titanium Frame', 'IP68 Rated', 'Neural Engine 4.0',
  'Always-On Display', '120Hz ProMotion', 'USB4 Thunderbolt'
];
const track = document.getElementById('marquee-track');
const items = [...specs, ...specs].map(s => {
  const el = document.createElement('span');
  el.className = 'marquee-item';
  el.innerHTML = `${s}<span class="marquee-dot"></span>`;
  return el;
});
items.forEach(i => track.appendChild(i));

/* ── INTERSECTION OBSERVER ───────────────────── */
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll(
  '.feat-card, #cinematic-label, #cinematic-name, #cta h2, #cta-sub, .cta-btn, .cta-price'
).forEach(el => observer.observe(el));

/* ── PARALLAX ────────────────────────────────── */
const cinematicBg = document.getElementById('cinematic-bg');
const cinematicText = document.getElementById('cinematic-text');

window.addEventListener('scroll', () => {
  const rect = document.getElementById('cinematic').getBoundingClientRect();
  if (rect.bottom > 0 && rect.top < window.innerHeight) {
    const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
    const offset = (progress - 0.5) * 80;
    cinematicBg.style.transform = `translateY(${offset * 0.3}px)`;
    cinematicText.style.transform = `translateY(${-offset * 0.1}px)`;
  }
}, { passive: true });
