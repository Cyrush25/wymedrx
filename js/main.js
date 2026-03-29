/* ═══════════════════════════════════════════════════════════
   WYMEDRX — main.js
   Navigation · Product rendering · Modal · Form · Filters
═══════════════════════════════════════════════════════════ */

/* ─── STATE ─── */
let currentPage   = 'home';
let currentFilter = 'ALL';

/* ─── PAGE NAVIGATION ─── */
function showPage(pageId) {
  if (currentPage === pageId) return;
  currentPage = pageId;

  /* Swap pages */
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById('page-' + pageId);
  if (target) target.classList.add('active');

  /* Update nav links */
  document.querySelectorAll('.nav-link').forEach(a => {
    a.classList.toggle('active', a.dataset.page === pageId);
  });

  /* Close mobile menu */
  document.getElementById('navLinks').classList.remove('open');
  document.getElementById('hamburger').classList.remove('open');

  /* Scroll to top */
  window.scrollTo({ top: 0, behavior: 'smooth' });

  /* Re-trigger observers */
  if (window._onPageChange) window._onPageChange();

  /* Page-specific init */
  if (pageId === 'products') initProductsPage();
  if (pageId === 'specialties') initSpecialtiesPage();
}

function toggleMenu() {
  const menu     = document.getElementById('navLinks');
  const burger   = document.getElementById('hamburger');
  const isOpen   = menu.classList.toggle('open');
  burger.classList.toggle('open', isOpen);
}


/* ─── PRODUCT CARD TEMPLATE ─── */
function renderProductCard(p) {
  const viewIcon  = `<svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6h8M6 3l3 3-3 3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const phIcon    = `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>`;
  const imgHtml   = p.img
    ? `<img class="pcard-img" src="${p.img}" alt="${p.name}" loading="lazy" onerror="this.parentElement.classList.add('img-error')">`
    : '';
  return `
    <div class="product-card" onclick="openModal('${p.id}')" role="button" tabindex="0" aria-label="View ${p.name}">
      <div class="pcard-header ${p.headerClass}">
        <div class="pcard-img-wrap">
          ${imgHtml}
          <div class="pcard-img-placeholder">
            ${phIcon}
            <span>Product Image</span>
          </div>
        </div>
        <div class="pcard-emoji">${p.emoji}</div>
        <span class="pcard-badge ${p.badgeClass}">${p.catLabel}</span>
      </div>
      <div class="pcard-body">
        <div class="pcard-form">${p.form}</div>
        <h3 class="pcard-name">${p.name}</h3>
        <p class="pcard-comp">${p.composition}</p>
        <div class="pcard-tags">
          ${p.tags.slice(0, 3).map(t => `<span class="pcard-tag">${t}</span>`).join('')}
        </div>
      </div>
      <div class="pcard-footer">
        <span class="pcard-view">View Details ${viewIcon}</span>
      </div>
    </div>
  `;
}

/* Mini card for range clusters */
function renderMiniCard(p) {
  const phIcon = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>`;
  const imgHtml = p.img
    ? `<img class="mini-card-img" src="${p.img}" alt="${p.name}" loading="lazy" onerror="this.parentElement.classList.add('img-error')">`
    : '';
  return `
    <div class="mini-card" onclick="openModal('${p.id}')" role="button" tabindex="0">
      <div class="mini-card-img-wrap">
        ${imgHtml}
        <div class="mini-card-img-placeholder">${phIcon}</div>
      </div>
      <div class="mini-card-emoji">${p.emoji}</div>
      <div class="mini-card-name">${p.name}</div>
      <div class="mini-card-drug">${p.composition}</div>
      <div class="mini-card-type">${p.indications ? p.indications.slice(0,2).join(' · ') : ''}</div>
    </div>
  `;
}

