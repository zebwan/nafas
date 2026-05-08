"use strict";

/* ====== Elements ====== */
const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");
const MOBILE_BP = 980;

/* ====== Helpers ====== */
function isMobile() {
  return window.innerWidth <= MOBILE_BP;
}

function openMenu() {
  // Turn the nav links into a dropdown overlay under the pill bar
  menu.style.display = "flex";
  menu.style.flexDirection = "column";
  menu.style.position = "absolute";
  menu.style.left = "20px";
  menu.style.right = "20px";
  menu.style.top = "calc(100% + 8px)";
  menu.style.padding = "14px";
  menu.style.gap = "10px";
  menu.style.background = "#ffffff";
  menu.style.border = "1px solid rgba(2,6,23,.10)";
  menu.style.borderRadius = "14px";
  menu.style.boxShadow = "0 18px 50px rgba(2,6,23,.08)";
  menu.dataset.open = "true";
  if (menuBtn) menuBtn.textContent = "Close";
}

function closeMenu() {
  menu.style.display = "none";
  menu.removeAttribute("style");
  menu.dataset.open = "false";
  if (menuBtn) menuBtn.textContent = "Menu";
}

function ensureMenuForViewport() {
  if (!isMobile()) {
    menu.removeAttribute("style");
    menu.dataset.open = "false";
    if (menuBtn) menuBtn.textContent = "Menu";
  } else {
    if (menu.dataset.open !== "true") menu.style.display = "none";
  }
}

/* ====== Toggle ====== */
if (menuBtn && menu) {
  menuBtn.addEventListener("click", () => {
    if (!isMobile()) return;
    const open = menu.dataset.open === "true";
    open ? closeMenu() : openMenu();
  });
}

/* ====== Smooth Scroll ====== */
document.addEventListener("click", (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;

  const id = a.getAttribute("href").slice(1);
  if (!id) return;

  const target = document.getElementById(id);
  if (!target) return;

  e.preventDefault();
  target.scrollIntoView({ behavior: "smooth", block: "start" });

  if (isMobile() && menu.dataset.open === "true") closeMenu();
});

/* ====== Resize ====== */
window.addEventListener("resize", ensureMenuForViewport);
ensureMenuForViewport();
