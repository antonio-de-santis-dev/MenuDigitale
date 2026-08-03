/* ========================================
   MenuJS.js - Agriturismo La Moró
   Accordion toggle per le sezioni del menu
   ======================================== */

document.addEventListener("DOMContentLoaded", function () {

    // Seleziona tutti i .Riquadro (header delle sezioni)
    document.querySelectorAll('.Riquadro').forEach(function (riquadro) {
        riquadro.addEventListener('click', function () {

            // Trova l'article successivo (il contenitore dei piatti)
            const article = this.nextElementSibling;
            if (article && article.classList.contains('article')) {
                article.classList.toggle('mostra');
            }

            // Ruota la freccia quando aperto/chiuso
            const freccia = this.querySelector('.freca');
            if (freccia) {
                freccia.classList.toggle('ruotata');
            }
        });
    });

});
