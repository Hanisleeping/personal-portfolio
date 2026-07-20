const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");

menuButton.onclick = function () {
    navLinks.classList.toggle("show");
};
navLinks.onclick = function () {
    navLinks.classList.remove("show");
};
const form = document.getElementById("contactForm");
form.onsubmit = function (event) {
    event.preventDefault();
    document.getElementById("formMessage").innerText = "Your message has been received.";
    form.reset();
};
document.getElementById("year").innerText = new Date().getFullYear();