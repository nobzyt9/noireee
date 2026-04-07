// pages/contact.js
export default {
    async render() {
        return `
            <div class="container section" style="padding-top: var(--space-xl); min-height: 70vh;">
                <div style="text-align: center; margin-bottom: var(--space-xxl);">
                    <h1 style="font-size: 3rem; font-family: var(--font-editorial); margin-bottom: 0.5rem;">Contact Us</h1>
                    <p style="color: var(--color-text-secondary);">We are here to assist you with your NOIRÉ experience.</p>
                </div>

                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-xxl);">
                    <!-- Contact Form -->
                    <div>
                        <h2 style="font-size: 1.5rem; margin-bottom: var(--space-md); font-family: var(--font-editorial);">Send a Message</h2>
                        <form onsubmit="event.preventDefault(); const t = document.getElementById('toast'); t.innerText = 'Message sent successfully. We will be in touch shortly.'; t.style.opacity = '1'; t.style.transform = 'translateY(0)'; setTimeout(() => { t.style.opacity = '0'; t.style.transform = 'translateY(20px)'; }, 3000); this.reset();">
                            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1rem;">
                                <input type="text" placeholder="First Name" required style="padding: 1rem; border: 1px solid var(--color-border); font-family: inherit; outline: none; width: 100%;">
                                <input type="text" placeholder="Last Name" required style="padding: 1rem; border: 1px solid var(--color-border); font-family: inherit; outline: none; width: 100%;">
                            </div>
                            <input type="email" placeholder="Email Address" required style="padding: 1rem; border: 1px solid var(--color-border); font-family: inherit; outline: none; width: 100%; margin-bottom: 1rem;">
                            <textarea placeholder="Your Message" rows="5" required style="padding: 1rem; border: 1px solid var(--color-border); font-family: inherit; outline: none; width: 100%; margin-bottom: 1rem; resize: vertical;"></textarea>
                            <button type="submit" class="btn btn-primary" style="width: 100%;">Submit</button>
                        </form>
                    </div>

                    <!-- Contact Details -->
                    <div style="background: var(--color-surface); padding: var(--space-xl);">
                        <h2 style="font-size: 1.5rem; margin-bottom: var(--space-md); font-family: var(--font-editorial);">Client Services</h2>
                        
                        <div style="margin-bottom: 1.5rem;">
                            <h3 style="font-size: 0.875rem; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 0.5rem;">Email</h3>
                            <p style="color: var(--color-text-secondary);">concierge@noire.com</p>
                            <p style="color: var(--color-text-secondary); font-size: 0.875rem; margin-top: 0.25rem;">Allow 24-48 hours for a response.</p>
                        </div>

                        <div style="margin-bottom: 1.5rem;">
                            <h3 style="font-size: 0.875rem; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 0.5rem;">Phone</h3>
                            <p style="color: var(--color-text-secondary);">+1 (800) 555-0199</p>
                            <p style="color: var(--color-text-secondary); font-size: 0.875rem; margin-top: 0.25rem;">Monday to Friday, 9am - 6pm EST</p>
                        </div>

                        <div>
                            <h3 style="font-size: 0.875rem; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 0.5rem;">Flagship Boutique</h3>
                            <p style="color: var(--color-text-secondary); line-height: 1.6;">
                                128 Minimalist Ave.<br>
                                SoHo, New York, NY 10012
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
}
