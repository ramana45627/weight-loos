import React from "react";
import Logo from "./Logo";
import "./Hero.css";

const Hero = () => {
  return (
    <div className="hero">
      <div className="hero-content">
        <Logo size={60} />
        <h1>Transform Your Body in 30 Days</h1>
        <p>Healthy food • Simple exercises • Daily motivation</p>
        <button className="hero-btn">Start Your Journey</button>
      </div>
    </div>
  );
};

export default Hero;
