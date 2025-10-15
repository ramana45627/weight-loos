import React from "react";

const Cart = ({ cartItems, removeFromCart, updateQuantity }) => {
  const gstPercent = 5;
  const deliveryCharge = 50;

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  const gst = (subtotal * gstPercent) / 100;
  const total = subtotal + gst + deliveryCharge;

  return (
    <div className="cart-panel-overlay">
      <div className="cart-panel">
        <h3>Shopping Cart</h3>
        {cartItems.length === 0 ? (
          <p>Your cart is empty</p>
        ) : (
          <div>
            {cartItems.map((item) => (
              <div key={item.id} className="cart-item-card">
                <img
                  src={item.image || "https://via.placeholder.com/80"}
                  alt={item.name}
                  className="cart-item-image"
                />
                <div className="cart-item-details">
                  <h4>{item.name}</h4>
                  <p>Price: ₹{item.price}</p>
                  <div className="quantity-control">
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                  </div>
                  <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                    Remove
                  </button>
                </div>
              </div>
            ))}

            <hr />
            <p>Subtotal: ₹{subtotal.toFixed(2)}</p>
            <p>GST ({gstPercent}%): ₹{gst.toFixed(2)}</p>
            <p>Delivery: ₹{deliveryCharge.toFixed(2)}</p>
            <h3>Total: ₹{total.toFixed(2)}</h3>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
