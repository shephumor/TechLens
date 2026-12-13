import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import AddToCart from "./AddToCart";
import { CartProvider } from "../context/CartContext";
import { ToastProvider } from "../context/ToastContext";
import devices from "../data";

const device = devices.find((d) => d.id === "laptop");
const component = device.components[0];

beforeEach(() => localStorage.clear());

describe("<AddToCart />", () => {
  it("adds the part to the cart and shows a toast", async () => {
    render(
      <MemoryRouter>
        <ToastProvider>
          <CartProvider>
            <AddToCart device={device} component={component} />
          </CartProvider>
        </ToastProvider>
      </MemoryRouter>
    );

    expect(screen.queryByText(/in cart/i)).not.toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: /add to cart/i }));
    expect(screen.getByRole("status")).toHaveTextContent(/added to cart/i);
    expect(screen.getByRole("link", { name: /1 in cart/i })).toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: /add to cart/i }));
    expect(screen.getByRole("link", { name: /2 in cart/i })).toBeInTheDocument();
  });
});
