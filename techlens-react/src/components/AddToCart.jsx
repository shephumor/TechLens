const svgProps = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

const componentIcons = {
  "chip": (
    <><rect x="4" y="4" width="16" height="16" rx="2" /><rect x="9" y="9" width="6" height="6" /><line x1="9" y1="1" x2="9" y2="4" /><line x1="15" y1="1" x2="15" y2="4" /><line x1="9" y1="20" x2="9" y2="23" /><line x1="15" y1="20" x2="15" y2="23" /><line x1="20" y1="9" x2="23" y2="9" /><line x1="20" y1="14" x2="23" y2="14" /><line x1="1" y1="9" x2="4" y2="9" /><line x1="1" y1="14" x2="4" y2="14" /></>
  ),
  "memory": (
    <><rect x="2" y="6" width="20" height="12" rx="1" /><line x1="6" y1="10" x2="6" y2="14" /><line x1="10" y1="10" x2="10" y2="14" /><line x1="14" y1="10" x2="14" y2="14" /><line x1="18" y1="10" x2="18" y2="14" /></>
  ),
  "storage": (
    <><ellipse cx="12" cy="5" rx="9" ry="3" /><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" /><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" /></>
  ),
  "battery": (
    <><rect x="1" y="6" width="18" height="12" rx="2" /><line x1="23" y1="13" x2="23" y2="11" /></>
  ),
  "display": (
    <><rect x="2" y="3" width="20" height="14" rx="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" /></>
  ),
  "fan": (
    <><path d="M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" /><path d="M12 9c-1.5-3.5 1-7 3.5-5.5 2.5 1.5 1.5 5 1 6.5" /><path d="M15 12c3.5 1.5 5.5 4.5 4 7-1.5 2.5-5 1-6.5.5" /><path d="M9 15c1.5 3.5-1 7-3.5 5.5-2.5-1.5-1.5-5-1-6.5" /><path d="M9 12c-3.5-1.5-5.5-4.5-4-7 1.5-2.5 5-1 6.5-.5" /></>
  ),
  "board": (
    <><rect x="2" y="2" width="20" height="20" rx="1" /><line x1="7" y1="2" x2="7" y2="22" /><line x1="17" y1="2" x2="17" y2="22" /><line x1="2" y1="12" x2="22" y2="12" /><line x1="2" y1="7" x2="7" y2="7" /><line x1="2" y1="17" x2="7" y2="17" /><line x1="17" y1="17" x2="22" y2="17" /><line x1="17" y1="7" x2="22" y2="7" /></>
  ),
  "wireless": (
    <><path d="M5 12.55a11 11 0 0 1 14.08 0" /><path d="M1.42 9a16 16 0 0 1 21.16 0" /><path d="M8.53 16.11a6 6 0 0 1 6.95 0" /><circle cx="12" cy="20" r="1" /></>
  ),
  "camera": (
    <><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" /><circle cx="12" cy="13" r="4" /></>
  ),
  "sensor": (
    <><path d="M2 12h2" /><path d="M20 12h2" /><path d="M12 2v2" /><path d="M12 20v2" /><circle cx="12" cy="12" r="4" /><path d="M4.93 4.93l1.41 1.41" /><path d="M17.66 17.66l1.41 1.41" /><path d="M4.93 19.07l1.41-1.41" /><path d="M17.66 6.34l1.41-1.41" /></>
  ),
  "location": (
    <><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></>
  ),
  "power": (
    <><path d="M18.36 6.64a9 9 0 1 1-12.73 0" /><line x1="12" y1="2" x2="12" y2="12" /></>
  ),
  "light": (
    <><circle cx="12" cy="12" r="5" /><line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" /><line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" /><line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" /></>
  ),
  "motor": (
    <><circle cx="12" cy="12" r="3" /><path d="M12 2v4" /><path d="M12 18v4" /><path d="M4.93 4.93l2.83 2.83" /><path d="M16.24 16.24l2.83 2.83" /><path d="M2 12h4" /><path d="M18 12h4" /><path d="M4.93 19.07l2.83-2.83" /><path d="M16.24 7.76l2.83-2.83" /></>
  ),
  "keyboard": (
    <><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M6 8h.01" /><path d="M10 8h.01" /><path d="M14 8h.01" /><path d="M18 8h.01" /><path d="M8 12h.01" /><path d="M12 12h.01" /><path d="M16 12h.01" /><path d="M7 16h10" /></>
  ),
  "audio": (
    <><path d="M9 18V5l12-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="16" r="3" /></>
  ),
};

