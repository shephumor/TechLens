import devices from "./data";
import { DELIVERY_FEE, FREE_DELIVERY_ABOVE, formatPrice, getDeliveryFee, getPrice } from "./pricing";

describe("pricing", () => {
  it("gives every component a positive price that never changes", () => {
    for (const device of devices) {
      for (const component of device.components) {
        const price = getPrice(device.id, component);
        expect(price).toBeGreaterThan(0);
        expect(getPrice(device.id, component)).toBe(price);
      }
    }
  });

  it("charges delivery only on small, non-empty orders", () => {
    expect(getDeliveryFee(0)).toBe(0);
    expect(getDeliveryFee(500)).toBe(DELIVERY_FEE);
    expect(getDeliveryFee(FREE_DELIVERY_ABOVE)).toBe(0);
  });

  it("formats prices in rupees", () => {
    expect(formatPrice(18000)).toMatch(/₹\s?18,000/);
  });
});
