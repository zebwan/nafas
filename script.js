"use strict";

const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");
const MOBILE_BP = 980;

function isMobile() {
  return window.innerWidth <= MOBILE_BP;
}

function setMenu(open) {
  if (!menu || !menuBtn) return;
  menu.classList.toggle("is-open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.textContent = open ? "Close" : "Menu";
}

function syncMenuWithViewport() {
  if (!menu || !menuBtn) return;
  if (!isMobile()) {
    setMenu(false);
  }
}

if (menuBtn && menu) {
  menuBtn.addEventListener("click", () => {
    if (!isMobile()) return;
    setMenu(!menu.classList.contains("is-open"));
  });
}

document.addEventListener("click", (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!link) return;

  const id = link.getAttribute("href").slice(1);
  if (!id) return;

  const target = document.getElementById(id);
  if (!target) return;

  event.preventDefault();
  target.scrollIntoView({ behavior: "smooth", block: "start" });

  if (isMobile()) setMenu(false);
});

document.addEventListener("click", (event) => {
  if (!isMobile() || !menu || !menuBtn) return;
  const clickedInsideMenu = menu.contains(event.target);
  const clickedButton = menuBtn.contains(event.target);
  if (!clickedInsideMenu && !clickedButton) setMenu(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenu(false);
});

window.addEventListener("resize", syncMenuWithViewport);
syncMenuWithViewport();
