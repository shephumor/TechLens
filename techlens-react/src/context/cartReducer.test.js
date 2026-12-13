import { cartReducer, cartTotals, MAX_QTY } from "./cartReducer";

const cpu = { key: "laptop:cpu", name: "Processor (CPU)", price: 1000 };
const ram = { key: "laptop:ram", name: "RAM (Memory)", price: 500 };

describe("cartReducer", () => {
  it("adds a new item with quantity 1", () => {
    const state = cartReducer([], { type: "add", item: cpu });
    expect(state).toEqual([{ ...cpu, qty: 1 }]);
  });

  it("increases the quantity when the same item is added again", () => {
    let state = cartReducer([], { type: "add", item: cpu });
    state = cartReducer(state, { type: "add", item: cpu });
    expect(state).toHaveLength(1);
    expect(state[0].qty).toBe(2);
  });

  it("never goes above the maximum quantity", () => {
    let state = [{ ...cpu, qty: MAX_QTY }];
    state = cartReducer(state, { type: "add", item: cpu });
    expect(state[0].qty).toBe(MAX_QTY);
  });

  it("sets a quantity, and removes the item when it drops below 1", () => {
    let state = [{ ...cpu, qty: 2 }];
    state = cartReducer(state, { type: "setQty", key: cpu.key, qty: 5 });
    expect(state[0].qty).toBe(5);
    state = cartReducer(state, { type: "setQty", key: cpu.key, qty: 0 });
    expect(state).toEqual([]);
  });

  it("removes one item and clears the whole cart", () => {
    const state = [{ ...cpu, qty: 1 }, { ...ram, qty: 1 }];
    expect(cartReducer(state, { type: "remove", key: cpu.key })).toEqual([{ ...ram, qty: 1 }]);
    expect(cartReducer(state, { type: "clear" })).toEqual([]);
  });

  it("does not change the original array (stays pure)", () => {
    const state = [{ ...cpu, qty: 1 }];
    cartReducer(state, { type: "add", item: cpu });
    expect(state[0].qty).toBe(1);
  });

  it("calculates item count and subtotal", () => {
    const totals = cartTotals([{ ...cpu, qty: 2 }, { ...ram, qty: 3 }]);
    expect(totals).toEqual({ itemCount: 5, subtotal: 2 * 1000 + 3 * 500 });
  });
});
