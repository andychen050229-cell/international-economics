/**
 * 國際經濟學 - Interactive Learning Website
 * Data-driven SPA with dynamic content loading
 */

// ===== Registry: slides register themselves here =====
window.SlideRegistry = window.SlideRegistry || {};

function registerSlide(id, data) {
  window.SlideRegistry[id] = data;
}

// ===== Navigation Config =====
const NAV_CONFIG = [
  { id: 'slide1', label: 'Slides 1', icon: '1', desc: '國際收支帳' },
  { id: 'slide2', label: 'Slides 2', icon: '2', desc: '經常帳可持續性' },
  { id: 'slide3', label: 'Slides 3', icon: '3', desc: '經常帳決定理論' },
  { id: 'slide4', label: 'Slides 4', icon: '4', desc: 'ToT・利率・關稅' },
  { id: 'slide5', label: 'Slides 5', icon: '5', desc: '生產經濟模型' },
  { id: 'slide6', label: 'Slides 6', icon: '6', desc: '不確定性與預防性儲蓄' },
  { id: 'slide7', label: 'Slides 7', icon: '7', desc: '大型開放經濟' },
  { id: 'exercise', label: 'Exercise', icon: 'Ex', desc: 'Chapters 4~5 練習' },
];

// ===== State =====
let currentSlide = null;

// ===== DOM Refs =====
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

// ===== Init =====
document.addEventListener('DOMContentLoaded', () => {
  buildNav();
  buildChapterGrid();
  setupMobileMenu();
  setupScrollProgress();
  handleHashChange();
  window.addEventListener('hashchange', handleHashChange);
});

// ===== Build sidebar navigation =====
function buildNav() {
  const navList = $('#navList');
  navList.innerHTML = NAV_CONFIG.map(item => `
    <li>
      <a href="#${item.id}" data-id="${item.id}">
        <span class="nav-icon">${item.icon}</span>
        <span>${item.label}</span>
      </a>
    </li>
  `).join('');
}

// ===== Build welcome page chapter grid =====
function buildChapterGrid() {
  const grid = $('#chapterGrid');
  grid.innerHTML = NAV_CONFIG.map(item => `
    <a class="chapter-card" href="#${item.id}">
      <div class="card-number">${item.label}</div>
      <div class="card-title">${item.desc}</div>
    </a>
  `).join('');
}

// ===== Hash-based routing =====
function handleHashChange() {
  const hash = location.hash.slice(1);
  if (hash && NAV_CONFIG.some(n => n.id === hash)) {
    loadSlide(hash);
  } else {
    showWelcome();
  }
}

function showWelcome() {
  $('#welcomePage').style.display = '';
  $('#articleContent').style.display = 'none';
  $$('.nav-list a').forEach(a => a.classList.remove('active'));
  currentSlide = null;
  location.hash = '';
  window.scrollTo(0, 0);
}

// ===== Load and render a slide =====
async function loadSlide(id) {
  currentSlide = id;

  // Update nav
  $$('.nav-list a').forEach(a => {
    a.classList.toggle('active', a.dataset.id === id);
  });

  // Show article, hide welcome
  $('#welcomePage').style.display = 'none';
  const article = $('#articleContent');
  article.style.display = '';

  // Set header
  const config = NAV_CONFIG.find(n => n.id === id);
  $('#articleTitle').textContent = `${config.label} — ${config.desc}`;
  $('#articleBreadcrumb').textContent = config.label;

  // Set prev/next
  const idx = NAV_CONFIG.findIndex(n => n.id === id);
  const prev = $('#navPrev');
  const next = $('#navNext');
  if (idx > 0) {
    prev.href = `#${NAV_CONFIG[idx - 1].id}`;
    prev.textContent = `← ${NAV_CONFIG[idx - 1].label}`;
    prev.classList.remove('hidden');
  } else {
    prev.classList.add('hidden');
  }
  if (idx < NAV_CONFIG.length - 1) {
    next.href = `#${NAV_CONFIG[idx + 1].id}`;
    next.textContent = `${NAV_CONFIG[idx + 1].label} →`;
    next.classList.remove('hidden');
  } else {
    next.classList.add('hidden');
  }

  // Load content
  const body = $('#articleBody');

  // Check if content is already registered
  if (window.SlideRegistry[id]) {
    renderContent(body, window.SlideRegistry[id]);
  } else {
    // Try to load the script dynamically
    body.innerHTML = '<div class="loading">載入中</div>';
    try {
      await loadScript(`js/slides/${id}.js`);
      if (window.SlideRegistry[id]) {
        renderContent(body, window.SlideRegistry[id]);
      } else {
        body.innerHTML = '<div class="loading">此章節尚未建立內容，敬請期待更新。</div>';
      }
    } catch (e) {
      body.innerHTML = '<div class="loading">此章節尚未建立內容，敬請期待更新。</div>';
    }
  }

  // Scroll to top
  window.scrollTo(0, 0);

  // Close mobile sidebar
  closeMobileSidebar();
}

// ===== KaTeX options =====
const KATEX_OPTIONS = {
  delimiters: [
    { left: '$$', right: '$$', display: true },
    { left: '$', right: '$', display: false },
    { left: '\\(', right: '\\)', display: false },
    { left: '\\[', right: '\\]', display: true },
  ],
  throwOnError: false,
  trust: true,
};

// ===== Render content =====
function renderContent(container, data) {
  // data is raw HTML string
  container.innerHTML = data;

  // Lazy KaTeX rendering: only render math inside toggle sections when opened
  container.querySelectorAll('details.toggle-section').forEach(d => {
    d.open = false;
    let rendered = false;
    d.addEventListener('toggle', () => {
      if (d.open && !rendered) {
        rendered = true;
        renderMathInElement(d, KATEX_OPTIONS);
      }
    });
  });

  // Render math in any content outside of toggle sections
  Array.from(container.childNodes).forEach(node => {
    if (node.nodeType === 1 && !node.matches('details.toggle-section')) {
      renderMathInElement(node, KATEX_OPTIONS);
    }
  });
}

// ===== Dynamic script loading =====
function loadScript(src) {
  return new Promise((resolve, reject) => {
    // Check if already registered
    if (window.SlideRegistry[src.split('/').pop().replace('.js','')]) {
      resolve();
      return;
    }
    const script = document.createElement('script');
    script.src = src + '?v=' + Date.now();
    script.onload = resolve;
    script.onerror = reject;
    document.body.appendChild(script);
  });
}

// ===== Mobile menu =====
function setupMobileMenu() {
  const toggle = $('#sidebarToggle');
  const sidebar = $('#sidebar');
  const overlay = $('#sidebarOverlay');

  toggle.addEventListener('click', () => {
    sidebar.classList.toggle('open');
    overlay.classList.toggle('visible');
  });

  overlay.addEventListener('click', closeMobileSidebar);
}

function closeMobileSidebar() {
  $('#sidebar').classList.remove('open');
  $('#sidebarOverlay').classList.remove('visible');
}

// ===== Scroll progress =====
function setupScrollProgress() {
  const bar = $('#progressBar');
  window.addEventListener('scroll', () => {
    if (!currentSlide) {
      bar.style.transform = 'scaleX(0)';
      return;
    }
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0;
    bar.style.transform = `scaleX(${progress})`;
  });
}

// ===== Expose showWelcome globally for breadcrumb =====
window.showWelcome = showWelcome;
