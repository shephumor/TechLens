import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
import { MAX_QTY } from "../context/cartReducer";
import { formatPrice, getPrice } from "../pricing";

function AddToCart({ device, component }) {
  const { items, addItem } = useCart();
  const { showToast } = useToast();

  const key = `${device.id}:${component.id}`;
  const price = getPrice(device.id, component);
  const inCart = items.find((item) => item.key === key)?.qty ?? 0;

  function handleAdd() {
    if (inCart >= MAX_QTY) {
      showToast(`You can buy at most ${MAX_QTY} of one part.`, "error");
      return;
    }
    addItem({
      key,
      deviceId: device.id,
      deviceName: device.name,
      componentId: component.id,
      name: component.name,
      iconKey: component.iconKey,
      price,
    });
    showToast(`${component.name} added to cart`);
  }

  return (
    <div className="add-to-cart">
      <span className="add-to-cart-price">{formatPrice(price)}</span>
      <button className="btn btn-primary" onClick={handleAdd}>
        Add to cart
      </button>
      {inCart > 0 && (
        <Link to="/cart" className="add-to-cart-link">
          {inCart} in cart · View cart
        </Link>
      )}
    </div>
  );
}

export default AddToCart;
