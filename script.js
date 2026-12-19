
// Smooth navigation when clicking menu links
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function(event) {
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            event.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Button interaction
const exploreButton = document.querySelector('.hero .btn');

exploreButton.addEventListener('click', function() {
    console.log('Welcome to Neha Creative Studio!');
});

// Contact button interaction
const contactButton = document.querySelector('.contact .btn');

contactButton.addEventListener('click', function() {
    console.log('Thank you for visiting Neha Creative Studio!');
});

// Footer year automatically updates
const footer = document.querySelector('footer p');

footer.innerHTML = `© ${new Date().getFullYear()} Neha Creative Studio. All rights reserved.`;

console.log('Neha Creative Studio website loaded successfully!');

// Mobile navigation menu

const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

menuToggle.addEventListener('click', function() {
    navLinks.classList.toggle('active');

    const isOpen = navLinks.classList.contains('active');
    menuToggle.setAttribute('aria-expanded', isOpen);
    menuToggle.textContent = isOpen ? '✕' : '☰';
});

// Close menu after clicking a link

navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', function() {
        navLinks.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.textContent = '☰';
    });
});
