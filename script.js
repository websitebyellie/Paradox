const navbtn = document.querySelector(".nav-btn");
const navscreen = document.querySelector(".nav-screen");
const body = document.body;

navbtn.addEventListener("click", () => {
     navscreen.classList.toggle("show");
     body.classList.toggle("off-scroll");
     navbtn.classList.toggle("cross");
})

const galleryCard = document.querySelectorAll(".gallery-card-0, .gallery-card-1, .gallery-card-2, .gallery-card-3, .gallery-card-4, .gallery-card-5, .gallery-card-6, .gallery-card-7, .gallery-card-8, .gallery-card-9, .gallery-card-10, .gallery-card-11");
const galleryDate = document.querySelector(".gallery-result-date");
const galleryType = document.querySelector(".gallery-result-type");
const galleryName = document.querySelector(".gallery-result-name");
const galleryImg = document.querySelector(".gallery-result-img");

const galleryData = [
     {img: "imgs/hero/hero.webp", date: "2026/1/16", name: "Cowboy Room", type: "Campaign photography"},
     {img: "imgs/gallery/photo-1.avif", date: "2025/1/4", name: "Skincare Brand", type: "Product Photography"},
     {img: "imgs/gallery/photo-2.avif", date: "2025/3/16", name: "Sandal Brand", type: "Product Photography"},
     {img: "imgs/gallery/photo-3.avif", date: "2025/3/18", name: "Black Dress", type: "Photobooth"},
     {img: "imgs/gallery/photo-4.avif", date: "2025/6/12", name: "Health Suplement", type: "Product Photography"},
     {img: "imgs/gallery/photo-5.avif", date: "2025/6/12", name: "Black Sneakers", type: "Product Photography"},
     {img: "imgs/gallery/photo-6.avif", date: "2025/6/12", name: "Perfume Brand", type: "Product Photography"},
     {img: "imgs/gallery/photo-7.avif", date: "2025/4/29", name: "Black Sports Car", type: "Product Photography"},
     {img: "imgs/gallery/photo-8.avif", date: "2025/4/21", name: "Charcoal Gummy", type: "Product Photography"},
     {img: "imgs/gallery/photo-9.avif", date: "2025/3/5", name: "Woman in black Outfit", type: "Photobooth"},
     {img: "imgs/gallery/photo-10.avif", date: "2025/6/22", name: "Happy family", type: "Photobooth"},
     {img: "imgs/gallery/photo-11.avif", date: "2025/6/22", name: "Model", type: "Photobooth"},
]

function showresult(index) {
     const item = galleryData[index];
     
     galleryImg.src = item.img;
     galleryDate.textContent = item.date;
     galleryName.textContent = item.name;
     galleryType.textContent = item.type;

     
}

galleryCard.forEach((card, index) => {
     card.addEventListener("click", () => showresult(index));
});

showresult(0);