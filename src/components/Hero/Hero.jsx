import Button from "../ui/Button";
import { heroData } from "../../data/content";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero section">
      <div className="container hero__inner">
        <div className="hero__content">
          <h1 className="hero__title">{heroData.title}</h1>
          <h2 className="hero__subtitle">{heroData.subtitle}</h2>
          <p className="hero__text">{heroData.text}</p>
          <Button variant="light">{heroData.buttonText}</Button>
        </div>

        <div className="hero__image">
          <img src={heroData.image} alt="hero visual" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
