import devices from "./data";

const VALID_ICONS = [
  "chip", "display", "memory", "storage", "battery", "fan", "board", "wireless",
  "keyboard", "camera", "location", "sensor", "power", "light", "motor", "audio",
];

describe("device data", () => {
  it("has unique device ids", () => {
    const ids = devices.map((d) => d.id);
    expect(new Set(ids)).toHaveProperty("size", ids.length);
  });

  it.each(devices)("$name has complete, consistent component data", (device) => {
    const ids = device.components.map((c) => c.id);

    expect(device.facts.Components).toBe(String(device.components.length));
    expect(new Set(ids)).toHaveProperty("size", ids.length); // unique component ids

    for (const component of device.components) {
      expect(VALID_ICONS).toContain(component.iconKey);
      expect(component.flowSteps.length).toBeGreaterThan(0);
      expect(component.specifications.length).toBeGreaterThan(0);
      expect(component.commonProblems.length).toBeGreaterThan(0);

      // every connection points at another component of the same device
      for (const target of component.connectedTo) {
        expect(ids).toContain(target);
        expect(target).not.toBe(component.id);
      }
    }
  });
});
