'use strict';

const atractivos = [
    {
        nombre: 'Museo Santo Cristo',
        tipo: 'Museo',
        ubicacion: 'La Grita',
        foto: '../multimedia/imagenes/museo sto cri.png',
        x: 31,
        y: 69,
        descripcion: 'Un recorrido por la historia y la devoción al Santo Cristo, una de las tradiciones más representativas de La Grita.',
        enlaces: { maps: 'https://maps.app.goo.gl/zi7z5VbY6NkPFCZ38', whatsapp: [''], redes: [{ nombre: 'Instagram', url: 'https://www.instagram.com/fundmuseoscdlg/' }] }
    },
    {
        nombre: 'Museo Titanic',
        tipo: 'Museo',
        ubicacion: 'La Grita',
        foto: '../multimedia/imagenes/museo titanic pagina.png',
        x: 18,
        y: 63,
        descripcion: 'Museo temático dedicado al Titanic, con una propuesta para acercarse a la historia del famoso transatlántico.',
        enlaces: { maps: 'https://maps.app.goo.gl/SHuyBQM3EKdjz2776', whatsapp: ['04249798041'], redes: [{ nombre: 'Instagram', url: 'https://www.instagram.com/museo_del_titanic_venezuela/' }] }
    },
    {
        nombre: 'Parador Turístico La Pradera',
        tipo: 'Parador',
        ubicacion: 'La Grita',
        foto: '../multimedia/imagenes/parador la pradera.png',
        x: 62,
        y: 66,
        descripcion: 'Un parador de ambiente campestre, rodeado por las montañas de Campo Alegre.',
        enlaces: { maps: 'https://maps.app.goo.gl/Vbga2WdkDy3iJDjE7', whatsapp: ['04144200219'], redes: [{ nombre: 'Instagram', url: 'https://www.instagram.com/paradorturisticolapradera/' }] }
    },
    {
        nombre: 'Restaurant El Sabor de Mi Oriente',
        tipo: 'Restaurante',
        ubicacion: 'Jáuregui, Táchira',
        foto: '../multimedia/imagenes/el sabor oriente.png',
        x: 56,
        y: 68,
        descripcion: 'Una propuesta gastronómica de sabores orientales y comida costera venezolana en el corredor turístico de Campo Alegre.',
        enlaces: { maps: 'https://maps.app.goo.gl/iNHVQyxMGksneb9j7', whatsapp: ['04241557724'], redes: [{ nombre: 'Instagram', url: 'https://www.instagram.com/elsabordemioriente/' }] }
    },
    {
        nombre: 'El Rancho de Cristancho',
        tipo: 'Lugar turístico',
        ubicacion: 'Jáuregui, Táchira',
        foto: '../multimedia/imagenes/rancho cristancho.jpg',
        x: 36,
        y: 76,
        descripcion: 'Un destino de ambiente campestre en Tadea, ideal para cambiar el ritmo de la ciudad y disfrutar de una salida en contacto con un entorno más tranquilo.',
        enlaces: { maps: 'https://maps.app.goo.gl/sYANnqU1UCWshH2WA', whatsapp: ['04247244583'], redes: [{ nombre: 'Instagram', url: 'https://www.instagram.com/elranchodecristancho/' }] }
    },
    {
        nombre: 'Casa Valle Andino',
        tipo: 'Lugar turístico',
        ubicacion: 'Jáuregui, Táchira',
        foto: '../multimedia/imagenes/casa valle andino.png',
        x: 50,
        y: 75,
        descripcion: 'Un espacio con identidad andina para hacer una pausa y disfrutar del entorno en Caricuena.',
        enlaces: { maps: 'https://maps.app.goo.gl/pgNNSKBeUBjti7Vj8', whatsapp: ['04242386669'], redes: [{ nombre: 'Instagram', url: 'https://www.instagram.com/casavalleandino/' }] }
    },
    {
        nombre: 'Alambique Año Viejo',
        tipo: 'Lugar de interés',
        ubicacion: 'Jáuregui, Táchira',
        foto: '../multimedia/imagenes/alambique año viejo.png',
        x: 37,
        y: 71,
        descripcion: 'Un alambique que acerca a los visitantes a la tradición local de elaboración de bebidas destiladas.',
        enlaces: { maps: 'https://maps.app.goo.gl/ifaeEppSCV72yemGA', whatsapp: ['04247093930', '04247775018'], redes: [{ nombre: 'Instagram', url: 'https://www.instagram.com/alambiqueviejolg/' }] }
    },
    {
        nombre: 'Parapente La Grita',
        tipo: 'Aventura',
        ubicacion: 'La Grita',
        foto: '../multimedia/imagenes/parapente lg.png',
        x: 25,
        y: 58,
        descripcion: 'Vive La Grita desde el aire con una experiencia de parapente y vistas panorámicas de las montañas andinas.',
        enlaces: { maps: 'https://maps.app.goo.gl/tMVJYyBLzqx5PvQt9', whatsapp: ['04120519194'], redes: [{ nombre: 'Instagram', url: 'https://www.instagram.com/parapente_lagrita/' }] }
    },
    {
        nombre: 'JJ Parapente',
        tipo: 'Aventura',
        ubicacion: 'La Grita',
        foto: '../multimedia/imagenes/jj parapente.png',
        x: 28,
        y: 59,
        descripcion: 'Una alternativa de vuelo en parapente para contemplar los paisajes de La Grita desde otra perspectiva.',
        enlaces: { maps: 'https://maps.app.goo.gl/8yoBASvyoMoXgs8Y9', whatsapp: ['04122252234'], redes: [{ nombre: 'Instagram', url: 'https://www.instagram.com/jjparapente/' }] }
    },
    {
        nombre: 'Aguas Termales Don Cheo',
        tipo: 'Aguas termales',
        ubicacion: 'Jáuregui, Táchira',
        foto: '../multimedia/imagenes/aguas termales don cheo.jpg',
        x: 26,
        y: 79,
        descripcion: 'Un espacio de aguas termales rodeado de vegetación y paisaje montañoso, ideal para relajarse y disfrutar de un plan distinto.',
        enlaces: { maps: 'https://maps.app.goo.gl/BJM615j6J11VFR6o9', whatsapp: ['04247121872'], redes: [{ nombre: 'Instagram', url: 'https://www.instagram.com/aguastermales_lagrita/' }] }
    },
    {
        nombre: 'La Preferida Campo Club',
        tipo: 'Recreación',
        ubicacion: 'Jáuregui, Táchira',
        foto: '../multimedia/imagenes/la preferida cc.png',
        x: 45,
        y: 74,
        descripcion: 'Una piscina para disfrutar de una jornada recreativa en El Surural.',
        enlaces: { maps: 'https://maps.app.goo.gl/bZ5sPU9eWj9B8pi79', whatsapp: ['04243639725'], redes: [{ nombre: 'Instagram', url: 'https://www.instagram.com/la_preferida_campo_club/' }] }
    },
    {
        nombre: 'Area`s Club',
        tipo: 'Recreación',
        ubicacion: 'Jáuregui, Táchira',
        foto: '../multimedia/imagenes/area club.png',
        x: 19,
        y: 68,
        descripcion: 'Una alternativa recreativa para compartir y disfrutar el tiempo libre en Santa Ana del Valle.',
        enlaces: { maps: 'https://maps.app.goo.gl/K7bLRU2Lp1d6QDmf9', whatsapp: ['04147533408', '04247805100'], redes: [{ nombre: 'Instagram', url: 'https://www.instagram.com/areasclublg/' }] }
    },
    {
        nombre: 'Piscina Casa Campo',
        tipo: 'Recreación',
        ubicacion: 'Jáuregui, Táchira',
        foto: '../multimedia/imagenes/casa campo.jpg',
        x: 43,
        y: 64,
        descripcion: 'Un espacio recreativo con piscina para refrescarse y disfrutar una pausa durante la visita a Guanare.',
        enlaces: { maps: '', whatsapp: ['04147031418'], redes: [{ nombre: 'Instagram', url: 'https://www.instagram.com/casacampolg/' }] }
    }
];

