document.addEventListener("DOMContentLoaded", () => {
 const menuBtn = document.getElementById("menu-btn");

 if (!menuBtn) return;

 const nav = menuBtn.querySelector(".nav-bar") || document.querySelector(".nav-bar");
 const ul = nav ? nav.querySelector(".nav-bar-ul") : document.querySelector(".nav-bar-ul");
 const layers = menuBtn.querySelectorAll("span");
 const header = document.querySelector("header");
 const menuDesktop = document.querySelector(".menu-desktop");

 function setNavInert(inert) {
  if (!nav) return;
  if ('inert' in nav) {
   nav.inert = inert;
  } else {
   const focusables = nav.querySelectorAll('a, button, input, textarea, select, [tabindex]');
   focusables.forEach(el => {
    if (inert) {
     if (el.hasAttribute('tabindex')) el.dataset.prevTab = el.getAttribute('tabindex');
     el.setAttribute('tabindex', '-1');
    } else {
     if (el.dataset.prevTab !== undefined) {
      el.setAttribute('tabindex', el.dataset.prevTab);
      delete el.dataset.prevTab;
     } else {
      el.removeAttribute('tabindex');
     }
    }
   });
  }
 }

 if (!menuBtn.hasAttribute("role")) menuBtn.setAttribute("role", "button");
 if (!menuBtn.hasAttribute("tabindex")) menuBtn.setAttribute("tabindex", "0");
 if (!menuBtn.hasAttribute("aria-expanded")) menuBtn.setAttribute("aria-expanded", "false");
 if (nav && !nav.hasAttribute("aria-hidden")) nav.setAttribute("aria-hidden", "true");
 setNavInert(true);

 function toggleMenu() {
  layers.forEach(layer => layer.classList.toggle('active'));
  if (ul) ul.classList.toggle('show');
 
  const isOpen = ul ? ul.classList.contains('show') : menuBtn.getAttribute('aria-expanded') === 'true';
  menuBtn.setAttribute('aria-expanded', String(!!isOpen));
 
  if (nav) {
   nav.setAttribute('aria-hidden', String(!isOpen));
   setNavInert(!isOpen);
   if (isOpen) {
    const firstFocusable = nav.querySelector('a, button');
    if (firstFocusable) firstFocusable.focus();
   } else {
    menuBtn.focus();
   }
  }
 }

 function onScroll() {
  const scrolled = window.scrollY > 1;
  if (header) header.classList.toggle("scrolled", scrolled);
  if (menuDesktop) menuDesktop.classList.toggle("scrolled", scrolled);
 }

 window.addEventListener("scroll", onScroll, { passive: true });
 onScroll();

 menuBtn.addEventListener("click", toggleMenu);
 menuBtn.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " " || e.key === "Spacebar") {
   e.preventDefault();
   toggleMenu();
  }
 });
});