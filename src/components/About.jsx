import { useInView } from "../hooks/useInView";
import { personalInfo, } from "../data/portfolio";
import "./About.css";

const valueCards = [
  {
    icon: "✦",
    title: "Clean Code",
    desc: "Writing readable, maintainable code that scales. No shortcuts, no tech debt.",
    color: "#00d4ff",
  },

  {
    icon: "◈",
    title: "User Experience",
    desc: "Interfaces that feel intuitive. Accessibility-first, pixel-perfect attention to every detail.",
    color: "#00ffea",
  },
];

const About = () => {
  const { ref, isVisible } = useInView();

  return (
    <section className="section about-section" id="about">
      <div className="container">
        <div
          ref={ref}
          className={`about-grid fade-in ${isVisible ? "visible" : ""}`}
        >
          <div className="about-left">
            <h2 className="section-title">
              Built Projects,
              <br />
              <span className="gradient-text">About Me</span>
            </h2>
            <div className="about-text">
              <p>
                I started learning frontend development a few years ago and
                since then I have been building websites using React. I was born
                in <strong>{personalInfo.location}</strong>.
              </p>

              <p>
                Now I focus on creating modern, fast and clean user interfaces.
                I enjoy working with React and improving my skills in UI/UX
                design and frontend architecture.
              </p>

              <p>
                In the past I learned basics like HTML, CSS and JavaScript. Now
                I am working on real projects, improving my experience, and
                learning new technologies in frontend development.
              </p>
            </div>
          </div>

          <div className="about-right">
            {valueCards.map((card, i) => (
              <div
                key={card.title}
                className="value-card glass-card"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div
                  className="value-icon"
                  style={{ color: card.color, background: `${card.color}15` }}
                >
                  {card.icon}
                </div>
                <div>
                  <h3 className="value-title">{card.title}</h3>
                  <p className="value-desc">{card.desc}</p>
                </div>
              </div>
            ))}

            <div className="about-image-card glass-card">
              <div className="code-snippet">
                <div className="code-dots">
                  <span style={{ background: "#ff5f57" }} />
                  <span style={{ background: "#febc2e" }} />
                  <span style={{ background: "#28c840" }} />
                </div>
                <pre>{`const developer = {
  name: "Asadbe Davronov",
  focus: "Frontend",
  languages: ["JS", "JSON"],
  Hobby: "Play Football", 
  age: 15,
};`}</pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