const mapaContenedor = document.getElementById('mapa');
const panelMensaje = document.getElementById('mensaje-defecto');
const panelDatos = document.getElementById('datos-turismo');
const botonCerrarInfo = document.getElementById('cerrar-info');
const infoNombre = document.getElementById('info-nombre');
const infoTipo = document.getElementById('info-tipo');
const infoFoto = document.getElementById('info-foto');
const contenedorFoto = document.querySelector('.imagen-hospedaje');
const linkDireccion = document.getElementById('link-direccion');
const infoDescripcion = document.getElementById('info-descripcion');
const seccionContacto = document.getElementById('seccion-contacto');
const seccionWhatsapp = document.getElementById('seccion-whatsapp');
const enlacesWhatsapp = document.getElementById('enlaces-whatsapp');
const seccionRedes = document.getElementById('seccion-redes');
const enlacesRedes = document.getElementById('enlaces-redes');
const RUTA_ICONOS = '../multimedia/iconos/';

const ANCHO_MAPA = 485.6572;
const ALTO_MAPA = 1010.3364;

function agregarIcono(elemento, archivo) {
    const icono = document.createElement('img');
    icono.className = 'icono-interfaz';
    icono.src = `${RUTA_ICONOS}${archivo}`;
    icono.alt = '';
    icono.setAttribute('aria-hidden', 'true');
    elemento.appendChild(icono);
}

