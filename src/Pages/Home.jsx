import React from "react";
import Hero from "../components/Hero";

const Home = () => {
  return (
    <div>
      {/* Hero section with logo, title, subtitle, and CTA */}
      <Hero />

      {/* Introduction section */}
      <section className="home-intro" style={{ padding: "2rem", textAlign: "center" }}>
        <h2 style={{ color: "#007bff", marginBottom: "1rem" }}>Welcome to Your 30-Day Weight Loss Journey</h2>
        <p style={{ color: "#555", fontSize: "1.1rem", maxWidth: "600px", margin: "0 auto" }}>
          Follow a structured daily plan with healthy meals, easy exercises, and track your progress.  
          Start your transformation today and stay motivated every step of the way!
        </p>

        <div style={{ marginTop: "2rem" }}>
          <a href="/food" style={{
            padding: "0.8rem 1.5rem",
            backgroundColor: "#007bff",
            color: "white",
            borderRadius: "8px",
            textDecoration: "none",
            fontWeight: "500"
          }}>
            Explore Meals
          </a>
        </div>
      </section>
    </div>
  );
};

export default Home;
