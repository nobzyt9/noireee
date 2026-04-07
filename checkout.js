// pages/checkout.js
export default {
    async render() {
        return `
            <div class="container section" style="padding-top: var(--space-xl); min-height: 70vh;">
                <div style="display: grid; grid-template-columns: 2fr 1fr; gap: var(--space-xxl);">
                    
                    <!-- Checkout Form -->
                    <div>
                        <h1 style="font-size: 2rem; margin-bottom: var(--space-lg); font-family: var(--font-editorial);">Checkout</h1>
                        
                        <!-- Contact Info -->
                        <div style="margin-bottom: var(--space-xl);">
                            <div style="display: flex; justify-content: space-between; align-items: baseline;">
                                <h2 style="font-size: 1.25rem; margin-bottom: var(--space-sm);">Contact</h2>
                                <a href="/login" data-link style="font-size: 0.875rem; text-decoration: underline;">Log in</a>
                            </div>
                            <input type="email" placeholder="Email or mobile phone number" style="width: 100%; padding: 1rem; border: 1px solid var(--color-border); font-family: inherit; margin-bottom: 0.5rem; outline: none;">
                            <label style="display: flex; align-items: center; gap: 0.5rem; font-size: 0.875rem; cursor:pointer;">
                                <input type="checkbox"> Email me with news and offers
                            </label>
                        </div>

                        <!-- Shipping Address -->
                        <div style="margin-bottom: var(--space-xl);">
                            <h2 style="font-size: 1.25rem; margin-bottom: var(--space-sm);">Shipping address</h2>
                            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1rem;">
                                <input type="text" placeholder="First name" style="padding: 1rem; border: 1px solid var(--color-border); font-family: inherit; outline: none;">
                                <input type="text" placeholder="Last name" style="padding: 1rem; border: 1px solid var(--color-border); font-family: inherit; outline: none;">
                            </div>
                            <input type="text" placeholder="Address" style="width: 100%; padding: 1rem; border: 1px solid var(--color-border); font-family: inherit; outline: none; margin-bottom: 1rem;">
                            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1rem;">
                                <input type="text" placeholder="City" style="padding: 1rem; border: 1px solid var(--color-border); font-family: inherit; outline: none;">
                                <input type="text" placeholder="Postal code" style="padding: 1rem; border: 1px solid var(--color-border); font-family: inherit; outline: none;">
                            </div>
                        </div>

                        <!-- Payment Mock -->
                        <div style="margin-bottom: var(--space-xl);">
                            <h2 style="font-size: 1.25rem; margin-bottom: var(--space-sm);">Payment</h2>
                            <p style="font-size: 0.875rem; color: var(--color-text-secondary); margin-bottom: 1rem;">All transactions are secure and encrypted.</p>
                            <div style="border: 1px solid var(--color-border); padding: 1.5rem; background: var(--color-surface); text-align: center;">
                                Credit Card Form Placeholder
                            </div>
                        </div>

                        <button class="btn btn-primary btn-full" onclick="window.noireApp.router.navigate('/')">Complete Order</button>
                    </div>

                    <!-- Order Summary Sidebar -->
                    <div style="background: var(--color-surface); padding: var(--space-lg); height: fit-content; position: sticky; top: 100px;">
                        <h2 style="font-size: 1.25rem; margin-bottom: var(--space-md);">In your bag</h2>
                        
                        <!-- Mini Cart Item -->
                        <div style="display: flex; gap: 1rem; margin-bottom: 1rem;">
                            <div style="position: relative;">
                                <img src="./assets/bag.png" alt="Bag" style="width: 60px; aspect-ratio: 3/4; object-fit: cover;">
                                <span style="position: absolute; top: -5px; right: -5px; background: var(--color-primary); color: white; border-radius: 50%; font-size: 0.65rem; width: 18px; height: 18px; display: flex; align-items: center; justify-content: center;">1</span>
                            </div>
                            <div style="flex: 1; font-size: 0.875rem;">
                                <div>The Noir Structure Tote</div>
                                <div style="color: var(--color-text-secondary);">OS</div>
                            </div>
                            <div style="font-size: 0.875rem;">$850</div>
                        </div>

                        <div style="display: flex; gap: 1rem; margin-bottom: 1.5rem; border-bottom: 1px solid var(--color-border); padding-bottom: 1.5rem;">
                            <div style="position: relative;">
                                <div style="width: 60px; aspect-ratio: 3/4; background: #ddd;"></div>
                                <span style="position: absolute; top: -5px; right: -5px; background: var(--color-primary); color: white; border-radius: 50%; font-size: 0.65rem; width: 18px; height: 18px; display: flex; align-items: center; justify-content: center;">1</span>
                            </div>
                            <div style="flex: 1; font-size: 0.875rem;">
                                <div>Collection Piece 2</div>
                                <div style="color: var(--color-text-secondary);">S</div>
                            </div>
                            <div style="font-size: 0.875rem;">$1,200</div>
                        </div>

                        <!-- Totals -->
                        <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem; font-size: 0.875rem;">
                            <span>Subtotal</span>
                            <span>$2,050</span>
                        </div>
                        <div style="display: flex; justify-content: space-between; margin-bottom: 1.5rem; font-size: 0.875rem;">
                            <span>Shipping</span>
                            <span>Free</span>
                        </div>
                        <div style="display: flex; justify-content: space-between; font-size: 1.25rem; font-weight: 500;">
                            <span>Total</span>
                            <span>$2,050</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
}
