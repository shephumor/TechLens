import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import CartPage from "./CartPage";
import { CartProvider } from "../context/CartContext";
import { ToastProvider } from "../context/ToastContext";

const seededItem = {
  key: "laptop:cpu",
  deviceId: "laptop",
  deviceName: "Laptop",
  componentId: "cpu",
  name: "Processor (CPU)",
  iconKey: "chip",
  price: 10000,
  qty: 2,
};

function renderCart(items = []) {
  localStorage.setItem("techlens_cart", JSON.stringify(items));
  return render(
    <MemoryRouter>
      <ToastProvider>
        <CartProvider>
          <CartPage />
        </CartProvider>
      </ToastProvider>
    </MemoryRouter>
  );
}

beforeEach(() => localStorage.clear());

describe("<CartPage />", () => {
  it("shows an empty state when there are no items", () => {
    renderCart();
    expect(screen.getByText(/your cart is empty/i)).toBeInTheDocument();
  });

  it("lists saved items with their totals", () => {
    renderCart([seededItem]);
    expect(screen.getByText("Processor (CPU)")).toBeInTheDocument();
    expect(screen.getAllByText(/₹\s?20,000/).length).toBeGreaterThan(0);
  });

  it("updates the total when the quantity changes", async () => {
    renderCart([seededItem]);
    await userEvent.click(screen.getByRole("button", { name: /increase quantity/i }));
    expect(screen.getAllByText(/₹\s?30,000/).length).toBeGreaterThan(0);
  });

  it("removes an item", async () => {
    renderCart([seededItem]);
    await userEvent.click(screen.getByRole("button", { name: /remove processor/i }));
    expect(screen.getByText(/your cart is empty/i)).toBeInTheDocument();
  });

  it("shows validation errors when the checkout form is empty", async () => {
    renderCart([seededItem]);
    await userEvent.click(screen.getByRole("button", { name: /place order/i }));
    expect(screen.getByText("Name is required.")).toBeInTheDocument();
    expect(screen.getByText("Enter a valid 6-digit PIN code.")).toBeInTheDocument();
  });

  it("places an order with valid details and empties the cart", async () => {
    renderCart([seededItem]);
    await userEvent.type(screen.getByLabelText(/full name/i), "Asha Verma");
    await userEvent.type(screen.getByLabelText(/email/i), "asha@example.com");
    await userEvent.type(screen.getByLabelText(/mobile number/i), "9876543210");
    await userEvent.type(screen.getByLabelText(/address/i), "12 Park Street, Chandigarh");
    await userEvent.type(screen.getByLabelText(/pin code/i), "160017");
    await userEvent.click(screen.getByRole("button", { name: /place order/i }));

    expect(screen.getByRole("heading", { name: /order placed/i })).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem("techlens_cart"))).toEqual([]);
  });
});
