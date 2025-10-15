import React, { useEffect, useState } from "react";

const Dashboard = () => {
  const [cart, setCart] = useState([]);
  const [completedExercises, setCompletedExercises] = useState([]);

  
  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    const savedExercises = JSON.parse(localStorage.getItem("completedExercises")) || [];
    setCart(savedCart);
    setCompletedExercises(savedExercises);
  }, []);

  const totalCalories = cart.reduce((acc, item) => acc + (item.calories || 200), 0); // default 200 if not provided

  return (
    <div className="dashboard" style={{ padding: "2rem" }}>
      <h2 style={{ color: "#007bff", marginBottom: "1.5rem" }}>📊 Your Dashboard</h2>

      <section style={{ marginBottom: "2rem" }}>
        <h3>🛒 Meals Ordered</h3>
        {cart.length === 0 ? (
          <p>No meals added yet</p>
        ) : (
          <ul>
            {cart.map((item, index) => (
              <li key={index}>
                {item.name} — ₹{item.price} {item.calories && `(${item.calories} cal)`}
              </li>
            ))}
          </ul>
        )}
        <p><b>Total Calories:</b> {totalCalories}</p>
      </section>

      <section>
        <h3>💪 Completed Exercises</h3>
        {completedExercises.length === 0 ? (
          <p>No exercises completed yet</p>
        ) : (
          <ul>
            {completedExercises.map((ex, idx) => (
              <li key={idx}>{ex.name} — {ex.time}</li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
};

export default Dashboard;
