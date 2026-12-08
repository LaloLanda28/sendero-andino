'use strict';

const platillos = [
    { nombre: "Quesadilla", img: "../multimedia/imagenes/quesadilla.png", ingredientes: ["Secreto"], curiosidad: "Las quesadillas de La Grita fueron declaradas Patrimonio Histórico, Cultural y Gastronómico del estado Táchira el 6 de junio de 2024 por el Consejo Legislativo del estado Táchira." },
    { nombre: "Almojábana", img: "../multimedia/imagenes/almojabana.jpeg", ingredientes: ["Almidón de yuca", "Queso blanco andino", "Mantequilla", "Huevos", "Leche", "Sal"], curiosidad: null },
    { nombre: "Pan Peregrino", img: "../multimedia/imagenes/pan peregrino.jpg", ingredientes: ["Harina de trigo", "Azúcar", "Coco", "Naranja", "Leche", "Mantequilla", "Huevos"], curiosidad: "Es preparado en los días 4, 5 y 6 de agosto, por motivo de la llegada de los peregrinos que vienen a visitar al Santo Cristo de La Grita." },
    { nombre: "Dulces Típicos", img: "../multimedia/imagenes/dulces tipicos.png", ingredientes: ["Lechosa verde", "Papelón", "Higos", "Azúcar", "Clavos de olor", "Leche (para los dulces de leche)", "Canela"], curiosidad: null },
    { nombre: "Chicha Andina", img: "../multimedia/imagenes/chicha.png", ingredientes: ["Arroz", "Guarapo de piña fermentado", "Papelón", "Canela", "Clavos"], curiosidad: null },
    { nombre: "Pastel", img: "../multimedia/imagenes/pasteles-andinos.jpg", ingredientes: ["Harina de trigo", "Mantequilla", "Agua", "Queso", "Carne molida", "Arroz", "Guiso andino", "Huevo cocido"], curiosidad: null },
    { nombre: "Pizca Andina", img: "../multimedia/imagenes/pisca-andina.png", ingredientes: ["Caldo de pollo o res", "Papas", "Leche", "Queso", "Cilantro", "Cebolla", "Huevos"], curiosidad: null },
    { nombre: "Paledonia", img: "../multimedia/imagenes/paledonias.jpg", ingredientes: ["Harina de trigo", "Papelón oscuro", "Bicarbonato", "Canela", "Clavos de olor"], curiosidad: null }
];

const DOM = {
    nomPrev: document.getElementById('nom-prev'), imgPrev: document.getElementById('img-prev'),
    nomCenter: document.getElementById('nom-center'), imgCenter: document.getElementById('img-center'),
    nomNext: document.getElementById('nom-next'), imgNext: document.getElementById('img-next'),
    centerItem: document.getElementById('item-center'),
    carousel: document.querySelector('.carousel-container'),
    prevBtn: document.getElementById('prev-btn'), nextBtn: document.getElementById('next-btn'),
    defaultMsg: document.getElementById('default-msg'), previewContent: document.getElementById('preview-content'),
    closeBtn: document.getElementById('close-btn'), previewTitle: document.getElementById('preview-title'),
    ingredientsSection: document.getElementById('ingredients-section'), previewIngredients: document.getElementById('preview-ingredients'),
    specialContent: document.getElementById('special-content')
};

let currentIndex = 0;
let carouselTimer = null;
let isPaused = false;
const ROTATION_SPEED = 3000;

const updateCarousel = (direction = null) => {
    const total = platillos.length;
    const prevIndex = (currentIndex - 1 + total) % total;
    const nextIndex = (currentIndex + 1) % total;

    DOM.nomPrev.textContent = platillos[prevIndex].nombre;
    DOM.imgPrev.src = platillos[prevIndex].img;
    DOM.imgPrev.alt = `Imagen de ${platillos[prevIndex].nombre}`;

    DOM.nomCenter.textContent = platillos[currentIndex].nombre;
    DOM.imgCenter.src = platillos[currentIndex].img;
    DOM.imgCenter.alt = `Imagen de ${platillos[currentIndex].nombre}`;

    DOM.nomNext.textContent = platillos[nextIndex].nombre;
    DOM.imgNext.src = platillos[nextIndex].img;
    DOM.imgNext.alt = `Imagen de ${platillos[nextIndex].nombre}`;

    DOM.carousel.classList.remove('slide-next', 'slide-prev');
    if (direction) {
        void DOM.carousel.offsetWidth;
        DOM.carousel.classList.add(`slide-${direction}`);
    }
};

const nextSlide = () => {
    if (isPaused) return;
    currentIndex = (currentIndex + 1) % platillos.length;
    updateCarousel('next');
};

const showPreviousSlide = () => {
    currentIndex = (currentIndex - 1 + platillos.length) % platillos.length;
    updateCarousel('prev');
};

const showNextSlide = () => {
    currentIndex = (currentIndex + 1) % platillos.length;
    updateCarousel('next');
};

const startCarousel = () => {
    isPaused = false;
    carouselTimer = setInterval(nextSlide, ROTATION_SPEED);
};

const stopCarousel = () => {
    isPaused = true;
    clearInterval(carouselTimer);
};

const renderPreview = (comida) => {
    DOM.defaultMsg.hidden = true;
    DOM.previewContent.hidden = false;
    DOM.closeBtn.style.display = 'block';
    
    DOM.specialContent.innerHTML = '';
    DOM.ingredientsSection.hidden = false;
    
    DOM.previewTitle.textContent = comida.nombre;
    DOM.previewIngredients.replaceChildren(
        ...comida.ingredientes.map((ingrediente) => {
            const item = document.createElement('li');
            item.textContent = ingrediente;
            return item;
        })
    );

   if (comida.nombre === "Quesadilla") {
        DOM.ingredientsSection.hidden = true;
        DOM.specialContent.insertAdjacentHTML('beforeend', `
            <div class="secret-container">
                <img src="../multimedia/imagenes/foto_avatares.jpeg" alt="Avatares haciendo silencio" class="silence-img">
                <div>
                    <h4>¡La receta es SECRETA!</h4>
                    <p>Sus ingredientes exactos y preparación se guardan con recelo.</p>
                </div>
            </div>
        `);
    }
    if (["Quesadilla", "Pan Peregrino"].includes(comida.nombre) && comida.curiosidad) {
        DOM.specialContent.insertAdjacentHTML('beforeend', `
            <div class="curiosity-box">
                <strong>Curiosidad:</strong> ${comida.curiosidad}
            </div>
        `);
    }
};

DOM.centerItem.addEventListener('click', () => {
    stopCarousel();
    renderPreview(platillos[currentIndex]);
});

DOM.centerItem.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        stopCarousel();
        renderPreview(platillos[currentIndex]);
    }
});

DOM.prevBtn.addEventListener('click', showPreviousSlide);
DOM.nextBtn.addEventListener('click', showNextSlide);

DOM.closeBtn.addEventListener('click', () => {
    DOM.defaultMsg.hidden = false;
    DOM.previewContent.hidden = true;
    DOM.closeBtn.style.display = 'none';
    startCarousel();
});

document.addEventListener('DOMContentLoaded', () => {
    updateCarousel();
    startCarousel();
});