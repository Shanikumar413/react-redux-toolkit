import Cart from "./Cart";
import { Link } from "react-router-dom";


const Header = () => {
  return (
    <header className="header">
      <div className="logo">MyShop</div>

      <nav className="nav">
        <Link to="/">Home</Link>
        <a href="#">Products</a>
        <a href="#">Contact</a>
      </nav>
      <Cart />
      
    </header>
    
  );
}; export default Header;
