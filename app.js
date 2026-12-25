// ==================== CONFIG ====================
const START_DATE = new Date('2026-06-06T00:00:00');

const LOVE_COUPONS = [
  {
    id: 'cena',
    icon: '🍽️',
    title: 'Una cena romántica',
    desc: 'Tú eliges el lugar, la comida y el postre. Yo me encargo de todo.'
  },
  {
    id: 'pelis',
    icon: '🎬',
    title: 'Tarde de películas y abrazos',
    desc: 'Maratón de tus pelis o series favoritas, snacks y cero celulares.'
  },
  {
    id: 'aventura',
    icon: '🏔️',
    title: 'Próxima escapada juntos',
    desc: 'Un paseo nuevo para sumar más fotos a nuestro álbum Goals.'
  },
  {
    id: 'antojo',
    icon: '🍰',
    title: 'Antojo sorpresa al instante',
    desc: 'Válido cuando te provoque algo rico; solo dime qué quieres.'
  },
  {
    id: 'fotos',
    icon: '📸',
    title: 'Sesión de fotos contigo',
    desc: 'Todo el tiempo que quieras para tomarnos nuestras próximas fotos favoritas.'
  },
  {
    id: 'deseo',
    icon: '✨',
    title: 'Un deseo libre',
    desc: 'Tú mandas hoy: elige cualquier plan y lo hacemos realidad.'
  }
];

const REASONS_I_LOVE_YOU = [
  'Porque tu sonrisa tiene el poder de iluminar cualquiera de mis días.',
  'Porque abrazarte se siente exactamente como llegar a casa.',
  'Porque contigo hasta una salida sencilla se vuelve un recuerdo inolvidable.',
  'Por la forma tan bonita en que me miras y me haces sentir elegido.',
  'Porque eres mi compañera de aventuras, de risas y de calma.',
  'Porque tu risa es, sin duda, mi sonido favorito en el mundo.',
  'Por tu ternura, tu paciencia y el corazón tan noble que tienes.',
  'Porque de tu mano siento que podemos con todo.',
  'Porque cada foto juntos me recuerda la suerte que tuve de encontrarte.',
  'Por cómo haces que cada 6 de mes sea mi fecha favorita del calendario.',
  'Porque en ti encontré a mi novia, a mi cómplice y a mi mejor amiga.',
  'Porque imaginarte en mi futuro es lo más bonito que tengo.'
];

// ==================== ENVELOPE INTRO ====================
const introOverlay = document.getElementById('intro-overlay');
const envelopeBtn = document.getElementById('envelope-btn');

if (envelopeBtn && introOverlay) {
  envelopeBtn.addEventListener('click', () => {
    envelopeBtn.classList.add('opening');
    setTimeout(() => {
      introOverlay.classList.add('opened');
      document.body.classList.remove('locked');
    }, 520);
  });
}

// ==================== LIVE COUNTER ====================
function updateCounter() {
  const now = new Date();
  let months = (now.getFullYear() - START_DATE.getFullYear()) * 12 + (now.getMonth() - START_DATE.getMonth());
  let anchor = new Date(START_DATE.getFullYear(), START_DATE.getMonth() + months, START_DATE.getDate());
  if (anchor > now) {
    months = Math.max(0, months - 1);
    anchor = new Date(START_DATE.getFullYear(), START_DATE.getMonth() + months, START_DATE.getDate());
  }

  let remMs = Math.max(0, now - anchor);
  const days = Math.floor(remMs / (1000 * 60 * 60 * 24));
  remMs -= days * (1000 * 60 * 60 * 24);
  const hours = Math.floor(remMs / (1000 * 60 * 60));
  remMs -= hours * (1000 * 60 * 60);
  const minutes = Math.floor(remMs / (1000 * 60));
  remMs -= minutes * (1000 * 60);
  const seconds = Math.floor(remMs / 1000);

  document.getElementById('c-months').textContent = months;
  document.getElementById('c-days').textContent = days;
  document.getElementById('c-hours').textContent = String(hours).padStart(2, '0');
  document.getElementById('c-minutes').textContent = String(minutes).padStart(2, '0');
  document.getElementById('c-seconds').textContent = String(seconds).padStart(2, '0');

  const nextSixth = new Date(now.getFullYear(), now.getMonth(), 6);
  if (now.getDate() >= 6) {
    nextSixth.setMonth(nextSixth.getMonth() + 1);
  }
  const daysUntilNext = Math.ceil((nextSixth - now) / (1000 * 60 * 60 * 24));
  const nextEl = document.getElementById('next-anniversary');
  if (now.getDate() === 6) {
    nextEl.textContent = `✦ ¡Feliz día 6, mi Cielo! Hoy celebramos ${months} meses juntos ✦`;
  } else {
    nextEl.textContent = `✦ Faltan ${daysUntilNext} ${daysUntilNext === 1 ? 'día' : 'días'} para nuestro próximo 6 de mes`;
  }
}