/* Specialty block item */
function renderSpecBlockItem(p) {
  const phIcon = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>`;
  const imgHtml = p.img
    ? `<img class="sbi-img" src="${p.img}" alt="${p.name}" loading="lazy" onerror="this.parentElement.classList.add('img-error')">`
    : '';
  return `
    <div class="spec-block-item" onclick="openModal('${p.id}')" role="button" tabindex="0">
      <div class="sbi-img-wrap">
        ${imgHtml}
        <div class="sbi-img-placeholder">${phIcon}</div>
      </div>
      <div class="sbi-emoji">${p.emoji}</div>
      <div class="sbi-name">${p.name}</div>
      <div class="sbi-drug">${p.form}</div>
      <div class="sbi-drug" style="margin-top:4px;font-size:0.72rem;color:#a0a8c8">${p.composition.substring(0, 60)}${p.composition.length > 60 ? '…' : ''}</div>
    </div>
  `;
}


/* ─── HOME PAGE: FEATURED GRID ─── */
function renderFeatured() {
  const grid = document.getElementById('featuredGrid');
  if (!grid) return;
  grid.innerHTML = window.FEATURED_IDS
    .map(id => window.getProduct(id))
    .filter(Boolean)
    .map(renderProductCard)
    .join('');
}


/* ─── PRODUCTS PAGE ─── */
function initProductsPage() {
  /* Pandofine mini-grid */
  const pGrid = document.getElementById('pandofineGrid');
  if (pGrid) pGrid.innerHTML = window.getByRange('pandofine').map(renderMiniCard).join('');

  /* EveElite mini-grid */
  const eGrid = document.getElementById('eveEliteGrid');
  if (eGrid) eGrid.innerHTML = window.getByRange('eveelite').map(renderMiniCard).join('');

  /* WyVita full cards */
  const wGrid = document.getElementById('wyvitaGrid');
  if (wGrid) wGrid.innerHTML = window.getByRange('wyvita').map(renderProductCard).join('');

  /* Other products */
  const oGrid = document.getElementById('otherGrid');
  if (oGrid) oGrid.innerHTML = window.getByRange('other').map(renderProductCard).join('');

  /* Show default (all) mode */
  showAllSections();
  updateFilterCount('ALL');
}

function showAllSections() {
  ['clusterPandofine', 'clusterEveElite', 'clusterWyvita', 'otherSection'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.style.display = '';
  });
  const filtered = document.getElementById('filteredGrid');
  if (filtered) filtered.style.display = 'none';
}

function showFilteredSection(products) {
  ['clusterPandofine', 'clusterEveElite', 'clusterWyvita', 'otherSection'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.style.display = 'none';
  });
  const filtered = document.getElementById('filteredGrid');
  if (filtered) {
    filtered.style.display = '';
    filtered.innerHTML = products.length
      ? products.map(renderProductCard).join('')
      : '<p style="color:var(--muted);padding:2rem;grid-column:1/-1;text-align:center">No products in this filter.</p>';
  }
}

function filterProducts(filter) {
  currentFilter = filter;
  if (filter === 'ALL') {
    showAllSections();
  } else {
    const catMap = { PED: 'PED', GYN: 'GYN', GP: 'GP' };
    const prods = window.PRODUCTS.filter(p => p.category === catMap[filter]);
    showFilteredSection(prods);
  }
  updateFilterCount(filter);
}

function setFilterTab(el) {
  document.querySelectorAll('.filter-tab').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
}

function updateFilterCount(filter) {
  const el = document.getElementById('filterCount');
  if (!el) return;
  const count = filter === 'ALL'
    ? window.PRODUCTS.length
    : window.PRODUCTS.filter(p => p.category === filter).length;
  el.textContent = count + ' product' + (count !== 1 ? 's' : '');
}


/* ─── SPECIALTIES PAGE ─── */
function initSpecialtiesPage() {
  const map = { PED: 'pedGrid', GYN: 'gynGrid', GP: 'gpGrid' };
  Object.entries(map).forEach(([cat, id]) => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = window.getByCategory(cat).map(renderSpecBlockItem).join('');
  });
}


/* ─── MODAL ─── */
function openModal(productId) {
  const p = window.getProduct(productId);
  if (!p) return;

  const bgMap = {
    PED: 'linear-gradient(135deg, #eef6ff, #cce5ff)',
    GYN: 'linear-gradient(135deg, #fdf0f5, #fcd8e7)',
    GP:  'linear-gradient(135deg, #edfaf5, #c8f0e2)'
  };

  let nutrientsHtml = '';
  if (p.nutrients) {
    const cols = [
      p.nutrients.vitamins ? { title: 'Vitamins', items: p.nutrients.vitamins } : null,
      p.nutrients.minerals ? { title: 'Minerals', items: p.nutrients.minerals } : null,
      p.nutrients.amino    ? { title: 'Amino Acids', items: p.nutrients.amino } : null,
      p.nutrients.others   ? { title: 'Also Contains', items: p.nutrients.others } : null,
    ].filter(Boolean);

    nutrientsHtml = `
      <div class="modal-col modal-nutrients">
        <div class="modal-col-title">Nutrient Profile</div>
        <div class="nutrient-cols">
          ${cols.map(c => `
            <div>
              <div class="ncol-title">${c.title}</div>
              <ul class="ncol-list">
                ${c.items.map(v => `<li>${v}</li>`).join('')}
              </ul>
            </div>
          `).join('')}
        </div>
      </div>`;
  }

  const phIcon = `<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" style="opacity:0.35"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>`;
  const modalImgHtml = p.img
    ? `<img class="modal-product-img" src="${p.img}" alt="${p.name}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">`
    : '';

  document.getElementById('modalContent').innerHTML = `
    <div class="modal-head">
      <div class="modal-icon" style="background:${bgMap[p.category] || '#f0f4ff'}">
        ${modalImgHtml}
        <div class="modal-icon-fallback" style="${p.img ? 'display:none' : ''}">${p.emoji}</div>
      </div>
      <div style="flex:1">
        <div class="modal-eyebrow">${p.catLabel} · ${p.form}</div>
        <h2 class="modal-title" id="modalTitle">${p.name}</h2>
        <p class="modal-comp">${p.composition}</p>
        <div class="modal-tags">
          ${p.tags.map(t => `<span class="modal-tag">${t}</span>`).join('')}
        </div>
      </div>
    </div>
    <div class="modal-body">
      <p class="modal-intro">${p.desc}</p>
      <div class="modal-cols">
        <div class="modal-col">
          <div class="modal-col-title">Key Highlights</div>
          <ul class="modal-list">
            ${p.highlights.map(h => `<li>${h}</li>`).join('')}
          </ul>
        </div>
        <div class="modal-col">
          <div class="modal-col-title">Indications</div>
          <ul class="modal-list">
            ${p.indications.map(i => `<li>${i}</li>`).join('')}
          </ul>
        </div>
        ${nutrientsHtml}
      </div>
      <div class="modal-callout">
        <p><strong>Assured Quality from the house of WyMedRx™</strong> — manufactured in WHO, GMP, FDA & FSSAI certified plants. Pure, pharma-grade, stabilized, separately coated ingredients ensuring intact potency throughout 18 months of shelf life.</p>
      </div>
    </div>
  `;

  const overlay = document.getElementById('modalOverlay');
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const overlay = document.getElementById('modalOverlay');
  overlay.classList.add('closing');
  setTimeout(() => {
    overlay.classList.remove('open', 'closing');
    document.body.style.overflow = '';
  }, 220);
}

