import "@testing-library/jest-dom/vitest";

// jsdom does not implement these browser APIs
class IntersectionObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
}
globalThis.IntersectionObserver = IntersectionObserverStub;
window.scrollTo = () => {};