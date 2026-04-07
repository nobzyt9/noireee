// pages/shop.js
export default {
    async render() {
        return `
            <div class="container section" style="padding-top: var(--space-xl)">
                <div style="margin-bottom: var(--space-xl); text-align: center;">
                    <h1 style="font-size: 3rem; margin-bottom: 0.5rem; font-family: var(--font-editorial);">Women</h1>
                    <p style="color: var(--color-text-secondary);">Explore the latest ready-to-wear collection.</p>
                </div>

                <!-- Filters Bar -->
                <div style="position: relative; display: flex; justify-content: space-between; align-items: center; padding-bottom: 1rem; border-bottom: 1px solid var(--color-border); margin-bottom: var(--space-md);">
                    <div style="display: flex; gap: var(--space-md);">
                        
                        <!-- Category Filter -->
                        <div class="filter-dropdown-container" style="position: relative;">
                            <button class="btn btn-outline filter-toggle" data-target="category-dropdown" style="padding: 0.5rem 1rem; font-size: 0.75rem;">Category +</button>
                            <div id="category-dropdown" class="filter-menu" style="display: none; position: absolute; top: 100%; left: 0; background: white; border: 1px solid var(--color-border); padding: 1rem; z-index: 50; min-width: 200px; margin-top: 0.5rem; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
                                <label style="display: block; margin-bottom: 0.5rem; cursor:pointer;"><input type="checkbox" value="Outerwear" data-filter="category" style="margin-right: 0.5rem;"> Outerwear</label>
                                <label style="display: block; margin-bottom: 0.5rem; cursor:pointer;"><input type="checkbox" value="Dresses" data-filter="category" style="margin-right: 0.5rem;"> Dresses</label>
                                <label style="display: block; margin-bottom: 0.5rem; cursor:pointer;"><input type="checkbox" value="Tops" data-filter="category" style="margin-right: 0.5rem;"> Tops</label>
                                <label style="display: block; margin-bottom: 0.5rem; cursor:pointer;"><input type="checkbox" value="Bottoms" data-filter="category" style="margin-right: 0.5rem;"> Bottoms</label>
                                <label style="display: block; margin-bottom: 0.5rem; cursor:pointer;"><input type="checkbox" value="Accessories" data-filter="category" style="margin-right: 0.5rem;"> Accessories</label>
                                <label style="display: block; margin-bottom: 0.5rem; cursor:pointer;"><input type="checkbox" value="Shoes" data-filter="category" style="margin-right: 0.5rem;"> Shoes</label>
                            </div>
                        </div>

                        <!-- Size Filter -->
                        <div class="filter-dropdown-container" style="position: relative;">
                            <button class="btn btn-outline filter-toggle" data-target="size-dropdown" style="padding: 0.5rem 1rem; font-size: 0.75rem;">Size +</button>
                            <div id="size-dropdown" class="filter-menu" style="display: none; position: absolute; top: 100%; left: 0; background: white; border: 1px solid var(--color-border); padding: 1rem; z-index: 50; min-width: 150px; margin-top: 0.5rem; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
                                <label style="display: block; margin-bottom: 0.5rem; cursor:pointer;"><input type="checkbox" value="XS" data-filter="size" style="margin-right: 0.5rem;"> XS</label>
                                <label style="display: block; margin-bottom: 0.5rem; cursor:pointer;"><input type="checkbox" value="S" data-filter="size" style="margin-right: 0.5rem;"> S</label>
                                <label style="display: block; margin-bottom: 0.5rem; cursor:pointer;"><input type="checkbox" value="M" data-filter="size" style="margin-right: 0.5rem;"> M</label>
                                <label style="display: block; margin-bottom: 0.5rem; cursor:pointer;"><input type="checkbox" value="L" data-filter="size" style="margin-right: 0.5rem;"> L</label>
                                <label style="display: block; margin-bottom: 0.5rem; cursor:pointer;"><input type="checkbox" value="STD" data-filter="size" style="margin-right: 0.5rem;"> STD (Standard)</label>
                            </div>
                        </div>

                        <!-- Color Filter -->
                        <div class="filter-dropdown-container" style="position: relative;">
                            <button class="btn btn-outline filter-toggle" data-target="color-dropdown" style="padding: 0.5rem 1rem; font-size: 0.75rem;">Color +</button>
                            <div id="color-dropdown" class="filter-menu" style="display: none; position: absolute; top: 100%; left: 0; background: white; border: 1px solid var(--color-border); padding: 1rem; z-index: 50; min-width: 150px; margin-top: 0.5rem; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
                                <label style="display: flex; align-items:center; margin-bottom: 0.5rem; cursor:pointer;"><input type="checkbox" value="Noir" data-filter="color" style="margin-right: 0.5rem;"> <span style="background:black; width:12px; height:12px; border-radius:50%; margin-right:6px;"></span> Noir</label>
                                <label style="display: flex; align-items:center; margin-bottom: 0.5rem; cursor:pointer;"><input type="checkbox" value="Ivory" data-filter="color" style="margin-right: 0.5rem;"> <span style="background:#f0f0f0; border:1px solid #ccc; width:12px; height:12px; border-radius:50%; margin-right:6px;"></span> Ivory</label>
                                <label style="display: flex; align-items:center; margin-bottom: 0.5rem; cursor:pointer;"><input type="checkbox" value="Charcoal" data-filter="color" style="margin-right: 0.5rem;"> <span style="background:#555; width:12px; height:12px; border-radius:50%; margin-right:6px;"></span> Charcoal</label>
                                <label style="display: flex; align-items:center; margin-bottom: 0.5rem; cursor:pointer;"><input type="checkbox" value="Camel" data-filter="color" style="margin-right: 0.5rem;"> <span style="background:#C19A6B; width:12px; height:12px; border-radius:50%; margin-right:6px;"></span> Camel</label>
                                <label style="display: flex; align-items:center; margin-bottom: 0.5rem; cursor:pointer;"><input type="checkbox" value="Navy" data-filter="color" style="margin-right: 0.5rem;"> <span style="background:#000080; width:12px; height:12px; border-radius:50%; margin-right:6px;"></span> Navy</label>
                            </div>
                        </div>

                    </div>
                    <div style="font-size: 0.875rem; color: var(--color-text-secondary);">
                        Sort By: 
                        <select id="sort-select" style="border: none; font-family: inherit; font-size: inherit; background: transparent; cursor: pointer; outline: none; margin-left: 0.5rem; font-weight:500;">
                            <option value="new">Newest</option>
                            <option value="high">Price: High to Low</option>
                            <option value="low">Price: Low to High</option>
                        </select>
                    </div>
                </div>

                <!-- Active Filters Display -->
                <div id="active-filters" style="display:none; gap:0.5rem; flex-wrap:wrap; margin-bottom: var(--space-lg);">
                    <!-- Tags will go here -->
                </div>

                <!-- Product Grid -->
                <div class="product-grid" id="productGridContainer" style="transition: opacity 0.3s ease;">
                    ${this.generateProductCards(this.getProductData())}
                </div>
                
                <div id="no-products-msg" style="display:none; text-align:center; padding: 4rem 0; color: var(--color-text-secondary);">
                    No products match your selected filters.
                </div>
            </div>
        `;
    },

    getProductData() {
        return [
            { id: 1, name: 'L’Éclipse Structured Tote', price: 1850, img: 'https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=800&q=80', category: 'Accessories', color: 'Noir', size: ['STD'] },
            { id: 2, name: 'Atelier Silk Maxi Dress', price: 1200, img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80', category: 'Dresses', color: 'Ivory', size: ['XS', 'S', 'M', 'L'] },
            { id: 3, name: 'Maison Tailored Overcoat', price: 2450, img: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=800&q=80', category: 'Outerwear', color: 'Charcoal', size: ['S', 'M', 'L'] },
            { id: 4, name: 'Lumière Palazzo Trousers', price: 890, img: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80', category: 'Bottoms', color: 'Camel', size: ['XS', 'S', 'M'] },
            { id: 5, name: 'Cashmere Turtleneck Knit', price: 640, img: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=800&q=80', category: 'Tops', color: 'Ivory', size: ['S', 'M', 'L'] },
            { id: 6, name: 'Monochrome Asymmetric Skirt', price: 920, img: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80', category: 'Bottoms', color: 'Noir', size: ['XS', 'S', 'M', 'L'] },
            { id: 7, name: 'Riviera Linen Blazer', price: 1350, img: 'https://images.unsplash.com/photo-1554412933-514a83d2f3c8?auto=format&fit=crop&w=800&q=80', category: 'Outerwear', color: 'Navy', size: ['S', 'M', 'L'] },
            { id: 8, name: 'Onyx Leather Loafers', price: 750, img: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80', category: 'Shoes', color: 'Noir', size: ['STD'] },
            { id: 9, name: 'Cropped Leather Jacket', price: 2100, img: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=800&q=80', category: 'Outerwear', color: 'Noir', size: ['S', 'M'] }
        ];
    },

    generateProductCards(products) {
        return products.map(p => `
            <div class="product-card" onclick="window.noireApp.router.navigate('/product/${p.id}')">
                <div class="product-image-wrapper">
                    <img src="${p.img}" alt="${p.name}" class="product-img">
                    <button class="btn add-to-cart-quick add-to-cart">Add to Cart</button>
                </div>
                <div class="product-info">
                    <div>
                        <div class="product-brand">NOIRÉ</div>
                        <h3 class="product-title">${p.name}</h3>
                    </div>
                    <span class="product-price">$${p.price}</span>
                </div>
            </div>
        `).join('');
    },

    afterRender() {
        const toggles = document.querySelectorAll('.filter-toggle');
        
        toggles.forEach(toggle => {
            toggle.addEventListener('click', (e) => {
                e.stopPropagation();
                document.querySelectorAll('.filter-menu').forEach(m => {
                    if(m.id !== toggle.dataset.target) m.style.display = 'none';
                });
                
                const target = document.getElementById(toggle.dataset.target);
                const btnContent = toggle.textContent.replace(' +', '').replace(' -', '');
                
                if (target.style.display === 'block') {
                    target.style.display = 'none';
                    toggle.textContent = btnContent + ' +';
                } else {
                    target.style.display = 'block';
                    toggle.textContent = btnContent + ' -';
                }
            });
        });

        document.addEventListener('click', () => {
            document.querySelectorAll('.filter-menu').forEach(menu => {
                menu.style.display = 'none';
            });
            toggles.forEach(t => {
                if(t.textContent.includes('-')) t.textContent = t.textContent.replace(' -', ' +');
            });
        });

        const checkboxes = document.querySelectorAll('.filter-menu input[type="checkbox"]');
        checkboxes.forEach(cb => {
            cb.addEventListener('change', () => this.applyFiltersAndSort());
        });

        document.getElementById('sort-select').addEventListener('change', () => this.applyFiltersAndSort());
    },

    applyFiltersAndSort() {
        // Collect active filters
        const activeCategories = Array.from(document.querySelectorAll('input[data-filter="category"]:checked')).map(cb => cb.value);
        const activeSizes = Array.from(document.querySelectorAll('input[data-filter="size"]:checked')).map(cb => cb.value);
        const activeColors = Array.from(document.querySelectorAll('input[data-filter="color"]:checked')).map(cb => cb.value);

        // Update tag UI
        this.updateFilterTagsUi();

        // Filter Data
        let filtered = this.getProductData();

        if (activeCategories.length > 0) {
            filtered = filtered.filter(p => activeCategories.includes(p.category));
        }
        if (activeSizes.length > 0) {
            // p.size is an array. If at least one active size is in p.size
            filtered = filtered.filter(p => activeSizes.some(s => p.size.includes(s)));
        }
        if (activeColors.length > 0) {
            filtered = filtered.filter(p => activeColors.includes(p.color));
        }

        // Sort Data
        const sortBy = document.getElementById('sort-select').value;
        if (sortBy === 'high') {
            filtered.sort((a,b) => b.price - a.price);
        } else if (sortBy === 'low') {
            filtered.sort((a,b) => a.price - b.price);
        }

        // Render Data
        const grid = document.getElementById('productGridContainer');
        const msg = document.getElementById('no-products-msg');
        
        grid.style.opacity = 0;
        setTimeout(() => {
            if (filtered.length === 0) {
                grid.innerHTML = '';
                msg.style.display = 'block';
            } else {
                msg.style.display = 'none';
                grid.innerHTML = this.generateProductCards(filtered);
            }
            grid.style.opacity = 1;
        }, 300);
    },

    updateFilterTagsUi() {
        const container = document.getElementById('active-filters');
        const checked = Array.from(document.querySelectorAll('.filter-menu input[type="checkbox"]:checked'));
        
        if (checked.length > 0) {
            container.style.display = 'flex';
            container.innerHTML = checked.map(cb => {
                const labelText = cb.parentElement.textContent.trim();
                return `<span style="background:var(--color-surface); padding: 0.25rem 0.75rem; font-size:0.75rem; border-radius: 100px; display:flex; align-items:center; gap:0.5rem; border:1px solid var(--color-border); cursor:pointer;" onclick="document.querySelector('input[value=\\'${cb.value}\\']').click()">${labelText} ✕</span>`;
            }).join('');
        } else {
            container.style.display = 'none';
            container.innerHTML = '';
        }
    }
}
