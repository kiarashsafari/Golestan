import { aboutData } from "../../data/content";
import "./About.css";

const About = () => {
  return (
    <section className="about section">
      <div className="container about__inner">
        <h2 className="section__title">{aboutData.title}</h2>

        {aboutData.paragraphs.map((paragraph, index) => (
          <p key={index} className="about__text">
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  );
};

export default About;
