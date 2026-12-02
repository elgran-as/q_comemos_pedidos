import { Link } from "react-router-dom";
import { FiShoppingCart } from "react-icons/fi";
import { useCart } from "../context/useCart";

const CartWidget = () => {
  const { getTotalQuantity } = useCart();

  const totalQuantity = getTotalQuantity();

  return (
    <Link
      to="/carrito"
      className="cart-widget"
      aria-label={`Ver carrito, ${totalQuantity} productos`}
    >
      <FiShoppingCart aria-hidden="true" />
      <span className="cart-label">Tu pedido</span>
      <span className="cart-badge">{totalQuantity}</span>
    </Link>
  );
};

export default CartWidget;
