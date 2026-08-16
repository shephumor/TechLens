/**
 * TechLens - Device Dataset (data.js)
 *
 * Stage 4 upgrade: Each component now contains full educational data:
 *   - description, function, howItWorks, flowSteps
 *   - specifications, connectedTo, commonProblems, fact
 *
 * connectedTo uses component IDs within the SAME device so
 * component.js can look them up and make them clickable links.
 *
 * Keep this file as the single source of truth for all TechLens data.
 * In a future stage this structure can be migrated to a REST API.
 */

const DEVICES = [

    // =========================================================
    // 1. LAPTOP
    // =========================================================
    {
        id: "laptop",
        name: "Laptop",
        category: "Computers",
        shortDescription: "Portable computer for work, study, and entertainment.",
        description: "A laptop is a portable personal computer that integrates a display, keyboard, touchpad, battery, and all processing components into a single compact unit. It is designed for mobility, allowing users to work, browse, create, and communicate from virtually anywhere.",
        iconKey: "laptop",
        facts: {
            "Category":    "Computers",
            "Typical Use": "Work, Study & Entertainment",
            "Components":  "10",
            "Complexity":  "High"
        },
        components: [
            {
                id: "cpu",
                name: "Processor (CPU)",
                shortDescription: "The brain of the laptop — executes all instructions and calculations.",
                description: "The Central Processing Unit is the primary chip responsible for running software. It executes billions of simple instructions per second, coordinating every other piece of hardware to carry out tasks from opening a browser to running a video editor.",
                function: "Executes software instructions and coordinates all hardware operations.",
                howItWorks: "The CPU continuously repeats a cycle: it fetches an instruction from RAM, decodes it into a micro-operation, executes the calculation, and writes the result back. Modern CPUs contain multiple cores so several tasks can run truly in parallel.",
                flowSteps: ["Fetch Instruction from RAM", "Decode Instruction", "Execute Calculation", "Write Result to RAM"],
                specifications: [
                    { label: "Clock Speed",   value: "2 – 5 GHz typical" },
                    { label: "Core Count",    value: "4 – 16 cores common" },
                    { label: "Cache Memory",  value: "Up to 32 MB L3" },
                    { label: "Architecture",  value: "64-bit (x86)" }
                ],
                connectedTo: ["gpu", "ram", "motherboard", "cooling"],
                commonProblems: [
                    { title: "Overheating", description: "Heavy workloads generate excess heat, causing the CPU to throttle its speed to protect itself from damage." },
                    { title: "Performance Throttling", description: "When temperatures are too high, the processor automatically reduces clock speed, making the laptop feel slow." }
                ],
                fact: "A modern laptop CPU can complete over 100 billion arithmetic operations per second while consuming as little as 15 watts.",
                iconKey: "chip"
            },
            {
                id: "gpu",
                name: "Graphics Card (GPU)",
                shortDescription: "Renders images, video, and handles graphical workloads.",
                description: "The Graphics Processing Unit specialises in parallel calculations needed to draw images on screen. Laptop GPUs are either integrated into the CPU die or are separate dedicated chips with their own fast memory.",
                function: "Converts raw data into visual output displayed on the screen.",
                howItWorks: "The GPU receives geometry and texture data from software, processes thousands of pixels simultaneously using many small shader cores, and outputs a completed frame to the display at a target frame rate.",
                flowSteps: ["Receive Scene Data", "Process Geometry & Shaders", "Rasterise Pixels", "Output Frame to Display"],
                specifications: [
                    { label: "VRAM",         value: "4 – 16 GB GDDR6 (dedicated)" },
                    { label: "Shader Cores", value: "500 – 4000+ units" },
                    { label: "Memory Bus",   value: "128-bit typical" },
                    { label: "API Support",  value: "DirectX 12 / Vulkan" }
                ],
                connectedTo: ["cpu", "display", "motherboard", "ram"],
                commonProblems: [
                    { title: "Driver Crashes", description: "Outdated or corrupt GPU drivers can cause the display to go black or the system to restart." },
                    { title: "Overheating", description: "Laptops with dedicated GPUs can run very hot under sustained graphical load, reducing performance." }
                ],
                fact: "Integrated laptop GPUs share the CPU's RAM, while dedicated GPUs have their own private video memory for much faster rendering.",
                iconKey: "display"
            },
            {
                id: "ram",
                name: "RAM (Memory)",
                shortDescription: "Temporarily stores data the CPU is actively working with.",
                description: "Random Access Memory is the laptop's short-term working space. Any application you open, document you edit, or website you visit is loaded into RAM so the CPU can access it at extremely high speed, far faster than a storage drive.",
                function: "Provides fast, temporary storage for data currently being processed.",
                howItWorks: "When you launch a program, it is copied from the SSD into RAM. The CPU then reads from and writes to RAM continuously. When you close the program or shut down, all RAM contents are erased.",
                flowSteps: ["Program Launched", "Data Loaded from SSD into RAM", "CPU Reads & Writes Data", "RAM Cleared on Shutdown"],
                specifications: [
                    { label: "Capacity",   value: "8 – 32 GB typical" },
                    { label: "Speed",      value: "3200 – 5600 MT/s (DDR5)" },
                    { label: "Type",       value: "LPDDR5 / DDR5" },
                    { label: "Latency",    value: "CL28 – CL40 typical" }
                ],
                connectedTo: ["cpu", "motherboard", "storage"],
                commonProblems: [
                    { title: "Insufficient RAM", description: "Running many programs at once with too little RAM causes the system to use the slow SSD as overflow memory, making everything sluggish." },
                    { title: "Memory Errors", description: "Rare hardware faults in RAM chips can cause random crashes, blue screens, or file corruption." }
                ],
                fact: "RAM is roughly 50–100 times faster than an NVMe SSD for sequential access, which is why keeping frequently used data in RAM is critical.",
                iconKey: "memory"
            },
            {
                id: "storage",
                name: "SSD / HDD (Storage)",
                shortDescription: "Permanently stores the operating system, apps, and files.",
                description: "Storage drives hold all data permanently, including the operating system, installed applications, and personal files. Modern laptops use SSDs (Solid State Drives) which are far faster and more reliable than older HDDs (Hard Disk Drives).",
                function: "Permanently stores all software, files, and system data.",
                howItWorks: "An SSD stores data as electrical charges in NAND flash memory cells. When data is needed, the controller retrieves it and sends it to RAM. Unlike HDDs, SSDs have no moving parts, making them fast, silent, and shock-resistant.",
                flowSteps: ["Data Request Received", "Controller Locates Data", "Data Read from Flash Cells", "Data Sent to RAM"],
                specifications: [
                    { label: "Capacity",    value: "256 GB – 2 TB typical" },
                    { label: "Interface",   value: "NVMe PCIe 4.0 / SATA" },
                    { label: "Read Speed",  value: "Up to 7000 MB/s (NVMe)" },
                    { label: "Type",        value: "3D TLC / QLC NAND Flash" }
                ],
                connectedTo: ["cpu", "motherboard"],
                commonProblems: [
                    { title: "Low Storage Space", description: "A nearly full SSD becomes noticeably slower as the drive needs more space to manage data efficiently." },
                    { title: "Drive Failure", description: "SSDs have a limited number of write cycles; excessive writes over years can wear out the flash cells." }
                ],
                fact: "Modern NVMe SSDs can read data at over 7000 MB/s — fast enough to transfer an entire HD movie in under one second.",
                iconKey: "storage"
            },
            {
                id: "battery",
                name: "Battery",
                shortDescription: "Supplies electrical power so the laptop works without a cable.",
                description: "The laptop battery is a rechargeable lithium-ion or lithium-polymer cell pack that stores electrical energy. It powers all components when no AC adapter is connected and is managed by a dedicated power management controller.",
                function: "Stores and supplies electrical energy to run the laptop without mains power.",
                howItWorks: "During charging, electrical current causes lithium ions to move from the cathode to the anode, storing energy. During discharge, the ions move back, releasing energy as current that flows through the power management circuit to each component.",
                flowSteps: ["AC Power In / Discharge", "Power Management IC Regulates Voltage", "Current Distributed to Components", "Battery Reports Level to OS"],
                specifications: [
                    { label: "Capacity",       value: "40 – 100 Wh typical" },
                    { label: "Cell Type",      value: "Li-Ion / Li-Polymer" },
                    { label: "Charging Speed", value: "45 – 140 W (fast charging)" },
                    { label: "Cycle Life",     value: "~500 – 1000 full cycles" }
                ],
                connectedTo: ["motherboard"],
                commonProblems: [
                    { title: "Reduced Capacity Over Time", description: "After hundreds of charge cycles, battery capacity gradually decreases and run-time shortens." },
                    { title: "Swelling", description: "A damaged or overcharged lithium battery can swell, which is a safety concern requiring immediate replacement." }
                ],
                fact: "Laptop batteries typically last 3–5 years before noticeable capacity loss, but keeping charge between 20–80% can significantly extend lifespan.",
                iconKey: "battery"
            },
            {
                id: "display",
                name: "Display Panel",
                shortDescription: "The screen that renders visuals for the user.",
                description: "The display panel converts electrical signals from the GPU into visible light. Most modern laptops use IPS or OLED panels that offer wide colour accuracy and good viewing angles, with resolution typically ranging from 1080p to 4K.",
                function: "Converts digital video signals into a visible image for the user.",
                howItWorks: "The GPU sends a digital signal to the display controller, which tells each pixel's backlight and colour filter what intensity and colour to produce. OLED panels generate light directly per pixel without a backlight.",
                flowSteps: ["GPU Renders Frame", "Signal Sent via Display Cable", "Panel Controller Decodes Signal", "Pixels Illuminate to Form Image"],
                specifications: [
                    { label: "Resolution",   value: "1920×1080 to 3840×2160" },
                    { label: "Refresh Rate", value: "60 Hz – 240 Hz" },
                    { label: "Panel Type",   value: "IPS / OLED / TN" },
                    { label: "Colour Gamut", value: "72 – 100% sRGB typical" }
                ],
                connectedTo: ["gpu"],
                commonProblems: [
                    { title: "Dead Pixels", description: "Individual pixels can stop functioning, appearing as permanent black or coloured dots on screen." },
                    { title: "Backlight Bleed", description: "Light leaks around the edges of IPS panels, causing uneven brightness in dark scenes." }
                ],
                fact: "A 1080p laptop display has over 2 million individual pixels, each controlled independently to form the image you see.",
                iconKey: "display"
            },
            {
                id: "cooling",
                name: "Cooling Fan",
                shortDescription: "Removes heat from the CPU and GPU to prevent overheating.",
                description: "The cooling system uses one or more fans combined with copper heat pipes to move heat away from the CPU and GPU. Heat is transferred through the heat pipe to a thin metal fin array where the fan blows air through and out of the chassis.",
                function: "Dissipates heat produced by the CPU and GPU to maintain safe operating temperatures.",
                howItWorks: "Heat from the processor spreads into a copper contact plate, travels along heat pipes via evaporation and condensation, and arrives at the fin stack. Fans force air through the fins and out through exhaust vents.",
                flowSteps: ["CPU/GPU Generates Heat", "Heat Pipes Transfer Heat", "Fins Spread Heat to Air", "Fan Exhausts Hot Air"],
                specifications: [
                    { label: "Fan Speed",     value: "0 – 5000 RPM typical" },
                    { label: "Heat Pipe",     value: "Copper, 4–8 mm diameter" },
                    { label: "Noise Level",   value: "25 – 45 dB under load" },
                    { label: "Control",       value: "PWM temperature-controlled" }
                ],
                connectedTo: ["cpu"],
                commonProblems: [
                    { title: "Dust Buildup", description: "Dust accumulates on fan blades and fin arrays over time, reducing airflow and increasing temperatures." },
                    { title: "Fan Bearing Noise", description: "Worn fan bearings can produce a grinding or rattling noise, signalling the fan needs replacement." }
                ],
                fact: "Some ultra-thin laptops use vapour chamber cooling — a flat sealed plate filled with liquid that evaporates and condenses to spread heat efficiently.",
                iconKey: "fan"
            },
            {
                id: "motherboard",
                name: "Motherboard",
                shortDescription: "The main circuit board connecting all components together.",
                description: "The motherboard is the central printed circuit board that physically and electronically connects every component in the laptop. It houses the CPU socket, RAM slots, storage connectors, and manages communication between all parts via data buses.",
                function: "Physically and electronically connects and coordinates all hardware components.",
                howItWorks: "Data travels along copper traces (buses) etched into the motherboard. A chipset manages communication between components that cannot talk directly to the CPU, such as USB controllers, audio, and storage interfaces.",
                flowSteps: ["CPU Issues Request", "Chipset Routes Data Bus", "Target Component Responds", "Data Returns to CPU"],
                specifications: [
                    { label: "Form Factor",   value: "Custom laptop (non-standard)" },
                    { label: "CPU Socket",    value: "LGA / BGA (soldered)" },
                    { label: "RAM Slots",     value: "1 – 2 SO-DIMM / soldered" },
                    { label: "Storage",       value: "1 – 2 M.2 PCIe slots" }
                ],
                connectedTo: ["cpu", "gpu", "ram", "storage"],
                commonProblems: [
                    { title: "Liquid Damage", description: "Spilling liquids onto the keyboard can damage motherboard traces, causing partial or complete failure." },
                    { title: "Capacitor Failure", description: "Electrolytic capacitors on the motherboard can fail over years, causing instability or power issues." }
                ],
                fact: "A laptop motherboard contains billions of transistors, hundreds of capacitors, and kilometres of microscopic copper traces all within a board the size of a paperback book.",
                iconKey: "board"
            },
            {
                id: "wifi",
                name: "Wi-Fi & Bluetooth Module",
                shortDescription: "Enables wireless internet and short-range device connectivity.",
                description: "The wireless module is a small card (often M.2 form factor) that handles both Wi-Fi and Bluetooth communication. It contains its own radio transceiver, antennas, and firmware to manage all wireless protocols.",
                function: "Connects the laptop to wireless networks and nearby Bluetooth devices.",
                howItWorks: "The module modulates data onto radio waves at 2.4 GHz or 5 GHz (Wi-Fi) or 2.4 GHz (Bluetooth). Antenna signals are routed around the display lid for maximum range. A driver translates between the operating system and the radio hardware.",
                flowSteps: ["Data from OS", "Module Modulates to Radio Signal", "Antenna Transmits Signal", "Router / Device Receives"],
                specifications: [
                    { label: "Wi-Fi Standard",   value: "Wi-Fi 6 (802.11ax) / Wi-Fi 6E" },
                    { label: "Max Speed",        value: "Up to 9.6 Gbps (theoretical)" },
                    { label: "Bluetooth",        value: "5.0 / 5.3" },
                    { label: "Frequency Bands",  value: "2.4 GHz, 5 GHz, 6 GHz" }
                ],
                connectedTo: ["motherboard"],
                commonProblems: [
                    { title: "Weak Signal", description: "Physical obstructions or interference from other devices can reduce Wi-Fi range and speed significantly." },
                    { title: "Driver Issues", description: "Outdated wireless drivers can cause dropped connections or inability to find networks." }
                ],
                fact: "Wi-Fi 6E opened the 6 GHz band for wireless use, providing cleaner, faster connections in crowded environments like offices.",
                iconKey: "wireless"
            },
            {
                id: "input",
                name: "Keyboard & Touchpad",
                shortDescription: "Primary input devices for typing and cursor control.",
                description: "The keyboard and touchpad are the main ways a user communicates with the laptop. Modern laptop keyboards use scissor or membrane switches, while touchpads use capacitive sensing to track finger position and gestures.",
                function: "Translates physical user input into digital signals the operating system can process.",
                howItWorks: "Each key press closes an electrical circuit on a matrix grid beneath the keycap; the keyboard controller registers which key was pressed and sends a code to the OS. The touchpad tracks finger position through changes in capacitance across a grid of electrodes.",
                flowSteps: ["Key Pressed / Finger Moves", "Controller Detects Input", "Signal Sent to OS via USB", "OS Responds to Input"],
                specifications: [
                    { label: "Key Travel",      value: "1.0 – 2.0 mm typical" },
                    { label: "Touchpad Tech",   value: "Capacitive multi-touch" },
                    { label: "Gestures",        value: "Up to 5-finger gestures" },
                    { label: "Backlight",       value: "Optional RGB / white LED" }
                ],
                connectedTo: ["motherboard"],
                commonProblems: [
                    { title: "Sticky Keys", description: "Dust, crumbs, or liquid residue under keycaps can make keys feel sticky or unresponsive." },
                    { title: "Touchpad Drift", description: "Sensitivity miscalibration or driver bugs can cause the cursor to move on its own or feel erratic." }
                ],
                fact: "The average laptop user types around 200 million keystrokes over the laptop's lifetime, making keyboard durability a key engineering challenge.",
                iconKey: "keyboard"
            }
        ]
    },

    // =========================================================
    // 2. SMARTPHONE
    // =========================================================
    {
        id: "smartphone",
        name: "Smartphone",
        category: "Mobile Devices",
        shortDescription: "Pocket-sized communication and computing powerhouse.",
        description: "A smartphone is a handheld device that combines a mobile phone with an advanced computing system. Modern smartphones feature touchscreens, high-resolution cameras, GPS, wireless connectivity, and are capable of running complex applications.",
        iconKey: "smartphone",
        facts: {
            "Category":    "Mobile Devices",
            "Typical Use": "Communication & Computing",
            "Components":  "10",
            "Complexity":  "Very High"
        },
        components: [
            {
                id: "soc",
                name: "System-on-Chip (SoC)",
                shortDescription: "Integrates CPU, GPU, and modem into a single chip — the phone's core engine.",
                description: "The SoC packs an entire computing system — CPU cores, GPU, neural processing unit, and often the cellular modem — onto a single silicon chip. This dense integration enables the extreme thinness and power efficiency of modern smartphones.",
                function: "Serves as the central brain of the smartphone, running all apps and managing all hardware.",
                howItWorks: "The CPU cores handle general tasks while the GPU renders graphics. A dedicated neural engine accelerates AI tasks like face recognition. The ISP (Image Signal Processor) handles real-time camera processing, all on the same chip.",
                flowSteps: ["App Launches", "CPU Schedules Tasks", "GPU / NPU Assist Specific Work", "Results Displayed on Screen"],
                specifications: [
                    { label: "CPU Cores",    value: "8 cores (performance + efficiency)" },
                    { label: "Process Node", value: "4 nm – 3 nm" },
                    { label: "GPU",          value: "Integrated (Adreno / Mali)" },
                    { label: "AI Engine",    value: "Neural Processing Unit (NPU)" }
                ],
                connectedTo: ["ram", "storage", "display", "modem"],
                commonProblems: [
                    { title: "Thermal Throttling", description: "Under sustained heavy load, the SoC reduces its clock speed to prevent overheating, slowing the phone." },
                    { title: "Software Bugs", description: "Firmware issues on the SoC can cause connectivity problems, battery drain, or random reboots." }
                ],
                fact: "Apple's A-series chips contain over 16 billion transistors on a die smaller than a fingernail.",
                iconKey: "chip"
            },
            {
                id: "ram",
                name: "RAM (Memory)",
                shortDescription: "Stores apps and data currently in use for fast multitasking.",
                description: "Mobile RAM provides fast temporary storage so the SoC can quickly access the data needed by running applications. More RAM allows more apps to stay open simultaneously without needing to reload from storage.",
                function: "Provides fast, volatile memory for active applications and system processes.",
                howItWorks: "When an app opens, its data is loaded into RAM. The SoC reads and writes to RAM continuously. When RAM fills up, the OS suspends or kills background apps to free space for foreground tasks.",
                flowSteps: ["App Opened", "Data Loaded into RAM", "SoC Accesses Data Rapidly", "Suspended Apps Removed When Full"],
                specifications: [
                    { label: "Capacity",  value: "6 – 16 GB typical" },
                    { label: "Type",      value: "LPDDR5 / LPDDR5X" },
                    { label: "Speed",     value: "Up to 8533 MT/s" },
                    { label: "Form",      value: "Integrated on SoC package" }
                ],
                connectedTo: ["soc"],
                commonProblems: [
                    { title: "App Reloading", description: "Too little RAM forces the OS to kill background apps, so they reload from scratch when you switch back." },
                    { title: "System Lag", description: "With insufficient RAM, the phone may feel sluggish when switching between many applications." }
                ],
                fact: "Mobile LPDDR5 RAM consumes up to 20% less power than its predecessor, a critical saving for battery-powered devices.",
                iconKey: "memory"
            },
            {
                id: "storage",
                name: "Internal Storage (Flash)",
                shortDescription: "Stores photos, apps, and the operating system permanently.",
                description: "Smartphone storage uses UFS (Universal Flash Storage) NAND flash to permanently store the OS, apps, photos, videos, and other data. It is soldered directly to the motherboard and cannot be upgraded.",
                function: "Permanently stores all apps, media, and system files.",
                howItWorks: "Data is stored as electrical charges in NAND flash cells. The UFS controller manages reading and writing, using wear-levelling algorithms to distribute writes evenly across cells to extend their lifespan.",
                flowSteps: ["App / File Requested", "UFS Controller Locates Data", "Data Read from NAND Cells", "Data Delivered to RAM"],
                specifications: [
                    { label: "Capacity",   value: "128 GB – 1 TB" },
                    { label: "Standard",   value: "UFS 3.1 / UFS 4.0" },
                    { label: "Read Speed", value: "Up to 4200 MB/s (UFS 4.0)" },
                    { label: "Type",       value: "3D TLC / MLC NAND Flash" }
                ],
                connectedTo: ["soc"],
                commonProblems: [
                    { title: "Storage Full", description: "A full storage drive slows the phone and prevents new photos, updates, or app installs." },
                    { title: "Write Wear", description: "Frequent writing (e.g., continuous video recording) gradually degrades NAND flash cells over years." }
                ],
                fact: "UFS 4.0 storage is faster than the SSDs found in many laptops, reaching sequential read speeds of over 4 GB/s.",
                iconKey: "storage"
            },
            {
                id: "battery",
                name: "Battery",
                shortDescription: "Lithium-ion cell that powers all smartphone functions.",
                description: "The battery is a sealed lithium-ion polymer cell that stores electrical energy. A Power Management Integrated Circuit (PMIC) precisely regulates charge and discharge to protect the cell and extend its lifespan.",
                function: "Stores and supplies electrical energy to power the entire smartphone.",
                howItWorks: "The PMIC controls how much current flows into the battery while charging and how much is drawn out during use. Fast charging protocols negotiate a higher voltage/current with the charger, allowing rapid energy transfer.",
                flowSteps: ["Charger Connected", "PMIC Negotiates Charging Rate", "Ions Stored in Electrodes", "Regulated Power Supplied to SoC"],
                specifications: [
                    { label: "Capacity",        value: "4000 – 6000 mAh typical" },
                    { label: "Cell Type",       value: "Lithium-Ion Polymer" },
                    { label: "Fast Charging",   value: "18 – 120 W (varies by brand)" },
                    { label: "Cycle Life",      value: "~500 cycles to 80% capacity" }
                ],
                connectedTo: ["soc"],
                commonProblems: [
                    { title: "Battery Degradation", description: "Capacity slowly decreases with each charge cycle; after ~2 years noticeable run-time loss occurs." },
                    { title: "Rapid Drain", description: "Background apps, bright screens, and poor signal conditions can drain battery much faster than expected." }
                ],
                fact: "Fast charging works by increasing the voltage supplied; the phone's PMIC then converts this to the correct level safe for the battery.",
                iconKey: "battery"
            },
            {
                id: "display",
                name: "Touchscreen Display",
                shortDescription: "OLED or LCD screen that displays content and accepts touch input.",
                description: "The smartphone display serves a dual role: it outputs visual information and accepts capacitive touch input. High-end phones use OLED panels where each pixel generates its own light, enabling true blacks and vibrant colours.",
                function: "Displays visual output and captures touch input for user interaction.",
                howItWorks: "A capacitive touch layer sits above the display panel. When a finger touches the screen, it disrupts a tiny electrical field at that coordinate, which a touch controller chip detects and reports to the SoC. The display underneath refreshes up to 120+ times per second.",
                flowSteps: ["Finger Touches Screen", "Capacitive Layer Detects Coordinate", "Touch Controller Sends Data to SoC", "SoC Processes Input & Updates Display"],
                specifications: [
                    { label: "Resolution",    value: "FHD+ to QHD+ (2400×1080+)" },
                    { label: "Refresh Rate",  value: "60 – 144 Hz (variable)" },
                    { label: "Panel Type",    value: "AMOLED / LTPO OLED" },
                    { label: "Touch Points",  value: "Up to 10 simultaneous" }
                ],
                connectedTo: ["soc", "camera"],
                commonProblems: [
                    { title: "Screen Cracks", description: "Dropping the phone can crack or shatter the glass layer, damaging the touch and display functions." },
                    { title: "Ghost Touches", description: "Faulty touch controllers or moisture on the screen can register phantom touches the user did not make." }
                ],
                fact: "LTPO OLED displays can automatically vary refresh rate from 1 Hz (static image) to 120 Hz (scrolling) to save battery.",
                iconKey: "display"
            },
            {
                id: "camera",
                name: "Front & Rear Cameras",
                shortDescription: "Image sensors for photography, video, and video calling.",
                description: "Modern smartphones have a rear multi-camera array (wide, ultrawide, telephoto) and a front-facing selfie camera. Each lens focuses light onto a small CMOS image sensor, and the SoC's ISP processes the raw data into a final photo.",
                function: "Captures still images and video using optical lenses and electronic image sensors.",
                howItWorks: "When you tap the shutter, the lens focuses light onto the sensor, which converts photons to electrical signals. The ISP applies noise reduction, colour correction, and computational photography algorithms (such as HDR or night mode) before saving the image.",
                flowSteps: ["Shutter Pressed", "Sensor Captures Light", "ISP Processes Raw Data", "Final Image Saved to Storage"],
                specifications: [
                    { label: "Main Sensor",    value: "50 MP – 200 MP typical" },
                    { label: "Aperture",       value: "f/1.4 – f/2.8 main lens" },
                    { label: "Video",          value: "Up to 8K / 4K 120fps" },
                    { label: "OIS",            value: "Optical Image Stabilisation" }
                ],
                connectedTo: ["soc"],
                commonProblems: [
                    { title: "Autofocus Failure", description: "Dust inside the lens module or software bugs can cause the camera to hunt for focus or stay blurry." },
                    { title: "Lens Scratches", description: "Without a protective case, the protruding camera lens can scratch on surfaces, degrading image quality." }
                ],
                fact: "Night mode photography works by capturing multiple frames at different exposures and merging them computationally — all in under a second.",
                iconKey: "camera"
            },
            {
                id: "modem",
                name: "Cellular Modem",
                shortDescription: "Connects the phone to mobile networks (4G/5G) for calls and data.",
                description: "The cellular modem is either integrated into the SoC or a separate chip that handles all mobile network communications — voice calls, SMS, and mobile data. It manages complex radio protocols to communicate with cell towers.",
                function: "Connects the smartphone to mobile carrier networks for voice and data services.",
                howItWorks: "The modem encodes and decodes radio signals using complex algorithms (OFDM). It continuously negotiates with nearby cell towers to maintain the best possible connection, switching between 5G, 4G, and 3G as signal allows.",
                flowSteps: ["Data Request Initiated", "Modem Encodes Signal", "Antenna Transmits to Tower", "Tower Routes Data to Internet"],
                specifications: [
                    { label: "Technology",    value: "5G Sub-6 GHz / mmWave" },
                    { label: "Peak Speed",    value: "Up to 10 Gbps (5G mmWave)" },
                    { label: "LTE Fallback",  value: "Cat-20 / Cat-22 LTE" },
                    { label: "Bands",         value: "30+ frequency bands" }
                ],
                connectedTo: ["soc", "wifi"],
                commonProblems: [
                    { title: "Poor Reception", description: "Physical barriers like concrete walls heavily attenuate radio signals, causing dropped calls or slow data." },
                    { title: "High Battery Use", description: "Searching for signal in a weak coverage area causes the modem to transmit at maximum power, draining the battery fast." }
                ],
                fact: "5G millimetre-wave signals can theoretically deliver 10 Gbps speeds but have very short range and cannot penetrate walls effectively.",
                iconKey: "wireless"
            },
            {
                id: "wifi",
                name: "Wi-Fi & Bluetooth Module",
                shortDescription: "Enables wireless internet and short-range connections.",
                description: "The Wi-Fi and Bluetooth module handles all short-range wireless communication. Wi-Fi connects to routers for internet access, while Bluetooth connects to headphones, smartwatches, speakers, and other nearby devices.",
                function: "Provides wireless internet access and short-range device connectivity.",
                howItWorks: "The module transmits and receives radio signals on specific frequency bands. Wi-Fi uses 2.4 GHz and 5 GHz (or 6 GHz for Wi-Fi 6E) to communicate with routers. Bluetooth uses frequency hopping to maintain stable connections with nearby devices.",
                flowSteps: ["Connection Requested", "Module Scans for Network/Device", "Authentication & Handshake", "Encrypted Data Transfer Begins"],
                specifications: [
                    { label: "Wi-Fi",       value: "Wi-Fi 6 / 6E (802.11ax)" },
                    { label: "Bluetooth",   value: "5.3 with LE Audio" },
                    { label: "Bands",       value: "2.4 GHz, 5 GHz, 6 GHz" },
                    { label: "Range",       value: "~30 m indoor (Wi-Fi)" }
                ],
                connectedTo: ["soc", "modem"],
                commonProblems: [
                    { title: "Network Drops", description: "Weak router signal or 2.4 GHz congestion can cause frequent disconnections." },
                    { title: "Bluetooth Interference", description: "Microwave ovens and other 2.4 GHz devices can disrupt Bluetooth connections." }
                ],
                fact: "Bluetooth Low Energy (BLE) used in modern smartphones can maintain connections for months on a coin cell battery.",
                iconKey: "wireless"
            },
            {
                id: "gps",
                name: "GPS Receiver",
                shortDescription: "Determines precise location using satellite signals.",
                description: "The GPS receiver picks up signals from multiple satellites orbiting Earth. By precisely measuring the tiny time differences between signals from at least four satellites, the receiver can calculate the phone's latitude, longitude, and altitude.",
                function: "Determines the device's geographic location using satellite triangulation.",
                howItWorks: "GPS satellites continuously broadcast their exact position and a precise timestamp. The receiver compares when each signal was sent versus when it arrived. The tiny difference, multiplied by the speed of light, gives the distance to each satellite, and geometry gives the position.",
                flowSteps: ["Satellite Signals Received", "Timing Differences Calculated", "Distances to Satellites Computed", "Position Triangulated"],
                specifications: [
                    { label: "Accuracy",       value: "3 – 5 metres typical" },
                    { label: "Systems",        value: "GPS, GLONASS, Galileo, BeiDou" },
                    { label: "Fix Time",       value: "1 – 30 seconds (cold start)" },
                    { label: "Frequency",      value: "L1 1575.42 MHz / L5 dual-band" }
                ],
                connectedTo: ["soc"],
                commonProblems: [
                    { title: "Poor Indoor Reception", description: "Satellite signals cannot penetrate thick concrete ceilings, making GPS unreliable indoors." },
                    { title: "Slow Fix Time", description: "After a long period without GPS use, the receiver must download fresh satellite almanac data before locking on." }
                ],
                fact: "Modern smartphones receive signals from multiple satellite constellations simultaneously, achieving far greater accuracy than early GPS receivers.",
                iconKey: "location"
            },
            {
                id: "biometrics",
                name: "Fingerprint / Face ID Sensor",
                shortDescription: "Biometric sensors for secure, fast authentication.",
                description: "Biometric sensors verify user identity using unique physical characteristics. In-display fingerprint sensors use ultrasonic or optical methods to read fingerprint patterns, while Face ID uses infrared cameras and dot projectors to map the face in 3D.",
                function: "Authenticates the user's identity securely using biometric data.",
                howItWorks: "For Face ID, an infrared projector casts 30,000 invisible dots onto the face. An IR camera captures the pattern, the SoC's neural engine compares it to the enrolled face model, and if they match, unlocks the phone in milliseconds.",
                flowSteps: ["Sensor Activated", "Biometric Data Captured", "Neural Engine Compares to Stored Model", "Access Granted or Denied"],
                specifications: [
                    { label: "Type",          value: "Optical / Ultrasonic / IR 3D" },
                    { label: "Unlock Speed",  value: "< 0.3 seconds typical" },
                    { label: "False Accept",  value: "< 1 in 50,000 (fingerprint)" },
                    { label: "Data Storage",  value: "Stored in Secure Enclave chip" }
                ],
                connectedTo: ["soc", "display"],
                commonProblems: [
                    { title: "Wet Fingerprints", description: "Optical and capacitive sensors struggle to read wet or dirty fingerprints accurately." },
                    { title: "Face Recognition in Dark", description: "Visible-light face recognition may fail in low-light; IR-based systems work in darkness." }
                ],
                fact: "Biometric data is never uploaded to any server — it is processed and stored exclusively in a dedicated Secure Enclave chip on the device.",
                iconKey: "sensor"
            }
        ]
    },

    // =========================================================
    // 3. GAMING PC
    // =========================================================
    {
        id: "gaming-pc",
        name: "Gaming PC",
        category: "Computers",
        shortDescription: "High-performance desktop built for demanding games and applications.",
        description: "A Gaming PC is a desktop computer specifically configured with powerful hardware to handle graphically intensive games and creative workloads. Unlike a laptop, components are individually upgradeable inside a large chassis.",
        iconKey: "gaming-pc",
        facts: {
            "Category":    "Computers",
            "Typical Use": "Gaming & Creative Work",
            "Components":  "10",
            "Complexity":  "Very High"
        },
        components: [
            {
                id: "cpu",
                name: "Processor (CPU)",
                shortDescription: "High-core-count chip that handles game logic and background tasks.",
                description: "The desktop CPU is the primary processing unit, executing game logic, physics simulations, AI calculations, and all background operating system tasks. Desktop CPUs typically offer higher sustained performance than laptop equivalents due to better cooling.",
                function: "Executes game logic, physics, AI calculations, and all software instructions.",
                howItWorks: "Game engines split work across multiple CPU cores. Physics simulations, audio processing, and AI run on separate threads simultaneously. The CPU feeds prepared game data to the GPU's render pipeline every frame.",
                flowSteps: ["Game Engine Generates Frame Data", "CPU Processes Physics & AI", "Data Passed to GPU", "GPU Renders Frame to Monitor"],
                specifications: [
                    { label: "Core Count",   value: "6 – 24 cores typical" },
                    { label: "Clock Speed",  value: "3.5 – 5.8 GHz boost" },
                    { label: "Cache",        value: "Up to 64 MB L3" },
                    { label: "TDP",          value: "65 – 253 W" }
                ],
                connectedTo: ["gpu", "ram", "motherboard", "cooler"],
                commonProblems: [
                    { title: "Overheating from Poor Airflow", description: "Inadequate case airflow or a poorly mounted cooler can cause the CPU to throttle under gaming load." },
                    { title: "Bottlenecking GPU", description: "A weak CPU can limit the GPU's performance by failing to deliver enough game data per frame." }
                ],
                fact: "Gaming CPUs use a mix of high-performance cores for heavy tasks and efficiency cores for background work, similar to smartphone SoCs.",
                iconKey: "chip"
            },
            {
                id: "gpu",
                name: "Dedicated Graphics Card (GPU)",
                shortDescription: "Renders game graphics at high resolutions and frame rates.",
                description: "The dedicated GPU is arguably the most critical component in a Gaming PC. It contains thousands of shader cores, high-speed GDDR6/6X memory, and specialised hardware for ray tracing and AI-powered upscaling (DLSS/FSR).",
                function: "Renders all 3D game graphics, effects, and visual output to the monitor.",
                howItWorks: "The CPU sends a list of geometry and instructions each frame. The GPU's shader cores process thousands of pixels in parallel, applying lighting, shadows, textures, and post-processing effects before sending the finished frame to the monitor via DisplayPort or HDMI.",
                flowSteps: ["CPU Sends Draw Calls", "Vertex & Pixel Shaders Execute", "Ray Tracing / Rasterisation", "Frame Output to Monitor"],
                specifications: [
                    { label: "VRAM",          value: "8 – 24 GB GDDR6X" },
                    { label: "Shader Cores",  value: "3584 – 16384 cores" },
                    { label: "Memory Bus",    value: "192 – 384 bit" },
                    { label: "TDP",           value: "150 – 450 W" }
                ],
                connectedTo: ["cpu", "motherboard", "output"],
                commonProblems: [
                    { title: "Driver Instability", description: "Buggy GPU drivers can cause game crashes, black screens, or visual artefacts." },
                    { title: "Insufficient Power", description: "An undersized PSU cannot supply enough watts to the GPU under peak load, causing crashes." }
                ],
                fact: "Ray tracing simulates the physical path of light rays in real time — a technique previously only used in Hollywood film rendering.",
                iconKey: "display"
            },
            {
                id: "ram",
                name: "RAM (DDR5 Memory)",
                shortDescription: "High-speed memory for handling large game assets and multitasking.",
                description: "Desktop DDR5 RAM provides fast temporary storage for the game engine, loaded assets, textures, and background applications. More RAM allows larger game worlds and smoother performance when streaming or creating content simultaneously.",
                function: "Stores active game data, textures, and system processes for rapid CPU access.",
                howItWorks: "The game engine pre-loads level assets into RAM. As the CPU needs geometry, textures, or audio, it reads from RAM at multi-GB/s speeds. Dual-channel configuration doubles the memory bandwidth available to the CPU.",
                flowSteps: ["Game Level Loads", "Assets Streamed into RAM", "CPU Reads Assets in Real Time", "GPU Requests Textures from RAM"],
                specifications: [
                    { label: "Capacity",   value: "16 – 64 GB common" },
                    { label: "Speed",      value: "DDR5-4800 to DDR5-7200" },
                    { label: "Channels",   value: "Dual-channel recommended" },
                    { label: "Latency",    value: "CL30 – CL36 typical" }
                ],
                connectedTo: ["cpu", "motherboard"],
                commonProblems: [
                    { title: "Incompatibility", description: "Not all DDR5 kits run at advertised speeds on every motherboard without XMP profile activation." },
                    { title: "Insufficient Capacity", description: "Games like open-world titles increasingly require 16 GB RAM minimum; 8 GB causes stuttering." }
                ],
                fact: "DDR5 RAM features on-die error correction (ECC) by default, improving reliability compared to previous DDR4 memory.",
                iconKey: "memory"
            },
            {
                id: "storage",
                name: "NVMe SSD Storage",
                shortDescription: "Ultra-fast solid-state drive that reduces game load times.",
                description: "NVMe SSDs connect directly to the CPU via PCIe lanes, offering far greater bandwidth than older SATA SSDs. In gaming, they drastically reduce level load times and enable seamless open-world streaming without texture pop-in.",
                function: "Provides permanent, high-speed storage for games, the OS, and all files.",
                howItWorks: "Game files are stored in NAND flash cells. When a level loads, the NVMe controller transfers data over the PCIe 4.0 interface at up to 7000 MB/s directly into RAM, bypassing older bottlenecks present in SATA storage.",
                flowSteps: ["Game Requests Level Data", "NVMe Controller Reads NAND", "Data Transfers via PCIe", "Data Arrives in RAM for CPU/GPU"],
                specifications: [
                    { label: "Capacity",     value: "1 – 4 TB typical" },
                    { label: "Interface",    value: "PCIe 4.0 / 5.0 NVMe" },
                    { label: "Read Speed",   value: "5000 – 12,000 MB/s" },
                    { label: "Form Factor",  value: "M.2 2280" }
                ],
                connectedTo: ["cpu", "motherboard"],
                commonProblems: [
                    { title: "Thermal Throttling", description: "High-performance NVMe drives generate significant heat; without a heatspreader they throttle speed." },
                    { title: "Fragmentation (NAND Wear)", description: "Continuously writing and deleting large game files accelerates NAND wear over many years." }
                ],
                fact: "DirectStorage on PC allows the GPU to decompress textures directly from the NVMe SSD, dramatically reducing game asset loading times.",
                iconKey: "storage"
            },
            {
                id: "psu",
                name: "Power Supply Unit (PSU)",
                shortDescription: "Converts AC power to the DC voltages all components need.",
                description: "The PSU is the electrical heart of a Gaming PC. It converts 230V AC mains power into stable 12V, 5V, and 3.3V DC rails that every component requires. An adequate, high-quality PSU protects components from power spikes.",
                function: "Converts mains AC power into stable DC voltages for all computer components.",
                howItWorks: "The PSU uses a transformer, rectifier, and voltage regulators to convert and stabilise mains power. Active Power Factor Correction (PFC) makes the conversion more efficient. The +12V rail powers the CPU and GPU, which together consume the most energy.",
                flowSteps: ["Mains AC Power In", "Transformer Steps Down Voltage", "Rectifier Converts to DC", "Regulated Rails Output to Components"],
                specifications: [
                    { label: "Wattage",      value: "650 – 1200 W typical" },
                    { label: "Efficiency",   value: "80 Plus Gold / Platinum" },
                    { label: "Modularity",   value: "Fully / semi modular" },
                    { label: "Connectors",   value: "ATX 24-pin, PCIe 16-pin" }
                ],
                connectedTo: ["motherboard", "gpu"],
                commonProblems: [
                    { title: "Underpowering", description: "A PSU with insufficient wattage will fail to supply enough power under load, causing instant shutdowns." },
                    { title: "Capacitor Aging", description: "PSU capacitors degrade over years, causing voltage instability and component damage in extreme cases." }
                ],
                fact: "An 80 Plus Platinum rated PSU converts at least 92% of AC power to useful DC — only 8% is lost as heat.",
                iconKey: "power"
            },
            {
                id: "motherboard",
                name: "Motherboard",
                shortDescription: "The central hub that connects and communicates with every component.",
                description: "The desktop motherboard is a large printed circuit board housing the CPU socket, RAM slots, PCIe slots for the GPU, M.2 slots for storage, and connectors for power, USB, audio, and networking. Its chipset manages communication between all components.",
                function: "Physically and electronically connects and coordinates all desktop PC components.",
                howItWorks: "The motherboard's chipset acts as a traffic controller. High-bandwidth devices (CPU, GPU, RAM) connect via direct PCIe lanes, while lower-bandwidth devices (USB, audio, SATA) are routed through the chipset to reduce pin count on the CPU.",
                flowSteps: ["CPU Requests Data", "Chipset Routes Request", "Target Device Responds", "Data Flows Back to CPU"],
                specifications: [
                    { label: "Form Factor",   value: "ATX / mATX / ITX" },
                    { label: "CPU Socket",    value: "LGA1700 / AM5" },
                    { label: "RAM Slots",     value: "2 – 4 DIMM (DDR5)" },
                    { label: "PCIe Slots",    value: "x16 (GPU) + x4/x1 extras" }
                ],
                connectedTo: ["cpu", "gpu", "ram", "storage"],
                commonProblems: [
                    { title: "VRM Overheating", description: "The voltage regulator modules that power the CPU can overheat on budget boards during heavy overclocking." },
                    { title: "BIOS Update Required", description: "New CPUs sometimes require a motherboard BIOS update before the board can recognise the processor." }
                ],
                fact: "High-end gaming motherboards can have 20+ power phases for the CPU, providing exceptionally stable voltage for overclocking.",
                iconKey: "board"
            },
            {
                id: "cooler",
                name: "CPU Cooler",
                shortDescription: "Air or liquid cooling system that keeps the CPU from overheating.",
                description: "Desktop CPU coolers are much larger and more powerful than laptop cooling systems. Air coolers use large aluminium/copper heatsinks with fans, while All-in-One (AIO) liquid coolers pump coolant between a CPU block and a radiator.",
                function: "Removes heat from the CPU die to maintain safe and stable operating temperatures.",
                howItWorks: "A metal contact plate sits on the CPU's integrated heat spreader. For AIO cooling, a pump circulates coolant to a radiator mounted at the case, where fans blow air through the fins. For air cooling, heat travels up heatpipes to a fin stack.",
                flowSteps: ["CPU Generates Heat", "Contact Plate Absorbs Heat", "Coolant / Heatpipe Transfers Heat", "Radiator / Fin Stack Dissipates to Air"],
                specifications: [
                    { label: "Type",          value: "Air tower / 240 mm / 360 mm AIO" },
                    { label: "Fan Speed",     value: "500 – 2000 RPM" },
                    { label: "TDP Support",   value: "Up to 280 W (high-end)" },
                    { label: "Noise",         value: "25 – 40 dB at load" }
                ],
                connectedTo: ["cpu"],
                commonProblems: [
                    { title: "AIO Pump Failure", description: "The pump in a liquid cooler can fail silently, causing rapid overheating during gaming." },
                    { title: "Poor Thermal Paste Application", description: "Insufficient or improperly applied thermal paste creates air gaps, significantly increasing CPU temperatures." }
                ],
                fact: "Thermal paste fills microscopic air gaps between the CPU and cooler — without it, temperatures could increase by 20–30°C.",
                iconKey: "fan"
            },
            {
                id: "casefans",
                name: "Case / Chassis Fans",
                shortDescription: "Move airflow through the case to cool all internal components.",
                description: "Case fans create a directed airflow path through the chassis, drawing cool air in from the front/bottom and expelling hot air from the rear/top. Proper fan configuration dramatically reduces temperatures for all components.",
                function: "Circulate air through the PC case to cool all internal components.",
                howItWorks: "Intake fans draw cool external air over components like the GPU and storage. Exhaust fans expel the heated air out. The goal is positive or neutral airflow pressure to prevent unfiltered dust entry while maintaining effective cooling.",
                flowSteps: ["Intake Fans Draw Cool Air In", "Air Flows Over Hot Components", "Components Transfer Heat to Air", "Exhaust Fans Push Hot Air Out"],
                specifications: [
                    { label: "Size",         value: "120 mm / 140 mm typical" },
                    { label: "Speed",        value: "300 – 1800 RPM (PWM)" },
                    { label: "Airflow",      value: "30 – 90 CFM per fan" },
                    { label: "Noise",        value: "15 – 35 dB" }
                ],
                connectedTo: ["psu", "motherboard"],
                commonProblems: [
                    { title: "Dust Buildup", description: "Filters and fan blades accumulate dust over months, reducing airflow and increasing temperatures." },
                    { title: "Fan Bearing Wear", description: "Older fans develop bearing noise; ARGB fans with shorter lifespan LEDs may fail before the bearings." }
                ],
                fact: "Placing fans to create a front-to-back airflow path is more effective than random placement — hot air naturally rises, helping rear/top exhausts.",
                iconKey: "fan"
            },
            {
                id: "rgb",
                name: "RGB Lighting Controller",
                shortDescription: "Controls addressable LED lighting on fans, cases, and peripherals.",
                description: "The RGB controller manages individually addressable LEDs (ARGB) across fans, CPU coolers, RAM sticks, and the case. It connects to the motherboard's ARGB header and is controlled by manufacturer software.",
                function: "Controls and synchronises decorative LED lighting throughout the PC build.",
                howItWorks: "Each addressable LED in an ARGB strip has its own control chip. The controller sends a serial data signal specifying the exact colour (R, G, B value) and brightness for every individual LED. Software lets users animate these with predefined or custom effects.",
                flowSteps: ["Software Sends Colour Data", "Controller Decodes Signal", "Signal Sent to Each LED Chip", "Each LED Displays Target Colour"],
                specifications: [
                    { label: "LED Type",      value: "WS2812B / SK6812 ARGB" },
                    { label: "Colour Depth",  value: "16.7 million colours (24-bit)" },
                    { label: "Connector",     value: "3-pin 5V ARGB header" },
                    { label: "Control",       value: "Software / physical button" }
                ],
                connectedTo: ["motherboard"],
                commonProblems: [
                    { title: "Software Conflicts", description: "Different manufacturer lighting software (iCUE, Armoury Crate, etc.) can conflict and cause erratic lighting." },
                    { title: "LED Strip Failure", description: "Individual LED chips can fail, leaving dark spots in a lighting strip." }
                ],
                fact: "ARGB lighting has no functional impact on PC performance — it is purely aesthetic, consuming only a few watts at most.",
                iconKey: "light"
            },
            {
                id: "output",
                name: "Monitor Connection (HDMI/DisplayPort)",
                shortDescription: "Digital interface that sends video signal from GPU to the monitor.",
                description: "DisplayPort and HDMI are digital interfaces that carry video, audio, and metadata from the GPU to the monitor. DisplayPort is preferred for gaming due to its higher bandwidth, adaptive sync support, and daisy-chaining capability.",
                function: "Transmits digital video and audio signals from the GPU to the display.",
                howItWorks: "The GPU generates a digital pixel stream for each frame. DisplayPort encodes this as differential signal pairs (lanes) and transmits them over the cable. The monitor's scaler decodes the signal and drives the panel accordingly.",
                flowSteps: ["GPU Renders Frame", "Frame Encoded as Digital Signal", "Signal Transmitted via DP / HDMI Cable", "Monitor Decodes & Displays Frame"],
                specifications: [
                    { label: "DisplayPort",   value: "2.1 — up to 80 Gbps" },
                    { label: "HDMI",          value: "2.1 — up to 48 Gbps" },
                    { label: "Max Res (DP)",  value: "16K @ 60 Hz (DP 2.1)" },
                    { label: "VRR Support",   value: "G-Sync / FreeSync (DP/HDMI)" }
                ],
                connectedTo: ["gpu"],
                commonProblems: [
                    { title: "No Signal", description: "Loose cables, wrong input source selected on the monitor, or a GPU driver crash can all cause 'no signal' errors." },
                    { title: "Cable Bandwidth Limit", description: "Cheap HDMI 2.0 cables cannot carry 4K 120 Hz signals; always use cables rated for your target resolution and refresh rate." }
                ],
                fact: "DisplayPort 2.1 has enough bandwidth to drive a 16K monitor — far beyond any display commercially available today.",
                iconKey: "display"
            }
        ]
    },

    // =========================================================
    // 4. CAMERA
    // =========================================================
    {
        id: "camera",
        name: "Camera",
        category: "Photography & Video",
        shortDescription: "Digital device for capturing photos and recording video.",
        description: "A digital camera captures images and video by focusing light through a lens onto an electronic image sensor. Modern cameras range from compact point-and-shoot models to professional mirrorless systems capable of cinema-quality footage.",
        iconKey: "camera",
        facts: {
            "Category":    "Photography & Video",
            "Typical Use": "Photography & Filmmaking",
            "Components":  "10",
            "Complexity":  "High"
        },
        components: [
            {
                id: "sensor",
                name: "Image Sensor (CMOS/CCD)",
                shortDescription: "Converts incoming light into digital image data — the camera's eye.",
                description: "The image sensor is a silicon chip covered in millions of photosensitive pixels. Each pixel converts photons of light into electrical charge. A CMOS sensor reads these charges row by row, producing the raw image data the processor then refines.",
                function: "Converts optical light into digital electrical signals to form a raw image.",
                howItWorks: "When the shutter opens, photons hit each pixel's photodiode, generating a small electrical charge proportional to light intensity. Colour is determined by red, green, and blue filters over alternating pixels (Bayer pattern). The ADC converts the analogue charges to digital values.",
                flowSteps: ["Shutter Opens", "Photons Hit Photodiodes", "Charges Converted to Digital Values", "Raw Data Sent to Image Processor"],
                specifications: [
                    { label: "Resolution",   value: "20 – 61 MP (full frame)" },
                    { label: "Sensor Size",  value: "Full Frame / APS-C / MFT" },
                    { label: "Type",         value: "CMOS (BSI / stacked)" },
                    { label: "ISO Range",    value: "50 – 102,400 expanded" }
                ],
                connectedTo: ["processor", "lens", "shutter"],
                commonProblems: [
                    { title: "Sensor Dust", description: "Dust settling on the sensor during lens changes appears as dark spots in images, especially at small apertures." },
                    { title: "Hot Pixels", description: "Individual pixels can malfunction and always output maximum brightness, appearing as white dots in photos." }
                ],
                fact: "A 45 MP full-frame sensor captures enough detail to produce a billboard-sized print at full quality.",
                iconKey: "sensor"
            },
            {
                id: "lens",
                name: "Lens System",
                shortDescription: "Focuses light onto the sensor; determines zoom, aperture and sharpness.",
                description: "The camera lens is a precision optical system of multiple glass elements that bend and focus incoming light precisely onto the image sensor. Aperture blades inside the lens control how much light passes through and influence depth of field.",
                function: "Focuses light from the scene accurately onto the image sensor plane.",
                howItWorks: "Light enters the lens and passes through a series of curved glass elements that bend rays to converge at exactly the sensor plane. Moving the focus element group changes the distance light travels inside the lens, shifting focus from near to far subjects.",
                flowSteps: ["Light Enters Front Element", "Glass Elements Bend Light Rays", "Rays Converge at Focal Plane", "Sharp Image Formed on Sensor"],
                specifications: [
                    { label: "Focal Length", value: "14 mm – 600 mm (varies)" },
                    { label: "Aperture",     value: "f/1.2 – f/22 (varies)" },
                    { label: "Elements",     value: "6 – 20+ glass elements" },
                    { label: "Mount",        value: "RF / Z / E / L mount (varies)" }
                ],
                connectedTo: ["sensor", "autofocus", "ois"],
                commonProblems: [
                    { title: "Lens Fungus", description: "Storing a lens in humid conditions can allow fungal growth on internal glass elements, causing hazy images." },
                    { title: "Front Element Scratches", description: "Scratches on the front glass element cause lens flare and reduced contrast in bright conditions." }
                ],
                fact: "A professional telephoto lens can contain up to 25 individual glass elements, precisely shaped and coated to minimise distortion.",
                iconKey: "camera"
            },
            {
                id: "processor",
                name: "Image Processor (DIGIC / EXPEED)",
                shortDescription: "Processes raw sensor data into a final photo or video file.",
                description: "The image processor is a dedicated chip that takes the raw electrical data from the sensor and applies a pipeline of algorithms — noise reduction, colour science, sharpening, and compression — to produce the final JPEG or video file at high speed.",
                function: "Converts raw sensor data into finished photos and videos through algorithmic processing.",
                howItWorks: "Raw sensor data flows into the processor, which applies white balance correction, demosaicing (interpreting the Bayer colour filter pattern), noise reduction, and sharpening. It then compresses the result into JPEG or H.265 video and writes it to the memory card.",
                flowSteps: ["Raw Data from Sensor Received", "Demosaicing & White Balance Applied", "Noise Reduction & Sharpening", "Compressed File Written to Card"],
                specifications: [
                    { label: "Burst Speed",   value: "20 – 30+ RAW frames/second" },
                    { label: "Video Output",  value: "4K 120fps / 8K 30fps" },
                    { label: "Buffer",        value: "On-chip DRAM cache" },
                    { label: "Examples",      value: "Canon DIGIC X, Nikon EXPEED 7" }
                ],
                connectedTo: ["sensor", "memcard", "viewfinder"],
                commonProblems: [
                    { title: "Buffer Overflow", description: "Shooting RAW at maximum burst fills the internal buffer, forcing the camera to pause and write to the card." },
                    { title: "Overheating During Video", description: "Extended 4K/8K recording generates significant heat in the image processor, which may shut the camera down." }
                ],
                fact: "Canon's DIGIC X processor can handle over 1 billion pixels per second — fast enough to shoot 45 MP photos at 20 frames per second.",
                iconKey: "chip"
            },
            {
                id: "shutter",
                name: "Shutter Mechanism",
                shortDescription: "Controls how long the sensor is exposed to light during a shot.",
                description: "The mechanical shutter is a curtain system that opens and closes in front of the sensor to control the exposure duration. Modern cameras also feature electronic shutters which expose the sensor by reading it out row by row without any moving parts.",
                function: "Controls the duration of light exposure reaching the image sensor.",
                howItWorks: "In a focal-plane shutter, a first curtain opens to begin exposure, and a second curtain follows to end it. The gap between them controls the shutter speed. At very fast speeds, both curtains travel simultaneously, forming a moving slit.",
                flowSteps: ["Shutter Button Pressed", "First Curtain Opens", "Sensor Exposed for Set Duration", "Second Curtain Closes"],
                specifications: [
                    { label: "Speed Range",    value: "30 seconds – 1/8000 sec" },
                    { label: "Flash Sync",     value: "1/200 – 1/250 sec (mechanical)" },
                    { label: "Durability",     value: "200,000 – 500,000 actuations" },
                    { label: "Silent Mode",    value: "Electronic shutter (no noise)" }
                ],
                connectedTo: ["sensor", "processor"],
                commonProblems: [
                    { title: "Shutter Wear", description: "Mechanical shutters have a finite lifespan; approaching the rated actuations may cause inconsistent exposures." },
                    { title: "Rolling Shutter Distortion", description: "Electronic shutters read the sensor row by row; fast-moving subjects can appear distorted (skewed) in the image." }
                ],
                fact: "Some professional mirrorless cameras can shoot at 120 frames per second using a fully silent electronic shutter with no moving parts at all.",
                iconKey: "sensor"
            },
            {
                id: "autofocus",
                name: "Autofocus Module",
                shortDescription: "Rapidly adjusts the lens to keep subjects sharp and in focus.",
                description: "Modern autofocus systems use Phase Detection AF (PDAF) pixels embedded in the sensor to instantly measure whether a subject is in front of or behind the current focal plane, allowing near-instantaneous focus correction.",
                function: "Automatically adjusts the lens focus to keep the subject sharp.",
                howItWorks: "PDAF pixels are split into left-half and right-half pairs. By comparing how much the images from each half are offset, the camera's AF processor determines focus error magnitude and direction. A motor in the lens then shifts the focus group to correct it.",
                flowSteps: ["PDAF Pixels Sample Light", "Left & Right Images Compared", "Focus Error Calculated", "Lens Motor Corrects Focus"],
                specifications: [
                    { label: "Coverage",      value: "Up to 100% frame area" },
                    { label: "AF Points",     value: "Up to 1053 selectable zones" },
                    { label: "Detection",     value: "Eye / face / animal / vehicle" },
                    { label: "Speed",         value: "< 0.03 seconds (high-end)" }
                ],
                connectedTo: ["lens", "processor"],
                commonProblems: [
                    { title: "Back Focus / Front Focus", description: "Mechanical tolerances can cause the camera to consistently focus slightly behind or in front of the intended subject." },
                    { title: "AF Hunting in Low Light", description: "In very dark conditions, the AF system may struggle to find enough contrast, causing repeated focus adjustments." }
                ],
                fact: "Eye-detection AF uses machine learning to identify and lock onto the nearest eye in frame, even when the subject is partially obscured.",
                iconKey: "sensor"
            },
            {
                id: "viewfinder",
                name: "Viewfinder / LCD Screen",
                shortDescription: "Lets the photographer frame the shot and review captured images.",
                description: "Cameras feature an electronic viewfinder (EVF) for eye-level framing and a rear LCD screen for menu navigation and image review. The EVF shows a live feed from the sensor, including a real-time exposure preview.",
                function: "Provides a live preview of the scene and displays camera menus and captured images.",
                howItWorks: "The EVF contains a miniature OLED display and a magnifying eyepiece. The sensor continuously outputs a low-resolution live view stream, which the image processor scales and sends to the EVF. The LCD screen uses a touchscreen panel for direct menu interaction.",
                flowSteps: ["Sensor Outputs Live Stream", "Processor Scales to EVF Resolution", "EVF Displays Preview to Eye", "Rear LCD Mirrors View or Shows Menus"],
                specifications: [
                    { label: "EVF Resolution", value: "3.68 – 9.44 Mpx OLED" },
                    { label: "LCD Size",       value: "2.95 – 3.2 inches" },
                    { label: "LCD Touch",      value: "Fully articulating touchscreen" },
                    { label: "Magnification",  value: "0.70 – 0.90× (EVF)" }
                ],
                connectedTo: ["processor"],
                commonProblems: [
                    { title: "LCD Backlight Failure", description: "The rear LCD backlight can fail over time, making the screen very dim or completely dark." },
                    { title: "EVF Blackout during Burst", description: "Fast burst shooting causes brief EVF blackouts as the sensor is read between frames." }
                ],
                fact: "High-end EVFs have faster refresh rates than most PC monitors, showing 240 fps previews with almost zero perceived lag.",
                iconKey: "display"
            },
            {
                id: "flash",
                name: "Flash Unit",
                shortDescription: "Provides a burst of light to illuminate dark scenes.",
                description: "The built-in flash is a xenon or LED unit mounted on the camera body. It fires a brief, bright burst of light synchronised with the shutter opening, illuminating subjects in low-light conditions. External speedlights offer much more power and flexibility.",
                function: "Emits a brief burst of bright light to properly expose subjects in dark conditions.",
                howItWorks: "A capacitor is charged to a high voltage over seconds. When the shutter opens, the flash control circuit discharges the capacitor through a xenon gas tube almost instantaneously, producing an extremely bright, short burst of white light.",
                flowSteps: ["Capacitor Charges to High Voltage", "Shutter Opens", "Circuit Discharges Capacitor through Tube", "Xenon Gas Produces Light Burst"],
                specifications: [
                    { label: "Guide Number",  value: "12 – 15 m at ISO 100" },
                    { label: "Sync Speed",    value: "1/200 sec (mechanical)" },
                    { label: "Recycle Time",  value: "~3 – 6 seconds" },
                    { label: "Colour Temp",   value: "~5500 K (daylight)" }
                ],
                connectedTo: ["processor", "battery"],
                commonProblems: [
                    { title: "Red-Eye Effect", description: "Flash reflecting off retinal blood vessels causes subjects to appear to have red eyes in photos." },
                    { title: "Harsh Shadows", description: "Direct on-camera flash produces flat lighting with hard shadows behind the subject." }
                ],
                fact: "The xenon flash in a camera fires for as little as 1/50,000 of a second — fast enough to freeze almost any subject.",
                iconKey: "light"
            },
            {
                id: "battery",
                name: "Battery Pack",
                shortDescription: "Rechargeable cell that powers all camera electronics.",
                description: "Camera batteries are compact lithium-ion packs designed to deliver the short bursts of high current the flash capacitor demands, alongside steady current for the EVF, processor, and motors. Battery life is measured in shots per charge.",
                function: "Supplies regulated electrical power to all camera components.",
                howItWorks: "A battery management chip monitors cell voltage and temperature. The camera body negotiates with the battery chip to confirm authenticity and check charge level. Power is distributed to the sensor, processor, motors, EVF, and flash circuitry through dedicated regulators.",
                flowSteps: ["Battery Inserted & Authenticated", "Voltage Regulator Distributes Power", "Components Draw Current as Needed", "BMS Monitors Level & Reports to Camera"],
                specifications: [
                    { label: "Capacity",     value: "1800 – 2400 mAh typical" },
                    { label: "Voltage",      value: "7.2 – 7.4 V nominal" },
                    { label: "Shot Life",    value: "300 – 600 shots typical" },
                    { label: "Charging",     value: "In-camera USB-C or external" }
                ],
                connectedTo: ["processor"],
                commonProblems: [
                    { title: "Third-Party Battery Issues", description: "Non-OEM batteries may be rejected by the camera firmware or provide inaccurate charge readings." },
                    { title: "Cold Weather Drain", description: "Lithium cells lose significant capacity in cold temperatures, reducing shot count dramatically in winter." }
                ],
                fact: "Professional sports photographers carry 10+ batteries for a full day of shooting, swapping them between matched pairs kept warm in pockets.",
                iconKey: "battery"
            },
            {
                id: "memcard",
                name: "Memory Card Slot",
                shortDescription: "Accepts SD or CFexpress cards to store photos and videos.",
                description: "The memory card slot interfaces with removable storage cards where photos and videos are permanently saved. High-speed CFexpress cards are essential for continuous 4K/8K video and high-speed burst RAW photography.",
                function: "Provides an interface for removable storage cards to save photos and videos.",
                howItWorks: "When the image processor finishes processing a photo, it sends the compressed file data to the card controller over the memory interface bus. The controller writes the data to the card's NAND flash. Professional cameras have dual slots to write backup copies simultaneously.",
                flowSteps: ["Processed Image File Ready", "Controller Opens Write Buffer", "Data Written to Card NAND Flash", "File Saved & Thumbnail Generated"],
                specifications: [
                    { label: "SD Card Speed",  value: "UHS-II: up to 312 MB/s" },
                    { label: "CFexpress B",    value: "Up to 2000 MB/s read" },
                    { label: "CFexpress A",    value: "Up to 800 MB/s read" },
                    { label: "Dual Slots",     value: "Available on professional bodies" }
                ],
                connectedTo: ["processor"],
                commonProblems: [
                    { title: "Slow Write Speed Causes Buffer Jam", description: "A slow memory card cannot keep up with burst shooting, filling the internal buffer and halting the camera." },
                    { title: "Card Corruption", description: "Removing the card or removing power while writing can corrupt the file system, potentially losing images." }
                ],
                fact: "CFexpress Type B cards use the same NVMe protocol as PC SSDs — that is why they can reach 2000 MB/s write speeds.",
                iconKey: "storage"
            },
            {
                id: "ois",
                name: "Image Stabilisation System",
                shortDescription: "Compensates for camera shake to produce sharper images.",
                description: "Optical Image Stabilisation (OIS) counteracts small involuntary camera movements during handheld shooting. Lens-based OIS moves a lens element group, while body-based IBIS (In-Body IS) physically moves the sensor using electromagnets.",
                function: "Reduces blur from camera shake by physically offsetting movement during exposure.",
                howItWorks: "Gyroscopes inside the camera detect rotation and tilt. A microcontroller calculates how far the sensor or lens element must move to compensate. Electromagnets or voice coil motors move the stabilisation element in the opposite direction in real time during the exposure.",
                flowSteps: ["Gyroscope Detects Camera Movement", "Controller Calculates Offset Needed", "Electromagnet Moves Sensor / Lens Element", "Movement Cancelled — Image Stays Sharp"],
                specifications: [
                    { label: "Stops of Stabilisation", value: "5 – 8 stops (combined OIS + IBIS)" },
                    { label: "Movement Type",          value: "Pitch, Yaw, Roll, X, Y axes" },
                    { label: "Technology",             value: "IBIS / Lens IS / Hybrid" },
                    { label: "Response Time",          value: "Milliseconds (gyro-driven)" }
                ],
                connectedTo: ["lens", "sensor"],
                commonProblems: [
                    { title: "Stabilisation Hunting", description: "In some conditions, OIS can over-correct, causing an unnatural wobble in video footage." },
                    { title: "Reduced Effectiveness on Tripod", description: "Leaving OIS active on a tripod can cause the system to over-correct against the stable mount, producing blurry images." }
                ],
                fact: "7-stop IBIS means you can hand-hold a photo at 1/8 second that would require a tripod without stabilisation — opening up low-light photography.",
                iconKey: "sensor"
            }
        ]
    },

    // =========================================================
    // 5. SMARTWATCH
    // =========================================================
    {
        id: "smartwatch",
        name: "Smartwatch",
        category: "Wearables",
        shortDescription: "Wearable device for fitness tracking, notifications, and more.",
        description: "A smartwatch is a wearable computing device worn on the wrist. It tracks health metrics, displays smartphone notifications, monitors GPS routes, and runs lightweight apps — all in a compact, always-on form factor.",
        iconKey: "smartwatch",
        facts: {
            "Category":    "Wearables",
            "Typical Use": "Health Tracking & Notifications",
            "Components":  "10",
            "Complexity":  "Medium"
        },
        components: [
            {
                id: "soc",
                name: "Processor (Low-power SoC)",
                shortDescription: "Compact chip optimised for minimal power consumption on the wrist.",
                description: "The smartwatch SoC integrates CPU cores, GPU, and wireless interfaces onto a single extremely power-efficient chip. It must balance performance for smooth UI animations against battery life — lasting multiple days on a tiny cell.",
                function: "Runs the watch OS, processes sensor data, and manages all hardware functions.",
                howItWorks: "The SoC operates mostly in a low-power sleep state, waking briefly for sensor readings or screen interactions. When the user raises their wrist, the SoC powers the display and processes the gesture in milliseconds before returning to sleep.",
                flowSteps: ["Wrist Raise Detected", "SoC Wakes from Sleep", "Display Powers On & Updates", "SoC Returns to Low-Power State"],
                specifications: [
                    { label: "CPU Cores",    value: "Dual-core (low-power ARM)" },
                    { label: "Process Node", value: "10 nm – 5 nm" },
                    { label: "RAM",          value: "1 – 2 GB" },
                    { label: "Storage",      value: "16 – 64 GB flash" }
                ],
                connectedTo: ["display", "battery", "wireless"],
                commonProblems: [
                    { title: "Performance Lag", description: "Complex watch faces or heavy apps can overwhelm the low-power SoC, causing stuttering UI." },
                    { title: "Software Bugs", description: "OS firmware bugs can cause random reboots, sensor inaccuracies, or Bluetooth connectivity issues." }
                ],
                fact: "Smartwatch SoCs use aggressive clock gating — shutting off power to unused chip blocks hundreds of times per second to save energy.",
                iconKey: "chip"
            },
            {
                id: "display",
                name: "AMOLED / LCD Display",
                shortDescription: "Always-on screen that shows time, notifications, and health data.",
                description: "Smartwatch displays are tiny but high-resolution, typically AMOLED panels that can show an always-on dim clock face at negligible power. The Always-On Display (AOD) mode works by refreshing only a few pixels with minimal current.",
                function: "Displays the time, notifications, health data, and app interfaces to the user.",
                howItWorks: "In AOD mode, most pixels are turned off (AMOLED pixels consume no power when black). Only the handful of pixels forming the clock hands or digits are illuminated. When the wrist is raised, the SoC wakes the display to full brightness.",
                flowSteps: ["Watch in Sleep / AOD Mode", "Wrist Raised — Accelerometer Triggers", "SoC Powers Display to Full Brightness", "Display Returns to AOD After Timeout"],
                specifications: [
                    { label: "Resolution",    value: "396×484 px typical" },
                    { label: "Panel Type",    value: "LTPO AMOLED" },
                    { label: "Refresh Rate",  value: "1 – 60 Hz (variable)" },
                    { label: "Brightness",    value: "Up to 2000 nits peak" }
                ],
                connectedTo: ["soc", "haptic"],
                commonProblems: [
                    { title: "Screen Burn-In", description: "AMOLED panels can develop permanent ghost images if a static element is displayed at full brightness for extended periods." },
                    { title: "Scratched Glass", description: "Despite sapphire or Gorilla Glass protection, the display can scratch from keys, sand, or hard surfaces." }
                ],
                fact: "LTPO displays dynamically shift refresh rate from 1 Hz when static to 60 Hz when animating, saving significant battery compared to fixed 60 Hz.",
                iconKey: "display"
            },
            {
                id: "heartrate",
                name: "Heart Rate Sensor",
                shortDescription: "Uses optical LEDs to measure blood flow and calculate heart rate.",
                description: "The optical heart rate sensor (PPG — Photoplethysmography) uses green LEDs to shine light into the skin on the wrist. Blood absorbs green light, so as blood pulses through capillaries with each heartbeat, the reflected light intensity fluctuates rhythmically.",
                function: "Measures heart rate by detecting blood flow changes using optical light sensors.",
                howItWorks: "Green LEDs illuminate the wrist capillaries. A photodetector measures reflected light intensity. Blood absorbs more green light when a pulse wave passes, causing a dip in reflected intensity. The SoC analyses the oscillation frequency to calculate beats per minute.",
                flowSteps: ["Green LEDs Illuminate Wrist", "Photodetector Measures Reflected Light", "SoC Analyses Oscillation Frequency", "Heart Rate Calculated & Displayed"],
                specifications: [
                    { label: "LED Colour",    value: "Green (520 nm) primary" },
                    { label: "Sampling Rate", value: "Up to 100 Hz" },
                    { label: "Accuracy",      value: "±5 BPM typical" },
                    { label: "Modes",         value: "Continuous / On-demand" }
                ],
                connectedTo: ["soc"],
                commonProblems: [
                    { title: "Motion Artefacts", description: "Intense wrist movements during exercise can confuse the optical sensor, producing inaccurate readings." },
                    { title: "Poor Fit", description: "A loose watch band breaks skin contact, reducing light return and causing inaccurate or failed readings." }
                ],
                fact: "Modern smartwatches can detect atrial fibrillation (an irregular heartbeat) using their optical sensors — a potentially life-saving capability.",
                iconKey: "sensor"
            },
            {
                id: "imu",
                name: "Accelerometer & Gyroscope",
                shortDescription: "Tracks movement, orientation, and detects gestures and steps.",
                description: "The Inertial Measurement Unit (IMU) combines an accelerometer and gyroscope on a single chip. The accelerometer measures linear acceleration; the gyroscope measures angular rotation. Together they track every wrist movement for step counting, activity recognition, and fall detection.",
                function: "Detects wrist movement, orientation, steps, and gestures using motion sensing.",
                howItWorks: "The MEMS accelerometer contains microscopic silicon beams that flex when the device accelerates. The gyroscope uses a vibrating mass that deflects when rotated (Coriolis effect). The SoC fuses both data streams to accurately track 3D motion.",
                flowSteps: ["Wrist Moves", "MEMS Beams Deflect", "Capacitance Change Measured", "SoC Fuses Data to Calculate Motion"],
                specifications: [
                    { label: "Axes",          value: "6-axis (3 accel + 3 gyro)" },
                    { label: "Sampling Rate", value: "Up to 1600 Hz" },
                    { label: "Range (Accel)", value: "±16 g" },
                    { label: "Range (Gyro)",  value: "±2000 °/sec" }
                ],
                connectedTo: ["soc"],
                commonProblems: [
                    { title: "Step Count Inaccuracy", description: "Repetitive non-walking motions (e.g., clapping or driving on rough roads) can falsely register as steps." },
                    { title: "Calibration Drift", description: "Gyroscopes can develop small drift errors over time, slightly affecting orientation accuracy." }
                ],
                fact: "The fall detection feature in smartwatches uses the IMU to detect the specific acceleration pattern of a person falling and can automatically call emergency services.",
                iconKey: "sensor"
            },
            {
                id: "gps",
                name: "GPS Module",
                shortDescription: "Tracks outdoor routes and location during exercise without a phone.",
                description: "The built-in GPS module allows the smartwatch to independently track runs, walks, and cycling routes without needing to carry a smartphone. It records a GPS breadcrumb trail that maps the exact path taken.",
                function: "Determines precise geographic location using satellite signals for route tracking.",
                howItWorks: "The GPS module's antenna receives signals from multiple satellites. By measuring signal travel times, it calculates distance to each satellite. With four or more satellites in view, it can triangulate latitude, longitude, and altitude with metre-level accuracy.",
                flowSteps: ["Satellite Signals Received by Antenna", "Signal Travel Times Measured", "Distances to Satellites Calculated", "Position Triangulated & Route Logged"],
                specifications: [
                    { label: "Systems",      value: "GPS + GLONASS + Galileo" },
                    { label: "Accuracy",     value: "~3 – 5 metres" },
                    { label: "Fix Time",     value: "5 – 30 sec (cold start)" },
                    { label: "Power Impact", value: "High — reduces battery to ~7 hrs" }
                ],
                connectedTo: ["soc", "wireless"],
                commonProblems: [
                    { title: "Poor Satellite Signal", description: "Dense urban areas, deep forests, or indoor locations can block satellite signals and prevent a GPS fix." },
                    { title: "Battery Drain", description: "GPS is the biggest power consumer in a smartwatch — continuous GPS use can deplete the battery within hours." }
                ],
                fact: "Dual-band GPS watches receive on both L1 and L5 frequencies simultaneously, greatly improving accuracy in urban canyons where signals reflect off buildings.",
                iconKey: "location"
            },
            {
                id: "battery",
                name: "Battery",
                shortDescription: "Small lithium-polymer cell — capacity is crucial for wearables.",
                description: "The smartwatch battery is a custom-shaped lithium-polymer cell designed to fit the curved interior of the watch body. Despite its small size (200–450 mAh), aggressive power management allows it to last 1–2 weeks for basic watches, or 1–2 days for feature-rich GPS models.",
                function: "Stores and supplies electrical energy to all smartwatch components.",
                howItWorks: "The PMIC constantly monitors battery voltage and dynamically adjusts the power delivered to each component — waking sensors only when needed, dimming the display, and suspending GPS to maximise run time between charges.",
                flowSteps: ["Battery Discharges", "PMIC Monitors Voltage", "Power Allocated by Priority", "Low Battery Alerts User to Charge"],
                specifications: [
                    { label: "Capacity",     value: "200 – 450 mAh" },
                    { label: "Type",         value: "Li-Polymer (custom shape)" },
                    { label: "Charging",     value: "Wireless (MagSafe / Qi)" },
                    { label: "Life",         value: "18 hrs – 14 days (mode-dependent)" }
                ],
                connectedTo: ["soc"],
                commonProblems: [
                    { title: "Battery Swelling", description: "A damaged or overcharged Li-Po cell can swell, making the watch difficult or impossible to close." },
                    { title: "Reduced Run Time", description: "After 1–2 years, battery capacity degrades noticeably, requiring more frequent daily charging." }
                ],
                fact: "The Apple Watch Series 9 battery holds only 308 mAh — roughly 6% of the capacity of a typical smartphone battery.",
                iconKey: "battery"
            },
            {
                id: "wireless",
                name: "Bluetooth & Wi-Fi Module",
                shortDescription: "Syncs data with a smartphone and connects to home networks.",
                description: "The wireless module handles Bluetooth and often Wi-Fi connectivity. Bluetooth Low Energy (BLE) maintains a persistent low-power link to the paired smartphone for notifications, while Wi-Fi allows OS updates and streaming without the phone nearby.",
                function: "Connects the smartwatch to smartphones and Wi-Fi networks for data sync.",
                howItWorks: "BLE advertises the watch's presence and maintains a connection to the paired phone using minimal energy. When in range of a known Wi-Fi network, the watch can switch to Wi-Fi for faster large data transfers such as software updates or music sync.",
                flowSteps: ["BLE Connection to Phone Maintained", "Notifications Pushed from Phone", "Wi-Fi Used for Large Transfers", "Data Synced to Health App"],
                specifications: [
                    { label: "Bluetooth",  value: "5.0 BLE" },
                    { label: "Wi-Fi",      value: "802.11b/g/n (2.4 GHz)" },
                    { label: "Range",      value: "~10 m (BLE), ~30 m (Wi-Fi)" },
                    { label: "LTE Option", value: "Available on cellular models" }
                ],
                connectedTo: ["soc", "gps"],
                commonProblems: [
                    { title: "Intermittent Disconnection", description: "Bluetooth connections can drop when the phone is too far away or walls attenuate the signal." },
                    { title: "Pairing Failure", description: "Firmware bugs or cache issues can prevent the watch from pairing with the phone, requiring a reset." }
                ],
                fact: "Cellular smartwatch models include a tiny eSIM allowing them to make calls and use data independently — without any smartphone nearby.",
                iconKey: "wireless"
            },
            {
                id: "spo2",
                name: "Blood Oxygen (SpO2) Sensor",
                shortDescription: "Measures blood oxygen saturation levels for health monitoring.",
                description: "The SpO2 sensor uses red and infrared LEDs to measure how much oxygen is carried by haemoglobin in the blood. Well-oxygenated blood absorbs more infrared light; deoxygenated blood absorbs more red light. The ratio of absorption determines the oxygen saturation percentage.",
                function: "Estimates blood oxygen saturation (SpO2) level using optical absorption.",
                howItWorks: "Red (~660 nm) and infrared (~940 nm) LEDs alternately illuminate the wrist. A photodetector measures how much of each wavelength is absorbed versus reflected. The microcontroller calculates the ratio (R value) and maps it to an SpO2 percentage.",
                flowSteps: ["Red & IR LEDs Illuminate Wrist", "Photodetector Measures Absorption", "Ratio of Red to IR Calculated", "SpO2 Percentage Estimated"],
                specifications: [
                    { label: "LED Wavelengths",  value: "660 nm red + 940 nm infrared" },
                    { label: "Normal Range",     value: "95 – 100% SpO2" },
                    { label: "Accuracy",         value: "±2 – 3% under ideal conditions" },
                    { label: "Use Case",         value: "Sleep apnoea screening, altitude" }
                ],
                connectedTo: ["soc"],
                commonProblems: [
                    { title: "Skin Pigmentation Interference", description: "Darker skin tones can affect the accuracy of optical SpO2 readings, a known limitation of wrist-based sensors." },
                    { title: "Movement Artefacts", description: "Any wrist movement during a reading interferes with the optical signal and produces inaccurate results." }
                ],
                fact: "Medical-grade pulse oximeters use the same optical principle as smartwatch SpO2 sensors but are calibrated with clinical-grade precision.",
                iconKey: "sensor"
            },
            {
                id: "haptic",
                name: "Haptic Feedback Motor",
                shortDescription: "Generates vibrations for notification alerts and touch responses.",
                description: "The haptic motor creates precise tactile sensations on the wrist for notifications, alarms, and navigation turn-by-turn cues. Modern smartwatches use a linear resonant actuator (LRA) rather than an old eccentric rotating mass motor for faster, more precise vibration patterns.",
                function: "Produces tactile vibration feedback for alerts, navigation, and UI interactions.",
                howItWorks: "An LRA contains a magnet and coil. When AC current is applied at the resonant frequency, the magnet vibrates linearly at high precision. Software controls waveform shape, duration, and intensity to create distinct patterns users learn to associate with different notifications.",
                flowSteps: ["Notification Triggered", "SoC Sends Haptic Pattern Command", "LRA Vibrates at Specified Pattern", "User Feels Alert on Wrist"],
                specifications: [
                    { label: "Type",         value: "Linear Resonant Actuator (LRA)" },
                    { label: "Response",     value: "< 5 ms actuation time" },
                    { label: "Patterns",     value: "Software-programmable" },
                    { label: "Power",        value: "Low — negligible battery impact" }
                ],
                connectedTo: ["soc", "display"],
                commonProblems: [
                    { title: "Weak Haptics", description: "After extended use, the LRA motor can weaken, producing less noticeable vibrations." },
                    { title: "Mechanical Rattle", description: "A loose LRA can produce an audible rattling sound when the watch is shaken." }
                ],
                fact: "The Taptic Engine in Apple Watch can simulate the sensation of a tap, a click, or a heartbeat through software-controlled haptic patterns.",
                iconKey: "motor"
            },
            {
                id: "audio",
                name: "Microphone & Speaker",
                shortDescription: "Enables voice assistants, calls, and audio notifications.",
                description: "The integrated microphone and speaker allow the smartwatch to handle phone calls, voice assistant commands (Siri, Google Assistant), and audio notifications — eliminating the need to reach for a phone for quick interactions.",
                function: "Captures voice input and outputs audio for calls, voice assistants, and alerts.",
                howItWorks: "A MEMS microphone converts pressure waves (sound) into electrical signals. Noise-cancellation algorithms filter wind and motion noise. The speaker uses a small membrane driven by a magnetic coil to produce sound, though volume is naturally limited by size.",
                flowSteps: ["Voice Command Spoken", "MEMS Microphone Captures Sound", "Noise Cancellation Filters Signal", "SoC Processes & Responds"],
                specifications: [
                    { label: "Mic Type",      value: "MEMS (multi-microphone array)" },
                    { label: "Speaker",       value: "Micro speaker, <0.5 W" },
                    { label: "Noise Cancel",  value: "Beamforming software" },
                    { label: "Use",           value: "Calls, Siri/Assistant, alerts" }
                ],
                connectedTo: ["soc"],
                commonProblems: [
                    { title: "Muffled Audio", description: "Dust or water in the speaker mesh can dampen sound output, making calls hard to hear." },
                    { title: "Voice Command Failures", description: "Background noise in busy environments can prevent voice assistants from correctly recognising commands." }
                ],
                fact: "Smartwatch speakers are some of the world's smallest functional speakers, using advanced materials to produce surprisingly clear audio from millimetre-thin membranes.",
                iconKey: "audio"
            }
        ]
    },

    // =========================================================
    // 6. DRONE
    // =========================================================
    {
        id: "drone",
        name: "Drone",
        category: "Aerial Devices",
        shortDescription: "Unmanned aerial vehicle with camera and remote control capability.",
        description: "A drone (UAV) is a flying machine operated remotely or autonomously using an onboard computer, sensors, and multiple rotors. Consumer drones are quadcopters — four motors provide lift and directional control by varying relative spin speeds.",
        iconKey: "drone",
        facts: {
            "Category":    "Aerial Devices",
            "Typical Use": "Aerial Photography & Surveying",
            "Components":  "10",
            "Complexity":  "High"
        },
        components: [
            {
                id: "fcu",
                name: "Flight Controller (FCU)",
                shortDescription: "The drone's computer — reads sensors and adjusts motor speeds to fly.",
                description: "The Flight Controller is the central computer that makes autonomous flight possible. It reads data from gyroscopes, accelerometers, GPS, and barometer hundreds of times per second and instantly adjusts each motor's speed to keep the drone stable in the air.",
                function: "Reads all sensor data and controls motor speeds to maintain stable flight.",
                howItWorks: "The FCU runs a PID (Proportional-Integral-Derivative) control algorithm. If a gust tilts the drone, the gyroscope detects the tilt angle. The PID algorithm instantly calculates how much to increase power to the low-side motors and decrease it on the high side to restore level flight.",
                flowSteps: ["Sensors Report Orientation", "PID Algorithm Detects Deviation", "Motor Speed Commands Calculated", "ESCs Execute New Motor Speeds"],
                specifications: [
                    { label: "Loop Rate",     value: "1000 – 8000 Hz (PID loop)" },
                    { label: "Processor",     value: "STM32 ARM Cortex (typical)" },
                    { label: "Sensors",       value: "IMU, barometer, magnetometer" },
                    { label: "Connectivity",  value: "UART, SPI, I2C to peripherals" }
                ],
                connectedTo: ["esc", "gps", "radio", "sensors"],
                commonProblems: [
                    { title: "Compass Interference", description: "Metal objects near the drone or strong magnetic fields can confuse the compass, causing erratic GPS-assisted flight." },
                    { title: "PID Tuning Issues", description: "Incorrectly tuned PID values cause the drone to oscillate, overshoot, or feel unresponsive to control inputs." }
                ],
                fact: "Racing drone flight controllers run their PID loop at 8000 Hz — meaning they correct the drone's attitude 8000 times every second.",
                iconKey: "chip"
            },
            {
                id: "motors",
                name: "Brushless Motors (x4)",
                shortDescription: "Electric motors that spin propellers to generate lift and thrust.",
                description: "Consumer drones use outrunner brushless DC motors. 'Outrunner' means the outer shell (with magnets) rotates around a fixed inner stator. This provides high torque at the RPM needed for propeller-driven flight without the friction and wear of brushes.",
                function: "Convert electrical energy into rotational force to spin the propellers and generate lift.",
                howItWorks: "Three-phase AC current from the ESC energises copper coils in the stator in a rotating sequence. This creates a rotating magnetic field that the permanent magnets on the outer bell follow. Diagonal motors spin in opposite directions to cancel the rotational torque that would otherwise spin the drone body.",
                flowSteps: ["ESC Sends 3-Phase Current", "Rotating Magnetic Field Created", "Outer Bell & Magnets Follow Field", "Propeller Spins — Thrust Generated"],
                specifications: [
                    { label: "KV Rating",     value: "100 – 2400 KV (speed/volt)" },
                    { label: "Max RPM",       value: "5000 – 30,000 RPM" },
                    { label: "Current Draw",  value: "5 – 40 A per motor" },
                    { label: "Efficiency",    value: "85 – 95%" }
                ],
                connectedTo: ["esc", "props", "frame"],
                commonProblems: [
                    { title: "Motor Overheating", description: "Flying in hot conditions or asking motors to produce excessive thrust causes overheating and performance loss." },
                    { title: "Foreign Object Ingestion", description: "A pebble, grass, or string caught in a motor can jam or destroy it instantly." }
                ],
                fact: "A quadcopter motor generates enough force to spin a propeller at 8000+ RPM — faster than most car engines redline.",
                iconKey: "motor"
            },
            {
                id: "esc",
                name: "Electronic Speed Controllers (ESC)",
                shortDescription: "Regulate power to each motor based on flight controller commands.",
                description: "Each motor has its own Electronic Speed Controller. The ESC receives a throttle signal from the flight controller, converts the battery's DC power into three-phase AC power, and varies the frequency to control motor speed with millisecond precision.",
                function: "Convert flight controller commands into precise motor speed by controlling three-phase power.",
                howItWorks: "The ESC contains a microcontroller and six MOSFETs. It rapidly switches the MOSFETs to synthesise three-phase AC from the battery's DC. By controlling the switching frequency and timing, it regulates the magnetic field rotation speed, directly controlling motor RPM.",
                flowSteps: ["FCU Sends Throttle Signal", "ESC Microcontroller Interprets Signal", "MOSFETs Switch to Produce 3-Phase AC", "Motor Runs at Commanded Speed"],
                specifications: [
                    { label: "Current Rating", value: "20 – 60 A continuous" },
                    { label: "Protocol",       value: "DSHOT600 / DSHOT1200" },
                    { label: "BEC",            value: "Built-in 5V regulator option" },
                    { label: "Form Factor",    value: "Individual or 4-in-1 board" }
                ],
                connectedTo: ["fcu", "motors", "battery"],
                commonProblems: [
                    { title: "ESC Desync", description: "Communication errors between the FCU and ESC cause a motor to cut out mid-flight, leading to a crash." },
                    { title: "Overheating", description: "ESCs handling maximum current without adequate airflow can overheat and shut down to protect components." }
                ],
                fact: "Modern BLHeli_32 ESCs use 32-bit ARM processors running custom firmware, providing precise motor control and real-time telemetry.",
                iconKey: "board"
            },
            {
                id: "props",
                name: "Propellers",
                shortDescription: "Rotating blades that convert motor spin into lift and directional force.",
                description: "Drone propellers are precision-engineered aerofoils. Their pitch (angle of attack) determines how much air they displace per revolution. Two propellers spin clockwise and two counter-clockwise so the yaw torques cancel and the drone body stays stable.",
                function: "Convert rotational energy from motors into thrust (lift and directional force).",
                howItWorks: "As a propeller rotates, its angled blades create a pressure difference — lower pressure above, higher below. This pressure difference generates upward lift force, identical in principle to a fixed-wing aircraft's wings. Varying the speed of individual propellers controls pitch, roll, and yaw.",
                flowSteps: ["Motor Spins Propeller", "Angled Blades Displace Air Downward", "Low Pressure Created Above Blade", "Net Upward Thrust Generated"],
                specifications: [
                    { label: "Diameter",     value: "3 – 9 inches (consumer)" },
                    { label: "Pitch",        value: "3 – 5 inches per revolution" },
                    { label: "Material",     value: "Carbon fibre / polycarbonate" },
                    { label: "Blade Count",  value: "2 – 3 blades" }
                ],
                connectedTo: ["motors", "frame"],
                commonProblems: [
                    { title: "Propeller Cracks", description: "A crash or hard landing can crack or chip propeller blades, causing vibration and reduced efficiency." },
                    { title: "Imbalance", description: "An unbalanced propeller causes vibration that shakes the drone, blurring camera footage and stressing motor bearings." }
                ],
                fact: "Carbon fibre propellers are up to 5 times stiffer than plastic ones, reducing flex at high RPM and improving efficiency and responsiveness.",
                iconKey: "fan"
            },
            {
                id: "battery",
                name: "LiPo Battery",
                shortDescription: "High-discharge lithium polymer pack that powers all drone systems.",
                description: "Drone batteries are lithium polymer (LiPo) packs specifically rated for very high discharge rates (measured in C). Unlike phone batteries, drone LiPos must deliver enormous instantaneous current — up to 100 amps or more — to power all four motors at full throttle.",
                function: "Stores and delivers high-current electrical power to all drone systems.",
                howItWorks: "Each LiPo cell stores energy as lithium ions between electrode layers. Multiple cells are connected in series (increasing voltage) and parallel (increasing capacity and current rating). Voltage varies from ~4.2V fully charged to ~3.5V depleted per cell.",
                flowSteps: ["Full Charge: 4.2V per Cell", "Flight Draws High Current from Cells", "ESCs and FCU Receive Power", "Low Voltage Alarm Triggers at ~3.5V/cell"],
                specifications: [
                    { label: "Voltage",         value: "3S–6S (11.1V – 22.2V)" },
                    { label: "Capacity",        value: "1000 – 6000 mAh" },
                    { label: "Discharge Rate",  value: "25C – 150C" },
                    { label: "Flight Time",     value: "5 – 30 minutes" }
                ],
                connectedTo: ["esc", "fcu", "camera"],
                commonProblems: [
                    { title: "Over-Discharge", description: "Flying until the battery is fully depleted permanently damages LiPo cells and can cause swelling or fire." },
                    { title: "Puncture Risk", description: "A physical puncture of a LiPo cell can cause a rapid chemical reaction producing fire — proper storage and inspection is critical." }
                ],
                fact: "A racing drone battery can discharge at 100C — meaning it could theoretically deliver its entire capacity in 36 seconds at full throttle.",
                iconKey: "battery"
            },
            {
                id: "camera",
                name: "Camera & Gimbal",
                shortDescription: "Camera captures aerial footage; the gimbal keeps it steady mid-flight.",
                description: "The camera system consists of a digital imaging sensor and lens, suspended inside a motorised 2- or 3-axis gimbal. The gimbal uses the same gyroscope-driven stabilisation principle as IBIS in cameras but keeps the entire camera pod level regardless of drone movement.",
                function: "Captures stable aerial photos and video through a motorised stabilised camera mount.",
                howItWorks: "IMU sensors in the gimbal detect any tilt or rotation. Brushless gimbal motors instantly counter these movements to keep the camera perfectly level. Even when the drone banks to fly sideways, the camera continues to point smoothly in the original direction.",
                flowSteps: ["Drone Tilts / Rotates", "Gimbal IMU Detects Change", "Brushless Motors Counter-Rotate", "Camera Remains Stable & Level"],
                specifications: [
                    { label: "Stabilisation",  value: "3-axis (pitch, roll, yaw)" },
                    { label: "Sensor",         value: "1/2 inch – 1 inch CMOS" },
                    { label: "Video",          value: "4K 60fps / 5.1K 50fps" },
                    { label: "FOV",            value: "84° – 94° typical wide angle" }
                ],
                connectedTo: ["fcu"],
                commonProblems: [
                    { title: "Gimbal Drift", description: "Over time, gimbal motors can develop a slight offset, causing the horizon to appear tilted in footage." },
                    { title: "Gimbal Resonance", description: "Vibrations from unbalanced propellers can overwhelm the gimbal's correction speed, causing jelly-like footage." }
                ],
                fact: "Consumer drone gimbals can compensate for up to ±35° of tilt in under a millisecond — making footage appear shot on a professional camera dolly.",
                iconKey: "camera"
            },
            {
                id: "gps",
                name: "GPS & Compass Module",
                shortDescription: "Provides precise positioning for stable hovering and return-to-home.",
                description: "The GPS and compass module is essential for position-hold, waypoint navigation, and the Return-to-Home (RTH) safety feature. The compass determines which direction the drone is facing, while GPS provides coordinates for holding a fixed position in mid-air.",
                function: "Provides geographic position and heading data for stable GPS-assisted flight.",
                howItWorks: "GPS satellites provide position coordinates. The compass (magnetometer) provides the drone's heading. The FCU combines both with accelerometer data to maintain a fixed hover position — correcting any wind drift by adjusting motor speeds.",
                flowSteps: ["GPS Provides Position Fix", "Compass Provides Heading", "FCU Compares to Target Position", "Motors Adjust to Correct Any Drift"],
                specifications: [
                    { label: "GPS Systems",  value: "GPS + GLONASS + Galileo" },
                    { label: "Accuracy",     value: "±1.5 metres horizontal" },
                    { label: "Satellites",   value: "Requires 6+ for flight" },
                    { label: "Compass",      value: "3-axis magnetometer" }
                ],
                connectedTo: ["fcu"],
                commonProblems: [
                    { title: "GPS Signal Loss", description: "Flying near tall buildings, bridges, or trees can block satellite signals, causing the drone to drift." },
                    { title: "Compass Calibration", description: "Flying without proper compass calibration causes erratic heading, spinning, or fly-away incidents." }
                ],
                fact: "The Return-to-Home feature works by saving the launch GPS coordinates and automatically navigating back if signal is lost or battery is critically low.",
                iconKey: "location"
            },
            {
                id: "radio",
                name: "Radio Receiver",
                shortDescription: "Receives control signals from the remote controller.",
                description: "The radio receiver picks up encrypted RC signals from the pilot's remote controller. Modern systems use 2.4 GHz frequency-hopping spread spectrum (FHSS) protocols which automatically avoid interference and provide very low latency control.",
                function: "Receives pilot control commands wirelessly from the remote controller.",
                howItWorks: "The transmitter and receiver are paired. The transmitter broadcasts stick positions (throttle, pitch, roll, yaw) as digital packets on a rapidly changing frequency. The receiver decodes these packets and forwards the channel values to the FCU many times per second.",
                flowSteps: ["Pilot Moves Sticks", "Transmitter Broadcasts Encoded Signal", "Receiver Decodes Signal", "Channel Values Sent to FCU"],
                specifications: [
                    { label: "Frequency",     value: "2.4 GHz (900 MHz long range)" },
                    { label: "Protocol",      value: "ExpressLRS / CRSF / FrSky" },
                    { label: "Latency",       value: "< 5 ms (ExpressLRS)" },
                    { label: "Range",         value: "1 – 40 km (varies by system)" }
                ],
                connectedTo: ["fcu"],
                commonProblems: [
                    { title: "Signal Interference", description: "Operating near 2.4 GHz Wi-Fi networks can cause momentary signal dropouts, triggering failsafe modes." },
                    { title: "Range Limitations", description: "Standard 2.4 GHz systems lose reliable control beyond 1–2 km; long-range antennas are needed for further distances." }
                ],
                fact: "ExpressLRS (ELRS) is an open-source RC protocol that achieves under 1 ms end-to-end latency — faster than a human can react.",
                iconKey: "wireless"
            },
            {
                id: "sensors",
                name: "Obstacle Avoidance Sensors",
                shortDescription: "Ultrasonic or vision sensors that detect and avoid obstacles.",
                description: "Consumer drones use multiple ultrasonic, infrared, or stereo vision sensors to detect obstacles in front, behind, below, and to the sides. When an obstacle is detected, the FCU stops the drone and optionally re-routes around it.",
                function: "Detect nearby obstacles and alert the flight controller to prevent collisions.",
                howItWorks: "For vision-based systems, a pair of cameras creates a stereo depth map of the environment. The FCU analyses this map for objects within a threshold distance. For ultrasonic sensors, pulses of sound are emitted and the time-of-flight of the echo determines distance.",
                flowSteps: ["Sensors Scan Environment", "Depth Map or Echo Measured", "Obstacle Distance Calculated", "FCU Slows or Halts Drone"],
                specifications: [
                    { label: "Technology",  value: "Stereo vision / ultrasonic / TOF" },
                    { label: "Range",       value: "0.3 – 30 metres (varies)" },
                    { label: "Directions",  value: "Up to omnidirectional (6-way)" },
                    { label: "Update Rate", value: "10 – 30 Hz" }
                ],
                connectedTo: ["fcu"],
                commonProblems: [
                    { title: "Thin Wire Blindness", description: "Vision sensors struggle to detect thin wires or cables against a busy background, a known crash risk." },
                    { title: "Wet or Dirty Lens", description: "Water droplets or dust on vision sensor lenses degrade the depth map accuracy and can cause false detections." }
                ],
                fact: "DJI's APAS (Advanced Pilot Assistance System) can plan a smooth path around an obstacle in real time — like a self-driving car, but in the air.",
                iconKey: "sensor"
            },
            {
                id: "frame",
                name: "Frame / Chassis",
                shortDescription: "Lightweight carbon fibre or plastic structure that holds everything.",
                description: "The drone frame is the structural skeleton that holds all components in precise positions. It determines the arm length (affecting stability vs agility), the motor-to-motor distance, and has mounting points for the FCU, camera, battery, and all electronics.",
                function: "Provides structural support and determines the physical configuration of the drone.",
                howItWorks: "The frame's arm length directly affects flight characteristics — longer arms give more stable, efficient flight; shorter arms give more agile, manoeuvrable handling. Carbon fibre is used for its exceptional stiffness-to-weight ratio, minimising vibration transmission to the camera.",
                flowSteps: ["Motors Mounted to Frame Arms", "All Electronics Secured to Body", "Vibration Dampeners Isolate FCU", "Weight Distribution Balanced"],
                specifications: [
                    { label: "Material",     value: "Carbon fibre / injection moulded plastic" },
                    { label: "Configuration", value: "Quadcopter (X or H frame)" },
                    { label: "Wheelbase",    value: "150 mm – 450 mm (tip to tip)" },
                    { label: "Weight",       value: "50 – 300 g (frame only)" }
                ],
                connectedTo: ["motors", "esc"],
                commonProblems: [
                    { title: "Arm Cracks", description: "Hard crashes often crack motor arms, causing wobble or complete structural failure during flight." },
                    { title: "Vibration Resonance", description: "A poorly designed frame can resonate at motor operating frequencies, causing jelly-like footage and sensor interference." }
                ],
                fact: "Carbon fibre drone frames are stronger than steel for their weight — a 5-inch frame that weighs just 80 g can withstand crash forces many times its own weight.",
                iconKey: "board"
            }
        ]
    }

]; // end DEVICES array
