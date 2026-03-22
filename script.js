document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Smooth Reveal Animations on Load
    // We use an Intersection Observer to trigger the animations when elements are in view
    const hiddenElements = document.querySelectorAll('.hidden');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                // Optional: Stop observing once revealed if you only want it to happen once
                observer.unobserve(entry.target); 
            }
        });
    }, {
        threshold: 0.1 // Triggers when 10% of the element is visible
    });

    hiddenElements.forEach((el) => observer.observe(el));
});