
:root {
  --bg-primary: #0b1121;
  --bg-secondary: #131c31;
  --bg-tertiary: #1e293b;
  --bg-card: rgba(19, 28, 49, 0.7);

  --text-primary: #f8fafc;
  --text-secondary: #94a3b8;
  --text-inverse: #0f172a;

  --accent-color: #0ea5e9;
  --accent-hover: #0284c7;
  --accent-glow: rgba(14, 165, 233, 0.3);

  --border-color: #1e293b;
  --border-radius-sm: 0.375rem;
  --border-radius-md: 0.75rem;
  --border-radius-lg: 1.25rem;
  --border-radius-full: 9999px;

  --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.5);
  --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.5);
  --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.5);

  --transition-fast: 150ms ease;
  --transition-normal: 250ms ease;

  --font-main: 'Inter', system-ui, -apple-system, sans-serif;
  --container-width: 1200px;
}

[data-theme="light"] {
  --bg-primary: #f8fafc;
  --bg-secondary: #ffffff;
  --bg-tertiary: #e2e8f0;
  --bg-card: #ffffff;

  --text-primary: #0f172a;
  --text-secondary: #475569;
  --text-inverse: #ffffff;

  --border-color: #cbd5e1;

  --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
}

*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: var(--font-main);
  background-color: var(--bg-primary);
  color: var(--text-primary);
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
  transition: background-color var(--transition-normal), color var(--transition-normal);
  overflow-x: hidden;
}

a {
  color: inherit;
  text-decoration: none;
}

ul {
  list-style: none;
}

button {
  cursor: pointer;
  border: none;
  background: none;
  font-family: inherit;
  color: inherit;
}

img, svg {
  display: block;
  max-width: 100%;
}

.container {
  max-width: var(--container-width);
  margin: 0 auto;
  padding: 0 1.5rem;
}

.section {
  padding: 5rem 0;
}

.bg-alt {
  background-color: var(--bg-secondary);
}

.text-center {
  text-align: center;
}

.text-accent {
  color: var(--accent-color);
}

h1, h2, h3, h4 {
  font-weight: 700;
  line-height: 1.2;
  margin-bottom: 1rem;
}

.section-title {
  font-size: 2.25rem;
  margin-bottom: 2.5rem;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.75rem 1.5rem;
  border-radius: var(--border-radius-md);
  font-weight: 500;
  transition: all var(--transition-fast);
}

.btn-primary {
  background-color: var(--accent-color);
  color: white;
  box-shadow: 0 0 15px var(--accent-glow);
}

.btn-primary:hover {
  background-color: var(--accent-hover);
  transform: translateY(-2px);
}

.navbar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  background-color: rgba(11, 17, 33, 0.85);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--border-color);
  z-index: 100;
  transition: background-color var(--transition-normal);
}

[data-theme="light"] .navbar {
  background-color: rgba(248, 250, 252, 0.85);
}

.nav-container {
  max-width: var(--container-width);
  margin: 0 auto;
  padding: 1rem 1.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.nav-brand {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 1.5rem;
  font-weight: 700;
  letter-spacing: -0.5px;
}

.brand-text {
  color: var(--text-primary);
}

.brand-accent {
  color: var(--accent-color);
}

.nav-menu {
  display: flex;
  align-items: center;
  gap: 2rem;
}

.nav-links {
  display: flex;
  gap: 1.5rem;
}

.nav-links a {
  font-weight: 500;
  color: var(--text-secondary);
  transition: color var(--transition-fast);
  font-size: 0.95rem;
}

.nav-links a:hover,
.nav-links a.active {
  color: var(--text-primary);
}

.theme-toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: var(--bg-tertiary);
  color: var(--text-primary);
  transition: all var(--transition-fast);
}

.theme-toggle:hover {
  background-color: var(--border-color);
}

.hero {
  padding: 10rem 1.5rem 6rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  background: radial-gradient(circle at top center, var(--bg-secondary) 0%, var(--bg-primary) 100%);
  min-height: 80vh;
}

.hero-content {
  max-width: 800px;
  width: 100%;
}

.hero-title {
  font-size: clamp(2.5rem, 5vw, 4rem);
  letter-spacing: -1px;
}

