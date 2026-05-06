const slides = document.querySelectorAll('.slide');
const prevButton = document.querySelector('.prev');
const nextButton = document.querySelector('.next');
const dots = document.querySelectorAll('.dot');
let currentSlide = 0;
let autoplayTimer = null;
const autoplayDelay = 5000;

function updateSlides(index) {
    slides.forEach((slide, idx) => {
        slide.classList.toggle('active', idx === index);
    });

    dots.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === index);
    });

    currentSlide = index;
}

function showNextSlide() {
    const nextIndex = (currentSlide + 1) % slides.length;
    updateSlides(nextIndex);
}

function showPrevSlide() {
    const prevIndex = (currentSlide - 1 + slides.length) % slides.length;
    updateSlides(prevIndex);
}

function startAutoplay() {
    stopAutoplay();
    autoplayTimer = setInterval(showNextSlide, autoplayDelay);
}

function stopAutoplay() {
    if (autoplayTimer) {
        clearInterval(autoplayTimer);
        autoplayTimer = null;
    }
}

prevButton.addEventListener('click', () => {
    showPrevSlide();
    startAutoplay();
});

nextButton.addEventListener('click', () => {
    showNextSlide();
    startAutoplay();
});

dots.forEach(dot => {
    dot.addEventListener('click', () => {
        const slideIndex = Number(dot.dataset.slide);
        updateSlides(slideIndex);
        startAutoplay();
    });
});

const sliderElement = document.querySelector('.slider');
sliderElement.addEventListener('mouseenter', stopAutoplay);
sliderElement.addEventListener('mouseleave', startAutoplay);

updateSlides(currentSlide);
startAutoplay();