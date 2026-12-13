// Demo prices in Indian rupees (INR). These are illustrative, not real market prices.
const BASE_PRICES = {
  chip: 18000, display: 9000, memory: 3500, storage: 4500, battery: 2500,
  fan: 900, board: 7000, wireless: 1200, keyboard: 1500, camera: 3000,
  location: 800, sensor: 600, power: 1800, light: 700, motor: 1100, audio: 1300,
};

// Small parts cost less than big ones (a watch chip is cheaper than a PC chip)
const DEVICE_SCALE = {
  earbuds: 0.25,
  smartwatch: 0.4,
  "smart-speaker": 0.4,
  "smart-doorbell": 0.4,
  router: 0.4,
  "e-reader": 0.5,
  tablet: 0.7,
  smartphone: 0.7,
  drone: 0.8,
};

export const FREE_DELIVERY_ABOVE = 2000;
export const DELIVERY_FEE = 99;

// Repeatable "random" number from text, so a price never changes between visits
function hash(text) {
  let h = 0;
  for (const ch of text) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return h;
}

export function getPrice(deviceId, component) {
  const base = BASE_PRICES[component.iconKey] ?? 1000;
  const scale = DEVICE_SCALE[deviceId] ?? 1;
  const variation = 0.85 + (hash(`${deviceId}:${component.id}`) % 7) * 0.05; // 0.85 - 1.15
  return Math.max(10, Math.round((base * scale * variation) / 10) * 10);
}

export function getDeliveryFee(subtotal) {
  return subtotal === 0 || subtotal >= FREE_DELIVERY_ABOVE ? 0 : DELIVERY_FEE;
}

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export const formatPrice = (amount) => inr.format(amount);
