document.addEventListener('DOMContentLoaded', () => {
    const flipCards = document.querySelectorAll('.flip-card');

    flipCards.forEach(card => {
        const video = card.querySelector('video');

        card.addEventListener('click', () => {
            card.classList.toggle('is-flipped');
            
            if (video) {
                if (card.classList.contains('is-flipped')) {
                    video.play().catch(() => {});
                } else {
                    video.pause();
                }
            }
        });

        card.addEventListener('mouseenter', () => {
            if (video) {
                video.play().catch(() => {});
            }
        });

        card.addEventListener('mouseleave', () => {
            if (video && !card.classList.contains('is-flipped')) {
                video.pause();
            }
        });
    });
});