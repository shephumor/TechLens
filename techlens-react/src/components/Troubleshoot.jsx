
import { useState } from "react";

const troubleshootingGuides = {
  laptop: {
    "Running slowly": [
      "Open Task Manager and check which apps are using CPU and memory.",
      "Close unnecessary applications and browser tabs.",
      "Check available storage and remove files you no longer need.",
      "Restart your laptop and check whether performance improves.",
    ],
    "Overheating": [
      "Place your laptop on a hard, flat surface.",
      "Make sure the air vents are not blocked.",
      "Close demanding applications that you are not using.",
      "If overheating continues, have the cooling system inspected.",
    ],
    "Battery draining": [
      "Check battery usage in your operating system settings.",
      "Reduce screen brightness and enable battery saver.",
      "Close applications running unnecessarily in the background.",
      "If battery life remains unusually short, check battery health.",
    ],
    "Wi-Fi not working": [
      "Make sure Wi-Fi is enabled and airplane mode is off.",
      "Restart your router if other devices also have connection issues.",
      "Disconnect from the network and reconnect with the correct password.",
      "Restart your laptop and run the network troubleshooter.",
    ],
  },

  smartphone: {
    "Battery draining": [
      "Open battery settings and identify apps using excessive power.",
      "Reduce screen brightness and enable battery saver.",
      "Restrict unnecessary background activity.",
      "Check battery health if the problem continues.",
    ],
    "Phone running slowly": [
      "Close apps you are not using.",
      "Check available storage and remove unnecessary files.",
      "Install pending system updates from the official settings.",
      "Restart your phone and check performance again.",
    ],
    "Wi-Fi not working": [
      "Confirm Wi-Fi is enabled and airplane mode is off.",
      "Reconnect to your Wi-Fi network.",
      "Restart your router if other devices cannot connect either.",
      "Restart your phone and test the connection again.",
    ],
    "Overheating": [
      "Stop demanding games or applications temporarily.",
      "Unplug the charger if the phone is unusually hot.",
      "Keep the phone out of direct sunlight.",
      "If overheating persists or the battery swells, stop using the phone and seek professional service.",
    ],
  },

  "gaming-pc": {
    "Overheating": [
      "Check that the PC has adequate space for airflow.",
      "Inspect whether the fans are spinning normally.",
      "Check CPU and GPU temperatures using trusted monitoring software.",
      "If temperatures remain excessive, arrange a cooling-system inspection.",
    ],
    "Low gaming performance": [
      "Close unnecessary background applications.",
      "Check that your graphics drivers are up to date.",
      "Review in-game graphics settings and lower them if needed.",
      "Check CPU and GPU temperatures for thermal throttling.",
    ],
    "PC not starting": [
      "Check the power cable and wall outlet.",
      "Make sure the power supply switch is on, if present.",
      "Disconnect unnecessary external devices and try again.",
      "If there is no power or you notice burning smells, stop and seek professional repair.",
    ],
    "Wi-Fi not working": [
      "Check that Wi-Fi is enabled on your PC.",
      "Restart the router if multiple devices are affected.",
      "Reconnect to your network.",
      "Check the network adapter and its driver if the issue persists.",
    ],
  },

  camera: {
    "Camera not turning on": [
      "Check the battery charge and reseat the battery if appropriate.",
      "Check that the battery compartment and memory card are seated correctly.",
      "Remove accessories and restart the camera.",
      "Consult the manufacturer's manual if it still will not power on.",
    ],
    "Blurry photos": [
      "Clean the lens gently with a suitable lens cloth.",
      "Make sure autofocus is enabled and has locked onto the subject.",
      "Use a faster shutter speed or stabilize the camera.",
      "Test another lens if available and safe to use.",
    ],
    "Storage problem": [
      "Check whether the memory card is inserted correctly.",
      "Check available storage on the card.",
      "Back up your photos before attempting to format the card.",
      "If errors continue, test a compatible card recommended by the manufacturer.",
    ],
  },

  smartwatch: {
    "Battery draining": [
      "Check battery usage and disable features you do not need.",
      "Reduce screen brightness and shorten the display timeout.",
      "Install available official software updates.",
      "If battery life remains poor, check battery health or contact support.",
    ],
    "Not connecting to phone": [
      "Make sure Bluetooth is enabled on your phone.",
      "Keep the watch and phone close together.",
      "Restart both devices.",
      "Follow the manufacturer's pairing instructions if reconnection fails.",
    ],
    "Not charging": [
      "Check the charging cable, adapter, and power outlet.",
      "Align the watch correctly with its charger.",
      "Clean charging contacts gently according to the manufacturer's instructions.",
      "If it still will not charge, contact the manufacturer or a repair service.",
    ],
  },

  drone: {
    "Drone will not take off": [
      "Check battery charge and confirm the battery is secured.",
      "Check the controller connection and follow the manufacturer's startup procedure.",
      "Confirm GPS or calibration requirements are satisfied.",
      "Check local flight restrictions and never fly in unsafe conditions.",
    ],
    "Connection lost": [
      "Keep the drone within the manufacturer's recommended range.",
      "Check controller and drone battery levels.",
      "Move away from possible sources of radio interference.",
      "Follow the manufacturer's lost-connection and safe-landing procedure.",
    ],
    "Battery draining": [
      "Check battery health and charge it using the recommended charger.",
      "Inspect the battery for swelling or physical damage.",
      "Check propellers for damage or obstruction.",
      "Land safely when battery warnings appear and replace a damaged battery.",
    ],
  },
};

