// Gestion de la modal des horaires
document.addEventListener('DOMContentLoaded', function() {
    const horairesBtn = document.getElementById('horairesBtn');
    const modal = document.getElementById('horairesModal');
    const closeBtn = document.querySelector('.close');

    // Ouvrir la modal au clic du bouton
    if (horairesBtn) {
        horairesBtn.addEventListener('click', function() {
            modal.classList.add('show');
        });
    }

    // Fermer la modal au clic sur le X
    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            modal.classList.remove('show');
        });
    }

    // Fermer la modal au clic en dehors du contenu
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.classList.remove('show');
        }
    });

    // Fermer la modal avec la touche Escape
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && modal.classList.contains('show')) {
            modal.classList.remove('show');
        }
    });
});
