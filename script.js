const burger = document.querySelector(".burger");
const nav = document.querySelector(".nav");
const setOpen = (open) => {
  nav.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", String(open));
  burger.setAttribute("aria-label", open ? "Tutup navigasi" : "Buka navigasi");
};
burger.addEventListener("click", () => setOpen(!nav.classList.contains("open")));
nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
document.querySelector("#year").textContent = new Date().getFullYear();

// Halaman pembuka
const cover = document.querySelector("#cover");
const openBtn = document.querySelector("#open");
document.body.classList.add("lock", "wait");
openBtn.focus();
openBtn.addEventListener("click", () => {
  cover.classList.add("go");
  document.body.classList.remove("lock", "wait");
  setTimeout(() => cover.remove(), 950);
});
