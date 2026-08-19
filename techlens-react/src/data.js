/**
 * TechLens - Device Dataset (data.js)
 * Eval 2: React version
 *
 * Exported as an ES module so components can import it directly.
 * Each device has: id, name, category, shortDescription, iconKey, facts, components[]
 * Each component has: id, name, shortDescription, iconKey
 */

const devices = [

  // =========================================================
  // 1. LAPTOP
  // =========================================================
  {
    id: "laptop",
    name: "Laptop",
    category: "Computers",
    shortDescription: "Portable computer for work, study, and entertainment.",
    description:
      "A laptop is a portable personal computer that integrates a display, keyboard, touchpad, battery, and all processing components into a single compact unit. Designed for mobility, it lets you work, browse, create, and communicate from virtually anywhere.",
    iconKey: "laptop",
    facts: {
      Category: "Computers",
      "Typical Use": "Work, Study & Entertainment",
      Components: "10",
      Complexity: "High",
    },
    components: [
      {
        id: "cpu",
        name: "Processor (CPU)",
        shortDescription:
          "The brain of the laptop — executes all instructions and calculations.",
        iconKey: "chip",
      },
      {
        id: "gpu",
        name: "Graphics Card (GPU)",
        shortDescription:
          "Renders images, video, and handles graphical workloads.",
        iconKey: "display",
      },
      {
        id: "ram",
        name: "RAM (Memory)",
        shortDescription:
          "Temporarily stores data the CPU is actively working with.",
        iconKey: "memory",
      },
      {
        id: "storage",
        name: "SSD / HDD (Storage)",
        shortDescription:
          "Permanently stores the operating system, apps, and files.",
        iconKey: "storage",
      },
      {
        id: "battery",
        name: "Battery",
        shortDescription:
          "Supplies electrical power so the laptop works without a cable.",
        iconKey: "battery",
      },
      {
        id: "display",
        name: "Display Panel",
        shortDescription: "The screen that renders visuals for the user.",
        iconKey: "display",
      },
      {
        id: "cooling",
        name: "Cooling Fan",
        shortDescription:
          "Removes heat from the CPU and GPU to prevent overheating.",
        iconKey: "fan",
      },
      {
        id: "motherboard",
        name: "Motherboard",
        shortDescription:
          "The main circuit board connecting all components together.",
        iconKey: "board",
      },
      {
        id: "wifi",
        name: "Wi-Fi & Bluetooth Module",
        shortDescription:
          "Enables wireless internet and short-range device connectivity.",
        iconKey: "wireless",
      },
      {
        id: "input",
        name: "Keyboard & Touchpad",
        shortDescription:
          "Primary input devices for typing and cursor control.",
        iconKey: "keyboard",
      },
    ],
  },

  // =========================================================
  // 2. SMARTPHONE
  // =========================================================
  {
    id: "smartphone",
    name: "Smartphone",
    category: "Mobile Devices",
    shortDescription: "Pocket-sized communication and computing powerhouse.",
    description:
      "A smartphone is a handheld device that combines a mobile phone with an advanced computing system. Modern smartphones feature touchscreens, high-resolution cameras, GPS, wireless connectivity, and are capable of running complex applications.",
    iconKey: "smartphone",
    facts: {
      Category: "Mobile Devices",
      "Typical Use": "Communication & Computing",
      Components: "10",
      Complexity: "Very High",
    },
    components: [
      {
        id: "soc",
        name: "System-on-Chip (SoC)",
        shortDescription:
          "Integrates CPU, GPU, and modem into a single chip — the phone's core engine.",
        iconKey: "chip",
      },
      {
        id: "ram",
        name: "RAM (Memory)",
        shortDescription:
          "Stores apps and data currently in use for fast multitasking.",
        iconKey: "memory",
      },
      {
        id: "storage",
        name: "Internal Storage (Flash)",
        shortDescription:
          "Stores photos, apps, and the operating system permanently.",
        iconKey: "storage",
      },
      {
        id: "battery",
        name: "Battery",
        shortDescription:
          "Lithium-ion cell that powers all smartphone functions.",
        iconKey: "battery",
      },
      {
        id: "display",
        name: "Touchscreen Display",
        shortDescription:
          "OLED or LCD screen that displays content and accepts touch input.",
        iconKey: "display",
      },
      {
        id: "camera",
        name: "Front & Rear Cameras",
        shortDescription:
          "Image sensors for photography, video, and video calling.",
        iconKey: "camera",
      },
      {
        id: "modem",
        name: "Cellular Modem",
        shortDescription:
          "Connects the phone to mobile networks (4G/5G) for calls and data.",
        iconKey: "wireless",
      },
      {
        id: "wifi",
        name: "Wi-Fi & Bluetooth Module",
        shortDescription:
          "Enables wireless internet and short-range connections.",
        iconKey: "wireless",
      },
      {
        id: "gps",
        name: "GPS Receiver",
        shortDescription:
          "Determines precise location using satellite signals.",
        iconKey: "location",
      },
      {
        id: "biometrics",
        name: "Fingerprint / Face ID Sensor",
        shortDescription: "Biometric sensors for secure, fast authentication.",
        iconKey: "sensor",
      },
    ],
  },

  // =========================================================
  // 3. GAMING PC
  // =========================================================
  {
    id: "gaming-pc",
    name: "Gaming PC",
    category: "Computers",
    shortDescription:
      "High-performance desktop built for demanding games and applications.",
    description:
      "A Gaming PC is a desktop computer specifically configured with powerful hardware to handle graphically intensive games and creative workloads. Unlike a laptop, components are individually upgradeable inside a large chassis.",
    iconKey: "gaming-pc",
    facts: {
      Category: "Computers",
      "Typical Use": "Gaming & Creative Work",
      Components: "10",
      Complexity: "Very High",
    },
    components: [
      {
        id: "cpu",
        name: "Processor (CPU)",
        shortDescription:
          "High-core-count chip that handles game logic and background tasks.",
        iconKey: "chip",
      },
      {
        id: "gpu",
        name: "Dedicated Graphics Card (GPU)",
        shortDescription:
          "Renders game graphics at high resolutions and frame rates.",
        iconKey: "display",
      },
      {
        id: "ram",
        name: "RAM (DDR5 Memory)",
        shortDescription:
          "High-speed memory for handling large game assets and multitasking.",
        iconKey: "memory",
      },
      {
        id: "storage",
        name: "NVMe SSD Storage",
        shortDescription:
          "Ultra-fast solid-state drive that reduces game load times.",
        iconKey: "storage",
      },
      {
        id: "psu",
        name: "Power Supply Unit (PSU)",
        shortDescription:
          "Converts AC power to the DC voltages all components need.",
        iconKey: "power",
      },
      {
        id: "motherboard",
        name: "Motherboard",
        shortDescription:
          "The central hub that connects and communicates with every component.",
        iconKey: "board",
      },
      {
        id: "cooler",
        name: "CPU Cooler",
        shortDescription:
          "Air or liquid cooling system that keeps the CPU from overheating.",
        iconKey: "fan",
      },
      {
        id: "casefans",
        name: "Case / Chassis Fans",
        shortDescription:
          "Move airflow through the case to cool all internal components.",
        iconKey: "fan",
      },
      {
        id: "rgb",
        name: "RGB Lighting Controller",
        shortDescription:
          "Controls addressable LED lighting on fans, cases, and peripherals.",
        iconKey: "sensor",
      },
      {
        id: "output",
        name: "Monitor & Peripherals",
        shortDescription:
          "Display, keyboard, and mouse that the user interacts with.",
        iconKey: "display",
      },
    ],
  },

  // =========================================================
  // 4. CAMERA
  // =========================================================
  {
    id: "camera",
    name: "Camera",
    category: "Imaging",
    shortDescription: "Digital photography and video recording device.",
    description:
      "A digital camera uses an electronic image sensor to capture still photographs and video. From compact point-and-shoots to professional mirrorless systems, cameras convert light into digital data that can be stored, shared, and edited.",
    iconKey: "camera",
    facts: {
      Category: "Imaging",
      "Typical Use": "Photography & Video",
      Components: "8",
      Complexity: "High",
    },
    components: [
      {
        id: "sensor",
        name: "Image Sensor (CMOS/CCD)",
        shortDescription:
          "Converts incoming light into electrical signals to form an image.",
        iconKey: "sensor",
      },
      {
        id: "lens",
        name: "Lens System",
        shortDescription:
          "Focuses light onto the image sensor with precision optics.",
        iconKey: "camera",
      },
      {
        id: "processor",
        name: "Image Processor (DIGIC/EXPEED)",
        shortDescription:
          "Processes raw sensor data into a final photo or video file.",
        iconKey: "chip",
      },
      {
        id: "shutter",
        name: "Mechanical Shutter",
        shortDescription:
          "Controls the duration of light exposure onto the sensor.",
        iconKey: "sensor",
      },
      {
        id: "viewfinder",
        name: "Electronic Viewfinder (EVF)",
        shortDescription:
          "Miniature display that shows a live preview of the scene.",
        iconKey: "display",
      },
      {
        id: "battery",
        name: "Battery Pack",
        shortDescription:
          "Rechargeable lithium battery that powers all camera systems.",
        iconKey: "battery",
      },
      {
        id: "storage",
        name: "Memory Card Slot",
        shortDescription:
          "Reads and writes photos and video to SD or CFexpress cards.",
        iconKey: "storage",
      },
      {
        id: "stabilisation",
        name: "Image Stabilisation (IBIS)",
        shortDescription:
          "Compensates for camera shake to produce sharper images.",
        iconKey: "sensor",
      },
    ],
  },

  // =========================================================
  // 5. SMARTWATCH
  // =========================================================
  {
    id: "smartwatch",
    name: "Smartwatch",
    category: "Wearables",
    shortDescription: "Wearable fitness and notification hub on your wrist.",
    description:
      "A smartwatch is a wearable computing device worn on the wrist. It displays notifications from a paired smartphone, tracks health metrics like heart rate and steps, and can run lightweight apps — all in an extremely compact form factor.",
    iconKey: "smartwatch",
    facts: {
      Category: "Wearables",
      "Typical Use": "Fitness & Notifications",
      Components: "8",
      Complexity: "Medium",
    },
    components: [
      {
        id: "soc",
        name: "Wearable SoC",
        shortDescription:
          "Ultra-low-power chip that runs the watch OS and all apps.",
        iconKey: "chip",
      },
      {
        id: "display",
        name: "AMOLED Display",
        shortDescription:
          "Always-on touchscreen showing time, data, and notifications.",
        iconKey: "display",
      },
      {
        id: "heart-rate",
        name: "Heart Rate Sensor",
        shortDescription:
          "Uses optical LEDs to measure heart rate continuously.",
        iconKey: "sensor",
      },
      {
        id: "accelerometer",
        name: "Accelerometer & Gyroscope",
        shortDescription:
          "Tracks movement, steps, sleep, and activity orientation.",
        iconKey: "sensor",
      },
      {
        id: "battery",
        name: "Battery",
        shortDescription:
          "Small but efficient cell providing 1–7 days of runtime.",
        iconKey: "battery",
      },
      {
        id: "bluetooth",
        name: "Bluetooth & Wi-Fi",
        shortDescription:
          "Connects to smartphones and syncs health data wirelessly.",
        iconKey: "wireless",
      },
      {
        id: "gps",
        name: "Built-in GPS",
        shortDescription:
          "Tracks outdoor workouts and routes without a phone nearby.",
        iconKey: "location",
      },
      {
        id: "nfc",
        name: "NFC Chip",
        shortDescription:
          "Enables contactless payments and quick device pairing.",
        iconKey: "wireless",
      },
    ],
  },

  // =========================================================
  // 6. DRONE
  // =========================================================
  {
    id: "drone",
    name: "Drone",
    category: "Aerial Vehicles",
    shortDescription: "Unmanned aerial vehicle with camera capabilities.",
    description:
      "A drone (UAV — Unmanned Aerial Vehicle) is a remotely piloted flying device. Modern consumer drones use multiple rotors for lift and stability, carry high-resolution cameras for aerial photography, and are equipped with GPS and sensors to fly safely and autonomously.",
    iconKey: "drone",
    facts: {
      Category: "Aerial Vehicles",
      "Typical Use": "Photography & Surveillance",
      Components: "9",
      Complexity: "High",
    },
    components: [
      {
        id: "flight-controller",
        name: "Flight Controller",
        shortDescription:
          "The drone's brain — reads sensors and adjusts motor speeds to fly.",
        iconKey: "chip",
      },
      {
        id: "motors",
        name: "Brushless Motors",
        shortDescription:
          "High-efficiency electric motors that spin the propellers for lift.",
        iconKey: "fan",
      },
      {
        id: "esc",
        name: "Electronic Speed Controllers (ESC)",
        shortDescription:
          "Convert flight controller signals into motor power levels.",
        iconKey: "power",
      },
      {
        id: "battery",
        name: "LiPo Battery",
        shortDescription:
          "High-discharge lithium polymer battery powering all systems.",
        iconKey: "battery",
      },
      {
        id: "gps",
        name: "GPS & Compass Module",
        shortDescription:
          "Provides position hold, return-to-home, and autonomous flight.",
        iconKey: "location",
      },
      {
        id: "camera",
        name: "Gimbal & Camera",
        shortDescription:
          "3-axis stabilised camera for smooth aerial photography.",
        iconKey: "camera",
      },
      {
        id: "imu",
        name: "IMU (Gyroscope & Accelerometer)",
        shortDescription:
          "Measures orientation and acceleration for stable flight.",
        iconKey: "sensor",
      },
      {
        id: "receiver",
        name: "Radio Receiver",
        shortDescription:
          "Receives control signals from the remote controller.",
        iconKey: "wireless",
      },
      {
        id: "obstacle",
        name: "Obstacle Avoidance Sensors",
        shortDescription:
          "Vision and IR sensors that detect and avoid collisions automatically.",
        iconKey: "sensor",
      },
    ],
  },
];

export default devices;
