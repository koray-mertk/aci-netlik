'use strict';

/* ============================================================
   ACI NETLİK — app.js
   ============================================================ */

// ── State ──────────────────────────────────────────────────
const state = {
  current: 0,
  total: 6,
  animating: false,
  mobileNavOpen: false
};

// ── DOM References ─────────────────────────────────────────
const sections      = document.querySelectorAll('.section');
const progressDots  = document.querySelectorAll('.progress-dot');
const navLinks      = document.querySelectorAll('.nav-links a');
const mobileLinks   = document.querySelectorAll('#mobile-nav a');
const cursorDot     = document.getElementById('cursor-dot');
const cursorRing    = document.getElementById('cursor-ring');
const introOverlay  = document.getElementById('intro-overlay');
const modalOverlay  = document.getElementById('modal-overlay');
const hamburger     = document.getElementById('hamburger-btn');
const mobileNav     = document.getElementById('mobile-nav');

// ── Utils ───────────────────────────────────────────────────
const clamp = (v, min, max) => Math.min(Math.max(v, min), max);

// ── Intro Overlay ───────────────────────────────────────────
setTimeout(() => {
  introOverlay.classList.add('hide');
  setTimeout(() => introOverlay.remove(), 900);
}, 2000);

// ── Custom Cursor ───────────────────────────────────────────
let cx = window.innerWidth / 2, cy = window.innerHeight / 2;
let rx = cx, ry = cy;

document.addEventListener('mousemove', e => {
  cx = e.clientX; cy = e.clientY;
  cursorDot.style.left  = cx + 'px';
  cursorDot.style.top   = cy + 'px';
});

(function animCursor() {
  rx += (cx - rx) * 0.14;
  ry += (cy - ry) * 0.14;
  cursorRing.style.left = rx + 'px';
  cursorRing.style.top  = ry + 'px';
  requestAnimationFrame(animCursor);
})();

// ── Section Navigation ──────────────────────────────────────
function goTo(idx, dir) {
  if (state.animating) return;
  if (idx < 0 || idx >= state.total) return;
  if (idx === state.current) return;

  state.animating = true;
  const prev = state.current;
  state.current = idx;

  // exit previous
  sections[prev].classList.remove('active');
  sections[prev].classList.add(dir === 1 ? 'exit-up' : 'exit-down');

  // enter next
  sections[idx].classList.add('active');
  sections[idx].classList.remove('exit-up', 'exit-down');

  setTimeout(() => {
    sections[prev].classList.remove('exit-up', 'exit-down');
    state.animating = false;
  }, 850);

  updateUI();
}

function updateUI() {
  const i = state.current;
  progressDots.forEach((d, k) => d.classList.toggle('active', k === i));
  navLinks.forEach((a, k) => a.classList.toggle('active', k === i));
  mobileLinks.forEach((a, k) => a.classList.toggle('active', k === i));
}

// Activate initial section
sections[0].classList.add('active');
updateUI();

// ── Scroll (Wheel) ──────────────────────────────────────────
let lastWheel = 0;
window.addEventListener('wheel', e => {
  const now = Date.now();
  if (now - lastWheel < 900) return;
  lastWheel = now;
  e.preventDefault();
  const dir = e.deltaY > 0 ? 1 : -1;
  goTo(state.current + dir, dir);
}, { passive: false });

// ── Touch ────────────────────────────────────────────────────
let touchY = 0;
window.addEventListener('touchstart', e => { touchY = e.touches[0].clientY; }, { passive: true });
window.addEventListener('touchend', e => {
  const dy = touchY - e.changedTouches[0].clientY;
  if (Math.abs(dy) < 50) return;
  const dir = dy > 0 ? 1 : -1;
  goTo(state.current + dir, dir);
}, { passive: true });

// ── Keyboard ─────────────────────────────────────────────────
document.addEventListener('keydown', e => {
  if (modalOverlay.classList.contains('open')) return;
  if (e.key === 'ArrowDown' || e.key === 'PageDown') goTo(state.current + 1, 1);
  if (e.key === 'ArrowUp'   || e.key === 'PageUp')   goTo(state.current - 1, -1);
});

// ── Navbar Links ─────────────────────────────────────────────
navLinks.forEach((a, k) => {
  a.addEventListener('click', e => { e.preventDefault(); goTo(k, k > state.current ? 1 : -1); });
});
mobileLinks.forEach((a, k) => {
  a.addEventListener('click', e => {
    e.preventDefault();
    closeMobileNav();
    goTo(k, k > state.current ? 1 : -1);
  });
});

