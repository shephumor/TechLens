// Footer.jsx
// The bottom section of the TechLens app.
// Quick Links column has been removed — only Brand and Legal columns remain.

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          {/* Brand column */}
          <div className="footer-brand">
            <h3>
              <span className="brand-text">Tech</span>
              <span className="brand-accent">Lens</span>
            </h3>
            <p>Built as an interactive technology exploration platform.</p>
          </div>

          {/* Legal column */}
          <div className="footer-links-group">
            <h4>Legal</h4>
            <ul className="footer-links">
              <li>
                <a href="#">Privacy Policy</a>
              </li>
              <li>
                <a href="#">Terms of Service</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {currentYear} TechLens Project. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
