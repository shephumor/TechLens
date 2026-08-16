/**
 * TechLens - Main JavaScript File (script.js)
 *
 * Handles all UI logic:
 *   - Theme toggling (dark/light) with localStorage persistence
 *   - Mobile navigation toggle
 *   - Live search suggestion dropdown
 *   - Device search with result rendering
 *   - No-result state
 *   - Recent Searches using localStorage
 *
 * Depends on: js/data.js (must be loaded first in HTML)
 */

document.addEventListener('DOMContentLoaded', () => {

    // =========================================================
    // 1. DOM ELEMENT REFERENCES
    // =========================================================

    const htmlElement     = document.documentElement;
    const themeToggleBtn  = document.getElementById('themeToggle');
    const mobileToggleBtn = document.getElementById('mobileToggle');
    const navMenu         = document.getElementById('navMenu');

    const searchInput     = document.getElementById('searchInput');
    const searchForm      = document.getElementById('searchForm');
    const suggestionChips = document.querySelectorAll('.suggestion-chip');

    // These containers are injected into the page by JS (see index.html additions)
    const dropdownEl        = document.getElementById('searchDropdown');
    const searchResultSec   = document.getElementById('searchResultSection');
    const recentSearchesSec = document.getElementById('recentSearchesSection');
    const recentList        = document.getElementById('recentSearchesList');
    const clearHistoryBtn   = document.getElementById('clearHistoryBtn');
    const currentYearSpan   = document.getElementById('currentYear');

    // =========================================================
    // 2. FOOTER YEAR
    // =========================================================

    if (currentYearSpan) {
        currentYearSpan.textContent = new Date().getFullYear();
    }

    // =========================================================
    // 3. THEME TOGGLE
    // =========================================================

    // Restore saved theme preference from localStorage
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

    // =========================================================
    // 4. MOBILE NAVIGATION
    // =========================================================

    mobileToggleBtn.addEventListener('click', () => {
        mobileToggleBtn.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });

    // Close mobile menu when any nav link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            mobileToggleBtn.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // =========================================================
    // 5. SEARCH — CORE FUNCTION
    // =========================================================

    /**
     * searchDevice(query)
     * Looks up a device by name in the DEVICES array (from data.js).
     * Search is case-insensitive and ignores extra spaces.
     *
     * @param {string} query - The search term entered by the user.
     * @returns {object|null} - The matching device object, or null if not found.
     */
    function searchDevice(query) {
        const normalised = query.trim().toLowerCase();
        if (!normalised) return null;

        return DEVICES.find(device =>
            device.name.toLowerCase() === normalised
        ) || null;
    }

    /**
     * getMatchingDevices(query)
     * Returns all devices whose name CONTAINS the query string.
     * Used for the live dropdown as the user types.
     *
     * @param {string} query - Partial or full search term.
     * @returns {Array} - Array of matching device objects.
     */
    function getMatchingDevices(query) {
        const normalised = query.trim().toLowerCase();
        if (!normalised) return [];

        return DEVICES.filter(device =>
            device.name.toLowerCase().includes(normalised)
        );
    }

    // =========================================================
    // 6. SVG ICONS — per device (inline, no external library)
    // =========================================================

    /**
     * getDeviceIcon(iconKey, size)
     * Returns an SVG string for a given device type.
     * This keeps icons self-contained without needing an icon font.
     *
     * @param {string} iconKey - The device's iconKey field from data.js.
     * @param {number} size - Width and height in pixels.
     * @returns {string} - SVG HTML string.
     */
    function getDeviceIcon(iconKey, size = 64) {
        const s = `width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"`;

        const icons = {
            "laptop":     `<svg ${s}><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="2" y1="20" x2="22" y2="20"></line></svg>`,
            "smartphone": `<svg ${s}><rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>`,
            "gaming-pc":  `<svg ${s}><rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect><rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect><line x1="6" y1="6" x2="6.01" y2="6"></line><line x1="6" y1="18" x2="6.01" y2="18"></line></svg>`,
            "camera":     `<svg ${s}><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path><circle cx="12" cy="13" r="4"></circle></svg>`,
            "smartwatch": `<svg ${s}><rect x="6" y="2" width="12" height="20" rx="4" ry="4"></rect><line x1="12" y1="6" x2="12.01" y2="6"></line><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>`,
            "drone":      `<svg ${s}><path d="M12 2v20"></path><path d="M2 12h20"></path><path d="M12 2a4 4 0 0 1 4 4"></path><path d="M12 2a4 4 0 0 0-4 4"></path><path d="M12 22a4 4 0 0 1-4-4"></path><path d="M12 22a4 4 0 0 0 4-4"></path><path d="M2 12a4 4 0 0 1 4-4"></path><path d="M2 12a4 4 0 0 0 4 4"></path><path d="M22 12a4 4 0 0 1-4 4"></path><path d="M22 12a4 4 0 0 0-4-4"></path></svg>`
        };

        return icons[iconKey] || icons["laptop"]; // fallback to laptop icon
    }

    // =========================================================
    // 7. LIVE DROPDOWN SUGGESTIONS
    // =========================================================

    /**
     * showSuggestions(query)
     * Displays a dropdown list of matching devices below the search bar.
     * Hides the dropdown if the query is empty or nothing matches.
     *
     * @param {string} query - Current text in the search input.
     */
    function showSuggestions(query) {
        const matches = getMatchingDevices(query);

        // Clear previous content
        dropdownEl.innerHTML = '';

        if (!query.trim() || matches.length === 0) {
            dropdownEl.classList.remove('active');
            return;
        }

        // Build a list item for each matching device
        matches.forEach((device, index) => {
            const item = document.createElement('div');
            item.className = 'dropdown-item';
            item.setAttribute('role', 'option');
            item.dataset.index = index; // used for keyboard navigation

            item.innerHTML = `
                <span class="dropdown-device-name">${device.name}</span>
                <span class="dropdown-device-category">${device.category}</span>
            `;

            // Clicking a dropdown item runs the full search for that device
            item.addEventListener('click', () => {
                searchInput.value = device.name;
                dropdownEl.classList.remove('active');
                runSearch(device.name);
            });

            dropdownEl.appendChild(item);
        });

        dropdownEl.classList.add('active');
    }

    // Hide dropdown when user clicks somewhere else on the page
    document.addEventListener('click', (e) => {
        if (!searchForm.contains(e.target) && !dropdownEl.contains(e.target)) {
            dropdownEl.classList.remove('active');
        }
    });

    // Live suggestions while typing
    searchInput.addEventListener('input', () => {
        showSuggestions(searchInput.value);
    });

    // =========================================================
    // 8. KEYBOARD NAVIGATION FOR DROPDOWN
    // =========================================================

    let highlightedIndex = -1; // tracks which dropdown item is highlighted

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
        // Enter is handled by the form's submit event below
    });

    /** Adds/removes the 'highlighted' class to show keyboard focus in the dropdown. */
    function updateHighlight(items) {
        items.forEach((item, i) => {
            item.classList.toggle('highlighted', i === highlightedIndex);
        });
        // If an item is highlighted, update the input value to match it
        if (highlightedIndex >= 0 && items[highlightedIndex]) {
            searchInput.value = items[highlightedIndex].querySelector('.dropdown-device-name').textContent;
        }
    }

    // =========================================================
    // 9. RENDER SEARCH RESULT CARD
    // =========================================================

    /**
     * renderSearchResult(device)
     * Builds and displays the result card for a found device.
     * Shows up to 4 component names as a preview, plus the total count.
     *
     * @param {object} device - A device object from the DEVICES array.
     */
    function renderSearchResult(device) {
        // Show only the first 4 components as a preview.
        // Components are now objects: { id, name, shortDescription, iconKey }
        const previewComponents = device.components.slice(0, 4);
        const remainingCount = device.components.length - 4;

        // Read the .name property from each component object
        const componentBadges = previewComponents
            .map(c => `<span class="component-badge">${c.name}</span>`)
            .join('');

        const moreText = remainingCount > 0
            ? `<span class="component-more">+${remainingCount} more</span>`
            : '';

        searchResultSec.innerHTML = `
            <div class="container">
                <h2 class="section-title">Search Result</h2>
                <div class="result-card">
                    <div class="result-icon">
                        ${getDeviceIcon(device.iconKey, 72)}
                    </div>
                    <div class="result-info">
                        <div class="result-header">
                            <h3 class="result-name">${device.name}</h3>
                            <span class="result-category">${device.category}</span>
                        </div>
                        <p class="result-description">${device.shortDescription}</p>
                        <p class="result-component-count">
                            <strong>${device.components.length}</strong> major internal components
                        </p>
                        <div class="result-components-preview">
                            ${componentBadges}
                            ${moreText}
                        </div>
                        <a href="device.html?id=${device.id}" class="btn btn-primary" id="exploreDeviceBtn">
                            Explore Device
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-left:8px"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                        </a>
                    </div>
                </div>
            </div>
        `;

        searchResultSec.classList.remove('hidden');

        // Smooth scroll to the result section
        searchResultSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    /**
     * renderNoResult(query)
     * Displays a polished "not found" message inside the page.
     * Does NOT use browser alert().
     *
     * @param {string} query - The search term the user entered.
     */
    function renderNoResult(query) {
        const allNames = DEVICES.map(d => d.name).join(', ');

        searchResultSec.innerHTML = `
            <div class="container">
                <h2 class="section-title">Search Result</h2>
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

        searchResultSec.classList.remove('hidden');
        searchResultSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    // =========================================================
    // 10. RUN SEARCH — ties everything together
    // =========================================================

    /**
     * runSearch(query)
     * The main search trigger. Finds the device and renders either
     * a result card or a no-result message.
     *
     * @param {string} query - The search term to look up.
     */
    function runSearch(query) {
        const trimmed = query.trim();
        if (!trimmed) return;

        dropdownEl.classList.remove('active');
        highlightedIndex = -1;

        const device = searchDevice(trimmed);

        if (device) {
            renderSearchResult(device);
            saveRecentSearch(device.name);
            renderRecentSearches();
        } else {
            renderNoResult(trimmed);
        }
    }

    // Form submit (Enter key or search button click)
    searchForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // If a dropdown item is highlighted, use its value; otherwise use the raw input
        const query = searchInput.value.trim();
        if (query) {
            runSearch(query);
        }
    });

    // =========================================================
    // 11. POPULAR SUGGESTION CHIPS — now trigger a full search
    // =========================================================

    suggestionChips.forEach(chip => {
        chip.addEventListener('click', (e) => {
            const name = e.target.textContent.trim();
            searchInput.value = name;
            runSearch(name);
        });
    });

    // =========================================================
    // 12. RECENT SEARCHES (localStorage)
    // =========================================================

    const STORAGE_KEY = 'techlens_recent_searches';
    const MAX_RECENT  = 5;

    /**
     * saveRecentSearch(deviceName)
     * Saves a successfully searched device name to localStorage.
     * Prevents duplicates and caps the list at MAX_RECENT entries.
     *
     * @param {string} deviceName - The name of the device that was found.
     */
    function saveRecentSearch(deviceName) {
        let history = getRecentSearches();

        // Remove existing entry for the same device (no duplicates)
        history = history.filter(name => name !== deviceName);

        // Add the newest search to the front of the list
        history.unshift(deviceName);

        // Trim to max allowed entries
        history = history.slice(0, MAX_RECENT);

        localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    }

    /**
     * getRecentSearches()
     * Reads the recent search history from localStorage.
     *
     * @returns {Array<string>} - Array of device name strings.
     */
    function getRecentSearches() {
        const stored = localStorage.getItem(STORAGE_KEY);
        return stored ? JSON.parse(stored) : [];
    }

    /**
     * renderRecentSearches()
     * Displays (or hides) the "Recent Searches" section.
     * Builds clickable buttons for each saved search.
     */
    function renderRecentSearches() {
        const history = getRecentSearches();

        if (history.length === 0) {
            // Hide the whole section if there's nothing to show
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

            // Clicking a recent search re-runs the search for that device
            btn.addEventListener('click', () => {
                searchInput.value = name;
                runSearch(name);
                // Scroll up to the search bar
                searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
            });

            recentList.appendChild(btn);
        });

        recentSearchesSec.classList.remove('hidden');
    }

    // Clear all recent searches
    clearHistoryBtn.addEventListener('click', () => {
        localStorage.removeItem(STORAGE_KEY);
        renderRecentSearches(); // will hide the section automatically
    });

    // =========================================================
    // 13. HOMEPAGE DEVICE CARDS — wire Explore Device buttons
    // =========================================================

    /**
     * wireHomeDeviceCards()
     * Attaches click handlers to the six popular device cards on the homepage.
     * Each "Explore Device" button navigates to device.html?id=<device-id>.
     * We map the card's device name text to the correct device ID.
     */
    function wireHomeDeviceCards() {
        const cards = document.querySelectorAll('.device-card');

        cards.forEach(card => {
            const nameEl = card.querySelector('.device-name');
            const btn    = card.querySelector('.explore-btn');

            if (!nameEl || !btn) return;

            // Find the matching device in the DEVICES array by name
            const deviceName = nameEl.textContent.trim();
            const device = DEVICES.find(d => d.name === deviceName);

            if (!device) return;

            btn.addEventListener('click', () => {
                window.location.href = `device.html?id=${device.id}`;
            });
        });
    }

    // =========================================================
    // 14. INITIALISE ON PAGE LOAD
    // =========================================================

    // Show recent searches if the user has any saved history
    renderRecentSearches();

    // Wire the homepage device cards so Explore Device navigates correctly
    wireHomeDeviceCards();

}); // end DOMContentLoaded
