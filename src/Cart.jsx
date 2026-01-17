import { useSelector } from "react-redux";
import { Link } from "react-router-dom";


const Cart = () => {

    const cartItems = useSelector((state) => state.Cart.items);

    console.log(cartItems.length)
  return (
      <Link to="/cart">
        <div className="cart">
        🛒
        <span className="cart-count">{cartItems.length ? cartItems.length: 0}</span>
      </div>
      </Link>
  );
}; export default Cart;
