import { memo } from "react";
import { DeviceIcon } from "./icons";

// All device photos in /assets, keyed by path. Devices without a photo
// (device-<id>.jpg) fall back to a styled icon placeholder.
const deviceImages = import.meta.glob("../assets/device-*.jpg", {
  eager: true,
  import: "default",
});
function DeviceCard({ device, onSelectDevice }) {
  const imgSrc = deviceImages[`../assets/device-${device.id}.jpg`];

  return (
    <div className="device-card">
      
      <div className={`device-image${imgSrc ? "" : " device-image-fallback"}`}>
        {imgSrc ? (
          <img
            src={imgSrc}
            alt={device.name}
            className="device-img"
            loading="lazy"
          />
        ) : (
          <DeviceIcon iconKey={device.iconKey} size={84} />
        )}
      </div>

      <div className="device-info">
        <p className="device-category">{device.category}</p>

        <h3 className="device-name">{device.name}</h3>

        <p className="device-desc">{device.shortDescription}</p>

        <p className="device-meta">
          {device.components.length} components inside
        </p>

        {/* opens the selected device */}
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

export default memo(DeviceCard);
