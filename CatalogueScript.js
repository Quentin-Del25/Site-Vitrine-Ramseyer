// ========== DONNÉES DES PRODUITS ==========

const products = [
    {
        id: 1,
        name: 'Lavande & Miel',
        category: 'classique',
        price: 4.50,
        volume: '100g',
        image: './Photos Savons/Savon Lavande & Miel.png',
        description: 'Savon classique aux notes apaisantes',
        rating: 4.8,
        reviews: 156,
        badge: 'Populaire'
    },
    {
        id: 2,
        name: 'Rose & Géranium',
        category: 'classique',
        price: 4.50,
        volume: '100g',
        image: './Photos Savons/Savon Rose & Géranium.png',
        description: 'Doux et fleuri pour peaux sensibles',
        rating: 4.9,
        reviews: 142,
        badge: 'Best-seller'
    },
    {
        id: 3,
        name: 'Eucalyptus & Menthe',
        category: 'classique',
        price: 4.50,
        volume: '100g',
        image: './Photos Savons/Savon Eucalyptus & Menthe.png',
        description: 'Tonifiant et revigorant',
        rating: 4.7,
        reviews: 98,
        badge: null
    },
    {
        id: 4,
        name: 'Citron & Gingembre',
        category: 'classique',
        price: 4.50,
        volume: '100g',
        image: './Photos Savons/Savon Citron & Gingembre.png',
        description: 'Énergisant et vitaminé',
        rating: 4.6,
        reviews: 87,
        badge: null
    },
    {
        id: 5,
        name: 'Soie & Jasmin',
        category: 'premium',
        price: 8.00,
        volume: '150g',
        image: './Photos Savons/Savon Soie & Jasmin.png',
        description: 'Premium pour peaux sensibles',
        rating: 4.9,
        reviews: 203,
        badge: 'Premium'
    },
    {
        id: 6,
        name: 'Miel & Avoine',
        category: 'premium',
        price: 8.00,
        volume: '150g',
        image: './Photos Savons/Savon Miel & Avoine.png',
        description: 'Nourrissant et apaisant',
        rating: 4.8,
        reviews: 189,
        badge: 'Premium'
    },
    {
        id: 7,
        name: 'Bambou & Thé Vert',
        category: 'premium',
        price: 10.00,
        volume: '150g',
        image: './Photos Savons/Savon Bambou & Thé Vert.png',
        description: 'Purifiant et détoxifiant',
        rating: 4.7,
        reviews: 156,
        badge: 'Premium'
    },
    {
        id: 8,
        name: 'Rose & Argile',
        category: 'premium',
        price: 8.00,
        volume: '150g',
        image: './Photos Savons/Savon Rose & Argile.png',
        description: 'Tonifiant pour peau mature',
        rating: 4.8,
        reviews: 148,
        badge: 'Premium'
    },
    {
        id: 9,
        name: 'Violette & Hibiscus',
        category: 'premium',
        price: 8.00,
        volume: '150g',
        image: './Photos Savons/Savon Violette & Hibiscus.png',
        description: 'Tonifiant pour peau mature',
        rating: 4.8,
        reviews: 149,
        badge: 'Premium'
    },
    {
        id: 10,
        name: 'Sapin & Fraise',
        category: 'VIP',
        price: 8.00,
        volume: '150g',
        image: './Photos Savons/Savon Sapin & Fraise.png',
        description: 'Tonifiant pour peau mature',
        rating: 4.8,
        reviews: 147,
        badge: 'VIP'
    },
    {
        id: 11,
        name: 'Framboise & Mangue',
        category: 'VIP',
        price: 8.00,
        volume: '150g',
        image: './Photos Savons/Savon Mangue & Framboise.png',
        description: 'Tonifiant pour peau mature',
        rating: 4.8,
        reviews: 147,
        badge: 'VIP'
    },
    {
        id: 12,
        name: 'Litchi & Fruit du Dragon',
        category: 'VIP',
        price: 8.00,
        volume: '150g',
        image: './Photos Savons/Savon Litchi & Fruit du Dragon.png',
        description: 'Tonifiant pour peau mature',
        rating: 4.8,
        reviews: 147,
        badge: 'VIP'
    },
    {
        id: 13,
        name: 'Apaisant Atopique',
        category: 'therapeutique',
        price: 6.50,
        volume: '200ml',
        image: './Photos Savons/Crème Apaisant & Atopique.png',
        description: 'Pour peaux sensibles et atopiques',
        rating: 4.9,
        reviews: 201,
        badge: 'Dermatologique'
    },
    {
        id: 14,
        name: 'Purifiant Problématique',
        category: 'therapeutique',
        price: 6.50,
        volume: '200ml',
        image: './Photos Savons/Crème Purifiante & Problématique.png',
        description: 'Pour peaux acnéiques et grasses',
        rating: 4.7,
        reviews: 154,
        badge: 'Dermatologique'
    },
    {
        id: 15,
        name: 'Régénérant Mature',
        category: 'therapeutique',
        price: 6.50,
        volume: '200ml',
        image: './Photos Savons/Crème Régénérant & Mature.png',
        description: 'Anti-rides pour peaux matures',
        rating: 4.8,
        reviews: 123,
        badge: 'Dermatologique'
    },
    {
        id: 16,
        name: 'Édition Besançon 2020',
        category: 'limited',
        price: 15.00,
        volume: '150g',
        image: './Photos Savons/Savon Compétitif.png',
        description: 'Édition limitée 200 ex',
        rating: 5.0,
        reviews: 45,
        badge: 'Édition Limitée',
        limited: true
    },
    {
        id: 17,
        name: 'Savons Pack',
        category: 'classique',
        price: 24.00,
        volume: '6x100g',
        image: './Photos Savons/Savon Packs.png',
        description: 'Pack de 6 savons assortis',
        rating: 4.9,
        reviews: 234,
        badge: 'Économique'
    },
    {
        id: 18,
        name: 'Coffret Découverte',
        category: 'premium',
        price: 22.00,
        volume: '4x150g',
        image: '',
        description: 'Coffret cadeau premium',
        rating: 5.0,
        reviews: 289,
        badge: 'Cadeau'
    },
    {
        id: 19,
        name: 'Coffret de Fleurs',
        category: 'premium',
        price: 25.00,
        volume: '4x150g',
        image: './Photos Savons/Coffret Fleurs.png',
        description: 'Coffret composé de Rose, Géranium, ',
        rating: 4.8,
        reviews: 112,
        badge: null
    },
    {
        id: 20,
        name: 'Coffret VIP',
        category: 'Coffret',
        price: 20,
        volume: '3x150g',
        image: 'Photos/produit-16-charbon-arbre-thé.jpg',
        description: ' et ',
        rating: 4.7,
        reviews: 98,
        badge: null
    }
];

