const navbtn = document.querySelector(".nav-btn");
const navscreen = document.querySelector(".nav-screen");
const body = document.body;

navbtn.addEventListener("click", () => {
     navscreen.classList.toggle("show");
     body.classList.toggle("off-scroll");
     navbtn.classList.toggle("cross");
})