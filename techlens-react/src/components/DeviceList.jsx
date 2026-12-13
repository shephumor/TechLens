
import devices from "../data";
import DeviceCard from "./DeviceCard";
import SearchBar from "./SearchBar";
import { useMemo } from "react";

function DeviceList({
  searchTerm,
  onSelectDevice,
  onSearch,
  recentlyViewed,
}) {
  const filteredDevices = useMemo(() => {
    const term = searchTerm.toLowerCase();
    return devices.filter(
      (device) =>
        device.name.toLowerCase().includes(term) ||
        device.category.toLowerCase().includes(term)
    );
  }, [searchTerm]);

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

          <SearchBar
            searchTerm={searchTerm}
            onSearch={onSearch}
          />
        </div>
      </section>

      <section className="popular-devices section">
        <div className="container">
          {searchTerm && (
            <div
              className="section-header"
              style={{ marginBottom: "2rem" }}
            >
              <p>
                {filteredDevices.length > 0
                  ? `Found ${filteredDevices.length} result${
                      filteredDevices.length !== 1 ? "s" : ""
                    } for "${searchTerm}"`
                  : `No devices found for "${searchTerm}"`}
              </p>
            </div>
          )}

          {filteredDevices.length > 0 ? (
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
