'use strict';

const menuToggle = document.querySelector('#menu-toggle');
const menuLinks = document.querySelector('#nav-links');
const mobile = window.matchMedia('(max-width: 40rem)');

function setMenu(open) {
  menuToggle.setAttribute('aria-expanded', String(mobile.matches && open));
  menuLinks.hidden = mobile.matches && !open;
}

function syncMenu() {
  const focusWasInLinks = menuLinks.contains(document.activeElement);
  const focusWasOnToggle = document.activeElement === menuToggle;
  menuToggle.hidden = !mobile.matches;
  setMenu(false);
  if (mobile.matches && focusWasInLinks) menuToggle.focus();
  if (!mobile.matches && focusWasOnToggle) menuLinks.querySelector('a').focus();
}

menuToggle.addEventListener('click', () => {
  setMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
});

menuToggle.closest('nav').addEventListener('keydown', event => {
  if (event.key === 'Escape' && mobile.matches && !menuLinks.hidden) {
    event.preventDefault();
    setMenu(false);
    menuToggle.focus();
  }
});

menuLinks.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || !mobile.matches || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const destination = document.getElementById(link.hash.slice(1));
  if (!destination) return;
  setMenu(false);
  destination.setAttribute('tabindex', '-1');
  destination.focus({ preventScroll: true });
  // The native anchor updates browser history and uses CSS smooth scrolling.
});

if (mobile.addEventListener) mobile.addEventListener('change', syncMenu);
else mobile.addListener(syncMenu);
syncMenu();

const form = document.querySelector('#contact-form');
const status = document.querySelector('#contact-status');

form.addEventListener('input', () => {
  status.textContent = '';
});

form.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  form.reset();
  status.textContent = 'Rahmat, xabaringiz qabul qilindi.';
});

form.hidden = false;