.hero-subtitle {
  font-size: 1.125rem;
  color: var(--text-secondary);
  margin-bottom: 3rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

.search-container {
  width: 100%;
  max-width: 600px;
  margin: 0 auto;
}

.search-input-wrapper {
  position: relative;
}

.search-form {
  position: relative;
  display: flex;
  margin-bottom: 1.5rem;
  border-radius: var(--border-radius-full);
  box-shadow: 0 0 0 2px var(--border-color);
  background-color: var(--bg-card);
  transition: box-shadow var(--transition-fast);
}

.search-form:focus-within {
  box-shadow: 0 0 0 2px var(--accent-color), 0 0 20px var(--accent-glow);
}

.search-input {
  flex-grow: 1;
  padding: 1.25rem 1.5rem;
  border: none;
  background: transparent;
  color: var(--text-primary);
  font-size: 1.125rem;
  outline: none;
  width: 100%;
}

.search-input::placeholder {
  color: var(--text-secondary);
}

.search-btn {
  padding: 0 1.5rem;
  color: var(--accent-color);
  border-radius: 0 var(--border-radius-full) var(--border-radius-full) 0;
  transition: color var(--transition-fast);
}

.search-btn:hover {
  color: var(--text-primary);
}

.search-suggestions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  justify-content: center;
  align-items: center;
}

.suggestion-label {
  font-size: 0.875rem;
  color: var(--text-secondary);
}

.suggestion-chip {
  padding: 0.35rem 0.85rem;
  border-radius: var(--border-radius-full);
  background-color: var(--bg-tertiary);
  color: var(--text-secondary);
  font-size: 0.875rem;
  border: 1px solid var(--border-color);
  transition: all var(--transition-fast);
}

.suggestion-chip:hover {
  background-color: var(--bg-secondary);
  color: var(--text-primary);
  border-color: var(--accent-color);
}

.popular-devices {
  background-color: var(--bg-secondary);
}

.device-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 2rem;
}

.device-card {
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius-lg);
  overflow: hidden;
  transition: all var(--transition-normal);
  display: flex;
  flex-direction: column;
}

.device-card:hover {
  transform: translateY(-5px);
  border-color: var(--accent-color);
  box-shadow: var(--shadow-lg);
}

.device-image {
  height: 200px;
  background-color: var(--bg-tertiary);
  overflow: hidden;
  position: relative;
}

.device-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  transition: transform 0.4s ease;
  display: block;
}

.device-card:hover .device-img {
  transform: scale(1.06);
}

.device-info {
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

.device-name {
  font-size: 1.25rem;
  margin-bottom: 0.5rem;
}

.device-category {
  font-size: 0.8rem;
  color: var(--accent-color);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: 0.5rem;
}

.device-desc {
  color: var(--text-secondary);
  font-size: 0.95rem;
  margin-bottom: 1.5rem;
  flex-grow: 1;
}

.device-meta {
  font-size: 0.8rem;
  color: var(--text-secondary);
  margin-bottom: 1rem;
}

.explore-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--accent-color);
  font-weight: 500;
  font-size: 0.95rem;
  transition: gap var(--transition-fast);
}

.device-card:hover .explore-btn {
  gap: 0.75rem;
}

/* --- 10. Device Detail page --- */
.device-detail {
  padding-top: 6rem;
  min-height: 100vh;
  background-color: var(--bg-primary);
}

.device-detail-hero {
  padding: 3rem 0;
  background: linear-gradient(135deg, var(--bg-secondary) 0%, var(--bg-primary) 100%);
  border-bottom: 1px solid var(--border-color);
}

.back-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--text-secondary);
  font-size: 0.95rem;
  font-weight: 500;
  margin-bottom: 2rem;
  transition: color var(--transition-fast);
}

.back-btn:hover {
  color: var(--accent-color);
}

.device-detail-header {
  display: flex;
  align-items: flex-start;
  gap: 2rem;
  flex-wrap: wrap;
}

.device-detail-icon {
  width: 100px;
  height: 100px;
  background-color: var(--bg-tertiary);
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--accent-color);
  flex-shrink: 0;
}

.device-detail-info {
  flex: 1;
}

.device-detail-info h1 {
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
}

.device-detail-info p {
  color: var(--text-secondary);
  font-size: 1.05rem;
  max-width: 700px;
  line-height: 1.7;
}

