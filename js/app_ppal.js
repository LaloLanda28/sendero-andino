const menu = document.getElementById('menu');
const sidebar = document.getElementById('sidebar');
const main = document.getElementById('main');

if (menu && sidebar && main) {
    menu.addEventListener('click', () => {
        sidebar.classList.toggle('menu-toggle');
        menu.classList.toggle('menu-toggle');
        main.classList.toggle('menu-toggle');
    });
}

document.querySelectorAll('audio[controls]').forEach((audio) => {
    const player = document.createElement('div');
    const controls = document.createElement('div');
    const playButton = document.createElement('button');
    const volumeLabel = document.createElement('label');
    const volumeControl = document.createElement('input');
    const downloadLink = document.createElement('a');
    const source = audio.querySelector('source');
    const iconPath = '../multimedia/iconos/';
    const playIcon = document.createElement('img');
    const volumeIcon = document.createElement('img');
    const downloadIcon = document.createElement('img');

    player.className = 'audio-player';
    controls.className = 'audio-controls';
    playButton.type = 'button';
    playButton.className = 'audio-play';
    playIcon.src = `${iconPath}reproducir.svg`;
    playIcon.alt = '';
    playButton.appendChild(playIcon);
    playButton.setAttribute('aria-label', 'Reproducir audio');
    volumeLabel.className = 'audio-volume';
    volumeLabel.setAttribute('title', 'Volumen');
    volumeIcon.src = `${iconPath}volumen.svg`;
    volumeIcon.alt = 'Volumen';
    volumeLabel.appendChild(volumeIcon);
    volumeControl.type = 'range';
    volumeControl.min = '0';
    volumeControl.max = '1';
    volumeControl.step = '0.01';
    volumeControl.value = '1';
    volumeControl.setAttribute('aria-label', 'Volumen del audio');
    downloadLink.className = 'audio-download';
    downloadLink.setAttribute('aria-label', 'Descargar audio');
    downloadLink.setAttribute('title', 'Descargar audio');
    downloadIcon.src = `${iconPath}descargar.svg`;
    downloadIcon.alt = '';
    downloadLink.appendChild(downloadIcon);
    downloadLink.setAttribute('download', '');
    downloadLink.target = '_blank';
    downloadLink.rel = 'noopener';

    if (source) {
        downloadLink.href = source.src;
    } else if (audio.src) {
        downloadLink.href = audio.src;
    }

    audio.controls = false;
    audio.className = 'audio-source';
    audio.parentNode.insertBefore(player, audio);
    player.append(audio, controls);
    controls.append(playButton, volumeLabel, volumeControl, downloadLink);

    playButton.addEventListener('click', () => {
        if (audio.paused) {
            audio.play();
        } else {
            audio.pause();
        }
    });

    audio.addEventListener('play', () => {
        playIcon.src = `${iconPath}pausar.svg`;
        playButton.setAttribute('aria-label', 'Pausar audio');
    });

    audio.addEventListener('pause', () => {
        playIcon.src = `${iconPath}reproducir.svg`;
        playButton.setAttribute('aria-label', 'Reproducir audio');
    });

    volumeControl.addEventListener('input', () => {
        audio.volume = Number(volumeControl.value);
    });
});