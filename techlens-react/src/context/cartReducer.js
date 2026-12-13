export const MAX_QTY = 10;

// Pure function: (current cart, action) -> new cart. Easy to unit test.
export function cartReducer(state, action) {
  switch (action.type) {
    case "add": {
      const existing = state.find((item) => item.key === action.item.key);
      if (existing) {
        return state.map((item) =>
          item.key === action.item.key
            ? { ...item, qty: Math.min(item.qty + 1, MAX_QTY) }
            : item
        );
      }
      return [...state, { ...action.item, qty: 1 }];
    }
    case "setQty": {
      const qty = Math.min(action.qty, MAX_QTY);
      if (qty < 1) return state.filter((item) => item.key !== action.key);
      return state.map((item) => (item.key === action.key ? { ...item, qty } : item));
    }
    case "remove":
      return state.filter((item) => item.key !== action.key);
    case "clear":
      return [];
    default:
      return state;
  }
}

export function cartTotals(items) {
  return {
    itemCount: items.reduce((sum, item) => sum + item.qty, 0),
    subtotal: items.reduce((sum, item) => sum + item.price * item.qty, 0),
  };
}
