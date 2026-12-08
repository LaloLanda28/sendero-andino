document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.card-feria');

    cards.forEach(card => {
        card.addEventListener('click', () => {
            const inner = card.querySelector('.card-feria-inner');
            if (inner) {
                const isFlipped = inner.style.transform === 'rotateY(180deg)';
                inner.style.transform = isFlipped ? 'rotateY(0deg)' : 'rotateY(180deg)';
            }
        });
    });
});



document.addEventListener('DOMContentLoaded', () => {
    const btnMenu = document.getElementById('btn-menu');
    
    if (btnMenu) {
        btnMenu.addEventListener('click', () => {
            document.body.classList.toggle('collapsed');
        });
    }
});