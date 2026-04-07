// pages/collection.js
export default {
    async render() {
        return `
            <!-- Editorial Hero -->
            <section style="position: relative; height: 100vh; background: url('https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1920&q=80') center/cover; display: flex; align-items: center; justify-content: center; color: var(--color-white); overflow: hidden; width: 100%;">
                <div style="position: absolute; inset: 0; background: rgba(0,0,0,0.4);"></div>
                <div style="z-index: 10; text-align: center; color: white;">
                    <h1 style="font-size: 5rem; font-family: var(--font-editorial); margin-bottom: 1rem;">Shadows & Light</h1>
                    <p style="font-size: 1.25rem; letter-spacing: 0.1em; text-transform: uppercase;">The Fall / Winter 2026 Collection</p>
                </div>
            </section>

            <!-- Text Intro -->
            <section class="container section" style="text-align: center; max-width: 800px;">
                <p style="font-size: 1.5rem; line-height: 1.6; font-family: var(--font-editorial); margin-bottom: var(--space-xl);">
                    "An exploration of stark contrasts. Blurring the lines between structure and fluidity, this collection strips away the unnecessary, leaving only the purest forms behind."
                </p>
            </section>

            <!-- Lookbook Grid -->
            <section class="container">
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-xl); margin-bottom: var(--space-xxl); align-items: center;">
                    <img src="https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=600&q=80" style="width: 100%; aspect-ratio: 3/4; object-fit: cover;">
                    <div style="padding: var(--space-xl);">
                        <h3 style="font-size: 1.5rem; margin-bottom: var(--space-sm); font-family: var(--font-editorial);">Look 01</h3>
                        <p style="color: var(--color-text-secondary); margin-bottom: var(--space-md);">Structured wool coat draped over fine silk. A study in material tension.</p>
                        <a href="/shop" data-link class="btn btn-outline">Shop The Look</a>
                    </div>
                </div>

                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-xl); margin-bottom: var(--space-xxl); align-items: center;">
                    <div style="padding: var(--space-xl);">
                        <h3 style="font-size: 1.5rem; margin-bottom: var(--space-sm); font-family: var(--font-editorial);">Look 02</h3>
                        <p style="color: var(--color-text-secondary); margin-bottom: var(--space-md);">The essential Noir tote paired with an oversized trench. Complete utilitarian luxury.</p>
                        <a href="/shop" data-link class="btn btn-outline">Shop The Look</a>
                    </div>
                    <img src="https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=600&q=80" style="width: 100%; aspect-ratio: 3/4; object-fit: cover;">
                </div>
            </section>
        `;
    }
}
