// NOIRÉ - Vanilla SPA Router Engine
import Home from '../pages/home.js';
import Shop from '../pages/shop.js';
import ProductDetail from '../pages/product-detail.js';
import Cart from '../pages/cart.js';
import Checkout from '../pages/checkout.js';
import Login from '../pages/login.js';
import Profile from '../pages/profile.js';
import Collection from '../pages/collection.js';
import Blog from '../pages/blog.js';
import BlogDetail from '../pages/blog-detail.js';
import About from '../pages/about.js';
import Contact from '../pages/contact.js';

const routes = {
    '/': Home,
    '/shop': Shop,
    '/product/:id': ProductDetail,
    '/cart': Cart,
    '/checkout': Checkout,
    '/login': Login,
    '/profile': Profile,
    '/collection': Collection,
    '/blog': Blog,
    '/blog/:id': BlogDetail,
    '/about': About,
    '/contact': Contact,
    // Catch-all or 404 can go here
};

export class Router {
    constructor(appElementId) {
        this.appElement = document.getElementById(appElementId);
        this.currentPath = '';
        
        // Listen to browser back/forward buttons
        window.addEventListener('popstate', () => this.handleRoute(window.location.pathname));
        
        // Intercept global clicks on links
        document.body.addEventListener('click', e => {
            if (e.target.matches('[data-link]') || e.target.closest('[data-link]')) {
                e.preventDefault();
                const link = e.target.matches('[data-link]') ? e.target : e.target.closest('[data-link]');
                this.navigate(link.getAttribute('href'));
            }
        });
    }

    matchRoute(path) {
        // Simple regex matching for dynamic routes like /product/123
        for (const route in routes) {
            if (route.includes(':')) {
                const regexPattern = route.replace(/:\w+/g, '([^\\/]+)');
                const regex = new RegExp(`^${regexPattern}$`);
                const match = path.match(regex);
                if (match) {
                    return { component: routes[route], params: match.slice(1) };
                }
            } else if (route === path) {
                return { component: routes[route], params: [] };
            }
        }
        return { component: null, params: [] }; // 404
    }

    async navigate(path) {
        if (this.currentPath === path) return;
        
        window.history.pushState(null, null, path);
        await this.handleRoute(path);
    }

    async handleRoute(path) {
        this.currentPath = path;
        
        // Exit animation
        this.appElement.classList.add('fade-out');
        
        await new Promise(r => setTimeout(r, 300)); // wait for fade out
        
        const { component, params } = this.matchRoute(path);
        
        if (component) {
            const html = await component.render(...params);
            this.appElement.innerHTML = html;
            
            // Execute after-render logic if it exists
            if (component.afterRender) {
                setTimeout(() => component.afterRender(...params), 0);
            }
        } else {
            this.appElement.innerHTML = `
                <div class="container section" style="text-align:center; min-height:60vh; display:flex; flex-direction:column; justify-content:center;">
                    <h1 style="font-size:4rem;">404</h1>
                    <p>Page not found.</p>
                    <a href="/" data-link class="btn btn-primary" style="margin-top:2rem; align-self:center;">Return Home</a>
                </div>
            `;
        }
        
        // Reset scroll position and Enter animation
        window.scrollTo(0, 0);
        this.appElement.classList.remove('fade-out');
    }
}
