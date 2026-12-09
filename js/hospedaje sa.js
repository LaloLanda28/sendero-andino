'use strict';

function crearHospedajesParroquia(idInicial, parroquia, hospedajesParroquia) {
    return hospedajesParroquia.map((datos, indice) => {
        const enlaceDireccion = datos.linkDireccion ||
            (/^https?:\/\//i.test(datos.direccion || '') ? datos.direccion : '');
        const consulta = encodeURIComponent(`${datos.direccion && !enlaceDireccion ? datos.direccion : datos.nombre}, ${parroquia}, Jáuregui, Táchira`);

        return {
            ...datos,
            id: idInicial + indice,
            parroquia,
            direccion: datos.direccion || '',
            telefono: datos.telefono || '',
            foto: datos.foto || '',
            servicios: datos.servicios || [],
            enlaces: {
                maps: enlaceDireccion || `https://maps.google.com/?q=${consulta}`,
                whatsapp: datos.whatsapp || '',
                instagram: datos.instagram || ''
            }
        };
    });
}

const hospedajes = [
    ...crearHospedajesParroquia(1, 'Miguel Antonio Salas', [
        {
            nombre: 'Posada Turística El Tizón Andino',
            foto: '../multimedia/imagenes/psdatizon.jpeg',
            x: 42, y: 47,
            linkDireccion: '',
            whatsapp: ['04247671241'],
            instagram: 'https://www.instagram.com/eltizonandino/',
            servicios: ['Restaurante', 'Estacionamiento', 'Ruta turística', 'Áreas de esparcimiento', 'Internet']
        },
        {
            nombre: 'Posada Doña Juana',
            foto: '../multimedia/imagenes/posada2.jpeg',
            x: 42, y: 54,
            linkDireccion: 'https://maps.app.goo.gl/MM1VhXecWeANR6oZ6',
            whatsapp: ['04247671241'],
            instagram: 'https://www.instagram.com/posadadonajuana.lagrita/',
            servicios: ['Restaurante', 'Estacionamiento', 'Ruta turística', 'Parque infantil', 'Internet']
        },
        {
            nombre: 'Posada San Telmo',
            foto: '../multimedia/imagenes/posadaST.png',
            x: 55, y: 46,
            linkDireccion: 'https://maps.app.goo.gl/vMRq7jTG1YqcvSCf8',
            whatsapp: ['04167785238'],
            instagram: 'https://www.instagram.com/posada_santhelmo/',
            servicios: ['Restaurante', 'Estacionamiento', 'Ruta turística', 'Parque infantil', 'Internet']
        },
        {
            nombre: 'Posada Los Páramos',
            foto: '../multimedia/imagenes/posadaLP.jpeg',
            x: 52, y: 50,
            linkDireccion: 'https://maps.app.goo.gl/V6h5VDFtf3tUQsHKA',
            whatsapp: ['04161790692', '04146329316', '04247374206'],
            instagram: 'https://www.instagram.com/posada_losparamoslg/',
            servicios: ['Restaurante', 'Estacionamiento', 'Ruta turística', 'Parque infantil', 'Internet']
        },
        {
            nombre: 'Posada La Casona de Gloria',
            foto: '../multimedia/imagenes/posada1.jpeg',
            x: 48, y: 50,
            linkDireccion: 'https://maps.app.goo.gl/EQUdiA9V5KfazNx28',
            whatsapp: ['04247556039', '04122901678'],
            instagram: '',
            servicios: ['Restaurante', 'Estacionamiento', 'Ruta turística', 'Parque infantil', 'Internet']
        }
    ]),
    ...crearHospedajesParroquia(6, 'La Grita', [
        {
            nombre: 'Hotel Montaña',
            foto: '../multimedia/imagenes/hotelMontaña.jpeg',
            x: 52, y: 60,
            linkDireccion: 'https://maps.app.goo.gl/yJtTKDVpfrELDHB76',
            whatsapp: ['04247577770'],
            instagram: 'https://www.instagram.com/hotelmontanalg/',
            servicios: ['Restaurante', 'Estacionamiento', 'Ruta turística', 'Parque infantil / Atracciones recreativas', 'Internet']
        },
        {
            nombre: 'Hotel Los Naranjos',
            foto: '../multimedia/imagenes/hotelNaranjos.jpeg',
            x: 41, y: 68,
            linkDireccion: 'https://maps.app.goo.gl/czpnMfYN3t1MnRvg6',
            whatsapp: ['04247566798'],
            instagram: 'https://www.instagram.com/hotellosnaranjos/',
            servicios: ['Estacionamiento', 'Ruta turística', 'Salón de usos múltiples', 'Internet']
        },
        {
            nombre: 'Hotel Andino',
            foto: '../multimedia/imagenes/hotelAndino.jpeg',
            x: 39, y: 69,
            linkDireccion: 'https://maps.app.goo.gl/xVhasXZqUoe8j4T76',
            whatsapp: ['04247017629'],
            instagram: 'https://www.instagram.com/hotelandino.lagrita/',
            servicios: ['Cafetín', 'Estacionamiento', 'Ruta turística', 'Internet']
        },
        {
            nombre: 'Hotel Frailejón Suite',
            foto: '../multimedia/imagenes/hotelFrailejon.jpeg',
            x: 32, y: 75,
            linkDireccion: 'https://maps.app.goo.gl/NwAH8ckcxoUqP3Hs6',
            whatsapp: ['04247207996'],
            instagram: 'https://www.instagram.com/hotelfrailejonsuite/',
            servicios: ['Estacionamiento', 'Ruta turística', 'Salón de reuniones', 'Internet']
        },
        {
            nombre: 'Hotel Campo Club Borriquero',
            foto: '../multimedia/imagenes/hotel CCBo.png',
            x: 24, y: 72,
            linkDireccion: 'https://maps.app.goo.gl/TZvUp5StXYDQhL2o7',
            whatsapp: ['04247671241'],
            instagram: 'https://www.instagram.com/campoclubborriquero/',
            servicios: ['Estacionamiento', 'Ruta turística', 'Internet']
        },
        {
            nombre: 'Posada El Romeral',
            foto: '../multimedia/imagenes/posada ERom.png',
            x: 68, y: 61,
            linkDireccion: 'https://maps.app.goo.gl/d36m7dxzwLEtTdwD9',
            whatsapp: ['04147281493'],
            instagram: 'https://www.instagram.com/posada.elromeral/',
            servicios: ['Cocina al servicio del huésped', 'Estacionamiento', 'Ruta turística', 'Parque infantil', 'Internet']
        },
        {
            nombre: 'Posada Campo Alegre',
            foto: '../multimedia/imagenes/posada CAle.png',
            x: 59, y: 61,
            linkDireccion: 'https://maps.app.goo.gl/RkgC6B3DhYbbesty7',
            whatsapp: ['04147407169'],
            instagram: 'https://www.instagram.com/posadacampoalegrelagrita/',
            servicios: ['Estacionamiento', 'Ruta turística', 'Parque infantil', 'Internet']
        },
        {
            nombre: 'Posada Don Eleazar',
            foto: '../multimedia/imagenes/posada DEle.png',
            x: 62, y: 60,
            linkDireccion: 'https://maps.app.goo.gl/mZ912W8M2VE1iDzp8',
            whatsapp: ['04247000502', '04247701771', '04247315373'],
            instagram: 'https://www.instagram.com/posadadoneleazar/',
            servicios: ['Restaurante', 'Estacionamiento', 'Ruta turística', 'Parque infantil', 'Internet']
        },
        {
            nombre: 'Posada Cielobel',
            foto: '../multimedia/imagenes/posada cie.png',
            x: 50, y: 61,
            linkDireccion: 'https://maps.app.goo.gl/M6HaQbKL85u4bdwMA',
            whatsapp: ['04247315373'],
            instagram: 'https://www.instagram.com/posada_cielobel_lagrita/',
            servicios: ['Cocina a la orden del huésped', 'Estacionamiento', 'Ruta turística', 'Áreas de esparcimiento', 'Internet']
        },
        {
            nombre: 'Posada Quimor',
            foto: '../multimedia/imagenes/posada Qui.png',
            x: 62, y: 66,
            linkDireccion: 'https://maps.app.goo.gl/pBcvk4WxX4oV9n719',
            whatsapp: ['04143764803', '04143760778'],
            instagram: 'https://www.instagram.com/_posadaquimor.lg/',
            servicios: ['Restaurante', 'Estacionamiento', 'Ruta turística', 'Piscina', 'Internet']
        },
        {
            nombre: 'Posada Turística Santo Cristo',
            foto: '../multimedia/imagenes/posadaSto.jpeg',
            x: 60, y: 68,
            linkDireccion: 'https://maps.app.goo.gl/78ZJJteAtaNs7hnt9',
            whatsapp: ['04147303656'],
            instagram: 'https://www.instagram.com/posadasantocristo/',
            servicios: ['Restaurante', 'Estacionamiento', 'Ruta turística', 'Internet']
        },
        {
            nombre: 'Posada Laguna Grande',
            foto: '../multimedia/imagenes/posadaLG.jpeg',
            x: 57, y: 70,
            linkDireccion: 'https://maps.app.goo.gl/FbptNGTd2nqfSmGp8',
            whatsapp: ['04247503080'],
            instagram: 'https://www.instagram.com/posadalagunagrandelg/',
            servicios: ['Desayuno / Cocina a la orden del huésped', 'Estacionamiento', 'Ruta turística', 'Internet']
        },
        {
            nombre: 'Posada y Panadería El Ovejo',
            foto: '../multimedia/imagenes/posadaOvejo.jpeg',
            x: 52, y: 72,
            linkDireccion: 'https://maps.app.goo.gl/VnbFu9dPSdBoa5eR6',
            whatsapp: ['04247579581'],
            instagram: 'https://www.instagram.com/posadapanaderiaelovejo/',
            servicios: ['Estacionamiento', 'Ruta turística', 'Parque infantil', 'Internet']
        },
        {
            nombre: 'Posada Santo Cristo',
            foto: '../multimedia/imagenes/posada StoC10.png',
            x: 47, y: 70,
            linkDireccion: 'https://maps.app.goo.gl/HRvAyPdqxKfvaBs38',
            whatsapp: ['04247696591'],
            instagram: '',
            servicios: ['Estacionamiento', 'Ruta turística', 'Internet']
        },
        {
            nombre: 'Posada Mamá Rucca',
            foto: '../multimedia/imagenes/posada MaRr.png',
            x: 54, y: 68,
            linkDireccion: 'https://maps.app.goo.gl/VDefM3qgZsgsAE2b9',
            whatsapp: ['04247581501'],
            instagram: 'https://www.instagram.com/posadamamarucca/',
            servicios: ['Desayuno / Cocina a la orden del huésped', 'Estacionamiento', 'Ruta turística', 'Internet']
        },
        {
            nombre: 'Posada Mía',
            foto: '../multimedia/imagenes/Posada mia LG.png',
            x: 37, y: 70,
            linkDireccion: 'https://maps.app.goo.gl/n1MntRo2sTMn5VCh8',
            whatsapp: ['04147063806'],
            instagram: '',
            servicios: ['Ruta turística', 'Internet']
        },
        {
            nombre: 'Posada Salto Ángel',
            foto: '../multimedia/imagenes/posada SAng.png',
            x: 15, y: 69,
            linkDireccion: 'https://maps.app.goo.gl/1KGa81bpV9k3tKJH6',
            whatsapp: ['04147539144'],
            instagram: 'https://www.instagram.com/posada.saltoangel/',
            servicios: ['Estacionamiento', 'Ruta turística', 'Salón de esparcimientos y juegos', 'Internet']
        },
        {
            nombre: 'Posada Vaca Vieja',
            foto: '../multimedia/imagenes/posada VVie.png',
            x: 22, y: 64,
            linkDireccion: 'https://maps.app.goo.gl/tYL6nqck7TNzbQhG6',
            whatsapp: ['04241774970'],
            instagram: 'https://www.instagram.com/posadavacavieja/',
            servicios: ['Estacionamiento', 'Ruta turística', 'Salón para fiestas', 'Internet']
        }
    ]),
    ...crearHospedajesParroquia(25, 'Emilio Constantino Guerrero', [
        {
            nombre: 'Hospedaje Johana',
            foto: '../multimedia/imagenes/hospedaje johana.png',
            x: 70, y: 36,
            linkDireccion: 'https://maps.app.goo.gl/1VYZziUKEALNXD4h8',
            whatsapp: [],
            instagram: '',
            servicios: ['Habitaciones', 'Estacionamiento', 'Internet', 'Atención personalizada']
        }
    ])
];

const mapaContenedor = document.getElementById('mapa');
const panelMensaje = document.getElementById('mensaje-defecto');
const panelDatos = document.getElementById('datos-hospedaje');
const botonCerrarInfo = document.getElementById('cerrar-info');

const infoNombre = document.getElementById('info-nombre');
const infoParroquia = document.getElementById('info-parroquia');
const infoFoto = document.getElementById('info-foto');
const contenedorFoto = document.querySelector('.imagen-hospedaje');
const linkDireccion = document.getElementById('link-direccion');
const enlacesWhatsapp = document.getElementById('enlaces-whatsapp');
const linkRrss = document.getElementById('link-rrss');
const seccionRrss = document.getElementById('seccion-rrss');
const estadoContacto = document.getElementById('estado-contacto');
const estadoRrss = document.getElementById('estado-rrss');
const infoServicios = document.getElementById('info-servicios');
const estadoServicios = document.getElementById('estado-servicios');
const RUTA_ICONOS = '../multimedia/iconos/';

function agregarIcono(elemento, archivo) {
    const icono = document.createElement('img');
    icono.className = 'icono-interfaz';
    icono.src = `${RUTA_ICONOS}${archivo}`;
    icono.alt = '';
    icono.setAttribute('aria-hidden', 'true');
    elemento.appendChild(icono);
}

const ANCHO_MAPA = 485.6572;
const ALTO_MAPA = 1010.3364;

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

function inicializarMapa() {
    hospedajes.forEach(lugar => {
        const pin = document.createElement('div');
        pin.className = 'pin';
        if (!lugar.foto) pin.classList.add('pin-sin-foto');
        pin.dataset.x = lugar.x;
        pin.dataset.y = lugar.y;
        pin.dataset.parroquia = lugar.parroquia;
        pin.setAttribute('aria-label', `${lugar.nombre}, parroquia ${lugar.parroquia}`);
        pin.setAttribute('role', 'button');
        pin.title = `${lugar.nombre} — ${lugar.parroquia}`;
        pin.tabIndex = 0;

        const chincheta = document.createElement('span');
        chincheta.className = 'chinche-pin';
        chincheta.setAttribute('aria-hidden', 'true');
        pin.appendChild(chincheta);

        const vistaPrevia = document.createElement('div');
        vistaPrevia.className = 'vista-previa';
        if (lugar.foto) {
            const imagenPrevia = document.createElement('img');
            imagenPrevia.src = lugar.foto;
            imagenPrevia.alt = lugar.nombre;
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

function mostrarInformacion(lugar) {
    panelMensaje.hidden = true;
    panelDatos.hidden = false;

    infoNombre.textContent = lugar.nombre;
    infoParroquia.textContent = `Parroquia: ${lugar.parroquia}`;
    infoFoto.hidden = !lugar.foto;
    infoFoto.src = lugar.foto || '';
    infoFoto.alt = `Foto de ${lugar.nombre}`;
    contenedorFoto.classList.toggle('sin-foto', !lugar.foto);

    linkDireccion.href = lugar.enlaces.maps;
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

            return {
                href: `https://wa.me/${digitos}`,
                etiqueta: `WhatsApp (${valor})`
            };
        })
        .filter(Boolean);

    enlacesValidos.forEach((enlace, indice) => {
        const botonWhatsapp = document.createElement('a');
        botonWhatsapp.className = 'btn-link';
        botonWhatsapp.href = enlace.href;
        botonWhatsapp.target = '_blank';
        botonWhatsapp.rel = 'noopener noreferrer';
        agregarIcono(botonWhatsapp, 'contacto.svg');
        const etiquetaWhatsapp = document.createElement('span');
        etiquetaWhatsapp.textContent = enlace.etiqueta || `WhatsApp ${indice + 1}`;
        botonWhatsapp.appendChild(etiquetaWhatsapp);
        enlacesWhatsapp.appendChild(botonWhatsapp);
    });

    if (enlacesValidos.length === 0) {
        const botonWhatsappPendiente = document.createElement('button');
        botonWhatsappPendiente.className = 'btn-link btn-link-deshabilitado';
        botonWhatsappPendiente.type = 'button';
        botonWhatsappPendiente.disabled = true;
        agregarIcono(botonWhatsappPendiente, 'contacto.svg');
        const etiquetaPendiente = document.createElement('span');
        etiquetaPendiente.textContent = 'WhatsApp pendiente de agregar';
        botonWhatsappPendiente.appendChild(etiquetaPendiente);
        enlacesWhatsapp.appendChild(botonWhatsappPendiente);
    }

    estadoContacto.hidden = true;
    seccionRrss.hidden = !lugar.enlaces.instagram;
    linkRrss.hidden = !lugar.enlaces.instagram;
    linkRrss.href = lugar.enlaces.instagram || '#';
    estadoRrss.hidden = true;

    infoServicios.innerHTML = '';
    lugar.servicios.forEach(servicio => {
        const li = document.createElement('li');
        li.textContent = servicio;
        infoServicios.appendChild(li);
    });
    estadoServicios.hidden = lugar.servicios.length > 0;
}

function cerrarInformacion() {
    panelDatos.hidden = true;
    panelMensaje.hidden = false;
}

document.addEventListener('DOMContentLoaded', () => {
    inicializarMapa();
    botonCerrarInfo.addEventListener('click', cerrarInformacion);
});