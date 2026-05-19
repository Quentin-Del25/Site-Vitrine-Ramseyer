// ========== GESTION DU FORMULAIRE DE CONTACT ==========

document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    const successMessage = document.getElementById('successMessage');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Récupérer les données du formulaire
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value || 'Non fourni',
                subject: document.getElementById('subject').value,
                message: document.getElementById('message').value,
                timestamp: new Date().toLocaleString('fr-FR')
            };

            // Validation
            if (!formData.name || !formData.email || !formData.subject || !formData.message) {
                alert('Veuillez remplir tous les champs obligatoires.');
                return;
            }

            // Validation email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(formData.email)) {
                alert('Veuillez entrer une adresse email valide.');
                return;
            }

            // Sauvegarder en localStorage (pour démonstration)
            const messages = JSON.parse(localStorage.getItem('contactMessages')) || [];
            messages.push(formData);
            localStorage.setItem('contactMessages', JSON.stringify(messages));

            // Créer un lien mailto pour envoyer l'email
            const mailtoLink = `mailto:LeSavonBisontin@gmail.com?subject=${encodeURIComponent('Nouveau message de contact: ' + formData.subject)}&body=${encodeURIComponent(
                `De: ${formData.name}\nEmail: ${formData.email}\nTéléphone: ${formData.phone}\n\nSujet: ${formData.subject}\n\nMessage:\n${formData.message}`
            )}`;

            // Afficher le message de succès
            contactForm.style.display = 'none';
            successMessage.style.display = 'block';

            // Réinitialiser le formulaire
            contactForm.reset();

            // Après 3 secondes, ouvrir le client email par défaut
            setTimeout(() => {
                window.location.href = mailtoLink;
            }, 1500);

            // Réafficher le formulaire après 5 secondes
            setTimeout(() => {
                successMessage.style.display = 'none';
                contactForm.style.display = 'block';
            }, 5000);

            // Log pour vérification
            console.log('Message de contact reçu:', formData);
        });
    }
});

// ========== GESTION DES QUESTIONS FRÉQUENTES ==========

document.addEventListener('DOMContentLoaded', function() {
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(button => {
        button.addEventListener('click', function() {
            const faqItem = this.closest('.faq-item');
            
            // Fermer les autres items
            document.querySelectorAll('.faq-item').forEach(item => {
                if (item !== faqItem) {
                    item.classList.remove('active');
                }
            });

            // Toggle le state du bouton cliqué
            faqItem.classList.toggle('active');
        });
    });
});

// ========== AFFICHAGE DES MESSAGES STOCKÉS ==========

function displayStoredMessages() {
    const messages = JSON.parse(localStorage.getItem('contactMessages')) || [];
    if (messages.length > 0) {
        console.log('Messages de contact stockés:');
        messages.forEach((msg, index) => {
            console.log(`\nMessage ${index + 1}:`);
            console.log(`- Nom: ${msg.name}`);
            console.log(`- Email: ${msg.email}`);
            console.log(`- Téléphone: ${msg.phone}`);
            console.log(`- Sujet: ${msg.subject}`);
            console.log(`- Message: ${msg.message}`);
            console.log(`- Date/Heure: ${msg.timestamp}`);
        });
    }
}

// Appeler la fonction au chargement de la page
displayStoredMessages();
