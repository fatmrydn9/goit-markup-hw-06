const menu = document.querySelector(".mobile-menu");
const openButton = document.querySelector(".menu-open-btn");
const closeButton = document.querySelector(".mobile-menu-close");

openButton.addEventListener("click", () => {
  menu.classList.add("is-open");
});

closeButton.addEventListener("click", () => {
  menu.classList.remove("is-open");
});