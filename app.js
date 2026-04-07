// NOIRÉ - Global Application Logic
import { Router } from './router.js';

class App {
    constructor() {
        this.init();
    }

    init() {
        // Set dynamic copyright year
        document.getElementById('year').textContent = new Date().getFullYear();
        
        // Setup Router
        this.router = new Router('app-content');
        
        // Initial Route Load
        this.router.handleRoute(window.location.pathname);
        
        // Global UI Event Listeners
        this.setupEventListeners();
    }

    setupEventListeners() {
        // Header scroll effect
        const header = document.getElementById('globalHeader');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }, { passive: true });
        
        // Cart state (mock)
        this.cartCount = 0;
        
        // Setup global event listener for 'Add to Cart' buttons anywhere
        document.body.addEventListener('click', (e) => {
            if (e.target.matches('.add-to-cart') || e.target.closest('.add-to-cart')) {
                e.preventDefault();
                this.updateCart(1);
            }
        });
    }

    updateCart(amount) {
        this.cartCount += amount;
        const badge = document.querySelector('.cart-count');
        
        // Small pop animation
        badge.style.transform = 'scale(1.5)';
        badge.textContent = this.cartCount;
        
        setTimeout(() => {
            badge.style.transform = 'scale(1)';
        }, 200);
    }
}

// Initialize App when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.noireApp = new App();
});
