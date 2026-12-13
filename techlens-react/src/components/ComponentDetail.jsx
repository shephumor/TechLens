import { useCart } from "../context/CartContext";
function Navbar({ darkMode, onToggleTheme, currentPage, onNavigate }) {
  const { itemCount } = useCart();

  return (
    <nav className="navbar">
      <div className="nav-container">
        {/* Back to home page */}
        <button
          className="nav-brand"
          onClick={() => onNavigate("home")}
        >
          <span className="brand-text">Tech</span>
          <span className="brand-accent">Lens</span>
        </button>

        <div className="nav-menu">
          <ul className="nav-links">
            <li>
              <a
                href="#"
                className={currentPage === "home" ? "active" : ""}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("home");
                }}
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#"
                className={currentPage === "explore" || currentPage === "device" ? "active" : ""}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("explore");
                }}
              >
                Explore
              </a>
            </li>
            <li>
              <a
                href="#"
                className={currentPage === "categories" ? "active" : ""}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("categories");
                }}
              >
                Categories
              </a>
            </li>
            <li>
              <a href="#" className={currentPage === "troubleshoot" ? "active" : ""}
  onClick={(e) => {
    e.preventDefault();
    onNavigate("troubleshoot");
  }}>Troubleshoot</a>
            </li>
            <li>
  <a
    href="#"
    className={currentPage === "suggest" ? "active" : ""}
    onClick={(e) => {
      e.preventDefault();
      onNavigate("suggest");
    }}
  >
    Suggest
  </a>
</li>
            <li>
              <a
                href="#"
                className={currentPage === "about" ? "active" : ""}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("about");
                }}
              >
                About
              </a>
            </li>
          </ul>

          {/* cart button with item count */}
          <button
            className="theme-toggle cart-btn"
            onClick={() => onNavigate("cart")}
            aria-label={`Cart, ${itemCount} item${itemCount !== 1 ? "s" : ""}`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            {itemCount > 0 && <span className="cart-badge">{itemCount}</span>}
          </button>

          {/* switches between dark and light mode*/}
          <button
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label="Toggle theme"
          >
            {darkMode ? (

              // Sun icon is shown when dark mode is active
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" />
                <line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="1" y1="12" x2="3" y2="12" />
                <line x1="21" y1="12" x2="23" y2="12" />
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
              </svg>
            ) : (

              // moon icon is shown when light mode is active
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
