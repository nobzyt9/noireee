// pages/product-detail.js
import Shop from './shop.js';

export default {
    async render(id) {
        const products = Shop.getProductData();
        // Fallback to first product if not found
        const product = products.find(p => p.id == id) || products[0];
        
        const imgSrc = product.img;
        const name = product.name;
        const price = '$' + product.price;

        return `
            <div class="container section" style="padding-top: var(--space-xl)">
                <!-- Breadcrumbs -->
                <div style="font-size: 0.75rem; color: var(--color-text-secondary); text-transform: uppercase; margin-bottom: var(--space-md); letter-spacing: 0.05em;">
                    <a href="/" data-link>Home</a> / <a href="/shop" data-link>Women</a> / ${name}
                </div>

                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-xl); align-items: start;">
                    
                    <!-- Left: Image Gallery -->
                    <div style="position: sticky; top: 100px;">
                        <img id="main-product-img" src="${imgSrc}" alt="${name}" style="width: 100%; aspect-ratio: 3/4; object-fit: cover; background: var(--color-surface); transition: opacity var(--transition-fast);">
                    </div>

                    <!-- Right: Product Info -->
                    <div style="padding: var(--space-md) 0;">
                        <h1 style="font-size: 2.5rem; margin-bottom: 0.5rem; font-family: var(--font-editorial);">${name}</h1>
                        <p style="font-size: 1.25rem; margin-bottom: var(--space-xl);">${price}</p>
                        
                        <p style="color: var(--color-text-secondary); margin-bottom: var(--space-md); line-height: 1.6;">
                            Crafted with meticulous attention to detail, this piece is an embodiment of modern luxury. 
                            The minimal silhouette is elevated by uncompromising material quality, designed entirely in Paris and handmade in Italy.
                        </p>
                        
                        <div style="margin-bottom: var(--space-lg);">
                            <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem; font-size: 0.875rem;">
                                <span>Size</span>
                                <a href="#" style="text-decoration: underline;">Size Guide</a>
                            </div>
                            <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.5rem;" id="size-selector">
                                ${product.size.map((sz, i) => `
                                    <button class="btn btn-outline size-btn ${i === 0 ? 'active-size' : ''}" style="padding: 0.75rem; text-transform:uppercase; ${i === 0 ? 'background: var(--color-primary); color: white;' : ''}">
                                        ${sz}
                                    </button>
                                `).join('')}
                            </div>
                        </div>

                        <!-- Add to Cart -->
                        <button class="btn btn-primary btn-full add-to-cart" style="margin-bottom: var(--space-md);">Add to Cart — ${price}</button>

                        <!-- Accordion Details (Static Mock) -->
                        <div style="border-top: 1px solid var(--color-border);">
                            <div class="accordion-toggle" style="padding: 1.5rem 0; border-bottom: 1px solid var(--color-border); display: flex; justify-content: space-between; cursor: pointer; font-weight: 500;">
                                Details & Care <span class="sign">+</span>
                            </div>
                            <div class="accordion-content" style="display:none; padding: 0 0 1.5rem 0; font-size: 0.875rem; color: var(--color-text-secondary); border-bottom: 1px solid var(--color-border);">
                                Dry clean only. Iron on low heat. Ensure proper storage away from direct sunlight to preserve the color integrity.
                            </div>

                            <div class="accordion-toggle" style="padding: 1.5rem 0; border-bottom: 1px solid var(--color-border); display: flex; justify-content: space-between; cursor: pointer; font-weight: 500;">
                                Delivery & Returns <span class="sign">+</span>
                            </div>
                            <div class="accordion-content" style="display:none; padding: 0 0 1.5rem 0; font-size: 0.875rem; color: var(--color-text-secondary); border-bottom: 1px solid var(--color-border);">
                                Complimentary global carbon-neutral shipping on all orders. Returns accepted within 14 days of receipt.
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    afterRender() {
        // Size Selector Interaction
        const sizeBtns = document.querySelectorAll('.size-btn');
        sizeBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                // reset all
                sizeBtns.forEach(b => {
                    b.classList.remove('active-size');
                    b.style.background = 'transparent';
                    b.style.color = 'var(--color-primary)';
                });
                // activate clicked
                e.target.classList.add('active-size');
                e.target.style.background = 'var(--color-primary)';
                e.target.style.color = 'white';
            });
        });

        // Accordion Interaction
        const toggles = document.querySelectorAll('.accordion-toggle');
        toggles.forEach(toggle => {
            toggle.addEventListener('click', () => {
                const content = toggle.nextElementSibling;
                const sign = toggle.querySelector('.sign');
                if(content.style.display === 'none') {
                    content.style.display = 'block';
                    sign.textContent = '-';
                } else {
                    content.style.display = 'none';
                    sign.textContent = '+';
                }
            });
        });
    }
}
