/* ====== SPA: mostrar/ocultar secciones y resaltar menú ====== */
const navButtons = document.querySelectorAll('.nav-btn');
const pages = document.querySelectorAll('.page');
const menuToggle = document.getElementById('menu-toggle');
const navList = document.getElementById('navList');
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

// Mostrar solo la sección indicada
function showSection(sectionId) {
  pages.forEach(p => {
    if (p.id === sectionId) p.classList.add('visible');
    else p.classList.remove('visible');
  });

  // actualizar menú activo
  navButtons.forEach(btn => {
    if (btn.dataset.section === sectionId) btn.classList.add('active');
    else btn.classList.remove('active');
  });

  // cerrar menú móvil si está abierto
  if (navList.style.display === 'flex' && window.innerWidth <= 700) {
    navList.style.display = 'none';
  }
}

// enlaza botones del header a showSection
navButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    showSection(btn.dataset.section);
  });
});

// botones dentro de la página que cambian sección (por ejemplo botones hero)
document.querySelectorAll('[data-section]').forEach(el => {
  el.addEventListener('click', (e) => {
    const target = e.currentTarget.dataset.section;
    if (target) showSection(target);
  });
});

// mostrar inicio al cargar
document.addEventListener('DOMContentLoaded', () => {
  showSection('inicio');

  // aplicar tema guardado
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') body.classList.add('dark');

  // año en footer
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
});

/* ====== Mobile menu toggle ====== */
menuToggle && menuToggle.addEventListener('click', () => {
  if (navList.style.display === 'flex') {
    navList.style.display = 'none';
  } else {
    navList.style.display = 'flex';
    navList.style.flexDirection = 'column';
    navList.style.background = 'var(--verde)';
    navList.style.padding = '10px';
    navList.style.borderRadius = '8px';
  }
});

/* ====== Theme toggle ====== */
themeToggle && themeToggle.addEventListener('click', () => {
  body.classList.toggle('dark');
  const isDark = body.classList.contains('dark');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

/* ====== Projects modal logic ====== */
const projectCards = document.querySelectorAll('.project-card img');
const modal = document.getElementById('projectModal');
const modalImage = document.getElementById('modalImage');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalClose = document.getElementById('modalClose');

function openProjectModal(imgEl) {
  const src = imgEl.getAttribute('src');
  const title = imgEl.dataset.title || '';
  const desc = imgEl.dataset.desc || '';

  modalImage.src = src;
  modalTitle.textContent = title;
  modalDesc.textContent = desc;

  modal.style.display = 'flex';
  modal.setAttribute('aria-hidden','false');
  document.body.style.overflow = 'hidden';
}

projectCards.forEach(img => {
  img.addEventListener('click', () => openProjectModal(img));
  img.addEventListener('keydown', (e) => { if (e.key === 'Enter') openProjectModal(img); });
});

modalClose && modalClose.addEventListener('click', closeModal);
modal && modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

function closeModal(){
  modal.style.display = 'none';
  modal.setAttribute('aria-hidden','true');
  modalImage.src = '';
  document.body.style.overflow = '';
}

/* ====== Contact form validation (cliente) ====== */
const contactForm = document.getElementById('contactForm');

contactForm && contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name')?.value.trim();
  const email = document.getElementById('email')?.value.trim();
  const message = document.getElementById('message')?.value.trim();

  if (!name || !email || !message) {
    alert('Por favor completa todos los campos.');
    return;
  }
  if (!email.includes('@')) {
    alert('Por favor ingresa un correo válido que incluya @.');
    return;
  }

  alert('¡Tu información ha sido enviada correctamente!');
  console.log('Formulario enviado', { name, email, message });
  contactForm.reset();
});

/* ====== Close mobile menu when clicking nav item (extra safety) ====== */
document.querySelectorAll('.nav-btn').forEach(a => {
  a.addEventListener('click', () => {
    if (window.innerWidth <= 700) navList.style.display = 'none';
  });
});
