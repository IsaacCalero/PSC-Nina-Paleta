// Lista de imágenes y videos
const images = [
  'videos/HH.mp4',
  'imagenes/19.jpg',
  'videos/cocteles.mp4',
  'imagenes/30.jpg',
  'imagenes/31.jpg',
  'imagenes/S.jpg',
  'imagenes/5.jpg'
];

let currentIndex = 0;

const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const indicator = document.getElementById('imageIndicator');

// Actualizar imagen o video en el carrusel
function updateImage() {
  const currentSrc = images[currentIndex];
  const isVideo = currentSrc.endsWith('.mp4');

  const oldElement = document.getElementById('carouselImage');

  // Detener y limpiar el video anterior si existe
  if (oldElement.tagName.toLowerCase() === 'video') {
    oldElement.pause();
    oldElement.src = '';
  }

  // Crear nuevo elemento visual
  const newElement = isVideo ? document.createElement('video') : document.createElement('img');
  newElement.id = 'carouselImage';
  newElement.src = currentSrc;
  newElement.style.width = '100%';
  newElement.style.borderRadius = '12px';
  newElement.style.opacity = '0';
  newElement.style.transition = 'opacity 0.5s ease';

  if (isVideo) {
    newElement.autoplay = true;
    newElement.muted = false;
    newElement.loop = true;
    newElement.playsInline = true;
   setTimeout(() => {
      newElement.play().catch(() => {
        console.warn('El navegador bloqueó el autoplay con sonido');
      });
    }, 100);
  } else {
    newElement.alt = 'Licores Nina Paleta';
  }

  oldElement.parentNode.replaceChild(newElement, oldElement);

  setTimeout(() => {
    newElement.style.opacity = '1';
    indicator.textContent = `${currentIndex + 1} / ${images.length}`;
  }, 100);
}

document.addEventListener('click', () => {
  const video = document.getElementById('carouselImage');
  if (video && video.tagName.toLowerCase() === 'video') {
    video.muted = false;
    video.volume = 1;
    video.play().catch(() => {
      console.warn('Autoplay con sonido sigue bloqueado');
    });
  }
}, { once: true }); 


// Navegación
prevBtn.addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  updateImage();
});

nextBtn.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % images.length;
  updateImage();
});

// Inicializar al cargar
document.addEventListener('DOMContentLoaded', () => {
  updateImage();
});