function posicionarPines() {
    const { width, height } = mapaContenedor.getBoundingClientRect();
    const escala = Math.min(width / ANCHO_MAPA, height / ALTO_MAPA);
    const anchoRenderizado = ANCHO_MAPA * escala;
    const altoRenderizado = ALTO_MAPA * escala;
    const margenX = (width - anchoRenderizado) / 2;
    const margenY = (height - altoRenderizado) / 2;

    mapaContenedor.querySelectorAll('.pin').forEach(pin => {
        const x = Number(pin.dataset.x) / 100;
        const y = Number(pin.dataset.y) / 100;
        pin.style.left = `${margenX + anchoRenderizado * x - 12}px`;
        pin.style.top = `${margenY + altoRenderizado * y - 21}px`;
    });
}

function mostrarInformacion(lugar) {
    panelMensaje.hidden = true;
    panelDatos.hidden = false;
    infoNombre.textContent = lugar.nombre;
    infoTipo.textContent = lugar.tipo;
    infoFoto.hidden = !lugar.foto;
    infoFoto.src = lugar.foto || '';
    infoFoto.alt = `Foto de ${lugar.nombre}`;
    contenedorFoto.classList.toggle('sin-foto', !lugar.foto);
    infoDescripcion.textContent = lugar.descripcion;
    linkDireccion.href = lugar.enlaces.maps ||
        `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${lugar.nombre}, ${lugar.ubicacion}, Táchira`)}`;

    enlacesWhatsapp.replaceChildren();
    const numerosWhatsapp = Array.isArray(lugar.enlaces.whatsapp)
        ? lugar.enlaces.whatsapp
        : (lugar.enlaces.whatsapp ? lugar.enlaces.whatsapp.split(/[;,/]/) : []);
    const enlacesValidos = numerosWhatsapp
        .map((numero, indice) => {
            const valor = String(numero).trim();
            if (/^https:\/\/wa\.me\/\d+$/i.test(valor)) {
                return { href: valor, etiqueta: `WhatsApp ${indice + 1}` };
            }

            let digitos = valor.replace(/\D/g, '');
            if (digitos.startsWith('00')) digitos = digitos.slice(2);
            if (digitos.startsWith('0')) digitos = `58${digitos.slice(1)}`;
            if (!digitos) return null;

            return { href: `https://wa.me/${digitos}`, etiqueta: `WhatsApp (${valor})` };
        })
        .filter(Boolean);

    enlacesValidos.forEach(enlace => {
        const botonWhatsapp = document.createElement('a');
        botonWhatsapp.className = 'btn-link';
        botonWhatsapp.href = enlace.href;
        botonWhatsapp.target = '_blank';
        botonWhatsapp.rel = 'noopener noreferrer';
        agregarIcono(botonWhatsapp, 'contacto.svg');
        const etiqueta = document.createElement('span');
        etiqueta.textContent = enlace.etiqueta;
        botonWhatsapp.appendChild(etiqueta);
        enlacesWhatsapp.appendChild(botonWhatsapp);
    });
    seccionWhatsapp.hidden = enlacesValidos.length === 0;

    enlacesRedes.replaceChildren();
    const redes = Array.isArray(lugar.enlaces.redes)
        ? lugar.enlaces.redes
        : Object.entries(lugar.enlaces.redes || {}).map(([nombre, url]) => ({ nombre, url }));
    const redesValidas = redes.filter(red => red.url);

    redesValidas.forEach(red => {
        const nombreRed = String(red.nombre || 'Red social');
        const enlace = document.createElement('a');
        enlace.className = 'btn-link';
        enlace.href = red.url;
        enlace.target = '_blank';
        enlace.rel = 'noopener noreferrer';
        if (nombreRed.toLowerCase().includes('instagram')) {
            agregarIcono(enlace, 'instagram.svg');
        }
        const etiqueta = document.createElement('span');
        etiqueta.textContent = `Ver ${nombreRed}`;
        enlace.appendChild(etiqueta);
        enlacesRedes.appendChild(enlace);
    });
    seccionRedes.hidden = redesValidas.length === 0;
    seccionContacto.hidden = enlacesValidos.length === 0 && redesValidas.length === 0;
}

