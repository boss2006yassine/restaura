document.addEventListener('DOMContentLoaded', () => {
    let currentLang = localStorage.getItem('site_lang') || 'fr';
    initApp();

    function initApp() {
        setLanguage(currentLang);
        setupLangToggle();
        renderFloatingButtons();

        // Page specific initializations
        if (document.getElementById('menu-grid')) {
            initMenuPage();
        }
        if (document.getElementById('gallery-grid')) {
            renderGallery();
        }
        if (document.getElementById('reviews-list')) {
            renderReviews();
        }
    }

    function setupLangToggle() {
        const toggleBtn = document.getElementById('lang-toggle');
        if (toggleBtn) {
            toggleBtn.addEventListener('click', () => {
                currentLang = currentLang === 'fr' ? 'ar' : 'fr';
                localStorage.setItem('site_lang', currentLang);
                setLanguage(currentLang);
            });
        }
    }

    function setLanguage(lang) {
        document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
        document.documentElement.setAttribute('lang', lang);
        
        // Update toggle text
        const toggleBtn = document.getElementById('lang-toggle');
        if (toggleBtn) {
            toggleBtn.textContent = lang === 'fr' ? 'AR' : 'FR';
        }

        // Translate text elements
        const elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (siteData.translations[lang] && siteData.translations[lang][key]) {
                if (el.tagName === 'INPUT' && el.type === 'text') {
                    el.placeholder = siteData.translations[lang][key];
                } else {
                    el.textContent = siteData.translations[lang][key];
                }
            }
        });

        // Re-render dynamic content if needed
        if (document.getElementById('menu-grid')) {
            initMenuPage();
        }
        if (document.getElementById('reviews-list')) {
            renderReviews();
        }
    }

    function renderFloatingButtons() {
        const container = document.createElement('div');
        container.className = 'floating-actions';
        container.innerHTML = `
            <a href="tel:${siteData.contact.phone.replace(/\s+/g, '')}" class="fab fab-call">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                <span data-i18n="call_now">${siteData.translations[currentLang].call_now}</span>
            </a>
            <a href="${siteData.contact.glovoUrl}" target="_blank" class="fab fab-glovo">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
                <span data-i18n="order_glovo">${siteData.translations[currentLang].order_glovo}</span>
            </a>
        `;
        document.body.appendChild(container);
    }

    /* Menu Page Logic */
    function initMenuPage() {
        renderCategories();
        renderMenu('all');

        const searchInput = document.getElementById('menu-search');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                const term = e.target.value.toLowerCase();
                const activeCat = document.querySelector('.category-btn.active').getAttribute('data-id');
                renderMenu(activeCat, term);
            });
        }
    }

    function renderCategories() {
        const catContainer = document.getElementById('menu-categories');
        if (!catContainer) return;
        
        let html = `<button class="category-btn active" data-id="all" data-i18n="all_categories">${siteData.translations[currentLang].all_categories}</button>`;
        siteData.menuCategories.forEach(cat => {
            html += `<button class="category-btn" data-id="${cat.id}">${currentLang === 'fr' ? cat.labelFr : cat.labelAr}</button>`;
        });
        catContainer.innerHTML = html;

        const btns = catContainer.querySelectorAll('.category-btn');
        btns.forEach(btn => {
            btn.addEventListener('click', () => {
                btns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                renderMenu(btn.getAttribute('data-id'), document.getElementById('menu-search').value.toLowerCase());
            });
        });
    }

    function renderMenu(categoryId, searchTerm = '') {
        const grid = document.getElementById('menu-grid');
        if (!grid) return;

        let items = siteData.menuItems;
        
        if (categoryId !== 'all') {
            items = items.filter(item => item.category === categoryId);
        }

        if (searchTerm) {
            items = items.filter(item => {
                const name = currentLang === 'fr' ? item.nameFr : item.nameAr;
                const desc = currentLang === 'fr' ? item.descFr : item.descAr;
                return name.toLowerCase().includes(searchTerm) || desc.toLowerCase().includes(searchTerm);
            });
        }

        grid.innerHTML = items.map(item => `
            <div class="card">
                <img src="${item.image}" alt="${currentLang === 'fr' ? item.nameFr : item.nameAr}" class="card-img" loading="lazy">
                <div class="card-content">
                    <div class="card-header">
                        <h3 class="card-title">${currentLang === 'fr' ? item.nameFr : item.nameAr}</h3>
                        <span class="card-price">${item.price}</span>
                    </div>
                    <p class="card-desc">${currentLang === 'fr' ? item.descFr : item.descAr}</p>
                    <div class="badges">
                        ${item.badges.includes('popular') ? `<span class="badge badge-popular" data-i18n="popular">${siteData.translations[currentLang].popular}</span>` : ''}
                        ${item.badges.includes('spicy') ? `<span class="badge badge-spicy" data-i18n="spicy">${siteData.translations[currentLang].spicy}</span>` : ''}
                    </div>
                </div>
            </div>
        `).join('');
    }

    /* Gallery Logic */
    function renderGallery() {
        const grid = document.getElementById('gallery-grid');
        if (!grid) return;

        grid.innerHTML = siteData.gallery.map(url => `
            <div class="gallery-item">
                <img src="${url}" alt="Gallery image" loading="lazy">
            </div>
        `).join('');
    }

    /* Reviews Logic */
    function renderReviews() {
        const list = document.getElementById('reviews-list');
        if (!list) return;

        list.innerHTML = siteData.reviews.map(review => `
            <div class="review-card">
                <div class="review-header">
                    <span class="review-author">${review.author}</span>
                    <span class="review-date">${review.date}</span>
                </div>
                <div class="stars">${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}</div>
                <p>${currentLang === 'fr' ? review.textFr : review.textAr}</p>
            </div>
        `).join('');
    }
});
