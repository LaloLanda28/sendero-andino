'use strict';

document.addEventListener('DOMContentLoaded', () => {
    // Seleccionar todos los contenedores de reproductores de audio
    const players = document.querySelectorAll('.player-container');

    players.forEach(container => {
        const audio = container.querySelector('audio');
        const playBtn = container.querySelector('.btn-play');
        const volSlider = container.querySelector('.vol-slider');
        const lyricsBtn = container.querySelector('.btn-lyrics');
        
        // Obtener la caja de letras correspondiente usando el atributo data-target[cite: 3]
        const lyricsBoxId = lyricsBtn.getAttribute('data-target');
        const lyricsBox = document.getElementById(lyricsBoxId);

        // Lógica de Reproducir / Pausar[cite: 3]
        playBtn.addEventListener('click', () => {
            if (audio.paused) {
                // Pausar cualquier otro audio que esté sonando
                document.querySelectorAll('audio').forEach(a => {
                    if (a !== audio) {
                        a.pause();
                        a.parentElement.querySelector('.btn-play').textContent = '▶️';
                    }
                });
                
                audio.play();
                playBtn.textContent = '⏸️';
            } else {
                audio.pause();
                playBtn.textContent = '▶️';
            }
        });

        // Actualizar icono cuando el audio termina
        audio.addEventListener('ended', () => {
            playBtn.textContent = '▶️';
        });

        // Lógica de Control de Volumen[cite: 3]
        volSlider.addEventListener('input', (e) => {
            audio.volume = e.target.value;
        });

        // Lógica para desplegar las letras[cite: 3]
        lyricsBtn.addEventListener('click', () => {
            lyricsBox.classList.toggle('hidden');
        });
    });
});

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.custom-player').forEach(row => {
        const audio = row.querySelector('audio');
        const playBtn = row.querySelector('.play-toggle');
        const volumeSlider = row.querySelector('.volume-slider');
        const playIcon = playBtn ? playBtn.querySelector('img') : null;

        if (audio && playBtn && volumeSlider) {
            audio.volume = Number(volumeSlider.value);

            playBtn.addEventListener('click', () => {
                if (audio.paused) {
                    document.querySelectorAll('audio').forEach(otherAudio => {
                        if (otherAudio !== audio) {
                            otherAudio.pause();
                            const otherRow = otherAudio.closest('.custom-player');
                            if (otherRow) {
                                const otherPlay = otherRow.querySelector('.play-toggle img');
                                if (otherPlay) {
                                    otherPlay.src = '../multimedia/iconos/reproducir.svg';
                                }
                            }
                        }
                    });
                    audio.play();
                    if (playIcon) playIcon.src = '../multimedia/iconos/pausar.svg';
                } else {
                    audio.pause();
                    if (playIcon) playIcon.src = '../multimedia/iconos/reproducir.svg';
                }
            });

            audio.addEventListener('pause', () => {
                if (playIcon) playIcon.src = '../multimedia/iconos/reproducir.svg';
            });

            audio.addEventListener('play', () => {
                if (playIcon) playIcon.src = '../multimedia/iconos/pausar.svg';
            });

            volumeSlider.addEventListener('input', (event) => {
                audio.volume = Number(event.target.value);
            });
        }
    });

    document.querySelectorAll('.lyrics-toggle').forEach(button => {
        button.addEventListener('click', () => {
            const targetId = button.getAttribute('data-target');
            const target = document.getElementById(targetId);
            if (!target) return;

            const isHidden = target.classList.toggle('hidden');
            button.setAttribute('aria-expanded', String(!isHidden));
        });
    });
});