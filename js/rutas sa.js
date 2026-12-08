const datosRutas = [
    { nombre: 'Desde La Fría', distancia: '42,5 km', localidades: 'La Fría, Las Mesas, Seboruco', mapsUrl: 'https://www.google.com/maps/dir/La+Fr%C3%ADa,+5020,+T%C3%A1chira/J%C3%A1uregui,+5022,+T%C3%A1chira/@8.172202,-72.1968732,26527m/data=!3m2!1e3!4b1!4m13!4m12!1m5!1m1!1s0x8e668dd21b38b437:0x27564948bb08241a!2m2!1d-72.2511833!2d8.2143135!1m5!1m1!1s0x8e642818135a88b9:0xc0a8687063a5eb28!2m2!1d-71.975699!2d8.1362938?entry=ttu&g_ep=EgoyMDI2MTAwNy4wIKXMDSoASAFQAw%3D%3D' },
    { nombre: 'Desde Umuquena', distancia: '39 km', localidades: 'Umuquena, Pedernales, El Cocal, Santa Clara', mapsUrl: 'https://www.google.com/maps/dir/?api=1&origin=Umuquena,+T%C3%A1chira,+Venezuela&destination=J%C3%A1uregui,+T%C3%A1chira,+Venezuela&travelmode=driving' },
    { nombre: 'Desde Queniquea', distancia: '70,2 km', localidades: 'Queniquea, San José de Bolívar, La Honda', mapsUrl: 'https://www.google.com/maps/dir/Queniquea,+5054,+T%C3%A1chira/J%C3%A1uregui,+5022,+T%C3%A1chira/@8.0351671,-72.0325496,18510m/am=t/data=!3m1!1e3!4m19!4m18!1m10!1m1!1s0x8e6679dd94f27ebf:0x5c3e4d134d3bc942!2m2!1d-72.0157046!2d7.9172808!3m4!1m2!1d-71.942398!2d7.8974908!3s0x8e65d80340cb7e23:0xeb6d9a8f0ebe043d!1m5!1m1!1s0x8e642818135a88b9:0xc0a8687063a5eb28!2m2!1d-71.975699!2d8.1362938!3e0?entry=ttu&g_ep=EgoyMDI2MTAwNy4wIKXMDSoASAFQAw%3D%3D' },
    { nombre: 'Desde San Simón', distancia: '48,5 km', localidades: 'San Simón, Boroquia, La Laguna', mapsUrl: 'https://www.google.com/maps/dir/San+Sim%C3%B3n,+5043,+T%C3%A1chira/J%C3%A1uregui,+5022,+T%C3%A1chira/@8.2884464,-71.9044259,6625m/data=!3m1!1e3!4m13!4m12!1m5!1m1!1s0x8e64216260f12e9d:0x36ddd7f0b2513b3d!2m2!1d-71.8518326!2d8.349827!1m5!1m1!1s0x8e642818135a88b9:0xc0a8687063a5eb28!2m2!1d-71.975699!2d8.1362938?entry=ttu&g_ep=EgoyMDI2MTAwNy4wIKXMDSoASAFQAw%3D%3D' },
    { nombre: 'Desde Michelena', distancia: '72 km', localidades: 'Michelena, La Jalapa, Páramo El Zumbador, El Cobre', mapsUrl: 'https://www.google.com/maps/dir/Michelena,+5037,+T%C3%A1chira/J%C3%A1uregui,+5022,+T%C3%A1chira/@8.0723902,-72.1997002,52749m/data=!3m1!1e3!4m14!4m13!1m5!1m1!1s0x8e66667b4802e2c9:0x73e85daf4b7a2a7a!2m2!1d-72.2459007!2d7.956734!1m5!1m1!1s0x8e642818135a88b9:0xc0a8687063a5eb28!2m2!1d-71.975699!2d8.1362938!5i2?entry=ttu&g_ep=EgoyMDI2MTAwNy4wIKXMDSoASAFQAw%3D%3D' },
    { nombre: 'Desde Cordero', distancia: '67,9 km', localidades: 'Cordero, Mesa de Aura, Páramo El Zumbador, El Cobre', mapsUrl: 'https://www.google.com/maps/dir/Cordero,+T%C3%A1chira/J%C3%A1uregui,+5022,+T%C3%A1chira/@8.004712,-72.288212,53077m/data=!3m2!1e3!4b1!4m13!4m12!1m5!1m1!1s0x8e666ef563cb5763:0xf6e21807064f680c!2m2!1d-72.1801156!2d7.8553585!1m5!1m1!1s0x8e642818135a88b9:0xc0a8687063a5eb28!2m2!1d-71.975699!2d8.1362938?entry=ttu&g_ep=EgoyMDI2MTAwNy4wIKXMDSoASAFQAw%3D%3D' },
    { nombre: 'Desde Bailadores', distancia: '48,2 km', localidades: 'Bailadores, Mesa de Guerrero, El Portachuelo', mapsUrl: 'https://www.google.com/maps/dir/Bailadores,+5133,+M%C3%A9rida/J%C3%A1uregui,+5022,+T%C3%A1chira/@8.1914442,-71.9848324,26526m/data=!3m2!1e3!4b1!4m13!4m12!1m5!1m1!1s0x8e6425970c7ff3f5:0x3f7359bcd761c9c1!2m2!1d-71.8260021!2d8.2563795!1m5!1m1!1s0x8e642818135a88b9:0xc0a8687063a5eb28!2m2!1d-71.975699!2d8.1362938?entry=ttu&g_ep=EgoyMDI2MTAwNy4wIKXMDSoASAFQAw%3D%3D' },
    { nombre: 'Desde Pregonero', distancia: '66,6 km', localidades: 'Pregonero, Boca de Monte, El Hato, El Portachuelo', mapsUrl: 'https://www.google.com/maps/dir/Pregonero,+5058,+T%C3%A1chira/J%C3%A1uregui,+5022,+T%C3%A1chira/@8.0946111,-71.9535186,26532m/data=!3m2!1e3!4b1!4m13!4m12!1m5!1m1!1s0x8e65cd81841d4dc7:0xf53a202fc88498!2m2!1d-71.7637309!2d8.0155697!1m5!1m1!1s0x8e642818135a88b9:0xc0a8687063a5eb28!2m2!1d-71.975699!2d8.1362938?entry=ttu&g_ep=EgoyMDI2MTAwNy4wIKXMDSoASAFQAw%3D%3D' }
];

