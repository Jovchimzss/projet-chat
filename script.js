// Exemple simple : message de confirmation lors de l'envoi du formulaire
document.querySelector("form").addEventListener("submit", function(e) {
    e.preventD
// script.js

document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#contact-form");
  const status = document.querySelector(".form-status");

  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Si tu utilises un service (ex: Formspree), décommente l’envoi:
    // fetch(form.action, { method: "POST", body: new FormData(form) })
    //   .then(() => showStatus("Merci pour votre message, je vous répondrai rapidement !", "success"))
    //   .catch(() => showStatus("Une erreur est survenue. Réessayez plus tard.", "error"));

    // Pour la démo/examen sans backend:
    showStatus("Merci pour votre message, je vous répondrai rapidement !", "success");
    form.reset();
  });

  function showStatus(msg, type="success"){
    if (!status) { alert(msg); return; }
    status.hidden = false;
    status.textContent = msg;
    status.style.color = type === "success" ? "green" : "red";
  }
});
efault();
    alert("Merci pour votre message, je vous répondrai rapidement !");
  });
  

  
// Effet navbar au scroll
window.addEventListener("scroll", () => {
  const header = document.querySelector("header");
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});


// Toggle Dark/Light mode
const toggle = document.querySelector("#theme-toggle");
toggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  // change icon
  toggle.textContent = document.body.classList.contains("dark")
    ? "☀️"
    : "🌙";
});


window.addEventListener("load", () => {
  const loader = document.querySelector("#loader");
  loader.style.opacity = "0";
  setTimeout(() => loader.style.display = "none", 500);
});


const sendBtn = document.querySelector("button[type='submit']");
sendBtn.addEventListener("click", () => {
  sendBtn.style.transform = "scale(0.9)";
  setTimeout(() => sendBtn.style.transform = "scale(1)", 150);
});


