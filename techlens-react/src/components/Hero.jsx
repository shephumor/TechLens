// Hero.jsx
// The large banner section shown on the Home page only.
// Contains the headline, subtitle, and the SearchBar component.

import SearchBar from "./SearchBar";

function Hero({ searchTerm, onSearch, onSearchSubmit }) {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title">
          Understand the <span className="text-accent">Technology</span> Around
          You
        </h1>
        <p className="hero-subtitle">
          Search devices, explore their internal components, and learn exactly
          how they work from the inside out.
        </p>

        {/* SearchBar receives searchTerm, onSearch, and onSearchSubmit as props */}
        <SearchBar
          searchTerm={searchTerm}
          onSearch={onSearch}
          onSearchSubmit={onSearchSubmit}
        />
      </div>
    </section>
  );
}

export default Hero;
