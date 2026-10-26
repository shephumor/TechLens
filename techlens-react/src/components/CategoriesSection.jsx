import { useState } from "react";
import CategoryCard from "./CategoryCard";
import "./CategoriesSection.css";

// Technology category datasets representing technology concepts (not devices)
const TECHNOLOGY_CATEGORIES = [
  {
    id: "processors",
    code: "TECH-01",
    title: "Processors & Chips",
    shortDescription: "The brains behind modern technology.",
    detailedDescription:
      "Integrated semiconductor chips that execute software instructions, calculate logic, and orchestrate all computational tasks inside modern hardware.",
    examples: ["CPU", "GPU", "SoC", "Microcontrollers"],
    iconKey: "processors",
  },
  {
    id: "memory",
    code: "TECH-02",
    title: "Memory & Storage",
    shortDescription: "Where data lives and how quickly it moves.",
    detailedDescription:
      "High-speed volatile architectures and non-volatile solid-state drives engineered for ultra-fast reading, caching, and persistent data retention.",
    examples: ["RAM", "SSD", "Flash Memory", "Cache"],
    iconKey: "memory",
  },
  {
    id: "sensors",
    code: "TECH-03",
    title: "Sensors & Imaging",
    shortDescription: "How devices detect, measure, and capture the world.",
    detailedDescription:
      "Precision analog and digital transducers that capture light, measure orientation, track acceleration, and detect physical environmental changes.",
    examples: ["Image Sensors", "Gyroscopes", "Accelerometers", "Proximity Sensors"],
    iconKey: "sensors",
  },
  {
    id: "connectivity",
    code: "TECH-04",
    title: "Connectivity",
    shortDescription: "How devices communicate with each other.",
    detailedDescription:
      "Radio frequency transceivers and network controllers that transmit and receive high-bandwidth data packets across wired and wireless spectrums.",
    examples: ["Wi-Fi", "Bluetooth", "GPS", "5G"],
    iconKey: "connectivity",
  },
];

function CategoriesSection() {
  // Store the id of the currently selected technology category (or null when none selected)
  const [selectedCategoryId, setSelectedCategoryId] = useState(null);

  // Toggle selection: clicking the active card deselects it; clicking another card selects it
  function handleToggleSelect(categoryId) {
    setSelectedCategoryId((prevId) => (prevId === categoryId ? null : categoryId));
  }

  // Deselect active category
  function handleDeselect() {
    setSelectedCategoryId(null);
  }

  // Find the currently selected category object (if any)
  const activeCategory = TECHNOLOGY_CATEGORIES.find(
    (category) => category.id === selectedCategoryId
  );

  return (
    <section className="tech-categories-section" id="categories">
      <div className="container">
        {/* Section Title and Introduction */}
        <div className="tech-categories-header">
          <span className="tech-categories-eyebrow">DISCOVER THE TECHNOLOGY</span>
          <h2 className="tech-categories-title">Explore by Technology</h2>
          <p className="tech-categories-desc">
            Go beyond the device. Discover the technologies that power the digital
            world, from processors and memory to sensors and wireless connectivity.
          </p>
        </div>

        {/* 2-Column Responsive Card Grid */}
        <div className="tech-categories-grid">
          {TECHNOLOGY_CATEGORIES.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              isSelected={selectedCategoryId === category.id}
              onToggleSelect={handleToggleSelect}
            />
          ))}
        </div>

        {/* Compact Selected Category Information Area */}
        {activeCategory && (
          <div className="tech-selected-panel" aria-live="polite">
            <div className="tech-selected-panel-header">
              <div className="tech-selected-meta">
                <span className="tech-selected-badge">{activeCategory.code}</span>
                <h3 className="tech-selected-heading">{activeCategory.title}</h3>
              </div>
              <button
                type="button"
                className="tech-selected-close-btn"
                onClick={handleDeselect}
                aria-label="Deselect category"
              >
                ✕ Deselect
              </button>
            </div>

            <div className="tech-selected-panel-body">
              <p className="tech-selected-long-desc">
                <strong>{activeCategory.shortDescription}</strong>{" "}
                {activeCategory.detailedDescription}
              </p>

              <div className="tech-selected-examples-row">
                <span className="tech-selected-examples-title">
                  Key Technologies:
                </span>
                {activeCategory.examples.map((example) => (
                  <span key={example} className="tech-selected-pill">
                    {example}
                  </span>
                ))}
                <span className="tech-selected-hint">
                  Click the active card or “Deselect” to close.
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default CategoriesSection;
