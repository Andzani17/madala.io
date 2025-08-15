// js/script.js
let quotes = [];
let slideIndex = 0;

function scrollToSection(sectionId) {
    document.querySelector(`#${sectionId}`).scrollIntoView({ behavior: 'smooth' });
}

function requestQuote(serviceName, price) {
    quotes.push({ name: serviceName, price: price });
    alert(`Quote requested for ${serviceName}! Starting price: R${price}`);
    console.log('Quotes:', quotes);
}

document.getElementById('contactForm')?.addEventListener('submit', function(event) {
    event.preventDefault();
    alert('Thank you for your message! We will respond soon.');
    this.reset();
});

// Simple testimonial slider
function showSlides() {
    const slides = document.querySelectorAll('.testimonial-item');
    if (slides.length > 0) {
        slides.forEach(slide => slide.style.display = 'none');
        slideIndex = (slideIndex + 1) % slides.length;
        slides[slideIndex].style.display = 'block';
    }
}
setInterval(showSlides, 5000); // Change every 5 seconds
showSlides(); // Initial call

// Hamburger menu toggle
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});