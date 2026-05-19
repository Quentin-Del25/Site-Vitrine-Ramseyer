// ========== ANIMATION BULLES DE SAVON AU MOUVEMENT DE LA SOURIS ==========

document.addEventListener('DOMContentLoaded', function() {
    // Configuration
    const config = {
        maxBubbles: 5, // Nombre max de bulles visibles en même temps
        bubbleSizes: [10, 15, 20, 25, 30], // Tailles possibles en pixels
        colors: [
            'rgba(42, 122, 95, 0.6)', // Vert savon
            'rgba(42, 122, 95, 0.5)',
            'rgba(255, 107, 157, 0.6)', // Rose
            'rgba(255, 143, 184, 0.5)',
            'rgba(42, 122, 95, 0.4)',
            'rgba(200, 150, 200, 0.5)' // Violet pastel
        ],
        borderColors: [
            'rgba(42, 122, 95, 0.8)',
            'rgba(255, 107, 157, 0.8)',
            'rgba(200, 150, 200, 0.8)'
        ]
    };

    let bubbleCount = 0;
    let lastMouseX = 0;
    let lastMouseY = 0;
    let mouseMoveDistance = 0;

    // Créer un conteneur pour les bulles
    const bubbleContainer = document.createElement('div');
    bubbleContainer.id = 'bubble-container';
    bubbleContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 9999;
    `;
    document.body.appendChild(bubbleContainer);

    // Ajouter le CSS des bulles dynamiquement
    const style = document.createElement('style');
    style.textContent = `
        .bubble {
            position: fixed;
            border-radius: 50%;
            pointer-events: none;
            border: 2px solid;
            background: radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.8), transparent);
            box-shadow: inset -1px -1px 3px rgba(0, 0, 0, 0.1);
        }

        @keyframes bubbleFloat {
            0% {
                opacity: 1;
                transform: translateY(0) translateX(0) scale(1);
            }
            100% {
                opacity: 0;
                transform: translateY(-80px) translateX(var(--drift, 0px)) scale(0.8);
            }
        }

        @keyframes bubbleWiggle {
            0%, 100% {
                transform: translateX(0);
            }
            50% {
                transform: translateX(10px);
            }
        }

        .bubble.floating {
            animation: bubbleFloat 2s ease-out forwards, bubbleWiggle 0.8s ease-in-out infinite;
        }
    `;
    document.head.appendChild(style);

    // Fonction pour créer une bulle
    function createBubble(x, y) {
        if (bubbleCount >= config.maxBubbles) return;

        const size = config.bubbleSizes[Math.floor(Math.random() * config.bubbleSizes.length)];
        const color = config.colors[Math.floor(Math.random() * config.colors.length)];
        const borderColor = config.borderColors[Math.floor(Math.random() * config.borderColors.length)];
        const drift = (Math.random() - 0.5) * 50;

        const bubble = document.createElement('div');
        bubble.className = 'bubble';
        bubble.style.cssText = `
            width: ${size}px;
            height: ${size}px;
            left: ${x - size / 2}px;
            top: ${y - size / 2}px;
            background: radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.9), ${color});
            border-color: ${borderColor};
            --drift: ${drift}px;
        `;

        bubbleContainer.appendChild(bubble);
        bubbleCount++;

        // Animation de la bulle
        setTimeout(() => {
            bubble.classList.add('floating');
        }, 10);

        // Supprimer la bulle après l'animation
        setTimeout(() => {
            bubble.remove();
            bubbleCount--;
        }, 2000);
    }

    // Écouter le mouvement de la souris
    document.addEventListener('mousemove', function(e) {
        const currentX = e.clientX;
        const currentY = e.clientY;

        // Calculer la distance parcourue
        const dx = currentX - lastMouseX;
        const dy = currentY - lastMouseY;
        mouseMoveDistance = Math.sqrt(dx * dx + dy * dy);

        // Créer des bulles si le mouvement est significatif
        if (mouseMoveDistance > 5) {
            // Aléatoire pour créer des bulles avec une certaine probabilité
            if (Math.random() > 0.7) {
                // Ajouter un décalage aléatoire autour du curseur
                const offsetX = (Math.random() - 0.5) * 20;
                const offsetY = (Math.random() - 0.5) * 20;
                createBubble(currentX + offsetX, currentY + offsetY);
            }
        }

        lastMouseX = currentX;
        lastMouseY = currentY;
    });

    // Nettoyer les bulles quand on quitte la fenêtre
    document.addEventListener('mouseleave', function() {
        const bubbles = document.querySelectorAll('.bubble');
        bubbles.forEach(bubble => {
            bubble.style.animation = 'bubbleFloat 1s ease-out forwards';
            setTimeout(() => bubble.remove(), 1000);
        });
        bubbleCount = 0;
    });
});
