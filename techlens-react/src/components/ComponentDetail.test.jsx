import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import ComponentDetail from "./ComponentDetail";
import { CartProvider } from "../context/CartContext";
import { ToastProvider } from "../context/ToastContext";

const renderAt = (path) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <ToastProvider>
        <CartProvider>
          <Routes>
            <Route path="/device/:deviceId/:componentId" element={<ComponentDetail />} />
          </Routes>
        </CartProvider>
      </ToastProvider>
    </MemoryRouter>
  );

describe("<ComponentDetail />", () => {
  it("renders the component for a valid URL", () => {
    renderAt("/device/laptop/cpu");
    expect(screen.getByRole("heading", { level: 1, name: /processor/i })).toBeInTheDocument();
    expect(screen.getByText(/key specifications/i)).toBeInTheDocument();
  });

  it("links to connected components", () => {
    renderAt("/device/laptop/cpu");
    expect(screen.getAllByRole("link", { name: /graphics card/i }).length).toBeGreaterThan(0);
  });

  it("shows a not-found message for an unknown component", () => {
    renderAt("/device/laptop/does-not-exist");
    expect(screen.getByRole("heading", { name: /component not found/i })).toBeInTheDocument();
  });
});