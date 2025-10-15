import React from "react";
import "./ExerciseCard.css";

const ExerciseCard = ({ exercise }) => {
  return (
    <div className="exercise-card">
      <img src={exercise.img} alt={exercise.name} />
      <h3>{exercise.name}</h3>
      <p>{exercise.time}</p>
      <button className="exercise-btn">Start Exercise</button>
    </div>
  );
};

export default ExerciseCard;
