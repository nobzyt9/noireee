// pages/login.js
export default {
    async render() {
        return `
            <div class="container section" style="padding-top: var(--space-xl); display: flex; justify-content: center; min-height: 70vh;">
                <div style="width: 100%; max-width: 400px; margin-top: var(--space-xl);">
                    <h1 style="font-size: 2rem; margin-bottom: 2rem; font-family: var(--font-editorial); text-align: center;">Sign In</h1>
                    
                    <form>
                        <div style="margin-bottom: 1.5rem;">
                            <label style="display: block; font-size: 0.875rem; color: var(--color-text-secondary); margin-bottom: 0.5rem;">Email Address</label>
                            <input type="email" style="width: 100%; padding: 0.75rem; border: 1px solid var(--color-border); font-family: inherit; outline: none; transition: border-color var(--transition-fast);" onfocus="this.style.borderColor='var(--color-primary)'" onblur="this.style.borderColor='var(--color-border)'">
                        </div>
                        
                        <div style="margin-bottom: 2rem;">
                            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                                <label style="font-size: 0.875rem; color: var(--color-text-secondary);">Password</label>
                                <a href="#" style="font-size: 0.75rem; text-decoration: underline;">Forgot Password?</a>
                            </div>
                            <input type="password" style="width: 100%; padding: 0.75rem; border: 1px solid var(--color-border); font-family: inherit; outline: none;" onfocus="this.style.borderColor='var(--color-primary)'" onblur="this.style.borderColor='var(--color-border)'">
                        </div>

                        <button type="button" class="btn btn-primary btn-full" onclick="window.noireApp.router.navigate('/profile')" style="margin-bottom: 1.5rem;">Sign In</button>
                    </form>

                    <div style="text-align: center; border-top: 1px solid var(--color-border); padding-top: 1.5rem;">
                        <p style="font-size: 0.875rem; color: var(--color-text-secondary); margin-bottom: 1rem;">Don't have an account?</p>
                        <button class="btn btn-outline btn-full">Create Account</button>
                    </div>
                </div>
            </div>
        `;
    }
}
