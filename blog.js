// pages/blog.js
export default {
    async render() {
        return `
            <div class="container section" style="padding-top: var(--space-xl); min-height: 70vh;">
                <div style="text-align: center; margin-bottom: var(--space-xxl);">
                    <h1 style="font-size: 4rem; font-family: var(--font-editorial); margin-bottom: 0.5rem;">Journal</h1>
                    <p style="color: var(--color-text-secondary); font-size: 1.125rem;">Editorials, interviews, and the stories behind the seams.</p>
                </div>

                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-xl); margin-bottom: var(--space-xxl);">
                    <!-- Featured Post -->
                    <div style="grid-column: 1 / -1; position: relative; height: 500px; overflow: hidden; cursor:pointer;" onclick="window.noireApp.router.navigate('/blog/1')">
                        <img src="https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=1200&q=80" style="width: 100%; height: 100%; object-fit: cover; transition: transform var(--transition-slow);" class="blog-img">
                        <div style="position: absolute; bottom: 0; left: 0; width: 100%; padding: var(--space-xl); background: linear-gradient(transparent, rgba(0,0,0,0.8)); color: white;">
                            <span style="text-transform: uppercase; letter-spacing: 0.1em; font-size: 0.75rem; margin-bottom: 0.5rem; display: block;">Design Process</span>
                            <h2 style="font-size: 2.5rem; font-family: var(--font-editorial);">The Anatomy of the Perfect Coat</h2>
                        </div>
                    </div>

                    <!-- Post Grid -->
                    <div style="cursor:pointer;" onclick="window.noireApp.router.navigate('/blog/2')">
                        <img src="https://images.unsplash.com/photo-1502691876148-a84978e59af8?auto=format&fit=crop&w=600&q=80" style="width: 100%; aspect-ratio: 3/2; object-fit: cover; margin-bottom: var(--space-sm);">
                        <span style="color: var(--color-text-secondary); font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.05em;">Interview</span>
                        <h3 style="font-size: 1.5rem; font-family: var(--font-editorial); margin: 0.5rem 0;">A Conversation with Architect Elena Rossi</h3>
                        <p style="color: var(--color-text-secondary); font-size: 0.875rem;">Discussing brutalism and its influence on modern silhouette construction.</p>
                    </div>

                    <div style="cursor:pointer;" onclick="window.noireApp.router.navigate('/blog/3')">
                        <img src="https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=600&q=80" style="width: 100%; aspect-ratio: 3/2; object-fit: cover; margin-bottom: var(--space-sm);">
                        <span style="color: var(--color-text-secondary); font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.05em;">Craftsmanship</span>
                        <h3 style="font-size: 1.5rem; font-family: var(--font-editorial); margin: 0.5rem 0;">Italian Leather: A Heritage Maintained</h3>
                        <p style="color: var(--color-text-secondary); font-size: 0.875rem;">Inside the Tuscan tanneries that produce our signature Noir totes.</p>
                    </div>
                </div>
            </div>
            
            <style>
                .blog-img:hover { transform: scale(1.02); }
            </style>
        `;
    }
}