// ========== GESTION DU PANIER ==========

let cart = JSON.parse(localStorage.getItem('cart')) || [];
let shippingDistance = 0; // Distance en km pour calculer les frais de port

// Calcul des frais de port (5€ par 10km)
function calculateShipping(distanceInKm) {
    if (distanceInKm <= 0) return 0;
    return Math.ceil(distanceInKm / 10) * 5;
}

// Initialiser la page
document.addEventListener('DOMContentLoaded', function() {
    renderProducts(products);
    updateCart();
    setupEventListeners();
});

// Afficher les produits
function renderProducts(productsToShow) {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = '';

    productsToShow.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image-container">
                <img class="product-image" src="${product.image}" alt="${product.name}" onerror="this.src='Photos/placeholder-produit.jpg'">
                ${product.badge ? `<span class="product-badge ${product.limited ? 'badge-limited' : 'badge-new'}">${product.badge}</span>` : ''}
            </div>
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-rating">
                    <span class="stars">${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5 - Math.floor(product.rating))}</span>
                    <span class="rating-count">${product.rating} (${product.reviews})</span>
                </div>
                <div class="product-meta">
                    <div>
                        <div class="product-price">${product.price.toFixed(2)}€</div>
                        <div class="product-volume">${product.volume}</div>
                    </div>
                </div>
                <div class="product-actions">
                    <button class="btn-add-cart" onclick="addToCart(${product.id})">Ajouter</button>
                    <button class="btn-view" onclick="viewProduct(${product.id})">Détails</button>
                </div>
            </div>
        `;
        grid.appendChild(productCard);
    });
}

// Ajouter au panier
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    saveCart();
    updateCart();
    showAddedNotification(product.name);
}

// Afficher notification ajout
function showAddedNotification(productName) {
    // Animation simple
    const cartToggle = document.getElementById('cartToggleMobile');
    if (cartToggle) {
        cartToggle.style.animation = 'none';
        setTimeout(() => {
            cartToggle.style.animation = 'pulse 0.6s ease';
        }, 10);
    }
}

// Augmenter quantité
function increaseQuantity(productId) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += 1;
        saveCart();
        updateCart();
    }
}

// Diminuer quantité
function decreaseQuantity(productId) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        if (item.quantity > 1) {
            item.quantity -= 1;
        } else {
            removeFromCart(productId);
            return;
        }
        saveCart();
        updateCart();
    }
}

// Retirer du panier
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCart();
}

// Sauvegarder le panier
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Mettre à jour le panier
function updateCart() {
    const cartItemsDiv = document.getElementById('cartItems');
    const subtotalSpan = document.getElementById('subtotal');
    const totalSpan = document.getElementById('total');
    const cartCountMobile = document.getElementById('cartCountMobile');

    if (cart.length === 0) {
        cartItemsDiv.innerHTML = `
            <div class="empty-cart">
                <div class="empty-icon">🛒</div>
                <p>Votre panier est vide</p>
            </div>
        `;
        subtotalSpan.textContent = '0,00 €';
        totalSpan.textContent = '0,00 €';
        cartCountMobile.textContent = '0';
        return;
    }

    // Afficher les articles
    cartItemsDiv.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img class="cart-item-image" src="${item.image}" alt="${item.name}" onerror="this.src='Photos/placeholder-produit.jpg'">
            <div class="cart-item-details">
                <h4 class="cart-item-name">${item.name}</h4>
                <p class="cart-item-price">${item.price.toFixed(2)}€</p>
                <div class="cart-item-quantity">
                    <button class="qty-btn" onclick="decreaseQuantity(${item.id})">−</button>
                    <span class="qty-value">${item.quantity}</span>
                    <button class="qty-btn" onclick="increaseQuantity(${item.id})">+</button>
                </div>
            </div>
            <div style="display: flex; flex-direction: column; align-items: flex-end; justify-content: space-between;">
                <button class="remove-btn" onclick="removeFromCart(${item.id})">✕</button>
                <span class="cart-item-total">${(item.price * item.quantity).toFixed(2)}€</span>
            </div>
        </div>
    `).join('');

    // Calculer les totaux
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shippingCost = calculateShipping(shippingDistance);
    const total = subtotal + shippingCost;
    
    subtotalSpan.textContent = subtotal.toFixed(2) + ' €';
    
    const shippingSpan = document.getElementById('shipping');
    if (shippingCost > 0) {
        shippingSpan.textContent = shippingCost.toFixed(2) + ' €';
    } else {
        shippingSpan.textContent = 'Gratuit';
    }
    
    totalSpan.textContent = total.toFixed(2) + ' €';
    cartCountMobile.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
}

