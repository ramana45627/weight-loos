import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Meals from './components/Meals';
import Login from './components/Login';
import Home from './Pages/Home';
import Exercise from './Pages/Exercise';
import DasBoard from './Pages/DasBoard';
import Products from './components/Products';
import Cart from './components/Cart';
import WeightLossStories from './components/WeightLossStories';
import WeightLossBenefits from './components/WeightLossBenefits';
import './App.css';

function App() {
  const [cartItems, setCartItems] = useState([]);

  // Add item to cart
  const addToCart = (product) => {
    const existing = cartItems.find((item) => item.id === product.id);
    if (existing) {
      setCartItems(
        cartItems.map((item) =>
          item.id === product.id
            ? { ...item, qty: (item.qty || 1) + 1 }
            : item
        )
      );
    } else {
      setCartItems([...cartItems, { ...product, qty: 1 }]);
    }
  };

  return (
    <div className="App">
      {/* Pass cart count to Navbar */}
      <Navbar cartCount={cartItems.length} />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/exercise" element={<Exercise />} />
          <Route path="/meals" element={<Meals />} />
          <Route
            path="/products"
            element={<Products addToCart={addToCart} />}
          />
          <Route path="/dashboard" element={<DasBoard />} />
          <Route path="/login" element={<Login />} />
          <Route path="/cart" element={<Cart cartItems={cartItems} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
<WeightLossBenefits/>
<WeightLossStories/>
      <Footer />
    </div>
  );
}

export default App;
