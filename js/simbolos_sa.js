function mostrarSeccion(idSeccion) {
    const secciones = document.querySelectorAll('.simbolo-content');
    secciones.forEach(seccion => {
        seccion.classList.remove('active');
    });

    const botones = document.querySelectorAll('.tab-btn');
    botones.forEach(boton => {
        boton.classList.remove('active');
    });

    document.getElementById(idSeccion).classList.add('active');

    const botonActivo = document.querySelector(`button[onclick="mostrarSeccion('${idSeccion}')"]`);
    if(botonActivo) {
        botonActivo.classList.add('active');
    }
}