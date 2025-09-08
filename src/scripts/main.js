/* global IntersectionObserver */
'use strict';

const button = document.querySelector('.header__menu-open');
const menu = document.querySelector('.menu');
const buttonClose = document.querySelector('.menu__menu-close');
const menuLogo = document.querySelector('.menu__logo');
const navLinks = document.querySelectorAll('.nav-list__link');
const html = document.documentElement;

const closeMenu = () => {
  menu.classList.remove('menu--open');
  html.classList.remove('page--no-scroll');
};

button.addEventListener('click', () => {
  menu.classList.add('menu--open');
  html.classList.add('page--no-scroll');
});

buttonClose.addEventListener('click', closeMenu);
menuLogo.addEventListener('click', closeMenu);

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    closeMenu();
  });
});

const images = document.querySelectorAll('.product-card__img');

const observer = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;

        const showImage = () => {
          img.classList.add('product-card__img--loaded');
          obs.unobserve(img);
        };

        if (img.complete) {
          showImage();
        } else {
          img.addEventListener('load', showImage, { once: true });
        }
      }
    });
  },
  {
    threshold: 0.1,
  },
);

images.forEach((image) => observer.observe(image));