function inicializarMapa() {
    atractivos.forEach(lugar => {
        const pin = document.createElement('div');
        pin.className = 'pin';
        pin.dataset.x = lugar.x;
        pin.dataset.y = lugar.y;
        pin.setAttribute('aria-label', `${lugar.nombre}, ${lugar.ubicacion}`);
        pin.setAttribute('role', 'button');
        pin.setAttribute('tabindex', '0');
        pin.title = `${lugar.nombre} — ${lugar.ubicacion}`;

        const chincheta = document.createElement('span');
        chincheta.className = 'chinche-pin';
        chincheta.setAttribute('aria-hidden', 'true');
        pin.appendChild(chincheta);

        const vistaPrevia = document.createElement('div');
        vistaPrevia.className = 'vista-previa';
        if (lugar.foto) {
            const imagenPrevia = document.createElement('img');
            imagenPrevia.src = lugar.foto;
            imagenPrevia.alt = '';
            vistaPrevia.appendChild(imagenPrevia);
        }

        const nombrePrevia = document.createElement('span');
        nombrePrevia.textContent = lugar.nombre;
        vistaPrevia.appendChild(nombrePrevia);
        pin.appendChild(vistaPrevia);

        pin.addEventListener('click', event => {
            event.stopPropagation();
            mostrarInformacion(lugar);
        });
        pin.addEventListener('keydown', event => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                mostrarInformacion(lugar);
            }
        });
        mapaContenedor.appendChild(pin);
    });

    posicionarPines();
    window.addEventListener('resize', posicionarPines);
}

function cerrarInformacion() {
    panelDatos.hidden = true;
    panelMensaje.hidden = false;
}

document.addEventListener('DOMContentLoaded', () => {
    inicializarMapa();
    botonCerrarInfo.addEventListener('click', cerrarInformacion);
});