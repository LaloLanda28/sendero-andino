'use strict';

const historiaLaGrita = [
    {
        id: 'p1',
        periodo: '6000 a.C.',
        eventos: [
            'Ocurren los primeros asentamientos humanos en la zona andina.',
        ],
        fotos: [
            '../multimedia/imagenes/prehispanicos.jpg'
        ]
    },
    {
        id: 'p2',
        periodo: 'Siglo XVI',
        eventos: [
            '1558: Llegada de expediciones colonizadoras al territorio y se realiza la primera misa en el Llano de la Santa Cruz (Actual Plaza Sucre).',
            '1560: Paso de expediciones colonizadoras por Pueblo Hondo.',
            'Día de Lazaro de 1576: Fundación oficial de La Grita por el Capitán Francisco de Cáceres.',
            '1579: Empieza la veneración a la Virgen de los Ángeles.',
            '1580: Se construye el convento de Santa Clara y la primera escuela de pintura.',
            '1581: Primeros registros de la aldea Quebrada de San José.',
            '1595: Se realiza la primera capilla en la aldea Tadea.'
        ],
        fotos: [
            '../multimedia/imagenes/la grita siglo xvi.webp',
            '../multimedia/imagenes/francisco de caceres.jpeg',
            '../multimedia/imagenes/virgen angeles vieja.png'
        ]
    },
    {
        id: 'p3',
        periodo: 'Siglo XVII',
        eventos: [
            '3/2/1610: Un fuerte terremoto destruye parte de la población.',
            '14/3/1610: Ocurre el milagro del Santo Cristo de La Grita.',
            '18/7/1620: Primeros registros de la aldea Agua Viva (actual Agua Días).',
            '1629: Primeros registros del sector Campo Alegre.'
        ],
        fotos: [
            '../multimedia/imagenes/milagro santo cristo.jpg'
        ]
    },
    {
        id: 'p4',
        periodo: 'Siglo XVIII',
        eventos: [
            '1779: Se crea la bandera del municipio y el convento de Santa Clara es abandonado.',
            '1781: Ocurre la Rebelión Comunera encabezada por Juan José García de Hevia.',
            '8/4/1790: Primeros registros del sector Llano de los Zambrano',
            '28/9/1796: Primeros registros de la aldea Guanare.',
            '1798: Creación de la cruz de la capilla de La Espinoza.',
            '1800: Primeros registros del sector La Granja.'
        ],
        fotos: [
            '../multimedia/imagenes/garcía de hevia.png',
            '../multimedia/imagenes/3840px-BAND-S-Jauregui.svg.png'
        ]
    },
    {
        id: 'p5',
        periodo: 'Siglo XIX',
        eventos: [
            '17/4/1813: Paso de Simón Bolívar durante la Campaña Admirable.',
            '1830: Se crea la primera escuela pública y llega el Mariscal Antonio José de Sucre.',
            '1845: La aldea Agua Viva es renombrada como Agua Días.',
            '1858: Primeros registros del sector El Surural.',
            '5/4/1866: Nace Emilio Constantino Guerrero.',
            '26/5/1873: Juan Hilario Bosset fallece en Las Porqueras, dando así el nombre con el que se reconoce el parque de la comunidad.',
            '6/8/1883: Llega el Monseñor Jáuregui como vicario de la parroquia del Espíritu Santo, además, proclama que cada 6 de agosto se celebre el día del Santo Cristo de La Grita.',
            '1/1/1884: Monseñor Jáuregui funda el Colegio Parroquial "Sagrado Corazón de Jesús".',
            '1889: Se construye la actual Basílica del Espíritu Santo y el doctor José Gregorio Hernández visita la ciudad.',
            '19/11/1896: Se construye la columna de El Calvario en honor al aniversario sacerdotal de Monseñor Jáuregui.'
        ],
        fotos: [
            '../multimedia/imagenes/santo cristo 1892 ext.png',
            '../multimedia/imagenes/casa vieja bolivar.png',
            '../multimedia/imagenes/Monseñor Jesús m Jáuregui.jpg',
            '../multimedia/imagenes/emilio c g foto.jpg'
        ]
    },
    {
        id: 'p6',
        periodo: 'Siglo XX',
        eventos: [
            '1904: Emilio Constantino Guerrero publica la novela Lucía.',
            '1/8/1914: Se renombra la plaza Páez a Jáuregui y La Grita gana reconocimiento como "La Atenas del Táchira".',
            '29/9/1915: Nace Miguel Antonio Salas en Sabana Grande, primer sacerdote eudista venezolano.',
            '29/9/1932: Se crea el Colegio "Santa Rosa de Lima".',
            '1933: Se crea el seminario Kermaria.',
            '1936: Se crea el puente de la carrera 6, que conduce al cementerio.',
            '26/9/1952: Se crea el Liceo Militar "Monseñor Jáuregui".',
            '1/11/1956: Se crea la escuela de música "Santa Cecilia".',
            '23/1/1958: Se crea el barrio Ajuro (actualmente conocido como Barrio Fátima).',
            '1960: Se demuele la capilla de la Santa Cruz.',
            '19/4/1967: Se funda la avenida Francisco de Cáceres.',
            '1968: Se crea el puente de la carrera 9, que conduce al sector Santa Rosa y el Liceo Civil "Ángel María Duque".',
            '31/7/1969: Se consagra la actual Iglesia de los Ángeles.',
            '1970: Se crea la comunidad gnóstica "El Himalaya" y la casa de la cultura "Don Pepe Melani".',
            '5/8/1972: Pueblo Hondo es declarada capital de la parroquia civil Emilio Constantino Guerrero.',
            '1976: Se crea el escudo del municipio Jáuregui.',
            '7/9/1981: Se demuele el seminario Kermaria para dar paso a la creación de la urbanización El Molino.',
            '1994: Se crea la parroquia civil Monseñor Miguel Antonio Salas y el museo dedicado al Titanic.'
        ],
        fotos: [
            '../multimedia/imagenes/historia1.jpeg',
            '../multimedia/imagenes/historia9.jpg',
            '../multimedia/imagenes/kermaria.jpg',
            '../multimedia/imagenes/venegara 1956.jpg',
            '../multimedia/imagenes/parque las porqueras 70s.jpg',
            '../multimedia/imagenes/calle 2 vieja.jpg',
            '../multimedia/imagenes/plaza jauregui vieja.jpg',
            '../multimedia/imagenes/limijau1958.jpg',
        ]
    },
    {
        id: 'p7',
        periodo: 'Siglo XXI',
        eventos: [
            '29/6/2001: Se crea el museo Santo Cristo de La Grita.',
            '1/8/2009: Se corona canónicamente la imagen de la Virgen de los Ángeles.',
            '7/9/2010: La imagen del Santo Cristo es declarada como monumento nacional.',
            '15/11/2014: Se consagra el Santuario Diocesano del Santo Cristo de La Grita.',
            '6/6/2024: La ciudad de La Grita es declarada como Ciudad Primogénita del Táchira y la quesadilla es reconocida como patrimonio cultural y gastronómico.'
        ],
        fotos: [
            '../multimedia/imagenes/creacion santuario.jpg',
            '../multimedia/imagenes/400 años santo cristo.jpg',
            '../multimedia/imagenes/calle 2 2010.jpg'
        ]
    }
];

