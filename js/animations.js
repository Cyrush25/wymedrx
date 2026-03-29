/* ═══════════════════════════════════════════════════════════
   WYMEDRX — animations.js
   Canvas particles · Custom cursor · Scroll reveals · Counters
═══════════════════════════════════════════════════════════ */

/* ─── CANVAS PARTICLE SYSTEM ─── */
(function initCanvas() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, particles, animId;

  function resize() {
    W = canvas.width  = canvas.parentElement.offsetWidth;
    H = canvas.height = canvas.parentElement.offsetHeight;
  }

  class Particle {
    constructor() { this.reset(true); }
    reset(init) {
      this.x  = Math.random() * W;
      this.y  = init ? Math.random() * H : H + 10;
      this.r  = Math.random() * 2 + 0.5;
      this.vx = (Math.random() - 0.5) * 0.35;
      this.vy = -(Math.random() * 0.6 + 0.2);
      this.alpha = Math.random() * 0.5 + 0.1;
      this.decay = Math.random() * 0.0015 + 0.0005;
      this.color = Math.random() > 0.5 ? '10,189,227' : '255,255,255';
    }
    update() {
      this.x += this.vx; this.y += this.vy;
      this.alpha -= this.decay;
      if (this.alpha <= 0 || this.y < -10) this.reset(false);
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.color},${this.alpha})`;
      ctx.fill();
    }
  }

  /* DNA helix points */
  class HelixPoint {
    constructor(i) {
      this.i = i;
      this.t = i * 0.28;
      this.speed = 0.004;
    }
    update() { this.t += this.speed; }
    getPos(offsetY, phase) {
      const amplitude = 60;
      const period    = 180;
      const cx = W * 0.78;
      const cy = H * 0.5 + offsetY;
      return {
        x: cx + Math.sin(this.t + phase) * amplitude,
        y: cy + (this.t * period * 0.15) % (H * 0.9) - H * 0.45
      };
    }
  }

  let helixPoints = [];
  function init() {
    particles = Array.from({ length: 90 }, () => new Particle());
    helixPoints = Array.from({ length: 24 }, (_, i) => new HelixPoint(i));
  }

  function drawHelix() {
    if (W < 900) return; // hide on mobile
    const pts1 = helixPoints.map(h => h.getPos(0, 0));
    const pts2 = helixPoints.map(h => h.getPos(0, Math.PI));

    /* Draw strand lines */
    [pts1, pts2].forEach((pts, si) => {
      ctx.beginPath();
      pts.forEach((p, i) => i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y));
      ctx.strokeStyle = `rgba(10,189,227,${si === 0 ? 0.12 : 0.07})`;
      ctx.lineWidth = 1.5;
      ctx.stroke();
    });

    /* Draw cross-rungs */
    helixPoints.forEach((h, i) => {
      if (i % 3 !== 0) return;
      const p1 = pts1[i], p2 = pts2[i];
      if (!p1 || !p2) return;
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y);
      ctx.strokeStyle = 'rgba(10,189,227,0.06)';
      ctx.lineWidth = 0.8;
      ctx.stroke();

      /* Dots */
      [p1, p2].forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(10,189,227,0.22)';
        ctx.fill();
      });
    });
  }

  function loop() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    helixPoints.forEach(h => h.update());
    drawHelix();
    animId = requestAnimationFrame(loop);
  }

  resize(); init(); loop();
  window.addEventListener('resize', () => { resize(); cancelAnimationFrame(animId); loop(); });
})();


/* ─── CUSTOM CURSOR ─── */
(function initCursor() {
  const dot  = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if (!dot || !ring) return;
  if (window.matchMedia('(hover:none)').matches) return;

  let mx = 0, my = 0, rx = 0, ry = 0;
  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

  function lerp(a, b, t) { return a + (b - a) * t; }
  function tick() {
    dot.style.left  = mx + 'px';
    dot.style.top   = my + 'px';
    rx = lerp(rx, mx, 0.14);
    ry = lerp(ry, my, 0.14);
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(tick);
  }
  tick();

  const hoverEls = 'a, button, .product-card, .spec-card, .mini-card, .spec-block-item, .why-card, .value-card';
  document.addEventListener('mouseover', e => {
    if (e.target.closest(hoverEls)) ring.classList.add('hovered');
  });
  document.addEventListener('mouseout', e => {
    if (e.target.closest(hoverEls)) ring.classList.remove('hovered');
  });
  document.addEventListener('mousedown', () => { dot.style.transform = 'translate(-50%,-50%) scale(1.8)'; });
  document.addEventListener('mouseup',   () => { dot.style.transform = 'translate(-50%,-50%) scale(1)'; });
})();


/* ─── INTERSECTION OBSERVER — SCROLL REVEALS ─── */
(function initReveal() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

  function attachObserver() {
    document.querySelectorAll('[data-reveal], [data-stagger]').forEach(el => {
      if (!el.classList.contains('revealed')) io.observe(el);
    });
    /* Hero word reveal */
    document.querySelectorAll('.reveal-word').forEach(el => {
      el.classList.add('play');
    });
  }

  attachObserver();
  window._attachReveal = attachObserver; // expose for page changes
})();


/* ─── ANIMATED COUNTER ─── */
(function initCounters() {
  function animateCounter(el) {
    if (el.dataset.animated) return;
    el.dataset.animated = '1';
    const target = parseInt(el.dataset.target || el.textContent, 10);
    if (isNaN(target)) return;
    let start = 0;
    const duration = 1800;
    const startTime = performance.now();
    function update(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      const val = Math.floor(eased * target);
      el.textContent = val;
      if (progress < 1) requestAnimationFrame(update);
      else el.textContent = target;
    }
    requestAnimationFrame(update);
  }

  const counterIO = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.counter').forEach(animateCounter);
      }
    });
  }, { threshold: 0.4 });

  function attachCounters() {
    document.querySelectorAll('.numbers-section, .hero-stats').forEach(el => {
      counterIO.observe(el);
    });
    /* Also hero stat on load */
    const hero = document.querySelector('.hero-stats');
    if (hero) {
      setTimeout(() => hero.querySelectorAll('.counter').forEach(animateCounter), 800);
    }
  }

  attachCounters();
  window._attachCounters = attachCounters;
})();


/* ─── NAV SCROLL PROGRESS + STICKY STATE ─── */
(function initNavScroll() {
  const nav  = document.getElementById('mainNav');
  const bar  = document.getElementById('navProgress');
  let lastY  = 0;

  window.addEventListener('scroll', () => {
    const scrolled  = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct       = docHeight > 0 ? (scrolled / docHeight * 100) : 0;

    if (bar) bar.style.width = pct + '%';

    /* Shrink nav on scroll down */
    if (scrolled > 60) {
      nav.style.background = 'rgba(11,35,84,0.98)';
    } else {
      nav.style.background = 'rgba(11,35,84,0.96)';
    }

    lastY = scrolled;
  }, { passive: true });
})();


/* ─── HERO PARALLAX (light) ─── */
(function initParallax() {
  const hero = document.getElementById('heroSection');
  if (!hero) return;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    const content = hero.querySelector('.hero-content');
    if (content && y < hero.offsetHeight) {
      content.style.transform = `translateY(${y * 0.18}px)`;
      content.style.opacity   = 1 - (y / (hero.offsetHeight * 0.7));
    }
  }, { passive: true });
})();


/* ─── PAGE TRANSITION EFFECT ─── */
window._pageTransition = function(callback) {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.18s ease';
  setTimeout(() => {
    callback();
    document.body.style.opacity = '1';
    setTimeout(() => {
      document.body.style.transition = '';
    }, 200);
  }, 180);
};


/* ─── RE-RUN OBSERVERS ON PAGE CHANGE ─── */
window._onPageChange = function() {
  setTimeout(() => {
    if (window._attachReveal) window._attachReveal();
    if (window._attachCounters) window._attachCounters();
  }, 100);
};