const generalGuides = {
  "Not turning on": [
    "Check the power source and connections.",
    "Check the battery charge if the device uses one.",
    "Disconnect unnecessary accessories and restart the device.",
    "Consult the manufacturer's manual if the device still will not start.",
  ],
  "Running slowly": [
    "Close applications you are not using.",
    "Check available storage and system resource usage.",
    "Restart the device.",
    "Install official updates if available.",
  ],
  "Connectivity problem": [
    "Check that the required wireless connection is enabled.",
    "Restart the router or connected accessory if applicable.",
    "Reconnect the device using the manufacturer's instructions.",
    "Check official support guidance if the issue persists.",
  ],
};

function Troubleshoot({ devices = [], initialDeviceId }) {
  const [deviceId, setDeviceId] = useState(
    devices.some((d) => d.id === initialDeviceId)
      ? initialDeviceId
      : devices[0]?.id ?? ""
  );
  const [problem, setProblem] = useState("");
  const [showGuide, setShowGuide] = useState(false);

  const selectedDevice = devices.find(
    (device) => device.id === deviceId
  );

  const deviceGuides =
    troubleshootingGuides[deviceId] ?? generalGuides;

  const issueOptions = Object.keys(deviceGuides);
  const steps = deviceGuides[problem];

  function handleDeviceChange(event) {
    setDeviceId(event.target.value);
    setProblem("");
    setShowGuide(false);
  }

  function handleProblemChange(event) {
    setProblem(event.target.value);
    setShowGuide(false);
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (problem && steps) {
      setShowGuide(true);
    }
  }

  return (
    <main className="troubleshoot-page">
      <section className="troubleshoot-hero">
        <div className="container">
          <span className="troubleshoot-eyebrow">
            TECHLENS SUPPORT
          </span>

          <h1>
            Let's solve your <span>tech problems.</span>
          </h1>

          <p>
            Select your device and describe the issue to get
            practical troubleshooting steps.
          </p>
        </div>
      </section>

      <section className="troubleshoot-content container">
        <form
          className="troubleshoot-form"
          onSubmit={handleSubmit}
        >
          <div className="troubleshoot-field">
            <label htmlFor="device-select">
              1. Choose your device
            </label>

            <select
              id="device-select"
              value={deviceId}
              onChange={handleDeviceChange}
              required
            >
              {devices.map((device) => (
                <option key={device.id} value={device.id}>
                  {device.name}
                </option>
              ))}
            </select>
          </div>

          <div className="troubleshoot-field">
            <label htmlFor="problem-select">
              2. What problem are you facing?
            </label>

            <select
              id="problem-select"
              value={problem}
              onChange={handleProblemChange}
              required
            >
              <option value="">Select a problem</option>
              {issueOptions.map((issue) => (
                <option key={issue} value={issue}>
                  {issue}
                </option>
              ))}
            </select>
          </div>

          <button
            className="btn btn-primary troubleshoot-submit"
            type="submit"
            disabled={!selectedDevice || !problem}
          >
            Find a solution
          </button>
        </form>

        {showGuide && steps && (
          <section className="troubleshoot-results" aria-live="polite">
            <div className="troubleshoot-result-heading">
              <span className="troubleshoot-result-icon">
                ✓
              </span>
              <div>
                <p className="device-category">
                  TROUBLESHOOTING GUIDE
                </p>
                <h2>{problem}</h2>
                <p>
                  Device: {selectedDevice.name}
                </p>
              </div>
            </div>

            <ol className="troubleshoot-steps">
              {steps.map((step, index) => (
                <li key={`${problem}-${index}`}>
                  <span className="troubleshoot-step-number">
                    {index + 1}
                  </span>
                  <p>{step}</p>
                </li>
              ))}
            </ol>

            <p className="troubleshoot-note">
              Safety first: do not open a powered device or
              attempt electrical repairs yourself. If the
              problem persists, contact an authorized service
              professional.
            </p>

            <button
              className="troubleshoot-reset"
              type="button"
              onClick={() => {
                setProblem("");
                setShowGuide(false);
              }}
            >
              Check another problem
            </button>
          </section>
        )}
      </section>
    </main>
  );
}

export default Troubleshoot;
