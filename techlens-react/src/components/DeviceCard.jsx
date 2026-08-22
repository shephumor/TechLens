// DeviceCard.jsx
// A reusable card component that displays information about one device.
// All six devices (Laptop, Smartphone, Gaming PC, Camera, Smartwatch, Drone)
// use this SAME component — the data comes in through props.

function DeviceCard({ device, onSelectDevice }) {
  // Derive the image filename from the device id (e.g. "gaming-pc" → "device-gaming-pc.jpg")
  const imgSrc = new URL(`../assets/device-${device.id}.jpg`, import.meta.url).href;

  return (
    <div className="device-card">
      {/* Device visual — premium 3D product render */}
      <div className="device-image">
        <img
          src={imgSrc}
          alt={device.name}
          className="device-img"
          loading="lazy"
        />
      </div>

      <div className="device-info">
        {/* Category badge */}
        <p className="device-category">{device.category}</p>

        {/* Device name — comes from props */}
        <h3 className="device-name">{device.name}</h3>

        {/* Short description — comes from props */}
        <p className="device-desc">{device.shortDescription}</p>

        {/* Component count */}
        <p className="device-meta">
          {device.components.length} components inside
        </p>

        {/* Explore button — calls onSelectDevice with this device */}
        <button className="explore-btn" onClick={() => onSelectDevice(device)}>
          Explore Device
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </button>
      </div>
    </div>
  );
}

export default DeviceCard;
