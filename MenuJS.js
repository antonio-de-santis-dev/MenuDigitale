/* ========================================================================
   MenuJS.js — Agriturismo La Moró
   Accordion accessibile: gestisce lo stato ARIA (aria-expanded / hidden)
   e l'animazione fluida di apertura/chiusura dei pannelli.
   ======================================================================== */

document.addEventListener('DOMContentLoaded', function () {

    var toggles = Array.prototype.slice.call(
        document.querySelectorAll('.section-toggle')
    );

    // L'utente preferisce animazioni ridotte? Salta le transizioni.
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /**
     * Apre un pannello: rende leggibile il contenuto, poi anima l'altezza.
     * Aggiorna aria-expanded sul pulsante per gli screen reader.
     */
    function openPanel(toggle, panel) {
        toggle.setAttribute('aria-expanded', 'true');
        panel.hidden = false;

        if (reduceMotion) {
            panel.classList.add('is-open');
            return;
        }
        // Forza un reflow così la transizione grid 0fr -> 1fr parte davvero.
        void panel.offsetHeight;
        requestAnimationFrame(function () {
            panel.classList.add('is-open');
        });
    }

    /**
     * Chiude un pannello: anima verso l'altezza 0 e, a fine transizione,
     * imposta hidden per rimuoverlo dal flusso e dagli screen reader.
     */
    function closePanel(toggle, panel) {
        toggle.setAttribute('aria-expanded', 'false');

        if (reduceMotion) {
            panel.classList.remove('is-open');
            panel.hidden = true;
            return;
        }

        panel.classList.remove('is-open');

        panel.addEventListener('transitionend', function onEnd(event) {
            // Reagisci solo alla transizione dell'altezza di questo pannello.
            if (event.target !== panel || event.propertyName !== 'grid-template-rows') {
                return;
            }
            if (toggle.getAttribute('aria-expanded') === 'false') {
                panel.hidden = true;
            }
            panel.removeEventListener('transitionend', onEnd);
        });
    }

    function isOpen(toggle) {
        return toggle.getAttribute('aria-expanded') === 'true';
    }

    // Collega ogni pulsante al proprio pannello tramite aria-controls.
    toggles.forEach(function (toggle) {
        var panel = document.getElementById(toggle.getAttribute('aria-controls'));
        if (!panel) { return; }

        toggle.addEventListener('click', function () {
            if (isOpen(toggle)) {
                closePanel(toggle, panel);
            } else {
                openPanel(toggle, panel);
            }
        });
    });

    // Controlli globali: "Apri tutto" / "Chiudi tutto".
    document.querySelectorAll('[data-accordion-action]').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var expand = btn.getAttribute('data-accordion-action') === 'expand';
            toggles.forEach(function (toggle) {
                var panel = document.getElementById(toggle.getAttribute('aria-controls'));
                if (!panel) { return; }
                if (expand && !isOpen(toggle)) { openPanel(toggle, panel); }
                if (!expand && isOpen(toggle)) { closePanel(toggle, panel); }
            });
        });
    });

});