/* Close on overlay click */
document.getElementById('modalOverlay').addEventListener('click', function(e) {
  if (e.target === this) closeModal();
});

/* Close on Escape */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && document.getElementById('modalOverlay').classList.contains('open')) {
    closeModal();
  }
});

/* Keyboard support for cards */
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target.getAttribute('onclick')) {
    e.target.click();
  }
});


/* ─── FORM SUBMIT ─── */
function submitForm(e) {
  e.preventDefault();
  const form = e.target;
  const btn  = form.querySelector('button[type=submit]');
  const orig = btn.innerHTML;

  btn.innerHTML = '<span>Sending…</span>';
  btn.disabled  = true;

  setTimeout(() => {
    btn.innerHTML = '<span>✓ Message Sent!</span>';
    btn.style.background = 'var(--green)';
    showToast('✓ Message received! Our team will reach out to you soon.');
    setTimeout(() => {
      btn.innerHTML = orig;
      btn.disabled  = false;
      btn.style.background = '';
      form.reset();
    }, 3000);
  }, 1200);
}


/* ─── TOAST ─── */
function showToast(message, duration = 4000) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), duration);
}


/* ─── INIT ─── */
document.addEventListener('DOMContentLoaded', () => {
  renderFeatured();
  initProductsPage();
  initSpecialtiesPage();
});