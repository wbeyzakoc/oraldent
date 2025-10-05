const slides = document.querySelectorAll('.slideshow .slide');
let currentIndex = 0;

function showSlide(index) {
    slides.forEach((slide, i) => {
        slide.style.display = i === index ? 'block' : 'none';
    });
}


showSlide(currentIndex);


setInterval(() => {
    currentIndex++;
    if (currentIndex >= slides.length) currentIndex = 0; // başa dön
    showSlide(currentIndex);
}, 4000);