const pistaPergaminos = document.getElementById('pista-pergaminos');
const btnAnt = document.getElementById('btn-ant');
const btnSig = document.getElementById('btn-sig');
const mensajeInvitacion = document.getElementById('mensaje-invitacion');
const contenidoEventos = document.getElementById('contenido-eventos');
const btnCerrar = document.getElementById('btn-cerrar');
const tituloPeriodo = document.getElementById('titulo-periodo');
const listaDinamica = document.getElementById('lista-dinamica');
const galeriaDinamica = document.getElementById('galeria-dinamica');

let currentIndex = 0;

function obtenerPasoCarrusel() {
    const primerPergamino = document.querySelector('.pergamino');
    const gap = parseFloat(getComputedStyle(pistaPergaminos).gap || 0);
    if (!primerPergamino) return 180;
    return primerPergamino.getBoundingClientRect().width + gap;
}

function actualizarEstadoBotones() {
    const maxScroll = Math.max(0, pistaPergaminos.scrollWidth - pistaPergaminos.clientWidth);
    btnAnt.disabled = pistaPergaminos.scrollLeft <= 6;
    btnSig.disabled = pistaPergaminos.scrollLeft >= maxScroll - 6;
}

function actualizarActivoSegunScroll() {
    const paso = obtenerPasoCarrusel();
    if (!paso) return;

    const index = Math.round(pistaPergaminos.scrollLeft / paso);
    currentIndex = Math.min(Math.max(index, 0), historiaLaGrita.length - 1);

    const pergaminos = document.querySelectorAll('.pergamino');
    pergaminos.forEach((pergamino, idx) => {
        pergamino.classList.toggle('active', idx === currentIndex);
    });

    actualizarEstadoBotones();
}

