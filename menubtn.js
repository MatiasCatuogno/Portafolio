document.addEventListener("DOMContentLoaded", () => {
 const menuBtn = document.getElementById("menu-btn");
 if (!menuBtn) return;

 const nav = menuBtn.querySelector(".nav-bar");
 const ul = nav?.querySelector(".nav-bar-ul");
 const layers = menuBtn.querySelectorAll("span");
 const header = document.querySelector("header");
 const menuDesktop = document.querySelector(".menu-desktop");

 function setMenu(open) {
  layers.forEach(layer => layer.classList.toggle("active", open));
  ul?.classList.toggle("show", open);
  menuBtn.setAttribute("aria-expanded", String(open));
  nav?.setAttribute("aria-hidden", String(!open));

  if (nav) {
   nav.inert = !open;
  }

  document.body.classList.toggle("menu-open", open);

  if (open) {
   const firstLink = nav?.querySelector(".nav-bar-a");
   firstLink?.focus();
  }
 }

 function onScroll() {
  const scrolled = window.scrollY > 1;
  header?.classList.toggle("scrolled", scrolled);
  menuDesktop?.classList.toggle("scrolled", scrolled);
 }

 nav?.setAttribute("aria-hidden", "true");
 nav.inert = true;

 menuBtn.addEventListener("click", (event) => {
  if (event.target.closest(".nav-bar-a")) return;

  const open = menuBtn.getAttribute("aria-expanded") !== "true";
  setMenu(open);
 });

 menuBtn.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" && event.key !== " " && event.key !== "Spacebar") return;
  event.preventDefault();
  const open = menuBtn.getAttribute("aria-expanded") !== "true";
  setMenu(open);
 });

 nav?.querySelectorAll(".nav-bar-a").forEach(link => {
  link.addEventListener("click", () => setMenu(false));
 });

 document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuBtn.getAttribute("aria-expanded") === "true") {
   setMenu(false);
   menuBtn.focus();
  }
 });

 window.addEventListener("scroll", onScroll, { passive: true });
 onScroll();
});