// =======================
// SLIDER HERO ALTERNATIVO
// =======================
const heroAltBg = document.querySelector('.hero-alt-bg');
const heroAltTitle = document.querySelector('.hero-alt-content h1');

const slidesAlt = [
  { image: 'imagenes/M.jpg', text: '¡CONÓCENOS!' },
  { image: 'imagenes/W.jpg', text: '¡VISÍTANOS!' },
  { image: 'imagenes/20.jpg', text: '¡VISÍTANOS!' },
  { image: 'imagenes/J.jpg', text: '¡VISÍTANOS!' }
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
// VIDEO QUIÉNES SOMOS + BOTÓN DE SONIDO
// =======================
function configurarVideoQuienes() {
  const video = document.getElementById('videoQuienes');
  const toggleBtn = document.getElementById('toggleSound');

  if (!video || !toggleBtn) return;

  video.muted = true;
  video.play().catch(() => {
    console.warn('Autoplay bloqueado por el navegador');
  });

  toggleBtn.addEventListener('click', () => {
    video.muted = !video.muted;
    toggleBtn.textContent = video.muted ? '🔇 Activar sonido' : '🔊 Silenciar sonido';
  });
}


document.addEventListener('DOMContentLoaded', function () {
  changeSlideAlt();

  setInterval(changeSlideAlt, 5000);

  setInterval(animateWhatsApp, 5000);

  configurarVideoQuienes();
});
