// Slider para la sección hero
const heroAltBg = document.querySelector('.hero-alt-bg');
const heroAltTitle = document.querySelector('.hero-alt-content h1');

const slidesAlt = [
    {
        image: 'imagenes/L2.jpg',
        text: '¡Visitanos!'
    }
];

let currentAlt = 0;

function changeSlideAlt() {
    const slide = slidesAlt[currentAlt];
    heroAltBg.style.opacity = 0;
    setTimeout(function() {
        heroAltBg.style.backgroundImage = 'url(' + slide.image + ')';
        heroAltTitle.textContent = slide.text;
        heroAltBg.style.opacity = 1;
    }, 500);
    currentAlt = (currentAlt + 1) % slidesAlt.length;
}

// Animación flotante para WhatsApp
function animateWhatsApp() {
    const whatsapp = document.querySelector('.whatsapp-float');
    whatsapp.style.animation = 'float 2s ease-in-out';
    setTimeout(function() {
        whatsapp.style.animation = '';
    }, 2000);
}

// Inicializar todo cuando el DOM esté cargado
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar slider
    changeSlideAlt();
    setInterval(changeSlideAlt, 5000);
    
    // Animación periódica de WhatsApp
    setInterval(animateWhatsApp, 5000);
});