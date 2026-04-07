// pages/home.js
export default {
    async render() {
        return `
            <!-- Hero Section -->
            <section class="hero">
                <img src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1920&q=80" alt="NOIRÉ Editorial" class="hero-img">
                <div class="hero-overlay"></div>
                <div class="container hero-content">
                    <h1 class="hero-title">The Fall / Winter Collection</h1>
                    <p class="hero-subtitle">Embrace the darkness with our newest minimalist silhouettes.</p>
                    <div class="hero-actions">
                        <a href="/shop" data-link class="btn btn-primary" style="background-color: var(--color-white); color: var(--color-primary); border: 1px solid var(--color-white);">Explore Collection</a>
                        <a href="/collection" data-link class="btn btn-outline" style="border-color: var(--color-white); color: var(--color-white); margin-left: 1rem;">View Editorial</a>
                    </div>
                </div>
            </section>

            <!-- Featured Categories -->
            <section class="section container">
                <div class="section-header">
                    <h2 class="section-title">New Arrivals</h2>
                    <a href="/shop" data-link class="view-all">View All</a>
                </div>
                
                <div class="product-grid">
                    <!-- Product 1 -->
                    <div class="product-card" onclick="window.noireApp.router.navigate('/product/1')">
                        <div class="product-image-wrapper">
                            <img src="https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=800&q=80" alt="Tote Bag" class="product-img">
                            <button class="btn add-to-cart-quick add-to-cart">Add to Cart</button>
                        </div>
                        <div class="product-info">
                            <div>
                                <div class="product-brand">NOIRÉ</div>
                                <h3 class="product-title">L’Éclipse Structured Tote</h3>
                            </div>
                            <span class="product-price">$850</span>
                        </div>
                    </div>
                    
                    <!-- Product 2 (Mock) -->
                    <div class="product-card" onclick="window.noireApp.router.navigate('/product/2')">
                        <div class="product-image-wrapper">
                            <img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=400&q=80" alt="Dress" class="product-img">
                            <button class="btn add-to-cart-quick add-to-cart">Add to Cart</button>
                        </div>
                        <div class="product-info">
                            <div>
                                <div class="product-brand">NOIRÉ</div>
                                <h3 class="product-title">Atelier Silk Maxi Dress</h3>
                            </div>
                            <span class="product-price">$1,200</span>
                        </div>
                    </div>

                    <!-- Product 3 (Mock) -->
                    <div class="product-card" onclick="window.noireApp.router.navigate('/product/3')">
                        <div class="product-image-wrapper">
                            <img src="https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=800&q=80" alt="Overcoat" class="product-img">
                            <button class="btn add-to-cart-quick add-to-cart">Add to Cart</button>
                        </div>
                        <div class="product-info">
                            <div>
                                <div class="product-brand">NOIRÉ</div>
                                <h3 class="product-title">Maison Tailored Overcoat</h3>
                            </div>
                            <span class="product-price">$2,450</span>
                        </div>
                    </div>
                </div>
            </section>
        `;
    },
    
    afterRender() {
        // Any specific JS logic that runs after the home page is injected
        window.scrollTo(0,0);
    }
}
