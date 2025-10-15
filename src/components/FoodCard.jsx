import React from 'react';

function FoodCard({ item }) {
  return (
    <div style={{
      border: '1px solid #ddd',
      borderRadius: '8px',
      width: '220px',
      padding: '10px',
      boxShadow: '0 1px 5px rgba(0,0,0,0.1)'
    }}>
      <img
        src={item.image}
        alt={item.name}
        style={{ width: '100%', height: '140px', objectFit: 'cover', borderRadius: '6px' }}
      />
      <h3>{item.name}</h3>
      <p>{item.description}</p>
      <p><b>${item.price.toFixed(2)}</b></p>
    </div>
  );
}

export default FoodCard;
