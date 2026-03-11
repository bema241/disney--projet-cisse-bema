/* ================================================
   DISNEY+ — script.js
   ================================================ */

/* --- Navbar : fond au scroll --- */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

/* --- Burger menu mobile --- */
const burger   = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');
burger.addEventListener('click', () => {
  burger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

/* --- Validation e-mail formulaire Hero --- */
const heroBtn   = document.getElementById('heroBtn');
const heroEmail = document.getElementById('heroEmail');
const heroError = document.getElementById('heroError');

heroBtn.addEventListener('click', () => {
  const val = heroEmail.value.trim();
  if (!val) {
    showErr('Veuillez saisir votre adresse e-mail.');
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
    showErr('Veuillez saisir une adresse e-mail valide.');
  } else {
    heroEmail.style.borderColor = '#02D6E8';
    heroError.textContent = '';
    document.getElementById('plans').scrollIntoView({ behavior: 'smooth' });
  }
});

function showErr(msg) {
  heroEmail.style.borderColor = '#e84444';
  heroError.textContent = msg;
  setTimeout(() => { heroError.textContent = ''; heroEmail.style.borderColor = ''; }, 4000);
}

/* --- Hero scroll arrow --- */
document.querySelector('.hero__scroll')?.addEventListener('click', () => {
  document.getElementById('exclusive')?.scrollIntoView({ behavior: 'smooth' });
});

/* --- FAQ accordéon --- */
document.querySelectorAll('.faq__item').forEach(item => {
  const btn = item.querySelector('.faq__q');
  const ans = item.querySelector('.faq__a');

  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') === 'true';

    // Fermer tous
    document.querySelectorAll('.faq__q').forEach(b => b.setAttribute('aria-expanded', 'false'));
    document.querySelectorAll('.faq__a').forEach(a => a.setAttribute('hidden', ''));

    if (!open) {
      btn.setAttribute('aria-expanded', 'true');
      ans.removeAttribute('hidden');
    }
  });
});

/* --- Browse : changement d'image principale au clic sur thumbnail --- */
const browseMain = document.querySelector('.browse__main');
document.querySelectorAll('.browse__thumb').forEach(thumb => {
  thumb.addEventListener('click', () => {
    document.querySelectorAll('.browse__thumb').forEach(t => t.classList.remove('active'));
    thumb.classList.add('active');
    if (browseMain) {
      browseMain.src = thumb.dataset.img;
      browseMain.alt = thumb.querySelector('img').alt;
    }
  });
});

/* --- Icône info : hover swap --- */
const infoIcon = document.getElementById('infoIcon');
const infoBtn  = document.getElementById('infoBtn');
if (infoIcon && infoBtn) {
  infoBtn.addEventListener('mouseenter', () => { infoIcon.src = infoIcon.dataset.hover; });
  infoBtn.addEventListener('mouseleave', () => { infoIcon.src = infoIcon.dataset.default; });
}

/* --- Scroll Reveal --- */
const targets = document.querySelectorAll(
  '.plan, .feature, .device, .faq__item, .section__title, .exclusive__visual, .browse__player'
);
targets.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver(entries => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

targets.forEach(el => observer.observe(el));
