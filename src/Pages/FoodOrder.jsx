import React, { useState } from "react";

import FoodCard from "../components/FoodCard";

const FoodOrder = () => {
  const [cart, setCart] = useState([]);

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  const total = cart.reduce((acc, item) => acc + item.price, 0);

  return (
    <div className="page" style={{ padding: "2rem" }}>
      <h2 style={{ color: "#007bff", marginBottom: "1.5rem" }}>🍽️ Meal Plan</h2>

      {/* Morning Meals */}
      <h3>☀️ Morning Meals</h3>
      <div className="card-container" style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "2rem" }}>
        {foods.morning.map((food) => (
          <FoodCard key={food.id} food={food} addToCart={addToCart} />
        ))}
      </div>

      {/* Afternoon Meals */}
      <h3>🌞 Afternoon Meals</h3>
      <div className="card-container" style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "2rem" }}>
        {foods.afternoon.map((food) => (
          <FoodCard key={food.id} food={food} addToCart={addToCart} />
        ))}
      </div>

      {/* Evening Meals */}
      <h3>🌙 Evening Meals</h3>
      <div className="card-container" style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "2rem" }}>
        {foods.evening.map((food) => (
          <FoodCard key={food.id} food={food} addToCart={addToCart} />
        ))}
      </div>

      {/* Cart */}
      <div className="cart" style={{ marginTop: "2rem", padding: "1rem", border: "1px solid #ccc", borderRadius: "8px" }}>
        <h3>🛍️ Your Cart</h3>
        {cart.length === 0 ? (
          <p>No items yet</p>
        ) : (
          cart.map((item, index) => (
            <p key={index}>
              {item.name} — ₹{item.price}
            </p>
          ))
        )}
        <p><b>Total:</b> ₹{total}</p>
      </div>
    </div>
  );
};

export default FoodOrder;
