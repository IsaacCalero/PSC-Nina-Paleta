// =======================
// SLIDER SECUNDARIO
// =======================
const heroAltBg = document.getElementById('hero-bg');
const heroAltTitle = document.getElementById('hero-text');

const slidesAlt = [
  { image: 'imagenes/100.jpg', text: '¡SIGUENOS EN INSTAGRAM!' },
  { image: 'imagenes/101.jpg', text: '¡SIGUENOS EN FACEBOOK!' },
  { image: 'imagenes/103.jpg', text: '¡SIGUENOS EN TIKTOK!' },
];

let currentAlt = 0;

function changeSlideAlt() {
  const slide = slidesAlt[currentAlt];
  heroAltBg.style.opacity = 0;
  setTimeout(() => {
    heroAltBg.style.backgroundImage = `url(${slide.image})`;
    heroAltTitle.textContent = slide.text;
    heroAltBg.style.opacity = 1;
  }, 500);
  currentAlt = (currentAlt + 1) % slidesAlt.length;
}

// =======================
// VIDEO CONTROL
// =======================
const video = document.getElementById("videoPaletas");

function reproducirConSonido() {
  video.muted = false;
  video.volume = 1;
  video.play();
}

function pausarVideo() {
  video.pause();
}

function ajustarVolumen(valor) {
  video.volume = valor; // valor entre 0 y 1
}

function activarSonido() {
  video.muted = false;
}

function silenciarVideo() {
  video.muted = true;
}

// Activar sonido al hacer clic en el botón de compra (si existiera)
const compraBtn = document.querySelector(".cta-button");
if (compraBtn) {
  compraBtn.addEventListener("click", () => {
    activarSonido();
    video.play();
  });
}

// =======================
// ANIMACIÓN WHATSAPP
// =======================
function animateWhatsApp() {
  const whatsapp = document.querySelector('.whatsapp-float');
  whatsapp.style.animation = 'float 2s ease-in-out';
  setTimeout(() => {
    whatsapp.style.animation = '';
  }, 2000);
}

// =======================
// INICIALIZACIÓN
// =======================
document.addEventListener('DOMContentLoaded', function () {
  changeSlideAlt();
  setInterval(changeSlideAlt, 5000);

  setInterval(animateWhatsApp, 5000);
});
