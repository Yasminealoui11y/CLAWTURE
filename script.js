
const body = document.body;
const nav = document.getElementById('main-nav');
const menu = document.querySelector('.menu-toggle');
const cards = [...document.querySelectorAll('.gallery-card')];
const gallery = document.getElementById('gallery-grid');
const lightbox = document.querySelector('.lightbox');
const lightboxImage = lightbox.querySelector('img');
const lightboxCaption = lightbox.querySelector('figcaption');

let currentIndex = 0;

menu.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  body.classList.toggle('locked', open);
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menu.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
    body.classList.remove('locked');
  });
});

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(element => {
  revealObserver.observe(element);
});

function addTilt(element, amount = 8) {
  if (!window.matchMedia('(pointer:fine)').matches) return;

  element.addEventListener('pointermove', event => {
    const rect = element.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    element.style.transform =
      `perspective(1000px) rotateY(${x * amount}deg) rotateX(${-y * amount}deg) translateY(-4px)`;
  });

  element.addEventListener('pointerleave', () => {
    element.style.transform = '';
  });
}

document.querySelectorAll('.tilt').forEach(element => {
  addTilt(element, 9);
});

const logoCard = document.getElementById('logo-card');
const logoStage = document.querySelector('.logo-stage');

if (window.matchMedia('(pointer:fine)').matches) {
  logoStage.addEventListener('pointermove', event => {
    const rect = logoStage.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    logoCard.style.transform =
      `rotateX(${6 - y * 16}deg) rotateY(${-12 + x * 24}deg) translateZ(18px)`;
  });

  logoStage.addEventListener('pointerleave', () => {
    logoCard.style.transform = 'rotateX(6deg) rotateY(-12deg)';
  });
}

document.querySelectorAll('.view-toggle').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.view-toggle').forEach(item => {
      item.classList.remove('active');
    });

    button.classList.add('active');
    gallery.classList.toggle('cinema', button.dataset.view === 'cinema');
  });
});

function openLightbox(index) {
  currentIndex = (index + cards.length) % cards.length;

  const card = cards[currentIndex];
  const image = card.querySelector('img');

  lightboxImage.src = image.src;
  lightboxImage.alt = image.alt;
  lightboxCaption.textContent = card.querySelector('h3').textContent;

  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  body.classList.add('locked');
}

function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  body.classList.remove('locked');
}

cards.forEach((card, index) => {
  card.addEventListener('click', () => openLightbox(index));

  card.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openLightbox(index);
    }
  });
});

lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);

lightbox.querySelector('.previous').addEventListener('click', () => {
  openLightbox(currentIndex - 1);
});

lightbox.querySelector('.next').addEventListener('click', () => {
  openLightbox(currentIndex + 1);
});

lightbox.addEventListener('click', event => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', event => {
  if (!lightbox.classList.contains('open')) return;

  if (event.key === 'Escape') closeLightbox();
  if (event.key === 'ArrowLeft') openLightbox(currentIndex - 1);
  if (event.key === 'ArrowRight') openLightbox(currentIndex + 1);
});

const glow = document.querySelector('.cursor-glow');

window.addEventListener('pointermove', event => {
  glow.style.left = `${event.clientX}px`;
  glow.style.top = `${event.clientY}px`;
});

document.getElementById('year').textContent = new Date().getFullYear();
