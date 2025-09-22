const images = [
  'videos/paletas.mp4',
  'imagenes/78.jpg',
  'imagenes/76.jpg',
  'imagenes/75.jpg',
  'imagenes/74.jpg',
  'imagenes/73.jpg',
  'imagenes/72.jpg',
  'imagenes/71.jpg'
];

let currentIndex = 0;

const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const indicator = document.getElementById('imageIndicator');

function updateImage() {
  const currentSrc = images[currentIndex];
  const isVideo = currentSrc.endsWith('.mp4');

  const oldElement = document.getElementById('carouselImage');
  const newElement = isVideo
    ? document.createElement('video')
    : document.createElement('img');

  newElement.id = 'carouselImage';
  newElement.src = currentSrc;
  newElement.style.width = '100%';
  newElement.style.borderRadius = '12px';
  newElement.style.opacity = '0';
  newElement.style.transition = 'opacity 0.5s ease';

  if (isVideo) {
    newElement.autoplay = true;
    newElement.muted = true;
    newElement.loop = true;
    newElement.playsInline = true;
    newElement.controls = true;
  } else {
    newElement.alt = 'Sabores Nina Paleta';
  }

  oldElement.parentNode.replaceChild(newElement, oldElement);

  setTimeout(() => {
    newElement.style.opacity = '1';
    indicator.textContent = `${currentIndex + 1} / ${images.length}`;
  }, 100);
}


prevBtn.addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  updateImage();
});

nextBtn.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % images.length;
  updateImage();
});

document.addEventListener('DOMContentLoaded', () => {
  updateImage();
});