.device-facts {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-top: 1.5rem;
}

.device-fact-item {
  background-color: var(--bg-tertiary);
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius-md);
  padding: 0.5rem 1rem;
  font-size: 0.875rem;
}

.device-fact-item span:first-child {
  color: var(--text-secondary);
  margin-right: 0.4rem;
}

.device-fact-item span:last-child {
  color: var(--text-primary);
  font-weight: 600;
}

.components-section {
  padding: 4rem 0;
}

.components-section h2 {
  font-size: 1.75rem;
  margin-bottom: 0.5rem;
}

.components-subtitle {
  color: var(--text-secondary);
  margin-bottom: 2.5rem;
}

.components-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.5rem;
}

.component-card {
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius-lg);
  padding: 1.5rem;
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  transition: all var(--transition-normal);
}

.component-card:hover {
  border-color: var(--accent-color);
  transform: translateY(-3px);
  box-shadow: var(--shadow-md);
}

.component-icon {
  width: 48px;
  height: 48px;
  background-color: var(--bg-tertiary);
  border-radius: var(--border-radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--accent-color);
  flex-shrink: 0;
}

.component-info {
  flex: 1;
}

.component-name {
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 0.35rem;
}

.component-desc {
  font-size: 0.875rem;
  color: var(--text-secondary);
  line-height: 1.5;
}

.no-results {
  text-align: center;
  padding: 4rem 2rem;
  color: var(--text-secondary);
}

.no-results h3 {
  font-size: 1.5rem;
  margin-bottom: 0.75rem;
  color: var(--text-primary);
}

.section-header {
  text-align: center;
  margin-bottom: 3rem;
}

.section-header p {
  color: var(--text-secondary);
  font-size: 1.05rem;
  max-width: 600px;
  margin: 0 auto;
}

.footer {
  background-color: var(--bg-secondary);
  border-top: 1px solid var(--border-color);
  padding: 4rem 0 2rem;
}

.footer-content {
  display: grid;
  grid-template-columns: 1fr;
  gap: 3rem;
  margin-bottom: 3rem;
}

@media (min-width: 768px) {
  .footer-content {
    grid-template-columns: 2fr 1fr;
  }
}

.footer-brand p {
  color: var(--text-secondary);
  margin-top: 1rem;
  max-width: 300px;
}

.footer-links-group h4 {
  font-size: 1.125rem;
  margin-bottom: 1.25rem;
}

.footer-links {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.footer-links a {
  color: var(--text-secondary);
  font-size: 0.95rem;
  transition: color var(--transition-fast);
}

.footer-links a:hover {
  color: var(--accent-color);
}

.footer-bottom {
  border-top: 1px solid var(--border-color);
  padding-top: 2rem;
  text-align: center;
  color: var(--text-secondary);
  font-size: 0.875rem;
}

.steps-container {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  margin-top: 3rem;
  max-width: 900px;
  margin-left: auto;
  margin-right: auto;
}

@media (min-width: 768px) {
  .steps-container {
    flex-direction: row;
    align-items: flex-start;
    justify-content: space-between;
  }
}

.step-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  position: relative;
  z-index: 2;
}

.step-icon {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background-color: var(--bg-primary);
  border: 2px solid var(--border-color);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.5rem;
  color: var(--accent-color);
  position: relative;
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.2);
}

.step-number {
  position: absolute;
  top: -10px;
  right: -10px;
  width: 30px;
  height: 30px;
  background-color: var(--accent-color);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 0.9rem;
}

.step-title {
  font-size: 1.25rem;
  margin-bottom: 0.75rem;
}

.step-desc {
  color: var(--text-secondary);
  font-size: 0.95rem;
  max-width: 220px;
}

.step-connector {
  display: none;
}

@media (min-width: 768px) {
  .step-connector {
    display: block;
    flex: 0 0 60px;
    height: 2px;
    background-color: var(--border-color);
    margin-top: 40px;
    position: relative;
    z-index: 1;
  }
}

.cta-card {
  background: linear-gradient(135deg, var(--bg-tertiary) 0%, var(--bg-secondary) 100%);
  padding: 4rem 2rem;
  border-radius: var(--border-radius-lg);
  border: 1px solid var(--border-color);
}