const deviceIcons = {
  "tablet": (
    <>
      <rect x="4" y="2" width="16" height="20" rx="2" />
      <line x1="11" y1="18" x2="13" y2="18" />
    </>
  ),
  "smart-tv": (
    <>
      <rect x="2" y="4" width="20" height="13" rx="2" />
      <line x1="8" y1="21" x2="16" y2="21" />
      <line x1="12" y1="17" x2="12" y2="21" />
    </>
  ),
  "earbuds": (
    <>
      <circle cx="8" cy="8" r="3.5" />
      <path d="M8 11.5V20" />
      <circle cx="16" cy="8" r="3.5" />
      <path d="M16 11.5V20" />
    </>
  ),
  "router": (
    <>
      <rect x="3" y="14" width="18" height="6" rx="2" />
      <line x1="7" y1="17" x2="7.01" y2="17" />
      <line x1="11" y1="17" x2="11.01" y2="17" />
      <path d="M8.5 11a5 5 0 0 1 7 0" />
      <path d="M5.5 8a9 9 0 0 1 13 0" />
    </>
  ),
  "game-console": (
    <>
      <rect x="2" y="7" width="20" height="11" rx="5" />
      <line x1="7" y1="10.5" x2="7" y2="14.5" />
      <line x1="5" y1="12.5" x2="9" y2="12.5" />
      <line x1="16" y1="11" x2="16.01" y2="11" />
      <line x1="18" y1="14" x2="18.01" y2="14" />
    </>
  ),
  "smart-speaker": (
    <>
      <rect x="6" y="2" width="12" height="20" rx="4" />
      <circle cx="12" cy="14" r="3" />
      <line x1="12" y1="6" x2="12.01" y2="6" />
    </>
  ),
  "vr-headset": (
    <>
      <rect x="2" y="7" width="20" height="10" rx="3" />
      <path d="M9 17c.5-1.5 1.5-2 3-2s2.5.5 3 2" />
    </>
  ),
  "smart-doorbell": (
    <>
      <rect x="7" y="2" width="10" height="20" rx="3" />
      <circle cx="12" cy="8" r="2" />
      <circle cx="12" cy="16" r="1.5" />
    </>
  ),
  "robot-vacuum": (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3v3" />
    </>
  ),
  "e-reader": (
    <>
      <rect x="5" y="2" width="14" height="20" rx="2" />
      <line x1="8" y1="7" x2="16" y2="7" />
      <line x1="8" y1="11" x2="16" y2="11" />
      <line x1="8" y1="15" x2="13" y2="15" />
    </>
  ),
  "laptop": (
    <><rect x="2" y="3" width="20" height="14" rx="2" /><line x1="2" y1="20" x2="22" y2="20" /></>
  ),
  "smartphone": (
    <><rect x="5" y="2" width="14" height="20" rx="2" /><line x1="12" y1="18" x2="12.01" y2="18" /></>
  ),
  "gaming-pc": (
    <><rect x="2" y="2" width="20" height="8" rx="2" /><rect x="2" y="14" width="20" height="8" rx="2" /><line x1="6" y1="6" x2="6.01" y2="6" /><line x1="6" y1="18" x2="6.01" y2="18" /></>
  ),
  "camera": (
    <><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" /><circle cx="12" cy="13" r="4" /></>
  ),
  "smartwatch": (
    <><rect x="6" y="2" width="12" height="20" rx="4" /><line x1="12" y1="6" x2="12.01" y2="6" /><line x1="12" y1="18" x2="12.01" y2="18" /></>
  ),
  "drone": (
    <><path d="M12 2v20" /><path d="M2 12h20" /><path d="M12 2a4 4 0 0 1 4 4" /><path d="M12 2a4 4 0 0 0-4 4" /><path d="M12 22a4 4 0 0 1-4-4" /><path d="M12 22a4 4 0 0 0 4-4" /><path d="M2 12a4 4 0 0 1 4-4" /><path d="M2 12a4 4 0 0 0 4 4" /><path d="M22 12a4 4 0 0 1-4 4" /><path d="M22 12a4 4 0 0 0-4-4" /></>
  ),
};

// Icon for a device (laptop, smartphone, ...). Falls back to the laptop icon.
export function DeviceIcon({ iconKey, size = 48 }) {
  return (
    <svg {...svgProps} width={size} height={size}>
      {deviceIcons[iconKey] || deviceIcons.laptop}
    </svg>
  );
}

// Icon for a component (chip, memory, ...). Falls back to the sensor icon.
export function ComponentIcon({ iconKey, size = 24 }) {
  return (
    <svg {...svgProps} width={size} height={size}>
      {componentIcons[iconKey] || componentIcons.sensor}
    </svg>
  );
}
