// Imágenes para edición especial
const images = {
    1: 'imagenes/2.jpg'
};

const selector = document.getElementById("imageSelector");
const viewer = document.getElementById("imageViewer");

// Cambiar imagen cuando se selecciona una opción
selector.addEventListener("change", () => {
    viewer.style.opacity = 0;
    setTimeout(() => {
        viewer.src = images[selector.value];
        viewer.style.opacity = 1;
    }, 200);
});

// Imagen inicial al cargar la página
document.addEventListener("DOMContentLoaded", () => {
    viewer.src = images[selector.value];
});