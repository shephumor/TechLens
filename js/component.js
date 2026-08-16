/**
 * TechLens - Component Detail Page Logic (component.js)
 *
 * Runs only on component.html.
 *
 * Reads two URL parameters:
 *   ?device=laptop&component=cpu
 *
 * Finds the matching device + component in the DEVICES array (data.js),
 * then dynamically builds the entire page with all detail sections.
 *
 * Key JavaScript concepts demonstrated:
 *   - URLSearchParams
 *   - Array.find() and Array.filter()
 *   - Object.entries()
 *   - Template literals
 *   - DOM manipulation
 *   - Event listeners
 *   - IntersectionObserver (for active nav highlight)
 *   - localStorage
 *
 * Depends on: js/data.js (must be loaded first in component.html)
 */

document.addEventListener('DOMContentLoaded', () => {

    // =========================================================
    // 1. THEME — restore preference saved by index.html / device.html
    // =========================================================

    const htmlElement    = document.documentElement;
    const themeToggleBtn = document.getElementById('themeToggle');
    const mobileToggle   = document.getElementById('mobileToggle');
    const navMenu        = document.getElementById('navMenu');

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
    // 3. FOOTER YEAR
    // =========================================================

    const yearSpan = document.getElementById('currentYear');
    if (yearSpan) yearSpan.textContent = new Date().getFullYear();

    // =========================================================
    // 4. ICON LIBRARIES (self-contained SVG, no external library)
    // =========================================================

    /** Returns an SVG icon for a device type. */
    function getDeviceIcon(iconKey, size = 24) {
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

    /** Returns an SVG icon for a component type. */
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
            "audio":    `<svg ${s}><path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle></svg>`
        };
        return icons[iconKey] || icons["sensor"];
    }

    // =========================================================
    // 5. READ URL PARAMS
    // =========================================================

    /**
     * getComponentFromURL()
     * Reads the 'device' and 'component' query parameters from the URL.
     *
     * Example:
     *   component.html?device=laptop&component=cpu
     *   → { deviceId: "laptop", componentId: "cpu" }
     *
     * @returns {{ deviceId: string|null, componentId: string|null }}
     */
    function getComponentFromURL() {
        const params = new URLSearchParams(window.location.search);
        return {
            deviceId:    params.get('device'),
            componentId: params.get('component')
        };
    }

    // =========================================================
    // 6. FIND DEVICE AND COMPONENT
    // =========================================================

    /**
     * findSelectedDevice(deviceId)
     * Searches the DEVICES array for a device with a matching id.
     *
     * @param {string} deviceId - The device id from the URL.
     * @returns {object|null}   - The device object, or null.
     */
    function findSelectedDevice(deviceId) {
        if (!deviceId) return null;
        return DEVICES.find(d => d.id === deviceId) || null;
    }

    /**
     * findSelectedComponent(device, componentId)
     * Searches the device's components array for a matching component.
     *
     * @param {object} device      - The parent device object.
     * @param {string} componentId - The component id from the URL.
     * @returns {object|null}      - The component object, or null.
     */
    function findSelectedComponent(device, componentId) {
        if (!device || !componentId) return null;
        return device.components.find(c => c.id === componentId) || null;
    }

    // =========================================================
    // 7. RENDER — Not Found error state
    // =========================================================

    /**
     * renderNotFound(message)
     * Displays a professional error state instead of a JavaScript error.
     * No alert() used.
     *
     * @param {string} message - A friendly explanation of what went wrong.
     */
    function renderNotFound(message) {
        document.title = 'Not Found — TechLens';
        document.getElementById('componentPageContent').innerHTML = `
            <div class="not-found-section section">
                <div class="container text-center">
                    <div class="not-found-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                            <circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                            <line x1="11" y1="8" x2="11" y2="12"></line><line x1="11" y1="16" x2="11.01" y2="16"></line>
                        </svg>
                    </div>
                    <h1 class="not-found-title">Component Not Found</h1>
                    <p class="not-found-text">${message}</p>
                    <a href="index.html" class="btn btn-primary">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right:8px"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
                        Return to TechLens
                    </a>
                </div>
            </div>
        `;
    }

    // =========================================================
    // 8. RENDER — Component Header / Hero
    // =========================================================

    /**
     * renderComponentHeader(device, component)
     * Builds the hero section: breadcrumb, component name,
     * device label, icon, short description, and Back button.
     *
     * @param {object} device    - Parent device object.
     * @param {object} component - The selected component.
     */
    function renderComponentHeader(device, component) {
        const headerEl = document.getElementById('componentHeader');

        headerEl.innerHTML = `
            <div class="container">
                <!-- Breadcrumb: Home > Explore > Device > Component -->
                <nav class="breadcrumb" aria-label="Breadcrumb">
                    <a href="index.html" class="breadcrumb-link">Home</a>
                    <span class="breadcrumb-separator">›</span>
                    <a href="index.html#explore" class="breadcrumb-link">Explore</a>
                    <span class="breadcrumb-separator">›</span>
                    <a href="device.html?id=${device.id}" class="breadcrumb-link">${device.name}</a>
                    <span class="breadcrumb-separator">›</span>
                    <span class="breadcrumb-current">${component.name}</span>
                </nav>

                <div class="comp-hero-layout">
                    <!-- Left: text content -->
                    <div class="comp-hero-text">
                        <span class="comp-device-label">
                            ${getDeviceIcon(device.iconKey, 14)}
                            ${device.name} Component
                        </span>
                        <h1 class="comp-hero-title">${component.name}</h1>
                        <p class="comp-hero-desc">${component.shortDescription}</p>

                        <!-- Back button returns to the device page -->
                        <a href="device.html?id=${device.id}" class="btn btn-outline">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right:8px"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
                            Back to ${device.name}
                        </a>
                    </div>

                    <!-- Right: component icon -->
                    <div class="comp-hero-visual">
                        ${getComponentIcon(component.iconKey, 96)}
                    </div>
                </div>
            </div>
        `;
    }

    // =========================================================
    // 9. RENDER — Sticky Section Navigation
    // =========================================================

    /**
     * renderSectionNav()
     * Builds the horizontal nav bar with links that smooth-scroll
     * to each content section. Active state is updated as the user scrolls.
     */
    function renderSectionNav() {
        const navEl = document.getElementById('sectionNav');

        const sections = [
            { id: 'overviewSection',   label: 'Overview' },
            { id: 'howItWorksSection', label: 'How It Works' },
            { id: 'specsSection',      label: 'Specifications' },
            { id: 'connectionsSection',label: 'Connections' },
            { id: 'problemsSection',   label: 'Common Problems' }
        ];

        navEl.innerHTML = `
            <div class="section-nav-inner">
                ${sections.map(s => `
                    <a href="#${s.id}"
                       class="section-nav-item"
                       data-target="${s.id}">
                        ${s.label}
                    </a>
                `).join('')}
            </div>
        `;

        // Smooth scroll when a nav link is clicked
        navEl.querySelectorAll('.section-nav-item').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId  = link.dataset.target;
                const targetEl  = document.getElementById(targetId);
                if (targetEl) {
                    // Offset for the sticky nav bar (~56 px)
                    const top = targetEl.getBoundingClientRect().top + window.scrollY - 120;
                    window.scrollTo({ top, behavior: 'smooth' });
                }
                // Immediately mark this link as active on click
                setActiveNavItem(targetId);
            });
        });

        // Update active nav item as the user scrolls using IntersectionObserver
        setupScrollSpy(sections.map(s => s.id));
    }

    /**
     * setActiveNavItem(sectionId)
     * Adds the 'active' class to the nav link matching sectionId
     * and removes it from all others.
     *
     * @param {string} sectionId - The id of the currently visible section.
     */
    function setActiveNavItem(sectionId) {
        document.querySelectorAll('.section-nav-item').forEach(link => {
            link.classList.toggle('active', link.dataset.target === sectionId);
        });
    }

    /**
     * setupScrollSpy(sectionIds)
     * Uses IntersectionObserver to detect which section is in view
     * and updates the nav highlight accordingly.
     *
     * @param {string[]} sectionIds - Array of section element ids.
     */
    function setupScrollSpy(sectionIds) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        setActiveNavItem(entry.target.id);
                    }
                });
            },
            { rootMargin: '-30% 0px -65% 0px' } // triggers when section is near top
        );

        sectionIds.forEach(id => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });
    }

    // =========================================================
    // 10. RENDER — Overview Section
    // =========================================================

    /**
     * renderOverview(component)
     * Renders:
     *   - "What is [Component]?" with main description
     *   - "Main Function" highlight card
     *   - "Did You Know?" fact card
     *
     * @param {object} component - The selected component.
     */
    function renderOverview(component) {
        const el = document.getElementById('overviewSection');

        el.innerHTML = `
            <div class="container">
                <h2 class="section-title">What is ${component.name}?</h2>
                <p class="comp-description">${component.description}</p>

                <!-- Main Function highlight card -->
                <div class="function-card">
                    <div class="function-card-label">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                        Main Function
                    </div>
                    <p class="function-card-text">${component.function}</p>
                </div>

                <!-- Did You Know fact card -->
                ${component.fact ? `
                <div class="fact-highlight-card">
                    <div class="fact-highlight-label">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
                        Did You Know?
                    </div>
                    <p class="fact-highlight-text">${component.fact}</p>
                </div>
                ` : ''}
            </div>
        `;
    }

    // =========================================================
    // 11. RENDER — How It Works Section + Flow Diagram
    // =========================================================

    /**
     * renderFlowDiagram(steps)
     * Builds a vertical flow diagram from an array of step strings.
     * Uses pure HTML/CSS — no diagram library.
     *
     * @param {string[]} steps - Array of step labels.
     * @returns {string} - HTML string for the flow diagram.
     */
    function renderFlowDiagram(steps) {
        return steps.map((step, index) => `
            <div class="flow-step">
                <div class="flow-step-node">
                    <span class="flow-step-number">${index + 1}</span>
                    <span class="flow-step-label">${step}</span>
                </div>
                ${index < steps.length - 1
                    ? '<div class="flow-step-arrow">↓</div>'
                    : ''
                }
            </div>
        `).join('');
    }

    /**
     * renderHowItWorks(component)
     * Renders the explanation text and a simple step-by-step flow diagram.
     *
     * @param {object} component - The selected component.
     */
    function renderHowItWorks(component) {
        const el = document.getElementById('howItWorksSection');

        el.innerHTML = `
            <div class="container">
                <h2 class="section-title">How It Works</h2>
                <p class="how-it-works-text">${component.howItWorks}</p>

                ${component.flowSteps && component.flowSteps.length > 0 ? `
                <div class="flow-diagram-wrapper">
                    <h3 class="flow-diagram-title">Step-by-Step Process</h3>
                    <div class="flow-diagram">
                        ${renderFlowDiagram(component.flowSteps)}
                    </div>
                </div>
                ` : ''}
            </div>
        `;
    }

    // =========================================================
    // 12. RENDER — Specifications Section
    // =========================================================

    /**
     * renderSpecifications(component)
     * Renders a grid of specification cards.
     * Each spec comes from the component.specifications array.
     *
     * @param {object} component - The selected component.
     */
    function renderSpecifications(component) {
        const el = document.getElementById('specsSection');

        if (!component.specifications || component.specifications.length === 0) {
            el.innerHTML = `<div class="container"><h2 class="section-title">Key Specifications</h2><p class="text-muted">No specifications available for this component.</p></div>`;
            return;
        }

        const specCards = component.specifications
            .map(spec => `
                <div class="spec-card">
                    <span class="spec-label">${spec.label}</span>
                    <span class="spec-value">${spec.value}</span>
                </div>
            `)
            .join('');

        el.innerHTML = `
            <div class="container">
                <h2 class="section-title">Key Specifications</h2>
                <p class="specs-note">These are general educational values. Exact specifications vary by model and manufacturer.</p>
                <div class="specs-grid">
                    ${specCards}
                </div>
            </div>
        `;
    }

    // =========================================================
    // 13. RENDER — Connections Section
    // =========================================================

    /**
     * renderRelationshipVisual(device, component)
     * Builds a simple CSS/HTML diagram showing the selected component
     * in the centre with connected components arranged around it.
     *
     * @param {object} device    - The parent device.
     * @param {object} component - The selected component.
     * @returns {string} - HTML string for the visual.
     */
    function renderRelationshipVisual(device, component) {
        if (!component.connectedTo || component.connectedTo.length === 0) {
            return '';
        }

        // Look up each connected component object by ID within the same device
        const connectedComponents = component.connectedTo
            .map(id => device.components.find(c => c.id === id))
            .filter(Boolean); // remove any null (ID not found)

        const nodeItems = connectedComponents.map(c => `
            <a href="component.html?device=${device.id}&component=${c.id}"
               class="rel-node rel-node-connected"
               title="View ${c.name}">
                <div class="rel-node-icon">${getComponentIcon(c.iconKey, 20)}</div>
                <span>${c.name}</span>
            </a>
        `).join('');

        return `
            <div class="relationship-visual">
                <!-- Centre: selected component -->
                <div class="rel-center">
                    <div class="rel-node rel-node-selected">
                        <div class="rel-node-icon">${getComponentIcon(component.iconKey, 24)}</div>
                        <span>${component.name}</span>
                    </div>
                </div>
                <!-- Arrow -->
                <div class="rel-arrow">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"></line><polyline points="19 12 12 19 5 12"></polyline></svg>
                    <span class="rel-arrow-label">communicates with</span>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="19" x2="12" y2="5"></line><polyline points="19 12 12 5 5 12"></polyline></svg>
                </div>
                <!-- Connected nodes -->
                <div class="rel-connected">
                    ${nodeItems}
                </div>
            </div>
        `;
    }

    /**
     * renderConnections(device, component)
     * Renders the "Works With" section:
     *   - Relationship visual diagram
     *   - Clickable connection chips
     *
     * @param {object} device    - The parent device.
     * @param {object} component - The selected component.
     */
    function renderConnections(device, component) {
        const el = document.getElementById('connectionsSection');

        if (!component.connectedTo || component.connectedTo.length === 0) {
            el.innerHTML = `<div class="container"><h2 class="section-title">Works With</h2><p class="text-muted">No connection data available.</p></div>`;
            return;
        }

        // Build clickable chips for each connected component
        const chips = component.connectedTo.map(connId => {
            // Look up the connected component object within the same device
            const connComponent = device.components.find(c => c.id === connId);

            if (connComponent) {
                // Clickable link — opens that component's page
                return `
                    <a href="component.html?device=${device.id}&component=${connId}"
                       class="connection-chip connection-chip-link">
                        <div class="connection-chip-icon">
                            ${getComponentIcon(connComponent.iconKey, 18)}
                        </div>
                        <span>${connComponent.name}</span>
                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="chip-arrow"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                    </a>
                `;
            } else {
                // Component ID not found in this device — show as plain text
                return `<span class="connection-chip">${connId}</span>`;
            }
        }).join('');

        el.innerHTML = `
            <div class="container">
                <h2 class="section-title">Works With</h2>
                <p class="connections-subtitle">
                    The ${component.name} communicates with the following components inside the ${device.name}.
                    Click any component to learn more about it.
                </p>

                <!-- Relationship diagram -->
                ${renderRelationshipVisual(device, component)}

                <!-- Clickable chips -->
                <div class="connections-chips">
                    ${chips}
                </div>
            </div>
        `;
    }

    // =========================================================
    // 14. RENDER — Common Problems Section
    // =========================================================

    /**
     * renderProblems(device, component)
     * Renders common problem cards and the troubleshoot placeholder button.
     *
     * @param {object} device    - The parent device.
     * @param {object} component - The selected component.
     */
    function renderProblems(device, component) {
        const el = document.getElementById('problemsSection');

        if (!component.commonProblems || component.commonProblems.length === 0) {
            el.innerHTML = `<div class="container"><h2 class="section-title">Common Problems</h2><p class="text-muted">No problem data available.</p></div>`;
            return;
        }

        const problemCards = component.commonProblems
            .map(p => `
                <div class="problem-card">
                    <div class="problem-header">
                        <span class="problem-icon">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
                        </span>
                        <h3 class="problem-title">${p.title}</h3>
                    </div>
                    <p class="problem-description">${p.description}</p>
                </div>
            `)
            .join('');

        el.innerHTML = `
            <div class="container">
                <h2 class="section-title">Common Problems</h2>
                <p class="problems-subtitle">
                    These are typical issues associated with this component — for informational purposes only.
                </p>
                <div class="problems-grid">
                    ${problemCards}
                </div>

                <!-- Troubleshoot button — placeholder for next stage -->
                <div class="troubleshoot-cta">
                    <button class="btn btn-outline" id="troubleshootBtn">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right:8px"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                        Troubleshoot This Component
                    </button>
                    <p class="troubleshoot-note" id="troubleshootNote" class="hidden"></p>
                </div>
            </div>
        `;

        // Placeholder handler — stores selection and shows coming-soon message
        document.getElementById('troubleshootBtn').addEventListener('click', () => {
            localStorage.setItem('techlens_selected_device',    device.id);
            localStorage.setItem('techlens_selected_component', component.id);

            const note = document.getElementById('troubleshootNote');
            note.textContent = 'The Troubleshooting feature is coming in the next development stage.';
            note.style.display = 'block';
        });
    }

    // =========================================================
    // 15. RENDER — Related Components
    // =========================================================

    /**
     * renderRelatedComponents(device, component)
     * Shows up to 3 other components from the same device.
     * Excludes the currently viewed component.
     * Selection is dynamic — takes the first 3 non-current components.
     *
     * @param {object} device    - The parent device.
     * @param {object} component - The currently viewed component (to exclude).
     */
    function renderRelatedComponents(device, component) {
        const el = document.getElementById('relatedSection');

        // Filter out the current component, then take the first 3
        const related = device.components
            .filter(c => c.id !== component.id)
            .slice(0, 3);

        if (related.length === 0) {
            el.style.display = 'none';
            return;
        }

        const cards = related.map(c => `
            <a href="component.html?device=${device.id}&component=${c.id}"
               class="related-card">
                <div class="related-card-icon">
                    ${getComponentIcon(c.iconKey, 28)}
                </div>
                <div class="related-card-body">
                    <h4 class="related-card-name">${c.name}</h4>
                    <p class="related-card-desc">${c.shortDescription}</p>
                </div>
                <div class="related-card-arrow">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                </div>
            </a>
        `).join('');

        el.innerHTML = `
            <div class="container">
                <h2 class="section-title">Explore Other Components</h2>
                <p class="related-subtitle">Continue exploring the ${device.name}'s internal components.</p>
                <div class="related-grid">
                    ${cards}
                </div>

                <!-- Link back to the full device page -->
                <div class="related-back">
                    <a href="device.html?id=${device.id}" class="btn btn-outline">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right:8px"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
                        View All ${device.name} Components
                    </a>
                </div>
            </div>
        `;
    }

    // =========================================================
    // 16. RENDER COMPONENT PAGE — orchestrates all sections
    // =========================================================

    /**
     * renderComponentPage(device, component)
     * Main function — calls all section renderers in order.
     * Updates the browser tab title.
     *
     * @param {object} device    - The selected device object.
     * @param {object} component - The selected component object.
     */
    function renderComponentPage(device, component) {
        document.title = `${component.name} — ${device.name} — TechLens`;

        renderComponentHeader(device, component);
        renderSectionNav();
        renderOverview(component);
        renderHowItWorks(component);
        renderSpecifications(component);
        renderConnections(device, component);
        renderProblems(device, component);
        renderRelatedComponents(device, component);
    }

    // =========================================================
    // 17. INITIALISE
    // =========================================================

    const { deviceId, componentId } = getComponentFromURL();

    // Step 1: find the device
    const device = findSelectedDevice(deviceId);
    if (!device) {
        renderNotFound(`No device with the ID "${deviceId || 'unknown'}" was found in TechLens.`);
        return; // stop — nothing else to render
    }

    // Step 2: find the component within that device
    const component = findSelectedComponent(device, componentId);
    if (!component) {
        renderNotFound(`No component with the ID "${componentId || 'unknown'}" was found for the ${device.name}.`);
        return;
    }

    // Step 3: render the full page
    renderComponentPage(device, component);

}); // end DOMContentLoaded
