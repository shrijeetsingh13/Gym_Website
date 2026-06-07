const navToggle = document.querySelector(".nav-toggle");
const mainNav = document.querySelector(".main-nav");
const contactForm = document.querySelector(".contact-form");

navToggle.addEventListener("click", () => {
  mainNav.classList.toggle("is-open");
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  alert("Thanks! We will contact you soon.");
  contactForm.reset();
});