function moverCarrusel(direccion) {
    const paso = obtenerPasoCarrusel();
    const maxScroll = Math.max(0, pistaPergaminos.scrollWidth - pistaPergaminos.clientWidth);
    const siguiente = Math.min(Math.max(pistaPergaminos.scrollLeft + direccion * paso, 0), maxScroll);
    pistaPergaminos.scrollTo({ left: siguiente, behavior: 'smooth' });
}

function inicializarLineaTiempo() {
    if (!pistaPergaminos) return;

    historiaLaGrita.forEach((data, index) => {
        const pergamino = document.createElement('div');
        pergamino.className = 'pergamino';
        pergamino.textContent = data.periodo;
        pergamino.setAttribute('title', `Ver eventos de ${data.periodo}`);
        pergamino.setAttribute('tabindex', '0');
        pergamino.setAttribute('role', 'button');
        pergamino.setAttribute('aria-label', `Ver eventos de ${data.periodo}`);

        pergamino.addEventListener('click', () => mostrarDetalles(data, index));
        pergamino.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                mostrarDetalles(data, index);
            }
        });

        pistaPergaminos.appendChild(pergamino);
    });

    pistaPergaminos.addEventListener('scroll', actualizarActivoSegunScroll, { passive: true });
    window.addEventListener('resize', () => {
        actualizarActivoSegunScroll();
    });

    actualizarCarrusel();
}

function actualizarCarrusel() {
    const pergaminos = document.querySelectorAll('.pergamino');
    if (!pergaminos.length) return;

    const paso = obtenerPasoCarrusel();
    const maxScroll = Math.max(0, pistaPergaminos.scrollWidth - pistaPergaminos.clientWidth);
    const objetivo = Math.min(currentIndex * paso, maxScroll);
    pistaPergaminos.scrollTo({ left: objetivo, behavior: 'smooth' });

    pergaminos.forEach((pergamino, index) => {
        pergamino.classList.toggle('active', index === currentIndex);
    });

    actualizarEstadoBotones();
}

function mostrarDetalles(data, index) {
    if (!mensajeInvitacion || !contenidoEventos || !tituloPeriodo || !listaDinamica || !galeriaDinamica) return;

    currentIndex = index;
    actualizarCarrusel();

    mensajeInvitacion.hidden = true;
    contenidoEventos.hidden = false;

    tituloPeriodo.textContent = `Eventos: ${data.periodo}`;

    listaDinamica.innerHTML = '';
    data.eventos.forEach((evento) => {
        const li = document.createElement('li');
        li.textContent = evento;
        listaDinamica.appendChild(li);
    });

    galeriaDinamica.replaceChildren();
    data.fotos.forEach((foto, indexFoto) => {
        const imagen = document.createElement('img');
        imagen.src = foto;
        imagen.alt = `Imagen ${indexFoto + 1} de ${data.periodo}`;
        galeriaDinamica.appendChild(imagen);
    });
}

btnAnt?.addEventListener('click', () => {
    if (btnAnt.disabled) return;
    currentIndex = Math.max(currentIndex - 1, 0);
    moverCarrusel(-1);
});

btnSig?.addEventListener('click', () => {
    if (btnSig.disabled) return;
    currentIndex = Math.min(currentIndex + 1, historiaLaGrita.length - 1);
    moverCarrusel(1);
});

btnCerrar?.addEventListener('click', () => {
    if (!mensajeInvitacion || !contenidoEventos) return;
    contenidoEventos.hidden = true;
    mensajeInvitacion.hidden = false;
});

document.addEventListener('DOMContentLoaded', inicializarLineaTiempo);