updateCounter();
setInterval(updateCounter, 1000);

// ==================== MUSIC TABS ====================
const musicTabs = document.querySelectorAll('.music-tab');
const musicIframe = document.getElementById('music-iframe');

musicTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    musicTabs.forEach((t) => {
      t.classList.remove('active');
      t.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');
    musicIframe.src = `https://www.youtube.com/embed/${tab.dataset.video}?rel=0`;
    musicIframe.title = tab.dataset.title;
  });
});

// ==================== INTERACTIVE LOVE COUPONS ====================
const couponsGrid = document.getElementById('coupons-grid');
const STORAGE_KEY = 'nuestro_cielo_vales_v1';
let redeemedMap = {};
try {
  redeemedMap = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
} catch {}

function renderCoupons() {
  if (!couponsGrid) return;
  couponsGrid.innerHTML = '';
  LOVE_COUPONS.forEach((coupon) => {
    const isRedeemed = Boolean(redeemedMap[coupon.id]);
    const card = document.createElement('div');
    card.className = `coupon-card${isRedeemed ? ' redeemed' : ''}`;
    card.innerHTML = `
      <div>
        <div class="coupon-icon">${coupon.icon}</div>
        <h3 class="coupon-title">${coupon.title}</h3>
        <p class="coupon-desc">${coupon.desc}</p>
      </div>
      <button class="coupon-btn" type="button">
        ${isRedeemed ? '♥ Vale canjeado (toca para reiniciar)' : 'Canjear este vale ✦'}
      </button>
    `;
    card.querySelector('.coupon-btn').addEventListener('click', () => {
      redeemedMap[coupon.id] = !redeemedMap[coupon.id];
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(redeemedMap)); } catch {}
      renderCoupons();
    });
    couponsGrid.appendChild(card);
  });
}
renderCoupons();

// ==================== REASONS JAR ====================
let reasonIdx = 0;
const reasonTextEl = document.getElementById('reason-text');
const reasonCounterEl = document.getElementById('reason-counter');
const nextReasonBtn = document.getElementById('next-reason-btn');

if (nextReasonBtn) {
  nextReasonBtn.addEventListener('click', () => {
    reasonIdx = (reasonIdx + 1) % REASONS_I_LOVE_YOU.length;
    reasonTextEl.classList.add('fade');
    setTimeout(() => {
      reasonTextEl.textContent = `“${REASONS_I_LOVE_YOU[reasonIdx]}”`;
      reasonCounterEl.textContent = `Estrella ${reasonIdx + 1} de ${REASONS_I_LOVE_YOU.length}`;
      reasonTextEl.classList.remove('fade');
    }, 240);
  });
}

// ==================== CHAPTER GALLERY & LIGHTBOX ====================
const chapters = Array.isArray(window.CHAPTERS) ? window.CHAPTERS : [];
const chaptersContainer = document.getElementById('chapters-container');
const filterPills = document.querySelectorAll('.filter-pill');
let visiblePhotos = [];

function renderChapters(filter = 'all') {
  if (!chaptersContainer) return;
  chaptersContainer.innerHTML = '';
  visiblePhotos = [];

  const filtered = filter === 'all' ? chapters : chapters.filter((c) => c.id === filter);

  filtered.forEach((chapter) => {
    const block = document.createElement('div');
    block.className = 'chapter-block';

    const heading = document.createElement('div');
    heading.className = 'chapter-heading';
    heading.innerHTML = `<h3>${chapter.title}</h3><div class="chapter-line"></div>`;
    block.appendChild(heading);

    const grid = document.createElement('div');
    grid.className = 'gallery-grid';

    chapter.photos.forEach((photo, idx) => {
      const globalIdx = visiblePhotos.length;
      visiblePhotos.push(photo);

      const card = document.createElement('figure');
      card.className = 'gallery-item';
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `Ver foto ${globalIdx + 1}: ${photo.caption}`);

      const img = document.createElement('img');
      img.src = photo.src;
      img.alt = photo.caption;
      img.loading = globalIdx < 6 ? 'eager' : 'lazy';
      card.appendChild(img);

      const cap = document.createElement('figcaption');
      cap.className = 'gallery-caption';
      cap.textContent = photo.caption;
      card.appendChild(cap);

      card.addEventListener('click', () => openLightbox(globalIdx));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(globalIdx);
        }
      });

      grid.appendChild(card);

      // Insert chapter quote nicely after the 3rd photo
      if (idx === 2 && chapter.quote) {
        const qCard = document.createElement('div');
        qCard.className = 'quote-card';
        qCard.innerHTML = `<p>${chapter.quote}</p><span>✦ Miguelangel &amp; Cielo ✦</span>`;
        grid.appendChild(qCard);
      }
    });

    block.appendChild(grid);
    chaptersContainer.appendChild(block);
  });
}

renderChapters('all');

filterPills.forEach((pill) => {
  pill.addEventListener('click', () => {
    filterPills.forEach((p) => p.classList.remove('active'));
    pill.classList.add('active');
    renderChapters(pill.dataset.filter);
  });
});

