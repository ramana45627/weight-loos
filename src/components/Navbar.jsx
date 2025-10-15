import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaShoppingCart } from "react-icons/fa";
import './Navbar.css';

function Navbar({ cartCount }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">

      <Link to="/" className="navbar-logo">
        <img 
          src="data:image/jpeg;base64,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" // 🟢 sample FitMeals logo image
          alt="FitMeals Logo"
          className="logo-image"
        />
        <span className="logo-text">FitMeals</span>
      </Link>

      <div className="navbar-toggle" onClick={() => setMenuOpen(!menuOpen)}>
        ☰
      </div>

      <div className={`navbar-links ${menuOpen ? 'show' : ''}`}>
        <Link to="/">Home</Link>
        <Link to="/exercise">Exercise</Link>
        <Link to="/meals">Meals</Link>
        <Link to="/products">products</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/login">Login</Link>

        {/* Cart icon */}
        <Link to="/cart" className="cart-link">
          <FaShoppingCart size={22} />
          {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
