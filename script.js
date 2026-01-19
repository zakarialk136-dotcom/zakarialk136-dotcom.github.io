/**
 * GamingPasCher - Main JavaScript File
 * Gestion des interactions du site gaming
 */

// ============================================
// INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    console.log('GamingPasCher - Site initialized');
    initializeMenu();
    initializeSmoothScroll();
    initializeNewsletter();
    initializeCategoryCards();
});

// ============================================
// MENU RESPONSIF
// ============================================
function initializeMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const menu = document.querySelector('.menu');
    const searchInput = document.querySelector('.search-input');
    const cartIcon = document.querySelector('.cart-icon');

    // Toggle menu hamburger
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            menu.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });
    }

    // Fermer le menu au clic sur un lien
    const menuLinks = document.querySelectorAll('.menu-link');
    menuLinks.forEach(link => {
        link.addEventListener('click', function() {
            menu.classList.remove('active');
            if (menuToggle) {
                menuToggle.classList.remove('active');
            }
        });
    });

    // Gestion de la recherche
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch(this.value);
            }
        });
    }

    const searchBtn = document.querySelector('.search-btn');
    if (searchBtn) {
        searchBtn.addEventListener('click', function() {
            performSearch(searchInput.value);
        });
    }

    // Gestion du panier (futur)
    if (cartIcon) {
        cartIcon.addEventListener('click', function() {
            console.log('Panier cliqué');
            showNotification('Panier ouvert (fonctionnalité bientôt disponible)');
        });
    }
}

// ============================================
// SEARCH FUNCTION
// ============================================
function performSearch(query) {
    if (query.trim() === '') {
        showNotification('Veuillez entrer un terme de recherche');
        return;
    }
    console.log('Recherche pour:', query);
    showNotification('Recherche pour "' + query + '" (fonctionnalité en développement)');
}

// ============================================
// SMOOTH SCROLL
// ============================================
function initializeSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href === '#') return;
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ============================================
// COMPARATEUR DE PRIX (si sur la page comparateur)
// ============================================
function comparePrice() {
    const productSelect = document.getElementById('product-select');
    const store1Price = parseFloat(document.getElementById('store1-price').value);
    const store2Price = parseFloat(document.getElementById('store2-price').value);

    if (!productSelect || !store1Price || !store2Price) {
        showNotification('Veuillez remplir tous les champs', 'error');
        return;
    }

    const bestPrice = Math.min(store1Price, store2Price);
    const difference = Math.abs(store1Price - store2Price);

    showNotification(`Meilleur prix trouvé: ${bestPrice}€ (Économies: ${difference.toFixed(2)}€)`, 'success');
}

function resetComparator() {
    const inputs = document.querySelectorAll('input[type="number"]');
    inputs.forEach(input => input.value = '');
    if (document.getElementById('product-select')) {
        document.getElementById('product-select').value = '';
    }
}

// ============================================
// NOTIFICATIONS
// ============================================
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);

    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ============================================
// ANALYTICS TRACKING (Optionnel)
// ============================================
function trackEvent(eventName, eventData = {}) {
    console.log(`Event: ${eventName}`, eventData);
    // Ajouter Google Analytics ou autre service ici
}

// ============================================
// UTILITAIRES
// ============================================

/**
 * Format un prix en EUR
 */
function formatPrice(price) {
    return new Intl.NumberFormat('fr-FR', {
        style: 'currency',
        currency: 'EUR'
    }).format(price);
}

/**
 * Détecte si l'utilisateur est mobile
 */
function isMobile() {
    return window.innerWidth <= 768;
}

/**
 * Get URL parameters
 */
function getUrlParameter(name) {
    name = name.replace(/[\[]/, '\\[').replace(/[\]]/, '\\]');
    const regex = new RegExp('[\\?&]' + name + '=([^&#]*)');
    const results = regex.exec(location.search);
    return results === null ? '' : decodeURIComponent(results[1].replace(/\+/g, ' '));
}

// ============================================
// AFFILIATE LINKS TRACKING
// ============================================
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('amazon-link')) {
        const productName = e.target.closest('article')?.querySelector('h3')?.textContent || 'unknown';
        trackEvent('affiliate_click', { product: productName, source: 'amazon' });
    }
});

// ============================================
// LAZY LOADING IMAGES (si utilisé)
// ============================================
function initializeLazyLoading() {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
}

// ============================================
// NEWSLETTER MANAGEMENT
// ============================================
function initializeNewsletter() {
    const newsletterForm = document.getElementById('newsletterForm');
    
    if (!newsletterForm) return;
    
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const emailInput = this.querySelector('.newsletter-input');
        const email = emailInput.value.trim();
        
        // Email validation
        if (!isValidEmail(email)) {
            showNotification('Veuillez entrer une adresse email valide', 'error');
            return;
        }
        
        // Here you would normally send the email to your backend
        console.log('Newsletter signup:', email);
        
        // Simulate API call
        showNotification('✓ Merci de votre inscription! Vérifiez votre email.', 'success');
        emailInput.value = '';
        
        // Track event
        trackEvent('newsletter_signup', { email: email });
    });
}

/**
 * Validate email format
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// ============================================
// CATEGORY CARDS INTERACTION
// ============================================
function initializeCategoryCards() {
    const categoryCards = document.querySelectorAll('.category-card');
    const categoryItems = document.querySelectorAll('.category-item');
    
    categoryCards.forEach(card => {
        card.addEventListener('click', function() {
            const categoryName = this.querySelector('h3').textContent;
            trackEvent('category_click', { category: categoryName });
        });
    });
    
    categoryItems.forEach(item => {
        item.addEventListener('click', function() {
            const categoryName = this.querySelector('.category-name').textContent;
            trackEvent('sidebar_category_click', { category: categoryName });
        });
    });
}

// ============================================
// LAZY LOADING IMAGES (si utilisé)
// ============================================
console.log('GamingPasCher Script loaded successfully');