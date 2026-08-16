/**
 * TechLens - Explore Page Script (explore.js)
 *
 * Handles:
 *   - Theme toggle (shared with index.html via localStorage)
 *   - Mobile nav toggle
 *   - "Explore Device" card buttons → navigate to device.html?id=<id>
 *   - Footer year
 */

document.addEventListener('DOMContentLoaded', () => {

    // =========================================================
    // 1. DOM REFERENCES
    // =========================================================

    const htmlElement     = document.documentElement;
    const themeToggleBtn  = document.getElementById('themeToggle');
    const mobileToggleBtn = document.getElementById('mobileToggle');
    const navMenu         = document.getElementById('navMenu');
    const currentYearSpan = document.getElementById('currentYear');

    // =========================================================
    // 2. FOOTER YEAR
    // =========================================================

    if (currentYearSpan) {
        currentYearSpan.textContent = new Date().getFullYear();
    }

    // =========================================================
    // 3. THEME TOGGLE
    // =========================================================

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

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            mobileToggleBtn.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // =========================================================
    // 5. DEVICE CARDS → navigate to device.html
    // =========================================================

    const cards = document.querySelectorAll('.device-card');

    cards.forEach(card => {
        const nameEl = card.querySelector('.device-name');
        const btn    = card.querySelector('.explore-btn');

        if (!nameEl || !btn) return;

        const deviceName = nameEl.textContent.trim();
        const device = DEVICES.find(d => d.name === deviceName);

        if (!device) return;

        btn.addEventListener('click', () => {
            window.location.href = `device.html?id=${device.id}`;
        });
    });

}); // end DOMContentLoaded
