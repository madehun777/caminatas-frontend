// src/Hero.jsx
import React from "react";
import HeroCarousel from "./HeroCarousel";

function Hero({ onSelectSection }) {
  return (
    <section id="inicio" className="hero hero-full">
      <HeroCarousel onSelectSection={onSelectSection} />
    </section>
  );
}

export default Hero;
