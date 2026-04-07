// pages/profile.js
export default {
    async render() {
        return `
            <div class="container section" style="padding-top: var(--space-xl); min-height: 70vh;">
                <!-- Profile Header -->
                <div style="margin-bottom: var(--space-xl); text-align: center;">
                    <h1 style="font-size: 3rem; margin-bottom: 0.5rem; font-family: var(--font-editorial);">My Account</h1>
                    <p style="color: var(--color-text-secondary);">Welcome back, User</p>
                    <button style="margin-top: 1rem; font-size: 0.75rem; text-decoration: underline; background: none; border: none; cursor: pointer; color: var(--color-text-secondary);" onclick="alert('Logged out successfully.'); window.noireApp.router.navigate('/')">Log out</button>
                </div>

                <div style="display: grid; grid-template-columns: 250px 1fr; gap: var(--space-xxl);">
                    <!-- Sidebar Navigation -->
                    <div style="border-right: 1px solid var(--color-border); padding-right: var(--space-md);">
                        <ul style="display: flex; flex-direction: column; gap: 1rem;" id="profile-sidebar">
                            <li><a href="#" data-target="orders" class="profile-nav active-nav" style="font-weight: 500; color: var(--color-primary);">Order History</a></li>
                            <li><a href="#" data-target="addresses" class="profile-nav" style="color: var(--color-text-secondary);">Addresses</a></li>
                            <li><a href="#" data-target="details" class="profile-nav" style="color: var(--color-text-secondary);">Account Details</a></li>
                            <li><a href="#" data-target="wishlist" class="profile-nav" style="color: var(--color-text-secondary);">Wishlist</a></li>
                        </ul>
                    </div>

                    <!-- Main Content Panel -->
                    <div id="profile-content">
                        <!-- Content dynamically loaded here -->
                    </div>
                </div>
            </div>
        `;
    },

    afterRender() {
        const contentArea = document.getElementById('profile-content');
        const navLinks = document.querySelectorAll('.profile-nav');

        const pages = {
            orders: `
                <h2 style="font-size: 1.5rem; margin-bottom: var(--space-md); border-bottom: 1px solid var(--color-border); padding-bottom: 0.5rem;">Order History</h2>
                <div style="border: 1px solid var(--color-border); margin-bottom: 1rem; padding: 1.5rem;">
                    <div style="display: flex; justify-content: space-between; border-bottom: 1px solid var(--color-border); padding-bottom: 1rem; margin-bottom: 1rem; font-size: 0.875rem;">
                        <div>
                            <span style="color: var(--color-text-secondary); display: block;">Order Number</span>
                            #NOIRE-10293
                        </div>
                        <div>
                            <span style="color: var(--color-text-secondary); display: block;">Date</span>
                            October 12, 2026
                        </div>
                        <div>
                            <span style="color: var(--color-text-secondary); display: block;">Total</span>
                            $850
                        </div>
                        <div>
                            <button class="btn btn-outline" style="padding: 0.5rem 1rem; font-size: 0.75rem;">View Order</button>
                        </div>
                    </div>
                    <div style="display: flex; gap: 1rem; align-items: center;">
                        <img src="https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=400&q=80" style="width: 50px; height: 50px; object-fit: cover;">
                        <span style="font-size: 0.875rem;">L’Éclipse Structured Tote (1)</span>
                    </div>
                </div>
            `,
            addresses: `
                <h2 style="font-size: 1.5rem; margin-bottom: var(--space-md); border-bottom: 1px solid var(--color-border); padding-bottom: 0.5rem;">Addresses</h2>
                <div class="address-card" style="border: 1px solid var(--color-border); padding: 1.5rem;">
                    <h3 style="font-size: 1rem; margin-bottom: 0.5rem;">Default Shipping</h3>
                    <p style="color: var(--color-text-secondary); font-size: 0.875rem; line-height: 1.6;">
                        Jane Doe<br>
                        128 Minimalist Ave.<br>
                        SoHo, New York, NY 10012<br>
                        United States
                    </p>
                    <div style="margin-top: 1rem; display: flex; gap: 1rem;">
                        <button class="btn btn-outline" style="padding: 0.5rem 1rem; font-size: 0.75rem;" onclick="
                            const card = this.closest('.address-card');
                            card.style.transition = 'all 0.4s ease';
                            card.style.opacity = '0';
                            card.style.transform = 'scale(0.95)';
                            setTimeout(() => {
                                card.style.display = 'none';
                                const t = document.getElementById('toast'); 
                                t.innerText = 'Address deleted successfully.'; 
                                t.style.opacity = '1'; t.style.transform = 'translateY(0)'; 
                                setTimeout(() => { t.style.opacity = '0'; t.style.transform = 'translateY(20px)'; }, 3000);
                            }, 400);
                        ">Delete</button>
                    </div>
                </div>
            `,
            details: `
                <h2 style="font-size: 1.5rem; margin-bottom: var(--space-md); border-bottom: 1px solid var(--color-border); padding-bottom: 0.5rem;">Account Details</h2>
                <div style="border: 1px solid var(--color-border); padding: 1.5rem;">
                    <p style="color: var(--color-text-secondary); margin-bottom: 1rem;">Your personal details are stored securely. Edit your information below.</p>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1rem;">
                        <input type="text" id="profile-fname" value="Jane" disabled style="padding: 1rem; border: 1px solid var(--color-border); font-family: inherit; outline: none; width: 100%; background: var(--color-surface); color: var(--color-text-primary);">
                        <input type="text" id="profile-lname" value="Doe" disabled style="padding: 1rem; border: 1px solid var(--color-border); font-family: inherit; outline: none; width: 100%; background: var(--color-surface); color: var(--color-text-primary);">
                    </div>
                    <input type="email" id="profile-email" value="jane.doe@example.com" disabled style="padding: 1rem; border: 1px solid var(--color-border); font-family: inherit; outline: none; width: 100%; margin-bottom: 1rem; background: var(--color-surface); color: var(--color-text-primary);">
                    <button class="btn btn-outline" style="font-size: 0.75rem; padding: 0.75rem 1.5rem;" onclick="
                        const f=document.getElementById('profile-fname'); 
                        const l=document.getElementById('profile-lname'); 
                        const e=document.getElementById('profile-email'); 
                        if(this.innerText.includes('EDIT')) { 
                            f.disabled=false; l.disabled=false; e.disabled=false; 
                            f.style.background='white'; l.style.background='white'; e.style.background='white'; 
                            this.innerText='SAVE DETAILS'; 
                            this.style.background='var(--color-primary)';
                            this.style.color='white';
                        } else { 
                            f.disabled=true; l.disabled=true; e.disabled=true; 
                            f.style.background='var(--color-surface)'; l.style.background='var(--color-surface)'; e.style.background='var(--color-surface)'; 
                            this.innerText='EDIT DETAILS'; 
                            this.style.background='transparent';
                            this.style.color='var(--color-text-primary)';
                            const t = document.getElementById('toast'); 
                            t.innerText = 'Account details updated successfully.'; 
                            t.style.opacity = '1'; t.style.transform = 'translateY(0)'; 
                            setTimeout(() => { t.style.opacity = '0'; t.style.transform = 'translateY(20px)'; }, 3000); 
                        }
                    ">EDIT DETAILS</button>
                </div>
            `,
            wishlist: `
                <h2 style="font-size: 1.5rem; margin-bottom: var(--space-md); border-bottom: 1px solid var(--color-border); padding-bottom: 0.5rem;">Wishlist</h2>
                <div style="background: var(--color-surface); padding: var(--space-xl); text-align: center;">
                    <p style="color: var(--color-text-secondary); margin-bottom: 1rem;">Your wishlist is currently empty.</p>
                    <a href="/shop" data-link class="btn btn-outline">Explore Collection</a>
                </div>
            `
        };

        const loadContent = (target) => {
            contentArea.innerHTML = pages[target];
        };

        // Initialize default
        loadContent('orders');

        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                navLinks.forEach(l => {
                    l.style.fontWeight = 'normal';
                    l.style.color = 'var(--color-text-secondary)';
                });
                
                e.target.style.fontWeight = '500';
                e.target.style.color = 'var(--color-primary)';
                
                loadContent(e.target.dataset.target);
            });
        });
    }
}
