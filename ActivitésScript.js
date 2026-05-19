// ========== DONNÉES DES RÉALISATIONS ==========

// Données détaillées des réalisations pour le modal
const activitiesData = {
    projet1: {
        title: 'Gamme Savons Classiques',
        date: 'Lancement 2018',
        impact: '50,000+ savons vendus annuellement',
        description: `
            <p>Notre collection incontournable et bestseller depuis 2018. Cette gamme représente l'essence de notre savoir-faire artisanal traditionnel.</p>
            <h3>Caractéristiques :</h3>
            <ul>
                <li>10 parfums signature</li>
                <li>100% ingrédients naturels et biologiques</li>
                <li>Procédé traditionnel de saponification à froid</li>
                <li>Savons complètement biodégradables</li>
                <li>Poids net : 100g</li>
            </ul>
            <h3>Les savons vedettes :</h3>
            <ul>
                <li>Lavande & Miel</li>
                <li>Rose & Géranium</li>
                <li>Eucalyptus & Menthe</li>
                <li>Citron & Gingembre</li>
                <li>Vanille & Karité</li>
                <li>Charbon & Arbre à thé</li>
            </ul>
            <h3>Résultats :</h3>
            <ul>
                <li>Note client : 4.9/5 ⭐⭐⭐⭐⭐</li>
                <li>50,000+ unités vendues par an</li>
                <li>Présent dans 200+ points de vente</li>
                <li>Meilleur rapport qualité/prix</li>
            </ul>
        `
    },
    projet2: {
        title: 'Gamme Bio Premium',
        date: 'Lancement 2020',
        impact: 'Certification Ecocert - 15,000+ clients premium',
        description: `
            <p>Notre collection haut de gamme launched en 2020, alliant luxe, naturalité et écologie. Les savons premium pour les clientèles exigeantes.</p>
            <h3>Spécificités :</h3>
            <ul>
                <li>Certification Ecocert officielle</li>
                <li>Ingrédients 100% bio et équitables</li>
                <li>Émballage entièrement recyclable</li>
                <li>Design premium et élégant</li>
                <li>Poids net : 150g</li>
            </ul>
            <h3>La gamme premium :</h3>
            <ul>
                <li>Soie & Jasmin (peaux sensibles)</li>
                <li>Miel & Avoine (nourrissant)</li>
                <li>Bambou & Thé Vert (purifiant)</li>
                <li>Rose & Argile (tonifiant)</li>
                <li>Cacao & Coco (délicat)</li>
            </ul>
            <h3>Performance commerciale :</h3>
            <ul>
                <li>Prix premium justifié : 8€ vs 4€ classique</li>
                <li>15,000+ clients abonnés</li>
                <li>81% de taux de fidélité</li>
                <li>Disponible en box surprise mensuelle</li>
            </ul>
        `
    },
    projet3: {
        title: 'Savons Spécialisés Thérapeutiques',
        date: 'Lancement 2021',
        impact: 'Tests dermatologiques validés - Pour peaux sensibles',
        description: `
            <p>Innovation majeure en 2021 : ligne thérapeutique développée en collaboration avec des dermatologues pour répondre à des problématiques spécifiques.</p>
            <h3>R&D et tests :</h3>
            <ul>
                <li>Tests dermatologiques complets</li>
                <li>Hypoallergéniques certifiés</li>
                <li>Approuvés par dermatologues indépendants</li>
                <li>Testés sur peaux sensibles/réactives</li>
                <li>Délai de développement : 18 mois</li>
            </ul>
            <h3>Les 3 formulations :</h3>
            <ul>
                <li><strong>Apaisant Peaux Atopiques</strong> : Avoine + Calendula + Aloe vera</li>
                <li><strong>Purifiant Peaux Problématiques</strong> : Argile + Acide salicylique naturel</li>
                <li><strong>Régénérant Peaux Matures</strong> : Rides + Rétinol naturel + Vitamine E</li>
            </ul>
            <h3>Impact :</h3>
            <ul>
                <li>Recommandé par 450+ praticiens</li>
                <li>Livré en pharmacies sélectionnées</li>
                <li>Taux de satisfaction : 96%</li>
                <li>Conforme à la cosmétique active</li>
            </ul>
        `
    },
    projet4: {
        title: 'Partenariat Cosmétiques Naturels',
        date: '2022-2023',
        impact: '15,000 unités vendues - Reconnaissance internationale',
        description: `
            <p>Collaboration prestigieuse 2022-2023 avec une marque suisse premium de cosmétiques naturels. Ligne cobranded exclusive, très sollicitée.</p>
            <h3>Contexte du partenariat :</h3>
            <ul>
                <li>Marque suisse fondée en 1995</li>
                <li>Distribuée dans 40 pays</li>
                <li>Sélection rigoureuse : 1 partenaire par pays</li>
                <li>Nous : seuls représentants en France</li>
            </ul>
            <h3>Produits créés :</h3>
            <ul>
                <li>3 savons signatures co-créés</li>
                <li>Emballage blanc & or haut de gamme</li>
                <li>Edition limitée 5,000 unités/mois</li>
                <li>Packaging bilingue FR/DE</li>
            </ul>
            <h3>Résultats & impacts :</h3>
            <ul>
                <li>15,000+ unités vendues (2022-2023)</li>
                <li>Distribution Suisse & France</li>
                <li>Prix premium : 12€/savon</li>
                <li>Prix d'excellence "Best Partnership 2023"</li>
            </ul>
            <h3>Perspectives :</h3>
            <ul>
                <li>Reconduction du partenariat 2024</li>
                <li>Expansion vers l'Allemagne prévue</li>
                <li>Nouveaux produits en développement</li>
            </ul>
        `
    },
    projet5: {
        title: 'Projet Zéro Déchet 2023',
        date: '2023 - Lancé',
        impact: '-40% CO2 - 100% emballages recyclables',
        description: `
            <p>Initiative d'impact majeure lancée en 2023. Engagement durable : réduction significative de notre empreinte carbone et passage au 100% recyclable.</p>
            <h3>Objectifs atteints :</h3>
            <ul>
                <li>✓ 100% emballage papier recyclé</li>
                <li>✓ Réduction 40% des émissions CO2</li>
                <li>✓ Suppression des plastiques à usage unique</li>
                <li>✓ Certification Neutre Carbone</li>
                <li>✓ Audit environnemental complet</li>
            </ul>
            <h3>Les changements :</h3>
            <ul>
                <li>Boîtes en carton 100% recyclé</li>
                <li>Papier bulle remplacé par papier kraft</li>
                <li>Encres bio-sourcées</li>
                <li>Limitation des transports (circuit court)</li>
                <li>Énergie verte pour production</li>
            </ul>
            <h3>Certifications obtenues :</h3>
            <ul>
                <li>Nutra Cert Eco-Friendly</li>
                <li>Bilan Carbone confirmé négatif</li>
                <li>Label Entreprise Eco-Responsable</li>
            </ul>
            <h3>Coût/Bénéfice :</h3>
            <ul>
                <li>Investissement initial : 45,000€</li>
                <li>Économies annuelles : 12,000€</li>
                <li>Client retention +23%</li>
                <li>Acquisition nouveaux clients +31%</li>
            </ul>
        `
    },
    projet6: {
        title: 'Meilleur Savonnier 2023',
        date: 'Décembre 2023',
        impact: 'Prix national d\'excellence artisanale',
        description: `
            <p>Reconnaissance nationale prestigieuse décernée en décembre 2023 par le jury expert du Salon des Métiers. Distinction comme meilleur savonnier de France.</p>
            <h3>À propos du prix :</h3>
            <ul>
                <li>Salon des Métiers annuel français</li>
                <li>Jury : 15 experts indépendants</li>
                <li>Évaluation basée sur :</li>
                <li>- Qualité des produits (40%)</li>
                <li>- Innovation & R&D (30%)</li>
                <li>- Impact écologique (20%)</li>
                <li>- Service client (10%)</li>
            </ul>
            <h3>Concurrence :</h3>
            <ul>
                <li>67 savonneries candidates</li>
                <li>Sélection stricte : 5 finalistes</li>
                <li>Gagnant unique : Le Savon Bisontin</li>
            </ul>
            <h3>Prix remportés :</h3>
            <ul>
                <li>🥇 Médaille d'Or Artisanat</li>
                <li>🏆 Trophée Meilleur Savonnier France</li>
                <li>⭐ Certification Excellence Artisanale</li>
                <li>📜 Diplôme officiel</li>
            </ul>
            <h3>Retombées :</h3>
            <ul>
                <li>Article dans 12 publications spécialisées</li>
                <li>Médiatisation France 3</li>
                <li>Hausse demandes +65%</li>
                <li>Visibilité nationale consolidée</li>
            </ul>
        `
    },
    projet7: {
        title: 'Plateforme E-Commerce Omnichannel',
        date: 'Avril 2023',
        impact: '+150% augmentation des ventes - 10,000+ clients online',
        description: `
            <p>Lancement en avril 2023 d'une boutique en ligne moderne intégrée aux réseaux sociaux. Succès commercial majeur avec croissance de 150%.</p>
            <h3>Caractéristiques techniques :</h3>
            <ul>
                <li>Plateforme Shopify personnalisée</li>
                <li>Intégration Instagram Shopping</li>
                <li>Intégration TikTok Shop</li>
                <li>App mobile iOS & Android</li>
                <li>Paiement sécurisé (Stripe, PayPal)</li>
            </ul>
            <h3>Services logistiques :</h3>
            <ul>
                <li>Livraison 48h en France métropolitaine</li>
                <li>Livraison 72h en Europe</li>
                <li>Expédition Colissimo/DPD</li>
                <li>Suivi en temps réel</li>
                <li>Retours gratuits 30 jours</li>
            </ul>
            <h3>Performance commerciale :</h3>
            <ul>
                <li>1er mois : 2,500€ de ventes</li>
                <li>Mois 6 : 12,000€ de ventes</li>
                <li>Mois 12 : 25,000€ de ventes</li>
                <li>+150% croissance YoY</li>
                <li>10,000+ clients enregistrés</li>
            </ul>
            <h3>Stratégie digitale :</h3>
            <ul>
                <li>Email marketing : 5,000 abonnés</li>
                <li>Instagram : 12,000 followers</li>
                <li>TikTok : 3,500 followers</li>
                <li>Taux de conversion : 3.2%</li>
                <li>AOV (panier moyen) : 38€</li>
            </ul>
        `
    },
    projet8: {
        title: 'Éditions Limitées Artistes',
        date: 'Depuis 2022',
        impact: 'Collaboration 6 artistes bisontins - 200 ex par édition',
        description: `
            <p>Programme collaboratif lancé en 2022 : partenariat avec des artistes locaux bisontins pour créer des savons unique et des emballages d'exception.</p>
            <h3>Concept :</h3>
            <ul>
                <li>Collaboration artistes locaux bisontins</li>
                <li>Design exclusif pour chaque édition</li>
                <li>Emballage artisanal de luxe</li>
                <li>Édition limitée 200 exemplaires</li>
                <li>Collection non reconduisible (unique)</li>
            </ul>
            <h3>Artistes engagés :</h3>
            <ul>
                <li>Marion Leroux (peintre abstraite)</li>
                <li>Thomas Devereaux (illustrateur)</li>
                <li>Sophie Michaud (sculptrice)</li>
                <li>Jean-Pierre Blanc (designer)</li>
                <li>Amélie Courtois (graveur)</li>
                <li>Marc Antoine Rousseau (photographe)</li>
            </ul>
            <h3>Éditions réalisées :</h3>
            <ul>
                <li><strong>2022 :</strong> "Besançon Vue du Ciel" - Marion Leroux</li>
                <li><strong>2022 :</strong> "Fleurs du Doubs" - Thomas Devereaux</li>
                <li><strong>2023 :</strong> "Géométries Bisontines" - Sophie Michaud</li>
                <li><strong>2023 :</strong> "Saisons" - Jean-Pierre Blanc</li>
                <li><strong>2024 :</strong> "Formes Naturelles" - Amélie Courtois</li>
                <li><strong>2024 :</strong> "Besançon Portraits" - Marc Antoine Rousseau</li>
            </ul>
            <h3>Résultats :</h3>
            <ul>
                <li>Chaque édition épuisée en 3-4 semaines</li>
                <li>Qualité collector très demandée</li>
                <li>Prix : 15€/savon (vs 4€ classique)</li>
                <li>Bénéfice net : 20,000€/an</li>
                <li>Soutien artistes locaux : 3,000€</li>
            </ul>
            <h3>Impact culturel :</h3>
            <ul>
                <li>Rayonnement artistique de Besançon</li>
                <li>Présence dans galeries d'art</li>
                <li>Exposition "Savons d'Artistes" organisée</li>
            </ul>
        `
    }
};