// Lightbox
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lb-img');
const lbCaption = document.getElementById('lb-caption');
const lbCounter = document.getElementById('lb-counter');
const lbClose = document.getElementById('lb-close');
const lbPrev = document.getElementById('lb-prev');
const lbNext = document.getElementById('lb-next');
const slideshowBtn = document.getElementById('slideshow-btn');

let currentPhotoIndex = 0;
let slideshowTimer = null;

function showPhoto(index) {
  if (visiblePhotos.length === 0) return;
  currentPhotoIndex = (index + visiblePhotos.length) % visiblePhotos.length;
  const item = visiblePhotos[currentPhotoIndex];
  lbImg.src = item.src;
  lbImg.alt = item.caption || '';
  lbCaption.textContent = item.caption || '';
  lbCounter.textContent = `${currentPhotoIndex + 1} / ${visiblePhotos.length}`;
}

function openLightbox(index, autoPlay = false) {
  if (visiblePhotos.length === 0) return;
  showPhoto(index);
  lightbox.classList.add('open');
  document.body.classList.add('locked');
  if (autoPlay) {
    stopSlideshow();
    slideshowTimer = setInterval(() => showPhoto(currentPhotoIndex + 1), 3600);
  }
}

function stopSlideshow() {
  if (slideshowTimer) {
    clearInterval(slideshowTimer);
    slideshowTimer = null;
  }
}

function closeLightbox() {
  stopSlideshow();
  lightbox.classList.remove('open');
  document.body.classList.remove('locked');
}

lbClose.addEventListener('click', closeLightbox);
lbPrev.addEventListener('click', () => { stopSlideshow(); showPhoto(currentPhotoIndex - 1); });
lbNext.addEventListener('click', () => { stopSlideshow(); showPhoto(currentPhotoIndex + 1); });
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});
if (slideshowBtn) {
  slideshowBtn.addEventListener('click', () => openLightbox(0, true));
}

document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') { stopSlideshow(); showPhoto(currentPhotoIndex - 1); }
  if (e.key === 'ArrowRight') { stopSlideshow(); showPhoto(currentPhotoIndex + 1); }
});

let touchStartX = 0;
lightbox.addEventListener('touchstart', (e) => {
  touchStartX = e.changedTouches[0].screenX;
}, { passive: true });
lightbox.addEventListener('touchend', (e) => {
  const dx = e.changedTouches[0].screenX - touchStartX;
  if (Math.abs(dx) > 45) {
    stopSlideshow();
    showPhoto(currentPhotoIndex + (dx < 0 ? 1 : -1));
  }
}, { passive: true });

// ==================== STARRY NIGHT SKY CANVAS ====================
const canvas = document.getElementById('star-canvas');
if (canvas) {
  const ctx = canvas.getContext('2d');
  let w, h, stars = [], shooting = null;

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    const count = Math.min(130, Math.floor((w * h) / 11000));
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.6 + Math.random() * 1.5,
      base: 0.25 + Math.random() * 0.6,
      phase: Math.random() * Math.PI * 2,
      speed: 0.008 + Math.random() * 0.02,
      warm: Math.random() > 0.65
    }));
  }

  function spawnShootingStar() {
    shooting = {
      x: Math.random() * w * 0.8 + w * 0.1,
      y: Math.random() * h * 0.35,
      vx: -7 - Math.random() * 4,
      vy: 3.5 + Math.random() * 2.5,
      life: 0,
      maxLife: 42
    };
  }

  let tick = 0;
  function animate() {
    ctx.clearRect(0, 0, w, h);
    tick++;

    stars.forEach((s) => {
      s.phase += s.speed;
      const alpha = Math.max(0.1, s.base + Math.sin(s.phase) * 0.35);
      ctx.fillStyle = s.warm
        ? `rgba(247, 223, 178, ${alpha})`
        : `rgba(255, 248, 245, ${alpha})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    });

    if (!shooting && tick % 260 === 0) {
      spawnShootingStar();
    }

    if (shooting) {
      shooting.x += shooting.vx;
      shooting.y += shooting.vy;
      shooting.life++;
      const progress = 1 - shooting.life / shooting.maxLife;
      const grad = ctx.createLinearGradient(
        shooting.x, shooting.y,
        shooting.x - shooting.vx * 8, shooting.y - shooting.vy * 8
      );
      grad.addColorStop(0, `rgba(247, 223, 178, ${progress})`);
      grad.addColorStop(1, 'rgba(247, 223, 178, 0)');
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(shooting.x, shooting.y);
      ctx.lineTo(shooting.x - shooting.vx * 8, shooting.y - shooting.vy * 8);
      ctx.stroke();

      if (shooting.life >= shooting.maxLife) shooting = null;
    }

    requestAnimationFrame(animate);
  }

  resize();
  animate();
  window.addEventListener('resize', resize);
}