// ── Progress Dots ─────────────────────────────────────────────
progressDots.forEach((d, k) => {
  d.addEventListener('click', () => goTo(k, k > state.current ? 1 : -1));
});

// ── Hamburger ─────────────────────────────────────────────────
hamburger.addEventListener('click', () => {
  state.mobileNavOpen ? closeMobileNav() : openMobileNav();
});
function openMobileNav()  { state.mobileNavOpen = true;  mobileNav.classList.add('open'); }
function closeMobileNav() { state.mobileNavOpen = false; mobileNav.classList.remove('open'); }

// ── Canvas: Particle Network ───────────────────────────────────
(function initCanvas() {
  const canvas = document.getElementById('bg-canvas');
  const ctx = canvas.getContext('2d');
  let W, H, particles;
  const N = 100;
  const LINK_DIST = 110;
  const GOLD = { r: 201, g: 168, b: 76 };

  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }

  function mkParticle() {
    return {
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 2 + 1,
      a: Math.random() * 0.5 + 0.2
    };
  }

  function init() {
    resize();
    particles = Array.from({ length: N }, mkParticle);
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);

    for (let i = 0; i < N; i++) {
      const p = particles[i];
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = W;
      if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H;
      if (p.y > H) p.y = 0;

      // dot
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${GOLD.r},${GOLD.g},${GOLD.b},${p.a})`;
      ctx.fill();

      // links
      for (let j = i + 1; j < N; j++) {
        const q = particles[j];
        const dx = p.x - q.x, dy = p.y - q.y;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < LINK_DIST) {
          const alpha = (1 - d / LINK_DIST) * 0.18;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(${GOLD.r},${GOLD.g},${GOLD.b},${alpha})`;
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', () => { resize(); });
  init();
  draw();
})();

// ── Hero Tilt ──────────────────────────────────────────────────
const heroContent = document.querySelector('.hero-content');
if (heroContent) {
  document.getElementById('s-intro').addEventListener('mousemove', e => {
    const rect = heroContent.getBoundingClientRect();
    const mx = (e.clientX - rect.left - rect.width / 2) / rect.width;
    const my = (e.clientY - rect.top - rect.height / 2) / rect.height;
    heroContent.style.transform =
      `perspective(800px) rotateY(${mx * 6}deg) rotateX(${-my * 6}deg)`;
  });
  document.getElementById('s-intro').addEventListener('mouseleave', () => {
    heroContent.style.transform = 'perspective(800px) rotateY(0deg) rotateX(0deg)';
  });
}

// ── MODAL SYSTEM ───────────────────────────────────────────────
const modalBox = modalOverlay.querySelector('.modal-box');

