// Toggle mobile menu
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Simple contact form response
const contactForm = document.getElementById('contactForm');
const responseMessage = document.getElementById('responseMessage');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    responseMessage.textContent = "Thank you! Your message has been sent.";
    contactForm.reset();

    setTimeout(() => {
        responseMessage.textContent = "";
    }, 4000);
});
