import { createContext, useCallback, useContext, useEffect, useMemo, useReducer } from "react";
import { cartReducer, cartTotals } from "./cartReducer";

const STORAGE_KEY = "techlens_cart";
const CartContext = createContext(null);

const isValidItem = (item) =>
  item && typeof item.key === "string" && Number.isFinite(item.price) && item.qty > 0;

// Restore the cart saved by a previous visit (if any)
function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved.filter(isValidItem) : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(cartReducer, [], loadCart);

  // save the cart whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* storage unavailable - ignore */
    }
  }, [items]);

  const addItem = useCallback((item) => dispatch({ type: "add", item }), []);
  const setQuantity = useCallback((key, qty) => dispatch({ type: "setQty", key, qty }), []);
  const removeItem = useCallback((key) => dispatch({ type: "remove", key }), []);
  const clearCart = useCallback(() => dispatch({ type: "clear" }), []);

  const totals = useMemo(() => cartTotals(items), [items]);

  const value = useMemo(
    () => ({ items, ...totals, addItem, setQuantity, removeItem, clearCart }),
    [items, totals, addItem, setQuantity, removeItem, clearCart]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
