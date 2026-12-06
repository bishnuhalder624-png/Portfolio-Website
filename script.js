// Mobile menu
const menuBtn = document.getElementById('menu-btn');
const navbar = document.getElementById('navbar');
menuBtn.addEventListener('click', () => navbar.classList.toggle('open'));
navbar.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navbar.classList.remove('open')));

// Active link on scroll
const sections = document.querySelectorAll('main section');
const links = navbar.querySelectorAll('a');
function setActive() {
  const y = window.scrollY + 140;
  let current = sections[0].id;
  sections.forEach(s => {if (y >= s.offsetTop) current = s.id;});
  links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + current));
}
window.addEventListener('scroll', setActive, { passive: true });
setActive();

// Typing effect (edit the roles below)
const roles = ['Software Developer.', 'Web Developer.', 'Freelancer.'];
const typingEl = document.getElementById('typing');
let r = 0, c = 0, deleting = false;
function type() {
  const word = roles[r];
  typingEl.textContent = word.slice(0, c);
  if (!deleting && c === word.length) { deleting = true; return setTimeout(type, 1500); }
  if (deleting && c === 0) { deleting = false; r = (r + 1) % roles.length; return setTimeout(type, 400); }
  c += deleting ? -1 : 1;
  setTimeout(type, deleting ? 50 : 100);
}
type();
