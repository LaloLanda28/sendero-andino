document.addEventListener('DOMContentLoaded', () => {
  const SUPABASE_URL = 'https://lfptgeaaynphszmrnfrr.supabase.co';
  const SUPABASE_KEY = 'sb_publishable_WOZJggEP7jypd9BcvaiL9A_XUReizTW';
  const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

    const memoriaForm = document.getElementById('memoriaForm');
    const listaMemorias = document.getElementById('listaMemorias');
    const contadorMemorias = document.getElementById('contadorMemorias');
    const botonSubmit = memoriaForm?.querySelector('button[type="submit"]');

    if (!memoriaForm || !listaMemorias || !contadorMemorias) return;

    const escaparHTML = (texto) => {
        const div = document.createElement('div');
        div.textContent = texto;
        return div.innerHTML;
    };

    const formatearFecha = (fechaISO) => {
        return new Date(fechaISO).toLocaleDateString('es-ES', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
    };

    const renderMemorias = (memorias) => {
        if (!memorias || memorias.length === 0) {
            listaMemorias.innerHTML = '<p class="mensaje-vacio">Aún no hay recuerdos. Sé el primero en dejar uno.</p>';
           contadorMemorias.textContent = `${memorias.length} ${memorias.length === 1 ? 'recuerdo' : 'recuerdos'}`;
            return;
        }

        contadorMemorias.textContent = `${memorias.length} ${memorias.length === 1 ? 'recuerdo' : 'recuerdos'}`;
        listaMemorias.innerHTML = memorias.map((item) => `
            <article class="memoria-item">
                <div class="memoria-meta">
                    <strong>${escaparHTML(item.nombre)}</strong>
                    <span class="memoria-fecha">${formatearFecha(item.creado_en)}</span>
                </div>
                <p class="memoria-texto">${escaparHTML(item.recuerdo)}</p>
            </article>
        `).join('');
    };

    const cargarMemorias = async () => {
        listaMemorias.innerHTML = '<p class="mensaje-vacio">Cargando recuerdos...</p>';

        const { data, error } = await supabaseClient
            .from('recuerdos')
            .select('id, nombre, recuerdo, creado_en')
            .order('creado_en', { ascending: false });

        if (error) {
            console.error('Error al cargar recuerdos:', error);
            listaMemorias.innerHTML = '<p class="mensaje-vacio">No se pudieron cargar los recuerdos en este momento.</p>';
            return;
        }

        renderMemorias(data);
    };

    memoriaForm.addEventListener('submit', async (event) => {
        event.preventDefault();

        const nombre = document.getElementById('nombreMemoria').value.trim();
        const recuerdo = document.getElementById('textoMemoria').value.trim();

        if (!nombre || !recuerdo) return;

        if (botonSubmit) {
            botonSubmit.disabled = true;
            botonSubmit.textContent = 'Guardando...';
        }

        const { error } = await supabaseClient
            .from('recuerdos')
            .insert([{ nombre, recuerdo }]);

        if (botonSubmit) {
            botonSubmit.disabled = false;
            botonSubmit.textContent = 'Guardar recuerdo';
        }

        if (error) {
            console.error('Error al guardar recuerdo:', error);
            alert('Hubo un problema al guardar tu recuerdo. Intenta de nuevo.');
            return;
        }

        memoriaForm.reset();
        await cargarMemorias();
    });

    cargarMemorias();
});