const paletasFichas = [
    ['#1000c8', '#f00000'],
    ['#00802e', '#092d84'],
    ['#008235', '#7b3e1d', '#092d84'],
    ['#ffce00', '#00812f'],
    ['#cc1030', '#ffcc00'],
    ['#ffcc00', '#00802f'],
    ['#164bb1', '#ffdf00', '#ed101d', '#005c28'],
    ['#73a9da', '#00812f']
];

const mapsUrlPredeterminada = 'https://www.google.com/maps/dir/?api=1&destination=Municipio+Jauregui,+Tachira,+Venezuela';

document.addEventListener('DOMContentLoaded', () => {
    const lineasRutas = document.querySelectorAll('#rutas-grupo .ruta-interactiva');
    const pestañaInfo = document.getElementById('pestaña-info');
    const tituloOrigen = document.getElementById('info-origen');
    const txtDistancia = document.getElementById('info-distancia');
    const txtLocalidades = document.getElementById('info-localidades');
    const detallesRuta = document.getElementById('detalles-ruta');
    const btnCerrarFicha = document.getElementById('cerrar-ficha');
    const mensajeMaps = document.getElementById('mensaje-maps');
    const btnMaps = document.getElementById('btn-maps');

    if (!pestañaInfo || !tituloOrigen || !txtDistancia || !txtLocalidades || !detallesRuta || !btnCerrarFicha || !mensajeMaps || !btnMaps || !lineasRutas.length) {
        return;
    }

    function restablecerSeleccionRuta() {
        lineasRutas.forEach(linea => linea.classList.remove('activa'));
        pestañaInfo.style.removeProperty('--franja-ficha');
        pestañaInfo.style.removeProperty('--color-acento-ficha');
    }

    function mostrarInfoRuta(ruta, indice) {
        const datos = datosRutas[indice];
        if (!datos) {
            return;
        }

        tituloOrigen.textContent = datos.nombre;
        txtDistancia.textContent = datos.distancia;
        txtLocalidades.textContent = datos.localidades;
        btnMaps.href = datos.mapsUrl;
        const paleta = paletasFichas[indice];
        pestañaInfo.style.setProperty('--franja-ficha', `linear-gradient(90deg, ${paleta.join(', ')})`);
        pestañaInfo.style.setProperty('--color-acento-ficha', paleta[0]);
        detallesRuta.hidden = false;
        btnCerrarFicha.hidden = false;
        mensajeMaps.hidden = true;
        btnMaps.hidden = false;

        lineasRutas.forEach(linea => linea.classList.remove('activa'));
        ruta.classList.add('activa');
    }

    lineasRutas.forEach((ruta, indice) => {
        const datos = datosRutas[indice];
        ruta.setAttribute('tabindex', '0');
        ruta.setAttribute('role', 'button');
        ruta.setAttribute('aria-label', datos ? datos.nombre : `Ruta trazada ${indice + 1}`);
        ruta.addEventListener('mouseenter', () => mostrarInfoRuta(ruta, indice));
        ruta.addEventListener('focus', () => mostrarInfoRuta(ruta, indice));
        ruta.addEventListener('click', () => mostrarInfoRuta(ruta, indice));
        ruta.addEventListener('keydown', evento => {
            if (evento.key === 'Enter' || evento.key === ' ') {
                evento.preventDefault();
                mostrarInfoRuta(ruta, indice);
            }
        });
    });

    btnCerrarFicha.addEventListener('click', () => {
        detallesRuta.hidden = true;
        btnCerrarFicha.hidden = true;
        mensajeMaps.hidden = false;
        btnMaps.hidden = false;
        btnMaps.href = mapsUrlPredeterminada;
        restablecerSeleccionRuta();
    });

    const mapaSvg = document.getElementById('mapa-svg');
    if (mapaSvg) {
        mapaSvg.addEventListener('mouseleave', restablecerSeleccionRuta);
    }
});