// Voir les détails
function viewProduct(productId) {
    const product = products.find(p => p.id === productId);
    const modal = document.getElementById('productModal');
    const modalContent = document.getElementById('modalContent');

    modalContent.innerHTML = `
        <div style="text-align: center; margin-bottom: 2rem;">
            <img src="${product.image}" alt="${product.name}" style="max-width: 300px; width: 100%; height: auto; border-radius: 8px; margin-bottom: 1rem; object-fit: cover;" onerror="this.src='Photos/placeholder-produit.jpg'">
            <span style="display: inline-block; background: var(--brand); color: white; padding: 0.4rem 0.8rem; border-radius: 20px; font-size: 0.75rem; font-weight: 700; margin-bottom: 1rem;">${product.category}</span>
        </div>
        <h2 style="color: var(--dark); margin: 0 0 0.5rem;">${product.name}</h2>
        <div style="display: flex; gap: 1rem; margin-bottom: 1.5rem; align-items: center;">
            <span style="font-size: 2rem; font-weight: 800; color: var(--brand);">${product.price.toFixed(2)}€</span>
            <span style="color: var(--gray);">${product.volume}</span>
        </div>
        <div style="margin-bottom: 1.5rem;">
            <span style="color: #ffc107;">${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5 - Math.floor(product.rating))}</span>
            <span style="color: var(--gray); margin-left: 0.5rem;">${product.rating} (${product.reviews} avis)</span>
        </div>
        <p style="color: var(--gray); line-height: 1.6; margin: 1.5rem 0;">${product.description}</p>
        <div style="background: rgba(42, 122, 95, 0.05); padding: 1rem; border-radius: 8px; margin: 1.5rem 0;">
            <p style="margin: 0; font-size: 0.9rem; color: var(--text);"><strong>✓</strong> 100% ingrédients naturels</p>
            <p style="margin: 0.5rem 0 0; font-size: 0.9rem; color: var(--text);"><strong>✓</strong> Biodégradable</p>
            <p style="margin: 0.5rem 0 0; font-size: 0.9rem; color: var(--text);"><strong>✓</strong> Fabriqué à Besançon</p>
        </div>
        <button class="btn btn-primary" onclick="addToCart(${product.id}); closeProductModal();" style="width: 100%; padding: 1rem; margin-top: 1.5rem; font-weight: 600;">Ajouter au panier</button>
    `;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeProductModal() {
    document.getElementById('productModal').classList.remove('active');
    document.body.style.overflow = '';
}

// Filtrer les produits
document.getElementById('categoryFilter')?.addEventListener('change', function() {
    const selectedCategory = this.value;
    if (selectedCategory === 'all') {
        renderProducts(products);
    } else {
        renderProducts(products.filter(p => p.category === selectedCategory));
    }
});

// Gestion du panier mobile
document.getElementById('cartToggleMobile')?.addEventListener('click', function() {
    const sidebar = document.querySelector('.cart-sidebar');
    sidebar.classList.toggle('mobile-open');
});

document.getElementById('cartClose')?.addEventListener('click', function() {
    document.querySelector('.cart-sidebar').classList.remove('mobile-open');
});

document.getElementById('continueBtn')?.addEventListener('click', function() {
    document.querySelector('.cart-sidebar').classList.remove('mobile-open');
});

// Procéder au paiement
document.getElementById('checkoutBtn')?.addEventListener('click', function() {
    if (cart.length === 0) {
        alert('Votre panier est vide');
        return;
    }
    openPaymentModal();
});

// Fermer le modal au clic sur Échap
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeProductModal();
    }
});

