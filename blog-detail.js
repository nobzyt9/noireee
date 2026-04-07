// pages/blog-detail.js
export default {
    async render(id) {
        const posts = {
            1: {
                title: "The Anatomy of the Perfect Coat",
                subtitle: "Design Process",
                img: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=1200&q=80",
                date: "October 15, 2026",
                content: `
                    <p style="font-size: 1.5rem; font-family: var(--font-editorial); line-height: 1.6; margin-bottom: 2rem;">
                        Creating a coat that transcends seasons requires more than just high-quality fabric; it requires a deep understanding of structure, movement, and the subtle interplay of light and shadow on the human form.
                    </p>
                    <p style="margin-bottom: 1.5rem;">
                        At NOIRÉ, the design process begins not with a sketch, but with architecture. We look at brutalist structures, clean geometric planes, and the absence of ornamentation. The goal is to strip the garment down to its most essential geometric silhouette.
                    </p>
                    <h2 style="font-size: 2rem; font-family: var(--font-editorial); margin: 2.5rem 0 1rem;">Material Integrity</h2>
                    <p style="margin-bottom: 1.5rem;">
                        We source our wool exclusively from mills in Northern Italy that have refined their craft over centuries. The resulting textile is densely woven yet profoundly soft, capable of holding a sharp shoulder line while draping fluidly against the body.
                    </p>
                `
            },
            2: {
                title: "A Conversation with Architect Elena Rossi",
                subtitle: "Interview",
                img: "https://images.unsplash.com/photo-1502691876148-a84978e59af8?auto=format&fit=crop&w=1200&q=80",
                date: "November 02, 2026",
                content: `
                    <p style="font-size: 1.5rem; font-family: var(--font-editorial); line-height: 1.6; margin-bottom: 2rem;">
                        "Architecture is not just about buildings. It is about the spaces we inhabit and the structures we place on our bodies."
                    </p>
                    <p style="margin-bottom: 1.5rem;">
                        We sat down with Elena Rossi to discuss how the brutalist movement has heavily influenced NOIRÉ's approach to minimalist fashion. Rossi emphasizes that eliminating unnecessary decoration allows the fundamental form to speak louder, echoing our sentiments exactly.
                    </p>
                `
            },
            3: {
                title: "Italian Leather: A Heritage Maintained",
                subtitle: "Craftsmanship",
                img: "https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=1200&q=80",
                date: "December 14, 2026",
                content: `
                    <p style="font-size: 1.5rem; font-family: var(--font-editorial); line-height: 1.6; margin-bottom: 2rem;">
                        Behind every NOIRÉ leather accessory is an artisan whose skills have been passed down through generations in the heart of Tuscany.
                    </p>
                    <p style="margin-bottom: 1.5rem;">
                        Unlike mass-produced leather goods, our handbags are constructed using slow-tanned full-grain leather. This deliberate process respects the material, ensuring it develops a rich patina over the decades rather than deteriorating.
                    </p>
                `
            }
        };

        const post = posts[id] || posts[1];

        return `
            <div class="container section" style="padding-top: var(--space-xl); max-width: 800px; margin: 0 auto; min-height: 70vh;">
                <!-- Article Header -->
                <div style="text-align: center; margin-bottom: var(--space-xl);">
                    <div style="color: var(--color-text-secondary); font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 1rem;">
                        <a href="/blog" data-link>Journal</a> — ${post.subtitle}
                    </div>
                    <h1 style="font-size: 3.5rem; font-family: var(--font-editorial); margin-bottom: 1rem; line-height: 1.1;">${post.title}</h1>
                    <div style="color: var(--color-text-secondary); font-size: 0.875rem;">${post.date} • 5 Min Read</div>
                </div>

                <!-- Hero Image -->
                <img src="${post.img}" style="width: 100%; aspect-ratio: 16/9; object-fit: cover; margin-bottom: var(--space-xl);">

                <!-- Article Body -->
                <div style="font-size: 1.125rem; line-height: 1.8; color: var(--color-text-primary);">
                    ${post.content}
                </div>
                
                <!-- Share / Back -->
                <div style="border-top: 1px solid var(--color-border); padding-top: 1.5rem; display: flex; justify-content: space-between; align-items: center;">
                    <a href="/blog" data-link style="font-size: 0.875rem; text-decoration: underline;">← Back to Journal</a>
                </div>
            </div>
        `;
    }
}
