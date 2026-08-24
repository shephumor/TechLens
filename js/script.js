

document.addEventListener('DOMContentLoaded', () => {

    const htmlElement = document.documentElement;
    const themeToggleBtn = document.getElementById('themeToggle');
    const mobileToggleBtn = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');

    const searchInput = document.getElementById('searchInput');
    const searchForm = document.getElementById('searchForm');
    const suggestionChips = document.querySelectorAll('.suggestion-chip');

    const dropdownEl = document.getElementById('searchDropdown');
    const recentSearchesSec = document.getElementById('recentSearchesSection');
    const recentList = document.getElementById('recentSearchesList');
    const clearHistoryBtn = document.getElementById('clearHistoryBtn');
    const currentYearSpan = document.getElementById('currentYear');

    let noResultBanner = document.getElementById('noResultBanner');

    if (currentYearSpan) {
        currentYearSpan.textContent = new Date().getFullYear();
    }

    const savedTheme = localStorage.getItem('techlens_theme');
    if (savedTheme) {
        htmlElement.setAttribute('data-theme', savedTheme);
    }

    themeToggleBtn.addEventListener('click', () => {
        const current = htmlElement.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        htmlElement.setAttribute('data-theme', next);
        localStorage.setItem('techlens_theme', next);
    });

    mobileToggleBtn.addEventListener('click', () => {
        mobileToggleBtn.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            mobileToggleBtn.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    function searchDevice(query) {
        const normalised = query.trim().toLowerCase();
        if (!normalised) return null;

        return DEVICES.find(device =>
            device.name.toLowerCase() === normalised
        ) || null;
    }

    function getMatchingDevices(query) {
        const normalised = query.trim().toLowerCase();
        if (!normalised) return [];

        return DEVICES.filter(device =>
            device.name.toLowerCase().includes(normalised)
        );
    }

    function getDeviceIcon(iconKey, size = 64) {
        const s = `width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"`;

        const icons = {
            "laptop": `<svg ${s}><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="2" y1="20" x2="22" y2="20"></line></svg>`,
            "smartphone": `<svg ${s}><rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>`,
            "gaming-pc": `<svg ${s}><rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect><rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect><line x1="6" y1="6" x2="6.01" y2="6"></line><line x1="6" y1="18" x2="6.01" y2="18"></line></svg>`,
            "camera": `<svg ${s}><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path><circle cx="12" cy="13" r="4"></circle></svg>`,
            "smartwatch": `<svg ${s}><rect x="6" y="2" width="12" height="20" rx="4" ry="4"></rect><line x1="12" y1="6" x2="12.01" y2="6"></line><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>`,
            "drone": `<svg ${s}><path d="M12 2v20"></path><path d="M2 12h20"></path><path d="M12 2a4 4 0 0 1 4 4"></path><path d="M12 2a4 4 0 0 0-4 4"></path><path d="M12 22a4 4 0 0 1-4-4"></path><path d="M12 22a4 4 0 0 0 4-4"></path><path d="M2 12a4 4 0 0 1 4-4"></path><path d="M2 12a4 4 0 0 0 4 4"></path><path d="M22 12a4 4 0 0 1-4 4"></path><path d="M22 12a4 4 0 0 0-4-4"></path></svg>`
        };

        return icons[iconKey] || icons["laptop"]; 
    }

    function showSuggestions(query) {
        const matches = getMatchingDevices(query);

        dropdownEl.innerHTML = '';

        if (!query.trim() || matches.length === 0) {
            dropdownEl.classList.remove('active');
            return;
        }

        matches.forEach((device, index) => {
            const item = document.createElement('div');
            item.className = 'dropdown-item';
            item.setAttribute('role', 'option');
            item.dataset.index = index; 

            item.innerHTML = `
                <span class="dropdown-device-name">${device.name}</span>
                <span class="dropdown-device-category">${device.category}</span>
            `;

            item.addEventListener('click', () => {
                searchInput.value = device.name;
                dropdownEl.classList.remove('active');
                runSearch(device.name);
            });

            dropdownEl.appendChild(item);
        });

        dropdownEl.classList.add('active');
    }

    document.addEventListener('click', (e) => {
        if (!searchForm.contains(e.target) && !dropdownEl.contains(e.target)) {
            dropdownEl.classList.remove('active');
        }
    });

    searchInput.addEventListener('input', () => {
        showSuggestions(searchInput.value);
    });

    let highlightedIndex = -1; 

    searchInput.addEventListener('keydown', (e) => {
        const items = dropdownEl.querySelectorAll('.dropdown-item');

        if (e.key === 'ArrowDown') {
            e.preventDefault();
            highlightedIndex = (highlightedIndex + 1) % items.length;
            updateHighlight(items);
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            highlightedIndex = (highlightedIndex - 1 + items.length) % items.length;
            updateHighlight(items);
        } else if (e.key === 'Escape') {
            dropdownEl.classList.remove('active');
            highlightedIndex = -1;
        }

    });

    function updateHighlight(items) {
        items.forEach((item, i) => {
            item.classList.toggle('highlighted', i === highlightedIndex);
        });

        if (highlightedIndex >= 0 && items[highlightedIndex]) {
            searchInput.value = items[highlightedIndex].querySelector('.dropdown-device-name').textContent;
        }
    }

    function renderNoResult(query) {
        const allNames = DEVICES.map(d => d.name).join(', ');

        if (!noResultBanner) {
            noResultBanner = document.createElement('div');
            noResultBanner.id = 'noResultBanner';
            noResultBanner.className = 'no-result-banner';

            const hero = document.querySelector('.hero');
            hero.insertAdjacentElement('afterend', noResultBanner);
        }

        noResultBanner.innerHTML = `
            <div class="container">
                <div class="no-result-card">
                    <div class="no-result-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line><line x1="11" y1="8" x2="11" y2="12"></line><line x1="11" y1="16" x2="11.01" y2="16"></line></svg>
                    </div>
                    <h3>No device found for "<em>${query}</em>"</h3>
                    <p>TechLens currently covers: <strong>${allNames}</strong>.</p>
                    <p class="no-result-hint">Try searching for one of the devices listed above.</p>
                </div>
            </div>
        `;

        noResultBanner.classList.remove('hidden');
        noResultBanner.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function hideNoResultBanner() {
        if (noResultBanner) noResultBanner.classList.add('hidden');
    }

    function runSearch(query) {
        const trimmed = query.trim();
        if (!trimmed) return;

        dropdownEl.classList.remove('active');
        highlightedIndex = -1;

        const device = searchDevice(trimmed);

        if (device) {

            saveRecentSearch(device.name);
            hideNoResultBanner();
            window.location.href = `device.html?id=${device.id}`;
        } else {
            renderNoResult(trimmed);
        }
    }

    searchForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const query = searchInput.value.trim();
        if (query) {
            runSearch(query);
        }
    });

    suggestionChips.forEach(chip => {
        chip.addEventListener('click', (e) => {
            const name = e.target.textContent.trim();
            searchInput.value = name;
            runSearch(name);
        });
    });

    const STORAGE_KEY = 'techlens_recent_searches';
    const MAX_RECENT = 5;

    function saveRecentSearch(deviceName) {
        let history = getRecentSearches();

        history = history.filter(name => name !== deviceName);

        history.unshift(deviceName);

        history = history.slice(0, MAX_RECENT);

        localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    }

    function getRecentSearches() {
        const stored = localStorage.getItem(STORAGE_KEY);
        return stored ? JSON.parse(stored) : [];
    }

    function renderRecentSearches() {
        const history = getRecentSearches();

        if (history.length === 0) {

            recentSearchesSec.classList.add('hidden');
            return;
        }

        recentList.innerHTML = '';

        history.forEach(name => {
            const btn = document.createElement('button');
            btn.className = 'recent-chip';
            btn.innerHTML = `
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                ${name}
            `;

            btn.addEventListener('click', () => {
                searchInput.value = name;
                runSearch(name);

                searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
            });

            recentList.appendChild(btn);
        });

        recentSearchesSec.classList.remove('hidden');
    }

    clearHistoryBtn.addEventListener('click', () => {
        localStorage.removeItem(STORAGE_KEY);
        renderRecentSearches(); 
    });

    function wireHomeDeviceCards() {
        const cards = document.querySelectorAll('.device-card');

        cards.forEach(card => {
            const nameEl = card.querySelector('.device-name');
            const btn = card.querySelector('.explore-btn');

            if (!nameEl || !btn) return;

            const deviceName = nameEl.textContent.trim();
            const device = DEVICES.find(d => d.name === deviceName);

            if (!device) return;

            btn.addEventListener('click', () => {
                window.location.href = `device.html?id=${device.id}`;
            });
        });
    }

    renderRecentSearches();

    wireHomeDeviceCards();

    const footerEl = document.querySelector('.footer');
    if (footerEl) {
        const footerObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('footer-visible');

                        footerObserver.unobserve(entry.target);
                    }
                });
            },
            {

                threshold: 0.1
            }
        );
        footerObserver.observe(footerEl);
    }

}); 