.cta-card h2 {
  font-size: 2rem;
  margin-bottom: 1rem;
}

.cta-card p {
  color: var(--text-secondary);
  font-size: 1.125rem;
  max-width: 600px;
  margin: 0 auto 2rem;
}

@media (max-width: 768px) {
  .nav-links {
    display: none;
  }

  .device-detail-header {
    flex-direction: column;
  }

  .device-detail-info h1 {
    font-size: 1.75rem;
  }

  .hero-title {
    font-size: 2rem;
  }
}


button:focus-visible,
a:focus-visible,
input:focus-visible {
  outline: 2px solid var(--accent-color);
  outline-offset: 3px;
}




/* ===== Troubleshooting Page ===== */

.troubleshoot-page {
  min-height: 100vh;
  padding-top: 5rem;
  background: var(--bg-primary);
}

.troubleshoot-hero {
  padding: 5rem 0 3.5rem;
  text-align: center;
  background:
    radial-gradient(
      circle at top center,
      var(--bg-secondary) 0%,
      var(--bg-primary) 75%
    );
  border-bottom: 1px solid var(--border-color);
}

.troubleshoot-eyebrow {
  display: inline-block;
  margin-bottom: 1rem;
  color: var(--accent-color);
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.14em;
}

.troubleshoot-hero h1 {
  max-width: 800px;
  margin: 0 auto 1rem;
  font-size: clamp(2rem, 5vw, 3.5rem);
  letter-spacing: -1px;
}

.troubleshoot-hero h1 span {
  color: var(--accent-color);
}

.troubleshoot-hero > .container > p {
  max-width: 600px;
  margin: 0 auto;
  color: var(--text-secondary);
  font-size: 1.05rem;
}

.troubleshoot-content {
  padding-top: 3rem;
  padding-bottom: 5rem;
}

.troubleshoot-form {
  max-width: 680px;
  margin: 0 auto;
  padding: 2rem;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius-lg);
  box-shadow: var(--shadow-md);
}

.troubleshoot-field {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  margin-bottom: 1.5rem;
}

.troubleshoot-field label {
  color: var(--text-primary);
  font-weight: 600;
}

.troubleshoot-field select {
  width: 100%;
  padding: 0.9rem 1rem;
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius-md);
  background: var(--bg-secondary);
  color: var(--text-primary);
  font: inherit;
  outline: none;
  transition: border-color var(--transition-fast);
}

.troubleshoot-field select:focus {
  border-color: var(--accent-color);
  box-shadow: 0 0 0 3px var(--accent-glow);
}

.troubleshoot-field select option {
  background: var(--bg-secondary);
  color: var(--text-primary);
}

.troubleshoot-submit {
  width: 100%;
  margin-top: 0.5rem;
}

.troubleshoot-submit:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none;
}

.troubleshoot-results {
  max-width: 800px;
  margin: 2.5rem auto 0;
  padding: 2rem;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius-lg);
  box-shadow: var(--shadow-md);
}

.troubleshoot-result-heading {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid var(--border-color);
}

.troubleshoot-result-heading h2 {
  margin-bottom: 0.4rem;
  font-size: 1.6rem;
}

.troubleshoot-result-heading p:last-child {
  color: var(--text-secondary);
}

.troubleshoot-result-icon {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: var(--bg-tertiary);
  color: var(--accent-color);
  font-size: 1.4rem;
  font-weight: 700;
}

.troubleshoot-steps {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  padding: 1.75rem 0;
  list-style: none;
  counter-reset: none;
}

.troubleshoot-steps li {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
}

.troubleshoot-step-number {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: var(--bg-tertiary);
  border: 1px solid var(--border-color);
  color: var(--accent-color);
  font-weight: 700;
}

.troubleshoot-steps li p {
  padding-top: 0.3rem;
  color: var(--text-secondary);
  line-height: 1.7;
}

.troubleshoot-note {
  padding: 1rem;
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius-md);
  background: var(--bg-secondary);
  color: var(--text-secondary);
  font-size: 0.9rem;
  line-height: 1.7;
}

.troubleshoot-reset {
  margin-top: 1.5rem;
  color: var(--accent-color);
  font-weight: 600;
}

.troubleshoot-reset:hover {
  color: var(--text-primary);
}

