verificarLogin("admin");

const menuButtons = document.querySelectorAll(".menu-btn");
const sections = document.querySelectorAll(".content-section");

menuButtons.forEach(button => {
  button.addEventListener("click", () => {
    menuButtons.forEach(btn => btn.classList.remove("active"));
    sections.forEach(sec => sec.classList.remove("active"));

    button.classList.add("active");
    const target = button.getAttribute("data-section");
    document.getElementById(target).classList.add("active");
  });
});

document.getElementById("logout").addEventListener("click", logout);
