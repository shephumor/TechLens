import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import DeviceList from "./components/DeviceList";
import About from "./components/About";
import Footer from "./components/Footer";
import "./App.css";
import devices from "./data";

function App() {
  // State 1: Controls dark/light theme
  const [darkMode, setDarkMode] = useState(true);

  // State 2: Tracks which page is currently shown
  // "home" = landing page, "explore" = device list, "device" = device detail
  const [currentPage, setCurrentPage] = useState("home");

  // State 3: Tracks which device the user has selected
  const [selectedDevice, setSelectedDevice] = useState(null);

  // State 4: Tracks the current search term
  const [searchTerm, setSearchTerm] = useState("");

  // Toggle between dark and light mode
  function handleToggleTheme() {
    setDarkMode(!darkMode);
  }

  // Called when the user types in the search bar (updates text live)
  function handleSearch(term) {
    setSearchTerm(term);
  }

  // Called when the user SUBMITS a search from the Home page.
  // 1. Try exact name match (e.g. "Laptop", "gaming pc")
  // 2. If no exact match, try partial — if only ONE device matches, open it
  // 3. If multiple or zero matches, go to Explore with the filtered list
  function handleSearchSubmit(term) {
    const trimmed = term.trim();
    if (!trimmed) return;

    // Step 1 — exact match (case-insensitive + trimmed)
    let match = devices.find(
      (device) => device.name.toLowerCase() === trimmed.toLowerCase()
    );

    // Step 2 — partial match (only if exactly one device matches)
    if (!match) {
      const partialMatches = devices.filter((device) =>
        device.name.toLowerCase().includes(trimmed.toLowerCase())
      );
      if (partialMatches.length === 1) {
        match = partialMatches[0];
      }
    }

    if (match) {
      // Found a clear match — open device detail directly
      setSelectedDevice(match);
      setCurrentPage("device");
      setSearchTerm("");
    } else {
      // No clear match — go to Explore with filtered results
      setSearchTerm(trimmed);
      setCurrentPage("explore");
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Called when the user clicks a nav link
  function handleNavigate(page) {
    setCurrentPage(page);
    setSelectedDevice(null);
    if (page !== "explore") setSearchTerm("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Called when the user clicks "Explore Device" on a DeviceCard
  function handleSelectDevice(device) {
    setSelectedDevice(device);
    setCurrentPage("device");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Called when the user clicks "Back" from the device detail view
  function handleGoBack() {
    setSelectedDevice(null);
    setCurrentPage("explore");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div data-theme={darkMode ? "dark" : "light"}>
      <Navbar
        darkMode={darkMode}
        onToggleTheme={handleToggleTheme}
        currentPage={currentPage}
        onNavigate={handleNavigate}
      />

      {/* Page routing using conditional rendering */}
      {currentPage === "home" && (
        <>
          <Hero
            searchTerm={searchTerm}
            onSearch={handleSearch}
            onSearchSubmit={handleSearchSubmit}
          />
          <Footer />
        </>
      )}

      {currentPage === "explore" && (
        <>
          <DeviceList
            searchTerm={searchTerm}
            onSelectDevice={handleSelectDevice}
            onSearch={handleSearch}
          />
          <Footer />
        </>
      )}

      {currentPage === "device" && selectedDevice !== null && (
        <>
          <DeviceDetail device={selectedDevice} onGoBack={handleGoBack} />
          <Footer />
        </>
      )}

      {currentPage === "about" && (
        <>
          <About onNavigate={handleNavigate} />
          <Footer />
        </>
      )}
    </div>
  );
}

// ─── DeviceDetail ─────────────────────────────────────────────────────────────
import ComponentCard from "./components/ComponentCard";

function DeviceDetail({ device, onGoBack }) {
  return (
    <div className="device-detail">
      <div className="device-detail-hero">
        <div className="container">
          {/* Back button */}
          <button className="back-btn" onClick={onGoBack}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            Back to Devices
          </button>

          {/* Device header */}
          <div className="device-detail-header">
            <div className="device-detail-icon">
              <DeviceIcon iconKey={device.iconKey} size={52} />
            </div>
            <div className="device-detail-info">
              <p className="device-category">{device.category}</p>
              <h1>{device.name}</h1>
              <p>{device.description}</p>

              {/* Device facts as small badges */}
              <div className="device-facts">
                {Object.entries(device.facts).map(([label, value]) => (
                  <div className="device-fact-item" key={label}>
                    <span>{label}:</span>
                    <span>{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Components section */}
      <div className="components-section">
        <div className="container">
          <h2>Inside the {device.name}</h2>
          <p className="components-subtitle">
            This device has {device.components.length} key components.
          </p>

          <div className="components-grid">
            {device.components.map((component) => (
              <ComponentCard
                key={component.id}
                name={component.name}
                shortDescription={component.shortDescription}
                iconKey={component.iconKey}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── DeviceIcon helper ─────────────────────────────────────────────────────────
export function DeviceIcon({ iconKey, size = 48 }) {
  const s = size;

  if (iconKey === "laptop") {
    return (
      <svg xmlns="http://www.w3.org/2000/svg" width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
        <line x1="2" y1="20" x2="22" y2="20" />
      </svg>
    );
  }
  if (iconKey === "smartphone") {
    return (
      <svg xmlns="http://www.w3.org/2000/svg" width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
        <line x1="12" y1="18" x2="12.01" y2="18" />
      </svg>
    );
  }
  if (iconKey === "gaming-pc") {
    return (
      <svg xmlns="http://www.w3.org/2000/svg" width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
        <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
        <line x1="6" y1="6" x2="6.01" y2="6" />
        <line x1="6" y1="18" x2="6.01" y2="18" />
      </svg>
    );
  }
  if (iconKey === "camera") {
    return (
      <svg xmlns="http://www.w3.org/2000/svg" width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
        <circle cx="12" cy="13" r="4" />
      </svg>
    );
  }
  if (iconKey === "smartwatch") {
    return (
      <svg xmlns="http://www.w3.org/2000/svg" width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="6" y="2" width="12" height="20" rx="4" ry="4" />
        <line x1="12" y1="6" x2="12.01" y2="6" />
        <line x1="12" y1="18" x2="12.01" y2="18" />
      </svg>
    );
  }
  if (iconKey === "drone") {
    return (
      <svg xmlns="http://www.w3.org/2000/svg" width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2v20" />
        <path d="M2 12h20" />
        <path d="M12 2a4 4 0 0 1 4 4" />
        <path d="M12 2a4 4 0 0 0-4 4" />
        <path d="M12 22a4 4 0 0 1-4-4" />
        <path d="M12 22a4 4 0 0 0 4-4" />
        <path d="M2 12a4 4 0 0 1 4-4" />
        <path d="M2 12a4 4 0 0 0 4 4" />
        <path d="M22 12a4 4 0 0 1-4 4" />
        <path d="M22 12a4 4 0 0 0-4-4" />
      </svg>
    );
  }

  // Default icon
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="9" width="6" height="6" />
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12" />
    </svg>
  );
}

export default App;
