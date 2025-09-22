document.addEventListener('DOMContentLoaded', () => {

    // Animasi Text Typing menggunakan Typed.js
    const typed = new Typed('.typed-text', {
        strings: ['Developer Frontend', 'Desainer UI/UX', 'Freelancer'],
        typeSpeed: 70,
        backSpeed: 50,
        loop: true,
        showCursor: true,
        cursorChar: '|',
    });

    // Animasi Scroll Reveal menggunakan GSAP dan ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    gsap.utils.toArray('section').forEach(section => {
        gsap.to(section, {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
                trigger: section,
                start: "top 80%",
                toggleActions: "play none none none"
            }
        });
    });

    // Animasi Header saat di-scroll
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.backgroundColor = 'rgba(26, 26, 26, 0.9)';
        } else {
            header.style.backgroundColor = 'rgba(26, 26, 26, 0.7)';
        }
    });

    // Validasi form dasar
    const contactForm = document.querySelector('.contact-form');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Formulir berhasil dikirim! (Ini hanya demo)');
        contactForm.reset();
    });
});