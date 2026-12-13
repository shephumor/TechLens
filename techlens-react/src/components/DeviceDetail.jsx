import { useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import devices from "../data";
import ComponentCard from "./ComponentCard";
import { DeviceIcon } from "./icons";
import TechNews from "./TechNews";

function DeviceDetail({ onView }) {
  const { deviceId } = useParams();
  const navigate = useNavigate();
  const device = devices.find((d) => d.id === deviceId);

  // record the visit so it shows up under "Recently Viewed"
  useEffect(() => {
    if (device && onView) onView(device);
  }, [device, onView]);

  if (!device) {
    return (
      <div className="device-detail">
        <div className="container text-center" style={{ padding: "8rem 1.5rem" }}>
          <h1>Device not found</h1>
          <p style={{ margin: "1rem 0 2rem" }}>
            No device with the ID "{deviceId}" exists in TechLens.
          </p>
          <Link to="/explore" className="btn btn-primary">
            Browse devices
          </Link>
        </div>
      </div>
    );
  }

  const onGoBack = () => navigate("/explore");

  return (
    <div className="device-detail">
      <div className="device-detail-hero">
        <div className="container">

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


          <div className="device-detail-header">
            <div className="device-detail-icon">
              <DeviceIcon iconKey={device.iconKey} size={52} />
            </div>
            <div className="device-detail-info">
              <p className="device-category">{device.category}</p>
              <h1>{device.name}</h1>
              <p>{device.description}</p>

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
                deviceId={device.id}
                id={component.id}
                name={component.name}
                shortDescription={component.shortDescription}
                iconKey={component.iconKey}
              />
            ))}
          </div>
        </div>
      </div>
            <TechNews key={device.id} deviceName={device.name} />
    </div>
  );
}

export default DeviceDetail;
