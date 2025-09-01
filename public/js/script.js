const hamburger = document.querySelector('.hamburger');
const menu = document.querySelector('.menu');
const icon = hamburger.querySelector("i");
const menuLinks = document.querySelectorAll(".menu a");
const closeBtn = document.querySelector(".close-btn");
const overlay = document.querySelector(".overlay");

hamburger.addEventListener('click', () => {
  menu.classList.add('show');
  overlay.classList.add('show');
  icon.classList.replace("fa-bars", "fa-times");
});

closeBtn.addEventListener("click", () => {
  menu.classList.remove("show");
  overlay.classList.remove("show");
  icon.classList.replace("fa-times", "fa-bars");
});

overlay.addEventListener("click", () => {
  menu.classList.remove("show");
  overlay.classList.remove("show");
  icon.classList.replace("fa-times", "fa-bars");
});

menuLinks.forEach(link => {
  link.addEventListener("click", () => {
    menu.classList.remove("show");
    overlay.classList.remove("show");
    icon.classList.replace("fa-times", "fa-bars");
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  { threshold: 0.2 }
);

document.querySelectorAll("section, .cv-item, .hero-left, .hero-right")
  .forEach((el) => {
    el.classList.add("hidden");
    observer.observe(el);
  });

  