function openModal(html) {
  modalBox.innerHTML = html;
  modalOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  modalBox.querySelector('.modal-close')?.addEventListener('click', closeModal);
}
function closeModal() {
  modalOverlay.classList.remove('open');
  document.body.style.overflow = '';
}
modalOverlay.addEventListener('click', e => { if (e.target === modalOverlay) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// ── ARTICLES ───────────────────────────────────────────────────
(function initArticles() {
  const grid    = document.getElementById('articles-grid');
  const filters = document.querySelectorAll('#s-articles .filter-btn');
  let active = 'TÜMÜ';

  function render(cat) {
    const list = cat === 'TÜMÜ' ? ARTICLES : ARTICLES.filter(a => a.category === cat);
    grid.innerHTML = list.map(a => `
      <div class="article-card clickable" data-id="${a.id}">
        <div class="article-tag">${a.category}</div>
        <div class="article-title">${a.title}</div>
        <div class="article-summary">${a.summary}</div>
        <span class="article-arrow">→</span>
      </div>
    `).join('');

    grid.querySelectorAll('.article-card').forEach(card => {
      card.addEventListener('click', () => {
        const art = ARTICLES.find(a => a.id === +card.dataset.id);
        if (!art) return;
        openModal(`
          <button class="modal-close">✕</button>
          <div class="modal-tag">${art.category}</div>
          <h2 class="modal-title">${art.title}</h2>
          <div class="modal-divider"></div>
          <div class="modal-body">${art.content}</div>
        `);
      });
    });
  }

  filters.forEach(btn => {
    btn.addEventListener('click', () => {
      filters.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      active = btn.dataset.filter;
      render(active);
    });
  });

  render(active);
})();

// ── AUTHORS ────────────────────────────────────────────────────
(function initAuthors() {
  const grid      = document.getElementById('authors-grid');
  const countEl   = document.getElementById('authors-count');
  const searchEl  = document.getElementById('author-search');
  const alphaEl   = document.querySelectorAll('.alpha-btn');
  const typeEl    = document.getElementById('author-type-filter');

  let query = '', letter = 'ALL', type = '';

  function filtered() {
    return AUTHORS.filter(a => {
      const matchQ = !query || a.name.toLowerCase().includes(query.toLowerCase());
      const matchL = letter === 'ALL' || a.name.toUpperCase().startsWith(letter);
      const matchT = !type || a.type.includes(type);
      return matchQ && matchL && matchT;
    });
  }

  function render() {
    const list = filtered();
    countEl.textContent = `${list.length} yazar`;
    grid.innerHTML = list.map(a => `
      <div class="author-card clickable" data-id="${a.id}">
        <div class="author-name">${a.name}</div>
        <div class="author-meta">${a.born < 0 ? 'MÖ ' + Math.abs(a.born) : a.born} — ${a.died ? a.died : 'günümüz'}</div>
        <div class="author-type">${a.type}</div>
      </div>
    `).join('');

    grid.querySelectorAll('.author-card').forEach(card => {
      card.addEventListener('click', () => {
        const au = AUTHORS.find(a => a.id === +card.dataset.id);
        if (!au) return;
        const dates = `${au.born < 0 ? 'MÖ ' + Math.abs(au.born) : au.born}–${au.died || 'günümüz'}`;
        openModal(`
          <button class="modal-close">✕</button>
          <div class="modal-tag">${au.nationality} · ${au.type}</div>
          <h2 class="modal-title">${au.name}</h2>
          <div class="modal-divider"></div>
          <p class="modal-body" style="color:rgba(240,237,230,0.4);font-size:0.78rem;font-family:var(--sans);letter-spacing:0.1em;margin-bottom:1rem;">${dates}</p>
          <blockquote class="modal-quote">"${au.quote}"</blockquote>
          <div class="modal-body"><p>${au.bio}</p></div>
          <div class="modal-works">
            <div class="modal-works-title">Başlıca Eserler</div>
            <ul>${au.works.map(w => `<li>${w}</li>`).join('')}</ul>
          </div>
        `);
      });
    });
  }

  searchEl.addEventListener('input', e => { query = e.target.value; render(); });

  alphaEl.forEach(btn => {
    btn.addEventListener('click', () => {
      alphaEl.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      letter = btn.dataset.letter;
      render();
    });
  });

  typeEl.addEventListener('change', e => { type = e.target.value; render(); });

  render();
})();

// ── Manifesto Modal ────────────────────────────────────────────
document.getElementById('btn-manifesto')?.addEventListener('click', () => {
  openModal(`
    <button class="modal-close">✕</button>
    <div class="modal-tag">Manifesto</div>
    <h2 class="modal-title">Gerçek Acı Verir.<br>Ve Bu Yeterlidir.</h2>
    <div class="modal-divider"></div>
    <div class="modal-body">
      <p>Acı Netlik bir platform değil, bir tutum. Teselli etmiyoruz. Uyutmuyoruz. Rahatlatmıyoruz.</p>
      <p>Çünkü rahatlık, çoğunlukla düşüncenin önüne geçen bir uyuşturucudur. İnsanlar acıyı çözülmesi gereken bir sorun olarak görüyor; oysa acı, düşüncenin kendisidir.</p>
      <p>Schopenhauer acıyı hayatın özü olarak gördü. Camus anlamsızlıkla yüzleşmeyi seçti. Nietzsche, güçle değil dürüstlükle ilgilendi. Kafka sistemi sırıttı. Bunlar bize teselli sunmadı — bize gerçeği sundu.</p>
      <p>Bu platform buradan besleniliyor: gerçekle yüzleşmek, düşünceyi kesmemek, uzlaşmacı kapanışlardan kaçınmak.</p>
      <blockquote class="modal-quote">"Rahatlatmıyorum — düşündürüyorum."</blockquote>
      <p>Bu cümle bir slogan değil; bir sözleşme. Okuyucuyla. Ve okuyucunun kendisiyle.</p>
    </div>
  `);
});