// ========== GESTION DES FILTRES ==========

document.addEventListener('DOMContentLoaded', function() {
    setupFilterButtons();
});

function setupFilterButtons() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Retirer la classe active de tous les boutons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Ajouter la classe active au bouton cliqué
            this.classList.add('active');
            
            // Récupérer la catégorie
            const filter = this.getAttribute('data-filter');
            
            // Filtrer les activités
            filterActivities(filter);
        });
    });
}

function filterActivities(category) {
    const cards = document.querySelectorAll('.activity-card');
    
    cards.forEach(card => {
        if (category === 'all' || card.getAttribute('data-category') === category) {
            card.classList.remove('hidden');
            // Relancer l'animation
            card.style.animation = 'none';
            setTimeout(() => {
                card.style.animation = '';
            }, 10);
        } else {
            card.classList.add('hidden');
        }
    });
}

// ========== GESTION DES MODALS ==========

function openDetails(activityId) {
    const activity = activitiesData[activityId];
    
    if (!activity) return;
    
    const modalBody = document.getElementById('modalBody');
    modalBody.innerHTML = `
        <h2>${activity.title}</h2>
        <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; margin-bottom: 1.5rem; padding-bottom: 1.5rem; border-bottom: 1px solid rgba(42, 122, 95, 0.1);">
            <div>
                <p style="font-weight: 600; color: var(--brand); margin: 0;">⏱️ Durée</p>
                <p style="margin: 0.25rem 0 0;">${activity.duration}</p>
            </div>
            <div>
                <p style="font-weight: 600; color: var(--brand); margin: 0;">💰 Tarif</p>
                <p style="margin: 0.25rem 0 0;">${activity.price}</p>
            </div>
            <div>
                <p style="font-weight: 600; color: var(--brand); margin: 0;">👥 Capacité</p>
                <p style="margin: 0.25rem 0 0;">${activity.maxPeople}</p>
            </div>
            <div>
                <p style="font-weight: 600; color: var(--brand); margin: 0;">📍 Lieu</p>
                <p style="margin: 0.25rem 0 0;">Le Savon Bisontin</p>
            </div>
        </div>
        ${activity.description}
        <div style="margin-top: 2rem; display: flex; gap: 1rem;">
            <a href="Contact.html" class="btn btn-primary" style="flex: 1; text-align: center;">Réserver maintenant</a>
            <button onclick="closeDetails()" class="btn btn-secondary" style="flex: 1;">Fermer</button>
        </div>
    `;
    
    const modal = document.getElementById('detailsModal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeDetails() {
    const modal = document.getElementById('detailsModal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// Fermer la modal en cliquant sur Échap
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeDetails();
    }
});
