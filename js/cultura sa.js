document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.cultura-card');
    const filtroBtns = document.querySelectorAll('.filtro-btn');
    const fichaImg = document.getElementById('destacada-img');
    const fichaCategoria = document.getElementById('destacada-categoria');
    const fichaTitulo = document.getElementById('destacada-titulo');
    const fichaDesc = document.getElementById('destacada-desc');
    const fichaDato = document.getElementById('destacada-dato');
    const aviso = document.getElementById('aviso-favorito');

    let timerAviso = null;

    function mostrarAviso(mensaje) {
        if (!aviso) return;
        aviso.textContent = mensaje;
        aviso.classList.add('visible');
        clearTimeout(timerAviso);
        timerAviso = setTimeout(() => {
            aviso.classList.remove('visible');
        }, 2400);
    }

    function actualizarFicha(card) {
        const img = card.querySelector('img');
        const titulo = card.querySelector('h3');
        const badge = card.querySelector('.badge-categoria');
        const detalle = card.dataset.detalle || card.querySelector('p')?.textContent || '';
        const dato = card.dataset.dato || '';

        if (fichaImg && img) {
            fichaImg.src = img.src;
            fichaImg.alt = img.alt || (titulo ? titulo.textContent : 'Tradición cultural');
        }
        if (fichaTitulo && titulo) {
            fichaTitulo.textContent = titulo.textContent;
        }
        if (fichaCategoria && badge) {
            fichaCategoria.textContent = badge.textContent;
        }
        if (fichaDesc) {
            fichaDesc.textContent = detalle;
        }
        if (fichaDato) {
            fichaDato.innerHTML = dato ? `<strong>Referencia:</strong> ${dato}` : '';
        }

        cards.forEach(item => item.classList.remove('activa'));
        card.classList.add('activa');
    }

    cards.forEach(card => {
        const favBtn = document.createElement('button');
        favBtn.type = 'button';
        favBtn.className = 'fav-btn';
        favBtn.innerHTML = '♥';
        favBtn.title = 'Guardar en favoritos';
        favBtn.setAttribute('aria-label', 'Guardar en favoritos');
        card.appendChild(favBtn);

        favBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const titulo = card.querySelector('h3')?.textContent || 'esta tradición';
            const esFavorito = favBtn.classList.toggle('activo');
            card.classList.toggle('favorita', esFavorito);
            favBtn.setAttribute('aria-pressed', String(esFavorito));
            mostrarAviso(
                esFavorito
                    ? `Guardaste "${titulo}" en tus favoritas`
                    : `Quitaste "${titulo}" de tus favoritas`
            );
        });

        card.addEventListener('click', () => {
            actualizarFicha(card);
        });
    });

    filtroBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filtro = btn.dataset.filtro;
            filtroBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            cards.forEach(card => {
                const coincide = filtro === 'todas' || card.dataset.categoria === filtro;
                card.classList.toggle('oculta', !coincide);
            });
        });
    });
});