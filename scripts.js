// 1. Theme toggle (light / dark), remembered between visits
const themeToggle = document.getElementById('themeToggle');
const rootElement = document.documentElement;

function readTheme() {
  try { return localStorage.getItem('cv-theme'); } catch (e) { return null; }
}

function setTheme(theme) {
  rootElement.setAttribute('data-theme', theme);
  try { localStorage.setItem('cv-theme', theme); } catch (e) { /* storage unavailable */ }

  const isDark = theme === 'dark';
  themeToggle.innerHTML = isDark
    ? '<i class="fas fa-sun" aria-hidden="true"></i> <span>Light mode</span>'
    : '<i class="fas fa-moon" aria-hidden="true"></i> <span>Dark mode</span>';
  themeToggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
}

setTheme(readTheme() || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));

themeToggle.addEventListener('click', () => {
  setTheme(rootElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
});

// 2. Mobile menu
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

function setMenu(open) {
  navMenu.classList.toggle('open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
}

menuToggle.addEventListener('click', () => setMenu(!navMenu.classList.contains('open')));
navMenu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenu(false)));


const sections = document.querySelectorAll('.section');
const navLinks = document.querySelectorAll('.nav-link');

function updateActiveLink() {
  let current = sections[0].id;
  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 180) current = section.id;
  });
  navLinks.forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
}

window.addEventListener('scroll', updateActiveLink, { passive: true });
updateActiveLink();

// 4. Download CV: opens the print dialog until a real PDF exists.
// Delete this block once assets/CV_Cindy_Rahmawati.pdf is in place.
document.getElementById('downloadBtn').addEventListener('click', (e) => {
  e.preventDefault();
  window.print();
});

// 5. Footer year
document.getElementById('year').textContent = new Date().getFullYear();