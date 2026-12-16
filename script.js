"use strict";

/* ---------- Theme toggle (persisted) ---------- */
const themeToggle = document.getElementById("themeToggle");

function applyTheme(dark) {
  document.body.classList.toggle("dark", dark);
  themeToggle.textContent = dark ? "☀️ Light mode" : "🌙 Dark mode";
  themeToggle.setAttribute("aria-pressed", String(dark));
  try {
    localStorage.setItem("images-assignment-theme", dark ? "dark" : "light");
  } catch (error) {
    /* storage unavailable (e.g. private mode) — theme still works for this visit */
  }
}

let savedTheme = null;
try {
  savedTheme = localStorage.getItem("images-assignment-theme");
} catch (error) {
  savedTheme = null;
}
applyTheme(savedTheme === "dark");

themeToggle.addEventListener("click", () => {
  applyTheme(!document.body.classList.contains("dark"));
});

/* ---------- Footer year ---------- */
document.getElementById("year").textContent = new Date().getFullYear();

/* ---------- Lightbox for gallery images ---------- */
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.getElementById("lightboxClose");
let lastFocused = null;

function openLightbox(img) {
  lastFocused = document.activeElement;
  // Ask picsum for a larger version of the same seeded image.
  lightboxImage.src = img.src.replace("/800/520", "/1200/780");
  lightboxImage.alt = img.alt;
  const caption = img.closest("figure")?.querySelector("figcaption");
  lightboxCaption.textContent = caption ? caption.textContent.trim() : img.alt;
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
  lightboxClose.focus();
}

function closeLightbox() {
  lightbox.hidden = true;
  document.body.style.overflow = "";
  if (lastFocused) lastFocused.focus();
}

document.querySelectorAll(".lightbox-img").forEach((img) => {
  img.addEventListener("click", () => openLightbox(img));
  img.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openLightbox(img);
    }
  });
});

lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !lightbox.hidden) closeLightbox();
});

/* ---------- Broken image demo: keep layout stable ---------- */
const brokenImage = document.getElementById("brokenImage");
brokenImage.addEventListener("error", () => {
  brokenImage.classList.add("is-broken");
  brokenImage.title = "Intentional demo: this image file does not exist, so the alt text is shown.";
});