// Animation pulse
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.1); }
    }
`;
document.head.appendChild(style);

// ========== GESTION DU PAIEMENT ==========

function calculateTotal() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shippingCost = calculateShipping(shippingDistance);
    return (subtotal + shippingCost).toFixed(2);
}

function openPaymentModal() {
    document.getElementById('paymentModal').classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Ajouter un résumé de la commande
    const paymentContent = document.getElementById('paymentContent');
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    // Insérer le résumé avant le formulaire
    let summaryHTML = `
        <div style="background: rgba(42, 122, 95, 0.08); padding: 1.5rem; border-radius: 8px; margin-bottom: 2rem; border-left: 4px solid var(--brand);">
            <h3 style="margin-top: 0; color: var(--dark); font-size: 1.1rem;">Résumé de votre commande</h3>
            <div style="margin: 1rem 0;">
    `;
    
    cart.forEach(item => {
        summaryHTML += `
            <div style="display: flex; justify-content: space-between; margin: 0.5rem 0; color: var(--text); font-size: 0.95rem;">
                <span>${item.name} × ${item.quantity}</span>
                <strong>${(item.price * item.quantity).toFixed(2)}€</strong>
            </div>
        `;
    });
    
    const shippingCost = calculateShipping(shippingDistance);
    summaryHTML += `
            </div>
            <div style="border-top: 1px solid rgba(42, 122, 95, 0.2); padding-top: 1rem; margin-top: 1rem;">
                <div style="display: flex; justify-content: space-between; color: var(--text); margin-bottom: 0.5rem;">
                    <span>Sous-total :</span>
                    <span>${subtotal.toFixed(2)}€</span>
                </div>
                <div style="display: flex; justify-content: space-between; color: var(--text); margin-bottom: 0.75rem;">
                    <span>Frais de port :</span>
                    <span id="modalShipping">${shippingCost > 0 ? shippingCost.toFixed(2) + '€' : 'À calculer'}</span>
                </div>
                <div style="display: flex; justify-content: space-between; color: var(--brand); font-weight: 700; font-size: 1.1rem;">
                    <span>Total à payer :</span>
                    <span id="modalTotal">${(subtotal + shippingCost).toFixed(2)}€</span>
                </div>
            </div>
        </div>
    `;
    
    // Trouver le formulaire et insérer le résumé avant
    const form = paymentContent.querySelector('form');
    paymentContent.insertAdjacentHTML('afterbegin', summaryHTML);
    
    // Mettre à jour le bouton de paiement
    updatePaymentButton();
}

function closePaymentModal() {
    document.getElementById('paymentModal').classList.remove('active');
    document.body.style.overflow = '';
}

function closeConfirmationModal() {
    document.getElementById('confirmationModal').classList.remove('active');
    document.body.style.overflow = '';
}

function showConfirmationModal() {
    document.getElementById('paymentModal').classList.remove('active');
    document.getElementById('confirmationModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function confirmationReturn() {
    closeConfirmationModal();
    // Vider le panier
    cart = [];
    saveCart();
    updateCart();
    // Fermer le panier mobile
    document.querySelector('.cart-sidebar').classList.remove('mobile-open');
}

// Gestion du formulaire de paiement
document.getElementById('paymentForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Récupérer les données du formulaire
    const formData = {
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        address: document.getElementById('address').value,
        city: document.getElementById('city').value,
        zipcode: document.getElementById('zipcode').value,
        cardName: document.getElementById('cardName').value,
        cardNumber: document.getElementById('cardNumber').value,
        expiry: document.getElementById('expiry').value,
        cvv: document.getElementById('cvv').value,
        distance: parseFloat(document.getElementById('distance').value) || 0,
        items: cart,
        subtotal: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        shipping: calculateShipping(parseFloat(document.getElementById('distance').value) || 0),
        timestamp: new Date().toISOString()
    };
    
    // Mettre à jour la distance globale
    shippingDistance = formData.distance;
    
    // Sauvegarder la commande (optionnel - en localStorage)
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    orders.push(formData);
    localStorage.setItem('orders', JSON.stringify(orders));
    
    // Réinitialiser le formulaire
    document.getElementById('paymentForm').reset();
    
    // Afficher la confirmation
    showConfirmationModal();
});

// Mettre à jour le bouton et le résumé quand la distance change
document.getElementById('distance')?.addEventListener('input', function() {
    const distance = parseFloat(this.value) || 0;
    const shipping = calculateShipping(distance);
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const total = subtotal + shipping;
    
    // Mettre à jour l'affichage du shipping dans le résumé
    const modalShipping = document.getElementById('modalShipping');
    const modalTotal = document.getElementById('modalTotal');
    
    if (modalShipping) {
        modalShipping.textContent = shipping > 0 ? shipping.toFixed(2) + '€' : 'Gratuit';
    }
    if (modalTotal) {
        modalTotal.textContent = total.toFixed(2) + '€';
    }
    
    updatePaymentButton();
});

// Fonction pour mettre à jour le bouton de paiement
function updatePaymentButton() {
    const submitBtn = document.querySelector('.form-actions button[type="submit"]');
    const distanceInput = document.getElementById('distance');
    
    if (submitBtn) {
        if (distanceInput && distanceInput.value) {
            const distance = parseFloat(distanceInput.value);
            const shipping = calculateShipping(distance);
            const total = calculateTotal() + shipping;
            submitBtn.textContent = 'Payer ' + total.toFixed(2) + '€';
        } else {
            const total = calculateTotal();
            submitBtn.textContent = 'Payer ' + total.toFixed(2) + '€';
        }
    }
}
