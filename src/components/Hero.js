import React from "react";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-overlay">
        <h1 className="hero-title">Latest Football Matches</h1>
        <p className="hero-subtitle">
          Follow all Tunisian and international games
        </p>

        <button className="hero-btn">
          Watch Live
        </button>
      </div>
    </section>
  );
}

export default Hero;