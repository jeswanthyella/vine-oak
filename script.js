const menuButton = document.querySelector(".menu-button");
const navigation = document.querySelector("nav");

menuButton.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", isOpen);
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

document.querySelector("#offer-button").addEventListener("click", () => {
  document.querySelector("#offer").textContent =
    "Today: 15% off any two bottles!";
});

document.querySelector("#newsletter-form").addEventListener("submit", (event) => {
  event.preventDefault();

  const email = document.querySelector("#email");
  const message = document.querySelector("#newsletter-message");

  message.textContent = `Welcome to the Cellar Club, ${email.value}!`;
  email.value = "";
});

document.querySelector("#year").textContent = new Date().getFullYear();