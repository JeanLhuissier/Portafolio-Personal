// Hover de links del inicio
const links = document.querySelectorAll('.links-contenedores a');

links.forEach(link => {
    link.addEventListener('mouseover', () => {
        link.style.color = 'cyan';
        link.style.borderColor = 'cyan';
    });

    link.addEventListener('mouseout', () => {
        link.style.color = '';
        link.style.borderColor = '';
    });
});


/* === NAVBAR Ocultar / mostrar según scroll === */
let lastScroll = 0;
const navbar = document.querySelector(".navbar-custom");

window.addEventListener("scroll", () => {
    const currentScroll = window.scrollY;

    // Cambia estilo al hacer scroll
    if (currentScroll > 20) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }

    // Oculta al bajar / Muestra al subir
    if (currentScroll > lastScroll && currentScroll > 150) {
        navbar.classList.add("hide");
    } else {
        navbar.classList.remove("hide");
    }

    lastScroll = currentScroll;
});


/* === ANIMACIÓN FADE DE SECCIONES === */
const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    },
    { threshold: 0.2 }
);

// Activar animación
document.querySelectorAll(".fade-section").forEach(sec => observer.observe(sec));
