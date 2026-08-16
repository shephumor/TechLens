/**
 * TechLens - Device Explorer Page Logic (device.js)
 *
 * This script runs only on device.html.
 * It reads the device ID from the URL, finds the matching device
 * in the DEVICES array (from data.js), and dynamically builds
 * the entire page content.
 *
 * Key Concepts Demonstrated:
 *   - URLSearchParams (reading query parameters)
 *   - Array.find() and Array.filter()
 *   - Template literals for HTML rendering
 *   - DOM manipulation
 *   - Event listeners
 *   - Conditional rendering
 *   - localStorage
 *
 * Depends on: js/data.js (loaded first in device.html)
 */

document.addEventListener('DOMContentLoaded', () => {

    // =========================================================
    // 1. THEME — restore saved preference (shared with index.html)
    // =========================================================

    const htmlElement    = document.documentElement;
    const themeToggleBtn = document.getElementById('themeToggle');
    const mobileToggle   = document.getElementById('mobileToggle');
    const navMenu        = document.getElementById('navMenu');

    // Restore theme from localStorage so it persists across pages
    const savedTheme = localStorage.getItem('techlens_theme');
    if (savedTheme) {
        htmlElement.setAttribute('data-theme', savedTheme);
    }

    themeToggleBtn.addEventListener('click', () => {
        const current = htmlElement.getAttribute('data-theme');
        const next    = current === 'dark' ? 'light' : 'dark';
        htmlElement.setAttribute('data-theme', next);
        localStorage.setItem('techlens_theme', next);
    });

    // =========================================================
    // 2. MOBILE NAVIGATION
    // =========================================================

    mobileToggle.addEventListener('click', () => {
        mobileToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            mobileToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // =========================================================
    // 3. READ DEVICE ID FROM URL
    // =========================================================

    /**
     * getSelectedDevice()
     * Reads the "id" query parameter from the current URL.
     * Uses that ID to find and return the matching device object.
     *
     * Example URL: device.html?id=smartphone
     * Returns: the Smartphone object from DEVICES array, or null.
     *
     * @returns {object|null} - Matching device from DEVICES, or null.
     */
    function getSelectedDevice() {
        // URLSearchParams parses the URL query string
        const params   = new URLSearchParams(window.location.search);
        const deviceId = params.get('id'); // gets the value of ?id=...

        if (!deviceId) return null;

        // Array.find() returns the first object whose .id matches
        return DEVICES.find(device => device.id === deviceId) || null;
    }

    // =========================================================
    // 4. SVG ICON LIBRARY (same as script.js — self-contained)
    // =========================================================

    /**
     * getDeviceIcon(iconKey, size)
     * Returns an inline SVG string for a given device type.
     * Keeps icons self-contained without needing an icon font.
     */
    function getDeviceIcon(iconKey, size = 64) {
        const s = `width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"`;

        const icons = {
            "laptop":     `<svg ${s}><rect x="2" y="3" width="20" height="14" rx="2"></rect><line x1="2" y1="20" x2="22" y2="20"></line></svg>`,
            "smartphone": `<svg ${s}><rect x="5" y="2" width="14" height="20" rx="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>`,
            "gaming-pc":  `<svg ${s}><rect x="2" y="2" width="20" height="8" rx="2"></rect><rect x="2" y="14" width="20" height="8" rx="2"></rect><line x1="6" y1="6" x2="6.01" y2="6"></line><line x1="6" y1="18" x2="6.01" y2="18"></line></svg>`,
            "camera":     `<svg ${s}><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path><circle cx="12" cy="13" r="4"></circle></svg>`,
            "smartwatch": `<svg ${s}><rect x="6" y="2" width="12" height="20" rx="4"></rect><line x1="12" y1="6" x2="12.01" y2="6"></line><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>`,
            "drone":      `<svg ${s}><path d="M12 2v20"></path><path d="M2 12h20"></path><path d="M12 2a4 4 0 0 1 4 4"></path><path d="M12 2a4 4 0 0 0-4 4"></path><path d="M12 22a4 4 0 0 1-4-4"></path><path d="M12 22a4 4 0 0 0 4-4"></path><path d="M2 12a4 4 0 0 1 4-4"></path><path d="M2 12a4 4 0 0 0 4 4"></path><path d="M22 12a4 4 0 0 1-4 4"></path><path d="M22 12a4 4 0 0 0-4-4"></path></svg>`
        };

        return icons[iconKey] || icons["laptop"];
    }

    /**
     * getComponentIcon(iconKey, size)
     * Returns an inline SVG for a specific component type.
     * Multiple component types may share the same icon (e.g. all sensors).
     */
    function getComponentIcon(iconKey, size = 32) {
        const s = `width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"`;

        const icons = {
            "chip":     `<svg ${s}><rect x="4" y="4" width="16" height="16" rx="2"></rect><rect x="9" y="9" width="6" height="6"></rect><line x1="9" y1="1" x2="9" y2="4"></line><line x1="15" y1="1" x2="15" y2="4"></line><line x1="9" y1="20" x2="9" y2="23"></line><line x1="15" y1="20" x2="15" y2="23"></line><line x1="20" y1="9" x2="23" y2="9"></line><line x1="20" y1="14" x2="23" y2="14"></line><line x1="1" y1="9" x2="4" y2="9"></line><line x1="1" y1="14" x2="4" y2="14"></line></svg>`,
            "memory":   `<svg ${s}><rect x="2" y="6" width="20" height="12" rx="1"></rect><line x1="6" y1="10" x2="6" y2="14"></line><line x1="10" y1="10" x2="10" y2="14"></line><line x1="14" y1="10" x2="14" y2="14"></line><line x1="18" y1="10" x2="18" y2="14"></line></svg>`,
            "storage":  `<svg ${s}><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path></svg>`,
            "battery":  `<svg ${s}><rect x="1" y="6" width="18" height="12" rx="2"></rect><line x1="23" y1="13" x2="23" y2="11"></line></svg>`,
            "display":  `<svg ${s}><rect x="2" y="3" width="20" height="14" rx="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>`,
            "fan":      `<svg ${s}><path d="M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"></path><path d="M12 9c-1.5-3.5 1-7 3.5-5.5 2.5 1.5 1.5 5 1 6.5"></path><path d="M15 12c3.5 1.5 5.5 4.5 4 7-1.5 2.5-5 1-6.5.5"></path><path d="M9 15c1.5 3.5-1 7-3.5 5.5-2.5-1.5-1.5-5-1-6.5"></path><path d="M9 12c-3.5-1.5-5.5-4.5-4-7 1.5-2.5 5-1 6.5-.5"></path></svg>`,
            "board":    `<svg ${s}><rect x="2" y="2" width="20" height="20" rx="1"></rect><line x1="7" y1="2" x2="7" y2="22"></line><line x1="17" y1="2" x2="17" y2="22"></line><line x1="2" y1="12" x2="22" y2="12"></line><line x1="2" y1="7" x2="7" y2="7"></line><line x1="2" y1="17" x2="7" y2="17"></line><line x1="17" y1="17" x2="22" y2="17"></line><line x1="17" y1="7" x2="22" y2="7"></line></svg>`,
            "wireless": `<svg ${s}><path d="M5 12.55a11 11 0 0 1 14.08 0"></path><path d="M1.42 9a16 16 0 0 1 21.16 0"></path><path d="M8.53 16.11a6 6 0 0 1 6.95 0"></path><circle cx="12" cy="20" r="1"></circle></svg>`,
            "camera":   `<svg ${s}><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path><circle cx="12" cy="13" r="4"></circle></svg>`,
            "sensor":   `<svg ${s}><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="M12 2v2"></path><path d="M12 20v2"></path><circle cx="12" cy="12" r="4"></circle><path d="M4.93 4.93l1.41 1.41"></path><path d="M17.66 17.66l1.41 1.41"></path><path d="M4.93 19.07l1.41-1.41"></path><path d="M17.66 6.34l1.41-1.41"></path></svg>`,
            "location": `<svg ${s}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>`,
            "power":    `<svg ${s}><path d="M18.36 6.64a9 9 0 1 1-12.73 0"></path><line x1="12" y1="2" x2="12" y2="12"></line></svg>`,
            "light":    `<svg ${s}><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line></svg>`,
            "motor":    `<svg ${s}><circle cx="12" cy="12" r="3"></circle><path d="M12 2v4"></path><path d="M12 18v4"></path><path d="M4.93 4.93l2.83 2.83"></path><path d="M16.24 16.24l2.83 2.83"></path><path d="M2 12h4"></path><path d="M18 12h4"></path><path d="M4.93 19.07l2.83-2.83"></path><path d="M16.24 7.76l2.83-2.83"></path></svg>`,
            "keyboard": `<svg ${s}><rect x="2" y="4" width="20" height="16" rx="2"></rect><path d="M6 8h.01"></path><path d="M10 8h.01"></path><path d="M14 8h.01"></path><path d="M18 8h.01"></path><path d="M8 12h.01"></path><path d="M12 12h.01"></path><path d="M16 12h.01"></path><path d="M7 16h10"></path></svg>`,
            "audio":    `<svg ${s}><path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle></svg>`,
        };

        return icons[iconKey] || icons["sensor"]; // fallback to sensor
    }

    // =========================================================
    // 5. RENDER — "Device Not Found" state
    // =========================================================

    /**
     * renderNotFound()
     * Displayed when the URL has an invalid or missing device ID.
     * Shows a friendly message with a button to return to the homepage.
     */
    function renderNotFound() {
        document.title = 'Device Not Found — TechLens';

        const mainContent = document.getElementById('devicePageContent');
        mainContent.innerHTML = `
            <div class="not-found-section section">
                <div class="container text-center">
                    <div class="not-found-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line><line x1="11" y1="8" x2="11" y2="12"></line><line x1="11" y1="16" x2="11.01" y2="16"></line></svg>
                    </div>
                    <h1 class="not-found-title">Device Not Found</h1>
                    <p class="not-found-text">The device you are looking for does not exist in TechLens.</p>
                    <a href="index.html" class="btn btn-primary">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right:8px"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
                        Back to Homepage
                    </a>
                </div>
            </div>
        `;
    }

    // =========================================================
    // 6. RENDER — Device Hero Section
    // =========================================================

    /**
     * renderDeviceHero(device)
     * Renders the top section of device.html:
     *   - Breadcrumb navigation
     *   - Category badge, device name, description
     *   - Device visual icon
     *   - Quick component count
     *   - "Explore Components" scroll button
     *
     * @param {object} device - The selected device object.
     */
    function renderDeviceHero(device) {
        const heroSection = document.getElementById('deviceHero');

        heroSection.innerHTML = `
            <!-- Breadcrumb: Home > Explore > Device Name -->
            <div class="container">
                <nav class="breadcrumb" aria-label="Breadcrumb">
                    <a href="index.html" class="breadcrumb-link">Home</a>
                    <span class="breadcrumb-separator">›</span>
                    <a href="index.html#explore" class="breadcrumb-link">Explore</a>
                    <span class="breadcrumb-separator">›</span>
                    <span class="breadcrumb-current">${device.name}</span>
                </nav>

                <div class="device-hero-layout">
                    <!-- Left: text content -->
                    <div class="device-hero-text">
                        <span class="device-category-badge">${device.category.toUpperCase()}</span>
                        <h1 class="device-hero-title">${device.name}</h1>
                        <p class="device-hero-desc">${device.description}</p>

                        <div class="device-hero-meta">
                            <div class="meta-badge">
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"></rect><rect x="9" y="9" width="6" height="6"></rect></svg>
                                ${device.components.length} Major Components
                            </div>
                            <div class="meta-badge">
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"></path><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
                                ${device.facts['Complexity']} Complexity
                            </div>
                        </div>

                        <!-- Smooth scrolls to the component section below -->
                        <button class="btn btn-primary" id="scrollToComponentsBtn">
                            Explore Components
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-left:8px"><line x1="12" y1="5" x2="12" y2="19"></line><polyline points="19 12 12 19 5 12"></polyline></svg>
                        </button>
                    </div>

                    <!-- Right: device visual icon -->
                    <div class="device-hero-visual">
                        ${getDeviceIcon(device.iconKey, 120)}
                    </div>
                </div>
            </div>
        `;

        // Smooth scroll to components section when button is clicked
        document.getElementById('scrollToComponentsBtn').addEventListener('click', () => {
            document.getElementById('componentsSection').scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        });
    }

    // =========================================================
    // 7. RENDER — Device Overview / Quick Facts
    // =========================================================

    /**
     * renderDeviceFacts(device)
     * Renders a compact "Device Overview" panel showing key facts.
     * Data comes from device.facts in data.js — nothing is hardcoded here.
     *
     * @param {object} device - The selected device object.
     */
    function renderDeviceFacts(device) {
        const factsSection = document.getElementById('deviceFacts');

        // Build one row per fact key/value pair
        const factsHTML = Object.entries(device.facts)
            .map(([key, value]) => `
                <div class="fact-row">
                    <span class="fact-key">${key}</span>
                    <span class="fact-value">${value}</span>
                </div>
            `)
            .join('');

        factsSection.innerHTML = `
            <div class="container">
                <div class="facts-layout">
                    <div class="facts-card">
                        <h3 class="facts-title">Device Overview</h3>
                        <div class="facts-grid">
                            ${factsHTML}
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    // =========================================================
    // 8. RENDER — Device Architecture Diagram
    // =========================================================

    /**
     * renderDeviceArchitecture(device)
     * Renders a simple visual diagram showing the device at the top
     * and its first few components branching below.
     * Built entirely with HTML/CSS — no diagram library needed.
     *
     * @param {object} device - The selected device object.
     */
    function renderDeviceArchitecture(device) {
        const archSection = document.getElementById('architectureSection');

        // Use up to 5 components for the diagram (keeps it clean)
        const diagramComponents = device.components.slice(0, 5);

        const nodeBoxes = diagramComponents
            .map(c => `<div class="arch-node">${c.name}</div>`)
            .join('');

        archSection.innerHTML = `
            <div class="container">
                <h2 class="section-title">Device Architecture</h2>
                <p class="arch-subtitle">A simplified view of how ${device.name} is structured internally.</p>

                <div class="arch-diagram">
                    <!-- Root node: the device itself -->
                    <div class="arch-root">
                        <div class="arch-root-icon">
                            ${getDeviceIcon(device.iconKey, 36)}
                        </div>
                        <span class="arch-root-label">${device.name.toUpperCase()}</span>
                    </div>

                    <!-- Connector line from device to components -->
                    <div class="arch-connector-vertical"></div>
                    <div class="arch-connector-horizontal"></div>

                    <!-- Component nodes -->
                    <div class="arch-nodes">
                        ${nodeBoxes}
                    </div>

                    <p class="arch-note">Showing ${diagramComponents.length} of ${device.components.length} major components. Explore all below.</p>
                </div>
            </div>
        `;
    }

    // =========================================================
    // 9. RENDER — Component Cards
    // =========================================================

    /**
     * renderComponents(device, componentsToShow)
     * Renders the component explorer grid.
     * Each card shows the component icon, name, description, and a Learn More button.
     *
     * @param {object} device - The selected device (used for Learn More links).
     * @param {Array}  componentsToShow - Array of component objects to display.
     *                                    Defaults to all device components.
     */
    function renderComponents(device, componentsToShow) {
        // If no specific list provided, show all components
        if (!componentsToShow) {
            componentsToShow = device.components;
        }

        const gridEl = document.getElementById('componentGrid');
        const noResultEl = document.getElementById('componentFilterNoResult');

        // Handle the "nothing matched" case for the filter
        if (componentsToShow.length === 0) {
            gridEl.innerHTML = '';
            noResultEl.classList.remove('hidden');
            return;
        }

        noResultEl.classList.add('hidden');

        // Build one card per component
        gridEl.innerHTML = componentsToShow
            .map(component => `
                <div class="component-card" data-component-id="${component.id}">
                    <div class="component-card-icon">
                        ${getComponentIcon(component.iconKey)}
                    </div>
                    <div class="component-card-body">
                        <h3 class="component-card-name">${component.name}</h3>
                        <p class="component-card-desc">${component.shortDescription}</p>
                    </div>
                    <button class="learn-more-btn"
                            data-device-id="${device.id}"
                            data-component-id="${component.id}">
                        Learn More
                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                    </button>
                </div>
            `)
            .join('');

        // Attach Learn More handlers after cards are in the DOM
        wireLearnMoreButtons(device);
    }

    // =========================================================
    // 10. COMPONENT FILTER
    // =========================================================

    /**
     * filterComponents(device, query)
     * Filters the device's component list based on the search query.
     * Re-renders only the matching components.
     * Called every time the user types in the component search input.
     *
     * @param {object} device - The selected device.
     * @param {string} query  - The current text in the filter input.
     */
    function filterComponents(device, query) {
        const normalised = query.trim().toLowerCase();

        if (!normalised) {
            // Empty query → show all components
            renderComponents(device, device.components);
            return;
        }

        // Array.filter() keeps only components whose name contains the query
        const matches = device.components.filter(c =>
            c.name.toLowerCase().includes(normalised)
        );

        renderComponents(device, matches);
    }

    // =========================================================
    // 11. LEARN MORE — navigate to component.html
    // =========================================================

    /**
     * wireLearnMoreButtons(device)
     * Attaches click handlers to each "Learn More" button in the component grid.
     * Navigates the browser to component.html with device and component IDs
     * encoded as URL query parameters so component.js can retrieve them.
     *
     * Example URL produced:
     *   component.html?device=laptop&component=cpu
     *
     * @param {object} device - The selected device.
     */
    function wireLearnMoreButtons(device) {
        const buttons = document.querySelectorAll('.learn-more-btn');

        buttons.forEach(btn => {
            btn.addEventListener('click', () => {
                const componentId = btn.dataset.componentId;
                const deviceId    = btn.dataset.deviceId;

                // Navigate to the reusable component detail page
                window.location.href =
                    `component.html?device=${deviceId}&component=${componentId}`;
            });
        });
    }

    // =========================================================
    // 12. RENDER — Full Components Section
    // =========================================================

    /**
     * renderComponentsSection(device)
     * Builds the entire "What's Inside a [Device]?" section.
     * Includes:
     *   - Dynamic title
     *   - Filter/search input
     *   - Component cards grid
     *   - No-result state
     *
     * @param {object} device - The selected device.
     */
    function renderComponentsSection(device) {
        const section = document.getElementById('componentsSection');

        section.innerHTML = `
            <div class="container">
                <h2 class="section-title">What's Inside a ${device.name}?</h2>
                <p class="components-subtitle">
                    ${device.name} has ${device.components.length} major internal components.
                    Click any component to learn more.
                </p>

                <!-- Component filter input -->
                <div class="component-filter-wrapper">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="filter-icon"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                    <input type="text"
                           id="componentFilterInput"
                           class="component-filter-input"
                           placeholder="Find a component..."
                           autocomplete="off">
                </div>

                <!-- No-result message (hidden until filter finds nothing) -->
                <p id="componentFilterNoResult" class="component-no-result hidden">
                    No components found. Try a different search term.
                </p>

                <!-- Component cards grid -->
                <div id="componentGrid" class="component-grid"></div>
            </div>
        `;

        // Render all components initially
        renderComponents(device, device.components);

        // Attach live filter event
        document.getElementById('componentFilterInput').addEventListener('input', (e) => {
            filterComponents(device, e.target.value);
        });
    }

    // =========================================================
    // 13. RENDER DEVICE — main function
    // =========================================================

    /**
     * renderDevice(device)
     * Orchestrates all rendering for a valid device page.
     * Updates the page title and calls every section render function.
     *
     * @param {object} device - The device to display.
     */
    function renderDevice(device) {
        // Update browser tab title
        document.title = `${device.name} — TechLens`;

        renderDeviceHero(device);
        renderDeviceFacts(device);
        renderDeviceArchitecture(device);
        renderComponentsSection(device);
    }

    // =========================================================
    // 14. FOOTER YEAR
    // =========================================================

    const yearSpan = document.getElementById('currentYear');
    if (yearSpan) yearSpan.textContent = new Date().getFullYear();

    // =========================================================
    // 15. INITIALISE — start everything
    // =========================================================

    const selectedDevice = getSelectedDevice();

    if (selectedDevice) {
        renderDevice(selectedDevice);
    } else {
        // Invalid or missing ?id= parameter
        renderNotFound();
    }

}); // end DOMContentLoaded
