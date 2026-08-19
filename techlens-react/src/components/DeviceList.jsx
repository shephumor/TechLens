// DeviceList.jsx
// Shown on the Explore page only (not on the Home page).
// Imports all device data, filters with .filter(), renders with .map() → DeviceCard.

import devices from "../data";
import DeviceCard from "./DeviceCard";
import SearchBar from "./SearchBar";

function DeviceList({ searchTerm, onSelectDevice, onSearch }) {
  // Filter devices based on searchTerm — case-insensitive match on name or category
  const filteredDevices = devices.filter((device) => {
    const term = searchTerm.toLowerCase();
    return (
      device.name.toLowerCase().includes(term) ||
      device.category.toLowerCase().includes(term)
    );
  });

  return (
    <div style={{ paddingTop: "5rem" }}>
      {/* Explore page hero banner */}
      <section
        className="hero"
        style={{ minHeight: "30vh", padding: "6rem 1.5rem 3rem" }}
      >
        <div className="hero-content">
          <h1 className="hero-title">
            Explore <span className="text-accent">Popular</span> Devices
          </h1>
          <p className="hero-subtitle">
            Pick a device to peel back its layers and understand every component
            inside.
          </p>

          {/* Search bar on the Explore page — filters the device grid in real time */}
          <SearchBar searchTerm={searchTerm} onSearch={onSearch} />
        </div>
      </section>

      {/* Device grid section */}
      <section className="popular-devices section">
        <div className="container">
          {/* Dynamic heading based on whether a search term is active */}
          {searchTerm && (
            <div className="section-header" style={{ marginBottom: "2rem" }}>
              <p>
                {filteredDevices.length > 0
                  ? `Found ${filteredDevices.length} result${filteredDevices.length !== 1 ? "s" : ""} for "${searchTerm}"`
                  : `No devices found for "${searchTerm}"`}
              </p>
            </div>
          )}

          {/* Conditional rendering: results grid OR no-results message */}
          {filteredDevices.length > 0 ? (
            // .map() renders one DeviceCard per filtered device
            <div className="device-grid">
              {filteredDevices.map((device) => (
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
                Try searching for Laptop, Smartphone, Camera, Drone, or
                Smartwatch.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default DeviceList;
