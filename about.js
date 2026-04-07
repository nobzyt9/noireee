// pages/about.js
export default {
    async render() {
        return `
            <div style="min-height: 70vh;">
                <!-- Hero -->
                <div style="position: relative; height: 60vh; display: flex; align-items: center; justify-content: center; background: var(--color-primary); color: white;">
                    <div style="text-align: center; z-index: 10;">
                        <h1 style="font-size: 4rem; font-family: var(--font-editorial); margin-bottom: 1rem;">NOIRÉ DNA</h1>
                        <p style="text-transform: uppercase; letter-spacing: 0.2em; font-size: 0.875rem;">Redefining Modern Luxury</p>
                    </div>
                </div>

                <!-- Mission -->
                <div class="container section" style="max-width: 800px; text-align: center;">
                    <p style="font-size: 2rem; font-family: var(--font-editorial); line-height: 1.4; margin-bottom: var(--space-xl);">
                        NOIRÉ was born from an obsession with reduction. We believe that true luxury lies not in excess, but in the absolute perfection of the essential block.
                    </p>
                    <p style="line-height: 1.8; color: var(--color-text-secondary);">
                        Founded in 2024, our maison operates on a core tenet: form follows structural elegance. We reject transient trends in favor of enduring silhouettes. By strictly limiting our color palette to monochromatic tones, we force the focus entirely onto cut, drape, and material excellence.
                    </p>
                </div>

                <!-- Values Grid -->
                <div class="container section" style="border-top: 1px solid var(--color-border);">
                    <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--space-xl);">
                        <div>
                            <h3 style="font-size: 1.5rem; font-family: var(--font-editorial); margin-bottom: 1rem;">Craftsmanship</h3>
                            <p style="color: var(--color-text-secondary); font-size: 0.875rem; line-height: 1.6;">Every piece is expertly constructed using heritage techniques, bridging the gap between traditional tailoring and avant-garde minimal design.</p>
                        </div>
                        <div>
                            <h3 style="font-size: 1.5rem; font-family: var(--font-editorial); margin-bottom: 1rem;">Materials</h3>
                            <p style="color: var(--color-text-secondary); font-size: 0.875rem; line-height: 1.6;">We source only the finest fabrics globally—from dense Japanese gabardine to ultra-fine Italian wools. Compromise is nonexistent.</p>
                        </div>
                        <div>
                            <h3 style="font-size: 1.5rem; font-family: var(--font-editorial); margin-bottom: 1rem;">Sustainability</h3>
                            <p style="color: var(--color-text-secondary); font-size: 0.875rem; line-height: 1.6;">By creating items designed to last a lifetime, we inherently reject the cycle of fast fashion. Producing less, but producing perfectly.</p>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
}
