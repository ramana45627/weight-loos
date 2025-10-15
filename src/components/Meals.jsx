import React from 'react';
import { food } from '../data/food';
import FoodCard from './FoodCard';

function Meals() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Meals</h1>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '20px',
          justifyContent: 'center',
          marginTop: '20px',
        }}
      >
        {food.map((item) => (
          <FoodCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}

export default Meals;
