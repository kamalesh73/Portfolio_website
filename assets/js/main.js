const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');
const navLink = document.querySelectorAll('.nav__link');
const header = document.getElementById('header');
const scrollUpButton = document.getElementById('scroll-up');
const sections = document.querySelectorAll('section[id]');

if (navToggle) {
  navToggle.addEventListener('click', () => {
    navMenu.classList.add('show-menu');
  });
}

if (navClose) {
  navClose.addEventListener('click', () => {
    navMenu.classList.remove('show-menu');
  });
}

navLink.forEach((link) => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('show-menu');
  });
});

const blurHeader = () => {
  if (window.scrollY >= 50) {
    header.classList.add('blur-header');
  } else {
    header.classList.remove('blur-header');
  }
};
window.addEventListener('scroll', blurHeader);

const scrollUp = () => {
  if (window.scrollY >= 350) {
    scrollUpButton.classList.add('show-scroll');
  } else {
    scrollUpButton.classList.remove('show-scroll');
  }
};
window.addEventListener('scroll', scrollUp);

const scrollActive = () => {
  const scrollY = window.pageYOffset;

  sections.forEach((current) => {
    const sectionHeight = current.offsetHeight;
    const sectionTop = current.offsetTop - 58;
    const sectionId = current.getAttribute('id');
    const sectionLink = document.querySelector('.nav__menu a[href*=' + sectionId + ']');

    if (!sectionLink) return;

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      sectionLink.classList.add('active-link');
    } else {
      sectionLink.classList.remove('active-link');
    }
  });
};
window.addEventListener('scroll', scrollActive);

if (window.ScrollReveal) {
  const sr = ScrollReveal({
    origin: 'top',
    distance: '60px',
    duration: 2500,
    delay: 400,
  });

  sr.reveal('.home__data, .home__social, .contact__container, .footer__container');
  sr.reveal('.home__image', { origin: 'bottom' });
  sr.reveal('.about__data, .skills__data', { origin: 'left' });
  sr.reveal('.skills__content, .services__card', { origin: 'right', interval: 100 });
}
