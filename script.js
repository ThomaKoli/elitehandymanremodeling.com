document.addEventListener('DOMContentLoaded', function() {

    // --- Mobile Menu (Hamburger) ---
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        document.querySelectorAll('.nav-menu a').forEach(n => n.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }));
    }

    // --- Testimonial Carousel ---
    const slides = document.querySelectorAll('.testimonial-slide');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    let currentSlide = 0;
    let slideInterval;

    function showSlide(n) {
        slides.forEach(slide => slide.classList.remove('active'));
        slides[n].classList.add('active');
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }

    function prevSlide() {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(currentSlide);
    }

    function startCarousel() {
        stopCarousel(); // Ensure no multiple intervals are running
        slideInterval = setInterval(nextSlide, 7000); // Change slide every 7 seconds
    }

    function stopCarousel() {
        clearInterval(slideInterval);
    }

    if (slides.length > 0) {
        showSlide(currentSlide);
        startCarousel();

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                nextSlide();
                stopCarousel(); // Optional: stop auto-play on manual navigation
            });
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                prevSlide();
                stopCarousel(); // Optional: stop auto-play on manual navigation
            });
        }
    }
    
    // --- Dynamic Year in Footer ---
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

});