@media (max-width: 768px) {
  .troubleshoot-hero {
    padding: 4rem 0 2.5rem;
  }

  .troubleshoot-form,
  .troubleshoot-results {
    padding: 1.25rem;
  }

  .troubleshoot-content {
    padding-top: 2rem;
  }
}

/* component cards are links to the component detail page */
a.component-card {
  color: inherit;
  text-decoration: none;
}

/* ---------- loading, toast, form, news ---------- */
.page-loading { padding: 10rem 1.5rem; text-align: center; color: var(--text-secondary); }

.toast {
  position: fixed; bottom: 2rem; right: 2rem; z-index: 1000;
  padding: 1rem 1.5rem; border-radius: var(--border-radius-md);
  background: var(--bg-secondary); border: 1px solid var(--accent-color);
  color: var(--text-primary); box-shadow: var(--shadow-lg);
}
.toast-error { border-color: #ef4444; }

.suggest-page { max-width: 640px; padding-bottom: 5rem; }
.suggest-intro { color: var(--text-secondary); margin-bottom: 2rem; }
.suggest-form { display: flex; flex-direction: column; gap: 1.25rem; }
.form-group { display: flex; flex-direction: column; gap: 0.4rem; }
.form-group label { font-weight: 500; }
.form-group input, .form-group select, .form-group textarea {
  padding: 0.75rem 1rem; border-radius: var(--border-radius-md);
  border: 1px solid var(--border-color); background: var(--bg-secondary);
  color: var(--text-primary); font: inherit;
}
.form-group [aria-invalid="true"] { border-color: #ef4444; }
.form-error { color: #ef4444; font-size: 0.875rem; }
.form-hint { color: var(--text-secondary); align-self: flex-end; }

.tech-news { padding-top: 0; }
.news-search {
  width: 100%; max-width: 420px; margin: 1rem 0 1.5rem; padding: 0.75rem 1rem;
  border-radius: var(--border-radius-md); border: 1px solid var(--border-color);
  background: var(--bg-secondary); color: var(--text-primary); font: inherit;
}
.news-state { color: var(--text-secondary); padding: 1rem 0; }
.news-error { color: #ef4444; display: flex; align-items: center; gap: 1rem; }
.news-list { list-style: none; padding: 0; display: grid; gap: 0.75rem; }
.news-item {
  display: flex; flex-direction: column; gap: 0.25rem; padding: 1rem 1.25rem;
  background: var(--bg-card); border: 1px solid var(--border-color);
  border-radius: var(--border-radius-md);
}
.news-item a { color: var(--text-primary); font-weight: 600; text-decoration: none; }
.news-item a:hover { color: var(--accent-color); }
.news-meta { color: var(--text-secondary); font-size: 0.85rem; }
.news-pagination { display: flex; align-items: center; justify-content: center; gap: 1.5rem; margin-top: 1.5rem; }
.news-pagination button:disabled { opacity: 0.4; cursor: not-allowed; }

/* ---------- explore: filter chips, sort, placeholder images ---------- */
.explore-toolbar {
  display: flex; flex-wrap: wrap; align-items: center;
  justify-content: space-between; gap: 1rem 1.5rem; margin-bottom: 1rem;
}
.filter-chips { display: flex; flex-wrap: wrap; gap: 0.5rem; }
.filter-chip {
  padding: 0.5rem 1rem; border-radius: 999px; cursor: pointer;
  border: 1px solid var(--border-color); background: var(--bg-card);
  color: var(--text-secondary); font: inherit; font-size: 0.875rem;
  transition: all var(--transition-fast);
}
.filter-chip:hover { color: var(--text-primary); border-color: var(--accent-color); }
.filter-chip.active {
  background: var(--accent-color); border-color: var(--accent-color); color: #fff;
}
.sort-control { display: flex; align-items: center; gap: 0.6rem; color: var(--text-secondary); font-size: 0.9rem; }
.sort-control select {
  padding: 0.5rem 0.9rem; border-radius: var(--border-radius-md);
  border: 1px solid var(--border-color); background: var(--bg-secondary);
  color: var(--text-primary); font: inherit;
}
.results-count { color: var(--text-secondary); font-size: 0.9rem; margin-bottom: 1.5rem; }
.no-results .btn { margin-top: 1rem; }

.device-image-fallback {
  display: flex; align-items: center; justify-content: center;
  background: linear-gradient(135deg, var(--bg-tertiary), var(--bg-secondary));
  color: var(--accent-color);
}
.device-card:hover .device-image-fallback svg { transform: scale(1.08); }
.device-image-fallback svg { transition: transform 0.3s ease; }

/* ---------- cart ---------- */
.cart-btn { position: relative; }
.cart-badge {
  position: absolute; top: -4px; right: -4px; min-width: 18px; height: 18px;
  padding: 0 5px; border-radius: 999px; background: var(--accent-color); color: #fff;
  font-size: 0.7rem; font-weight: 700; display: flex; align-items: center; justify-content: center;
}

.add-to-cart { display: flex; flex-wrap: wrap; align-items: center; gap: 0.75rem 1rem; margin: 1.25rem 0; }
.add-to-cart-price { font-size: 1.6rem; font-weight: 700; color: var(--text-primary); }
.add-to-cart-link { color: var(--accent-color); text-decoration: none; font-size: 0.9rem; }
.add-to-cart-link:hover { text-decoration: underline; }

.cart-page, .cart-empty { padding-bottom: 5rem; }
.cart-empty p { color: var(--text-secondary); margin: 1rem 0 1.5rem; }
.cart-layout { display: grid; grid-template-columns: 1fr 380px; gap: 2rem; align-items: start; }
.cart-items { list-style: none; padding: 0; display: grid; gap: 1rem; }
.cart-item {
  display: grid; grid-template-columns: 56px 1fr auto auto auto; align-items: center; gap: 1rem;
  padding: 1rem 1.25rem; background: var(--bg-card);
  border: 1px solid var(--border-color); border-radius: var(--border-radius-md);
}
.cart-item-icon {
  width: 56px; height: 56px; border-radius: var(--border-radius-md);
  display: flex; align-items: center; justify-content: center;
  background: var(--bg-tertiary); color: var(--accent-color);
}
.cart-item-info { display: flex; flex-direction: column; gap: 0.2rem; min-width: 0; }
.cart-item-name { color: var(--text-primary); font-weight: 600; text-decoration: none; }
.cart-item-name:hover { color: var(--accent-color); }
.cart-item-device, .cart-item-price { color: var(--text-secondary); font-size: 0.85rem; }
.qty-control { display: flex; align-items: center; gap: 0.6rem; }
.qty-control button {
  width: 30px; height: 30px; border-radius: 50%; cursor: pointer;
  border: 1px solid var(--border-color); background: var(--bg-secondary);
  color: var(--text-primary); font-size: 1rem;
}
.qty-control button:disabled { opacity: 0.4; cursor: not-allowed; }
.cart-item-total { font-weight: 700; min-width: 90px; text-align: right; }
.cart-remove {
  background: none; border: none; cursor: pointer; color: #ef4444; font: inherit; font-size: 0.85rem;
}
.cart-remove:hover { text-decoration: underline; }

.cart-summary {
  padding: 1.5rem; background: var(--bg-card); border: 1px solid var(--border-color);
  border-radius: var(--border-radius-md); position: sticky; top: 6rem;
}
.cart-summary h2 { font-size: 1.1rem; margin-bottom: 1rem; }
.cart-summary dl { margin: 0 0 1rem; display: grid; gap: 0.5rem; }
.cart-summary dl div { display: flex; justify-content: space-between; }
.cart-summary dt { color: var(--text-secondary); }
.cart-summary dd { margin: 0; font-weight: 600; }
.cart-total-row { border-top: 1px solid var(--border-color); padding-top: 0.75rem; font-size: 1.1rem; }
.cart-note { color: var(--text-secondary); font-size: 0.85rem; margin-bottom: 1rem; }
.checkout-form { display: flex; flex-direction: column; gap: 1rem; margin-top: 1rem; }

@media (max-width: 900px) {
  .cart-layout { grid-template-columns: 1fr; }
  .cart-summary { position: static; }
}
@media (max-width: 600px) {
  .cart-item { grid-template-columns: 48px 1fr; }
  .cart-item-total, .qty-control, .cart-remove { grid-column: 2; justify-self: start; }
}
