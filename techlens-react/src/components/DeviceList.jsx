import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
import { MAX_QTY } from "../context/cartReducer";
import { formatPrice, getDeliveryFee, FREE_DELIVERY_ABOVE } from "../pricing";
import { ComponentIcon } from "./icons";

const INITIAL = { name: "", email: "", phone: "", address: "", pincode: "" };

export function validateCheckout(values) {
  const errors = {};

  if (!values.name.trim()) errors.name = "Name is required.";
  else if (values.name.trim().length < 2) errors.name = "Name must be at least 2 characters.";

  if (!values.email.trim()) errors.email = "Email is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = "Enter a valid email address.";

  if (!values.phone.trim()) errors.phone = "Mobile number is required.";
  else if (!/^[6-9]\d{9}$/.test(values.phone.trim())) errors.phone = "Enter a valid 10-digit mobile number.";

  if (values.address.trim().length < 10) errors.address = "Please enter your full address (at least 10 characters).";

  if (!/^\d{6}$/.test(values.pincode.trim())) errors.pincode = "Enter a valid 6-digit PIN code.";

  return errors;
}

function CartPage() {
  const { items, itemCount, subtotal, setQuantity, removeItem, clearCart } = useCart();
  const { showToast } = useToast();

  const [values, setValues] = useState(INITIAL);
  const [touched, setTouched] = useState({});
  const [attempted, setAttempted] = useState(false);
  const [order, setOrder] = useState(null);
  const inputRefs = useRef({});

  const delivery = getDeliveryFee(subtotal);
  const total = subtotal + delivery;

  const errors = validateCheckout(values);
  const errorFor = (field) => (touched[field] || attempted ? errors[field] : undefined);

  function handleChange(e) {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  function handleBlur(e) {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setAttempted(true);

    const firstInvalid = Object.keys(errors)[0];
    if (firstInvalid) {
      inputRefs.current[firstInvalid]?.focus();
      return;
    }

    setOrder({
      id: `TL-${Date.now().toString().slice(-6)}`,
      total,
      count: itemCount,
      name: values.name.trim(),
    });
    clearCart();
    showToast("Order placed successfully (demo)");
  }

  function fieldProps(name) {
    return {
      id: name,
      name,
      value: values[name],
      onChange: handleChange,
      onBlur: handleBlur,
      ref: (el) => {
        inputRefs.current[name] = el;
      },
      "aria-invalid": Boolean(errorFor(name)),
      "aria-describedby": errorFor(name) ? `${name}-error` : undefined,
    };
  }

  const error = (name) =>
    errorFor(name) && (
      <p id={`${name}-error`} className="form-error">
        {errorFor(name)}
      </p>
    );

  // order confirmation
  if (order) {
    return (
      <div style={{ paddingTop: "6rem" }}>
        <div className="container cart-empty">
          <h1 className="section-title">Order placed!</h1>
          <p>
            Thank you, {order.name}. Your demo order <strong>{order.id}</strong> for{" "}
            {order.count} item{order.count !== 1 ? "s" : ""} totalling{" "}
            <strong>{formatPrice(order.total)}</strong> has been recorded.
          </p>
          <p className="cart-note">This is a demo checkout, so no payment was taken.</p>
          <Link to="/explore" className="btn btn-primary">
            Continue exploring
          </Link>
        </div>
      </div>
    );
  }

  // empty cart
  if (items.length === 0) {
    return (
      <div style={{ paddingTop: "6rem" }}>
        <div className="container cart-empty">
          <h1 className="section-title">Your cart</h1>
          <p>Your cart is empty. Open a component page and add a part to get started.</p>
          <Link to="/explore" className="btn btn-primary">
            Browse devices
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ paddingTop: "6rem" }}>
      <div className="container cart-page">
        <h1 className="section-title">Your cart</h1>

        <div className="cart-layout">
          <ul className="cart-items">
            {items.map((item) => (
              <li key={item.key} className="cart-item">
                <div className="cart-item-icon">
                  <ComponentIcon iconKey={item.iconKey} size={28} />
                </div>

                <div className="cart-item-info">
                  <Link to={`/device/${item.deviceId}/${item.componentId}`} className="cart-item-name">
                    {item.name}
                  </Link>
                  <span className="cart-item-device">For: {item.deviceName}</span>
                  <span className="cart-item-price">{formatPrice(item.price)} each</span>
                </div>

                <div className="qty-control">
                  <button
                    aria-label={`Decrease quantity of ${item.name}`}
                    onClick={() => setQuantity(item.key, item.qty - 1)}
                  >
                    −
                  </button>
                  <span aria-live="polite">{item.qty}</span>
                  <button
                    aria-label={`Increase quantity of ${item.name}`}
                    onClick={() => setQuantity(item.key, item.qty + 1)}
                    disabled={item.qty >= MAX_QTY}
                  >
                    +
                  </button>
                </div>

                <div className="cart-item-total">{formatPrice(item.price * item.qty)}</div>

                <button
                  className="cart-remove"
                  aria-label={`Remove ${item.name}`}
                  onClick={() => removeItem(item.key)}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>

          <aside className="cart-summary">
            <h2>Order summary</h2>
            <dl>
              <div>
                <dt>Items</dt>
                <dd>{itemCount}</dd>
              </div>
              <div>
                <dt>Subtotal</dt>
                <dd>{formatPrice(subtotal)}</dd>
              </div>
              <div>
                <dt>Delivery</dt>
                <dd>{delivery === 0 ? "Free" : formatPrice(delivery)}</dd>
              </div>
              <div className="cart-total-row">
                <dt>Total</dt>
                <dd>{formatPrice(total)}</dd>
              </div>
            </dl>
            {delivery > 0 && (
              <p className="cart-note">
                Free delivery on orders above {formatPrice(FREE_DELIVERY_ABOVE)}.
              </p>
            )}

            <h2>Delivery details</h2>
            <p className="cart-note">Demo checkout: no real payment is taken.</p>

            <form className="checkout-form" onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label htmlFor="name">Full name</label>
                <input type="text" {...fieldProps("name")} />
                {error("name")}
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input type="email" {...fieldProps("email")} />
                {error("email")}
              </div>
              <div className="form-group">
                <label htmlFor="phone">Mobile number</label>
                <input type="tel" inputMode="numeric" maxLength={10} {...fieldProps("phone")} />
                {error("phone")}
              </div>
              <div className="form-group">
                <label htmlFor="address">Address</label>
                <textarea rows="3" {...fieldProps("address")} />
                {error("address")}
              </div>
              <div className="form-group">
                <label htmlFor="pincode">PIN code</label>
                <input type="text" inputMode="numeric" maxLength={6} {...fieldProps("pincode")} />
                {error("pincode")}
              </div>

              <button type="submit" className="btn btn-primary">
                Place order
              </button>
              <button type="button" className="btn btn-outline" onClick={clearCart}>
                Clear cart
              </button>
            </form>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default CartPage;
