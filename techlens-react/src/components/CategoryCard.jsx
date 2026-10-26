// Reusable card component for a single technology category
// Props:
// - category: Object containing id, code, title, shortDescription, examples, iconKey
// - isSelected: Boolean indicating whether this card is currently selected
// - onToggleSelect: Function called when the card is clicked

function CategoryCard({ category, isSelected, onToggleSelect }) {
  const { id, code, title, shortDescription, examples, iconKey } = category;

  function handleClick() {
    onToggleSelect(id);
  }

  function handleKeyDown(event) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onToggleSelect(id);
    }
  }

  return (
    <div
      className={`tech-category-card ${isSelected ? "selected" : ""}`}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-pressed={isSelected}
      aria-label={`${title} - ${isSelected ? "Selected" : "Click to select"}`}
    >
      <div className="tech-card-header">
        <span className="tech-card-code">{code}</span>
        <span className={`tech-card-status ${isSelected ? "active" : ""}`}>
          <span className="status-dot"></span>
          {isSelected ? "Active" : "Inspect"}
        </span>
      </div>

      <div className="tech-card-body">
        <div className="tech-card-icon-wrapper">
          <TechnicalVisual iconKey={iconKey} />
        </div>

        <div className="tech-card-text">
          <h3 className="tech-card-title">{title}</h3>
          <p className="tech-card-desc">{shortDescription}</p>
        </div>
      </div>

      <div className="tech-card-footer">
        <span className="tech-card-examples-label">Examples:</span>
        <div className="tech-card-tags">
          {examples.map((example) => (
            <span key={example} className="tech-card-tag">
              {example}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

// Custom technical SVG visuals tailored for each technology category concept
function TechnicalVisual({ iconKey }) {
  if (iconKey === "processors") {
    // Silicon processor die with integrated circuit traces and bus contact pins
    return (
      <svg
        className="tech-visual-svg"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Outer chip package */}
        <rect
          x="10"
          y="10"
          width="28"
          height="28"
          rx="4"
          className="tech-svg-package"
        />
        {/* Silicon die / core */}
        <rect
          x="17"
          y="17"
          width="14"
          height="14"
          rx="2"
          className="tech-svg-core"
        />
        {/* Core internal division / multi-core markings */}
        <line x1="24" y1="17" x2="24" y2="31" className="tech-svg-trace" />
        <line x1="17" y1="24" x2="31" y2="24" className="tech-svg-trace" />
        {/* North pins */}
        <line x1="16" y1="4" x2="16" y2="10" className="tech-svg-pin" />
        <line x1="24" y1="4" x2="24" y2="10" className="tech-svg-pin" />
        <line x1="32" y1="4" x2="32" y2="10" className="tech-svg-pin" />
        {/* South pins */}
        <line x1="16" y1="38" x2="16" y2="44" className="tech-svg-pin" />
        <line x1="24" y1="38" x2="24" y2="44" className="tech-svg-pin" />
        <line x1="32" y1="38" x2="32" y2="44" className="tech-svg-pin" />
        {/* West pins */}
        <line x1="4" y1="16" x2="10" y2="16" className="tech-svg-pin" />
        <line x1="4" y1="24" x2="10" y2="24" className="tech-svg-pin" />
        <line x1="4" y1="32" x2="10" y2="32" className="tech-svg-pin" />
        {/* East pins */}
        <line x1="38" y1="16" x2="44" y2="16" className="tech-svg-pin" />
        <line x1="38" y1="24" x2="44" y2="24" className="tech-svg-pin" />
        <line x1="38" y1="32" x2="44" y2="32" className="tech-svg-pin" />
        {/* Circuit nodes */}
        <circle cx="21" cy="21" r="1.5" className="tech-svg-node" />
        <circle cx="27" cy="27" r="1.5" className="tech-svg-node" />
      </svg>
    );
  }

  if (iconKey === "memory") {
    // Memory module (DIMM / NAND storage) with memory banks and edge contact bus
    return (
      <svg
        className="tech-visual-svg"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Memory PCB substrate */}
        <rect
          x="5"
          y="13"
          width="38"
          height="22"
          rx="3"
          className="tech-svg-package"
        />
        {/* Memory IC chips along the module */}
        <rect
          x="9"
          y="17"
          width="6"
          height="9"
          rx="1"
          className="tech-svg-core"
        />
        <rect
          x="18"
          y="17"
          width="6"
          height="9"
          rx="1"
          className="tech-svg-core"
        />
        <rect
          x="27"
          y="17"
          width="6"
          height="9"
          rx="1"
          className="tech-svg-core"
        />
        <rect
          x="35"
          y="17"
          width="5"
          height="9"
          rx="1"
          className="tech-svg-core"
        />
        {/* Bottom edge connectors (golden finger pins) */}
        <line x1="9" y1="32" x2="9" y2="35" className="tech-svg-pin" />
        <line x1="13" y1="32" x2="13" y2="35" className="tech-svg-pin" />
        <line x1="17" y1="32" x2="17" y2="35" className="tech-svg-pin" />
        {/* Key notch in the module */}
        <line x1="21" y1="33" x2="25" y2="33" className="tech-svg-trace" />
        <line x1="27" y1="32" x2="27" y2="35" className="tech-svg-pin" />
        <line x1="31" y1="32" x2="31" y2="35" className="tech-svg-pin" />
        <line x1="35" y1="32" x2="35" y2="35" className="tech-svg-pin" />
        <line x1="39" y1="32" x2="39" y2="35" className="tech-svg-pin" />
        {/* Top alignment notch */}
        <path d="M22 13 L24 15 L26 13" className="tech-svg-trace" />
      </svg>
    );
  }

  if (iconKey === "sensors") {
    // Optical sensor matrix / sensor circuit with measurement reticle and pixel grid
    return (
      <svg
        className="tech-visual-svg"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Sensor housing border */}
        <rect
          x="8"
          y="8"
          width="32"
          height="32"
          rx="4"
          className="tech-svg-package"
        />
        {/* Photodiode / sensor active area */}
        <circle cx="24" cy="24" r="10" className="tech-svg-core" />
        {/* Inner optical focal zone */}
        <circle cx="24" cy="24" r="4.5" className="tech-svg-package" />
        {/* Crosshair / measurement grid lines */}
        <line x1="24" y1="10" x2="24" y2="15" className="tech-svg-pin" />
        <line x1="24" y1="33" x2="24" y2="38" className="tech-svg-pin" />
        <line x1="10" y1="24" x2="15" y2="24" className="tech-svg-pin" />
        <line x1="33" y1="24" x2="38" y2="24" className="tech-svg-pin" />
        {/* Sensor corner calibration markers */}
        <circle cx="12" cy="12" r="1" className="tech-svg-node" />
        <circle cx="36" cy="12" r="1" className="tech-svg-node" />
        <circle cx="12" cy="36" r="1" className="tech-svg-node" />
        <circle cx="36" cy="36" r="1" className="tech-svg-node" />
      </svg>
    );
  }

  // connectivity
  // Wireless RF transceiver chip with radiated electromagnetic signal waves
  return (
    <svg
      className="tech-visual-svg"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Central RF module / baseband controller */}
      <rect
        x="18"
        y="22"
        width="12"
        height="12"
        rx="2"
        className="tech-svg-package"
      />
      <circle cx="24" cy="28" r="2.5" className="tech-svg-core" />
      {/* Downward board traces */}
      <line x1="21" y1="34" x2="21" y2="40" className="tech-svg-pin" />
      <line x1="24" y1="34" x2="24" y2="42" className="tech-svg-pin" />
      <line x1="27" y1="34" x2="27" y2="40" className="tech-svg-pin" />
      {/* Upward antenna transmission waves */}
      <path
        d="M17 17 A10 10 0 0 1 31 17"
        className="tech-svg-trace"
        strokeLinecap="round"
      />
      <path
        d="M12 12 A17 17 0 0 1 36 12"
        className="tech-svg-trace"
        strokeLinecap="round"
      />
      <path
        d="M7 7 A24 24 0 0 1 41 7"
        className="tech-svg-pin"
        strokeLinecap="round"
      />
      {/* Signal pulse dot */}
      <circle cx="24" cy="20" r="1" className="tech-svg-node" />
    </svg>
  );
}

export default CategoryCard;
