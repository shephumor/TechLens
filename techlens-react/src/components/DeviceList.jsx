import { useMemo, useState } from "react";
import devices from "../data";
import DeviceCard from "./DeviceCard";
import SearchBar from "./SearchBar";

// Category filter chips are built from the data, so new categories appear automatically
const CATEGORIES = ["All", ...new Set(devices.map((device) => device.category))];

const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "name-asc", label: "Name (A–Z)" },
  { value: "name-desc", label: "Name (Z–A)" },
  { value: "components-desc", label: "Most components" },
];

const SORTERS = {
  featured: () => 0, // keep the order from data.js
  "name-asc": (a, b) => a.name.localeCompare(b.name),
  "name-desc": (a, b) => b.name.localeCompare(a.name),
  "components-desc": (a, b) => b.components.length - a.components.length,
};

function DeviceList({
  searchTerm,
  onSelectDevice,
  onSearch,
  recentlyViewed,
}) {
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("featured");

  // search + category filter, then sort (recalculated only when an input changes)
  const visibleDevices = useMemo(() => {
    const term = searchTerm.toLowerCase();
    return devices
      .filter(
        (device) =>
          (category === "All" || device.category === category) &&
          (device.name.toLowerCase().includes(term) ||
            device.category.toLowerCase().includes(term))
      )
      .sort(SORTERS[sortBy]);
  }, [searchTerm, category, sortBy]);

  const filtersActive = searchTerm || category !== "All";

  function handleClearFilters() {
    setCategory("All");
    setSortBy("featured");
    onSearch("");
  }

  return (
    <div style={{ paddingTop: "5rem" }}>
      <section
        className="hero"
        style={{ minHeight: "30vh", padding: "6rem 1.5rem 3rem" }}
      >
        <div className="hero-content">
          <h1 className="hero-title">
            Explore <span className="text-accent">Popular</span> Devices
          </h1>

          <p className="hero-subtitle">
            Pick a device to peel back its layers and understand every
            component inside.
          </p>

          <SearchBar searchTerm={searchTerm} onSearch={onSearch} />
        </div>
      </section>

      <section className="popular-devices section">
        <div className="container">
          <div className="explore-toolbar">
            <div className="filter-chips" role="group" aria-label="Filter by category">
              {CATEGORIES.map((name) => (
                <button
                  key={name}
                  type="button"
                  className={`filter-chip${category === name ? " active" : ""}`}
                  aria-pressed={category === name}
                  onClick={() => setCategory(name)}
                >
                  {name}
                </button>
              ))}
            </div>

            <label className="sort-control">
              <span>Sort by</span>
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                {SORT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <p className="results-count" role="status">
            Showing {visibleDevices.length} of {devices.length} devices
            {searchTerm ? ` for "${searchTerm}"` : ""}
          </p>

          {visibleDevices.length > 0 ? (
            <div className="device-grid">
              {visibleDevices.map((device) => (
                <DeviceCard
                  key={device.id}
                  device={device}
                  onSelectDevice={onSelectDevice}
                />
              ))}
            </div>
          ) : (
            <div className="no-results">
              <h3>No devices found</h3>
              <p>
                Nothing matches your search and filters. Try a different word,
                such as Laptop, Tablet, Router or Drone.
              </p>
              {filtersActive && (
                <button className="btn btn-outline" onClick={handleClearFilters}>
                  Clear filters
                </button>
              )}
            </div>
          )}

          {recentlyViewed?.length > 0 && (
            <div style={{ marginTop: "3rem" }}>
              <div className="section-header">
                <h2>Recently Viewed Devices</h2>
                <p>Pick up where you left off.</p>
              </div>

              <div className="device-grid">
                {recentlyViewed.map((device) => (
                  <DeviceCard
                    key={`recent-${device.id}`}
                    device={device}
                    onSelectDevice={onSelectDevice}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default DeviceList;
