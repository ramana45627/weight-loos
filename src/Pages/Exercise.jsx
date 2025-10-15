import React from "react";
import exercises from "../data/exercises";
import ExerciseCard from "../components/ExerciseCard";

const Exercise = () => {
  return (
    <div className="page" style={{ padding: "2rem" }}>
      <h2 style={{ color: "#007bff", marginBottom: "1.5rem" }}>💪 Daily Exercises</h2>

      {/* Morning Exercises */}
      <h3>☀️ Morning Routine</h3>
      <div className="card-container" style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "2rem" }}>
        {exercises.morning.map((ex) => (
          <ExerciseCard key={ex.id} exercise={ex} />
        ))}
      </div>

      {/* Afternoon Exercises */}
      <h3>🌞 Afternoon Routine</h3>
      <div className="card-container" style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "2rem" }}>
        {exercises.afternoon.map((ex) => (
          <ExerciseCard key={ex.id} exercise={ex} />
        ))}
      </div>

      {/* Evening Exercises */}
      <h3>🌙 Evening Routine</h3>
      <div className="card-container" style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "2rem" }}>
        {exercises.evening.map((ex) => (
          <ExerciseCard key={ex.id} exercise={ex} />
        ))}
      </div>
    </div>
  );
};

export default Exercise;
