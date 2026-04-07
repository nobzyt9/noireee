// pages/cart.js
export default {
    async render() {
        return `
            <div class="container section" style="padding-top: var(--space-xl); min-height: 70vh;">
                <h1 style="font-size: 2.5rem; margin-bottom: var(--space-xl); font-family: var(--font-editorial);">Your Shopping Cart</h1>
                
                <div style="display: grid; grid-template-columns: 2fr 1fr; gap: var(--space-xxl);" id="cart-layout">
                    <!-- Cart Items -->
                    <div id="cart-items-container" style="border-top: 1px solid var(--color-border);">
                        <!-- Items rendered by JS -->
                    </div>

                    <!-- Order Summary -->
                    <div style="background: var(--color-surface); padding: var(--space-lg); height: fit-content; position:sticky; top:100px;">
                        <h2 style="font-size: 1.5rem; margin-bottom: var(--space-md); font-family: var(--font-editorial);">Order Summary</h2>
                        
                        <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem; color: var(--color-text-secondary);">
                            <span>Subtotal</span>
                            <span id="cart-subtotal">$0</span>
                        </div>
                        <div style="display: flex; justify-content: space-between; margin-bottom: 1.5rem; color: var(--color-text-secondary);">
                            <span>Shipping</span>
                            <span>Complimentary</span>
                        </div>
                        
                        <div style="display: flex; justify-content: space-between; margin-bottom: var(--space-md); font-size: 1.25rem; border-top: 1px solid var(--color-border); padding-top: 1rem;">
                            <span>Total</span>
                            <span id="cart-total">$0</span>
                        </div>
                        
                        <button class="btn btn-primary btn-full" onclick="window.noireApp.router.navigate('/checkout')">Proceed to Checkout</button>
                        
                        <p style="font-size: 0.75rem; color: var(--color-text-secondary); text-align: center; margin-top: 1rem;">
                            Taxes and duties calculated at checkout.
                        </p>
                    </div>
                </div>
                
                <div id="empty-cart-message" style="display:none; text-align:center; padding: 4rem 0;">
                    <h2 style="font-size: 1.5rem; margin-bottom: 1rem; font-family: var(--font-editorial);">Your cart is empty.</h2>
                    <a href="/shop" data-link class="btn btn-outline">Discover Collection</a>
                </div>
            </div>
        `;
    },

    getCartItems() {
        // Return a fresh copy of mock cart items so we can manipulate it per visit.
        if (!window.__CART_ITEMS) {
            window.__CART_ITEMS = [
                { id: 1, name: 'The Noir Structure Tote', price: 850, img: './assets/bag.png', size: 'OS', color: 'Black', qty: 1 },
                { id: 2, name: 'Draped Asymmetric Dress', price: 1200, img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=400&q=80', size: 'S', color: 'Ivory', qty: 1 }
            ];
        }
        return window.__CART_ITEMS;
    },

    afterRender() {
        this.renderCartItems();
    },

    renderCartItems() {
        const items = this.getCartItems();
        const container = document.getElementById('cart-items-container');
        const layout = document.getElementById('cart-layout');
        const emptyMsg = document.getElementById('empty-cart-message');

        container.innerHTML = '';
        let subtotal = 0;

        if (items.length === 0) {
            layout.style.display = 'none';
            emptyMsg.style.display = 'block';
            document.querySelector('.cart-count').textContent = '0';
            return;
        } else {
            layout.style.display = 'grid';
            emptyMsg.style.display = 'none';
        }

        items.forEach((item, index) => {
            subtotal += item.price * item.qty;
            container.innerHTML += `
                <div style="display: flex; gap: var(--space-md); padding: var(--space-md) 0; border-bottom: 1px solid var(--color-border);" class="cart-item-row" data-index="${index}">
                    <img src="${item.img}" alt="${item.name}" style="width: 120px; aspect-ratio: 3/4; object-fit: cover; background: var(--color-surface); cursor:pointer;" onclick="window.noireApp.router.navigate('/product/${item.id}')">
                    <div style="flex: 1; display: flex; flex-direction: column; justify-content: space-between;">
                        <div>
                            <h3 style="font-size: 1.125rem; margin-bottom: 0.25rem;">${item.name}</h3>
                            <p style="color: var(--color-text-secondary); font-size: 0.875rem;">Color: ${item.color} | Size: ${item.size}</p>
                        </div>
                        <div style="display: flex; align-items: center; gap: 1rem;">
                            <div style="display: flex; align-items: center; border: 1px solid var(--color-border);">
                                <button class="qty-btn" data-action="minus" data-index="${index}" style="padding: 0.25rem 0.5rem; outline:none;">—</button>
                                <span style="padding: 0 0.5rem;">${item.qty}</span>
                                <button class="qty-btn" data-action="plus" data-index="${index}" style="padding: 0.25rem 0.5rem; outline:none;">+</button>
                            </div>
                            <button class="remove-btn" data-index="${index}" style="color: var(--color-text-secondary); font-size: 0.75rem; text-decoration: underline; background:none; border:none; cursor:pointer;">Remove</button>
                        </div>
                    </div>
                    <div style="font-size: 1.125rem;">$${item.price}</div>
                </div>
            `;
        });

        // Update totals
        document.getElementById('cart-subtotal').textContent = '$' + subtotal.toLocaleString();
        document.getElementById('cart-total').textContent = '$' + subtotal.toLocaleString();

        const badge = document.querySelector('.cart-count');
        if (badge) badge.textContent = items.reduce((acc, obj) => acc + obj.qty, 0);

        // Bind events
        document.querySelectorAll('.remove-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const idx = parseInt(e.target.dataset.index);
                window.__CART_ITEMS.splice(idx, 1);
                this.renderCartItems();
            });
        });

        document.querySelectorAll('.qty-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const idx = parseInt(e.target.dataset.index);
                if (e.target.dataset.action === 'plus') {
                    window.__CART_ITEMS[idx].qty += 1;
                } else {
                    if (window.__CART_ITEMS[idx].qty > 1) {
                        window.__CART_ITEMS[idx].qty -= 1;
                    }
                }
                this.renderCartItems();
            });
        });
    }
}
