// TYPES
import type { heroTypes } from "../types/types";

const Hero = ({ names, date }:heroTypes) => (
  <header className="hero">
    <div className="hero-content">
      <span className="subtitle">Nuestra Boda</span>
      <h1>{names}</h1>
      <hr className="divider" />
      <p className="date">{date}</p>
    </div>
  </header>
);

export default Hero;
