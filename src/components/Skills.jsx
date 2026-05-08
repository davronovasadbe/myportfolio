import { useInView } from "../hooks/useInView";
import { skills, tools } from "../data/portfolio";
import "./Skills.css";

const SkillBar = ({ skill, visible }) => (
  <div className="skill-item">
    <div className="skill-header">
      <span className="skill-name">{skill.name}</span>
      <span className="skill-percent" style={{ color: skill.color }}>
        {skill.level}%
      </span>
    </div>
    <div className="skill-track">
      <div
        className="skill-fill"
        style={{
          width: visible ? `${skill.level}%` : "0%",
          background: `linear-gradient(90deg, ${skill.color}, ${skill.color}aa)`,
          boxShadow: visible ? `0 0 12px ${skill.color}60` : "none",
          transition: `width 1.2s cubic-bezier(0.4, 0, 0.2, 1) ${
            skills.indexOf(skill) * 0.1
          }s`,
        }}
      />
    </div>
  </div>
);

const Skills = () => {
  const { ref, isVisible } = useInView();

  const frontendSkills = skills.filter((s) => s.category === "frontend");
  const backendSkills = skills.filter(
    (s) =>
      s.category === "backend" ||
      s.category === "design" ||
      s.category === "other"
  );

  return (
    <section className="section skills-section" id="skills">
      <div className="container">
        <div className="section-header">
          <span className="section-label">// skills</span>
          <h2 className="section-title">
            Technical <span className="gradient-text">Expertise</span>
          </h2>
          <p className="section-subtitle">
            Technologies I work with daily and the tools that power my workflow.
          </p>
        </div>

        <div
          ref={ref}
          className={`skills-grid fade-in ${isVisible ? "visible" : ""}`}
        >
          <div className="skills-col glass-card">
            <h3 className="skills-col-title">
              <span className="col-dot" style={{ background: "#00d4ff" }} />
              Frontend
            </h3>
            {frontendSkills.map((skill) => (
              <SkillBar key={skill.name} skill={skill} visible={isVisible} />
            ))}
          </div>

          <div className="skills-col glass-card">
            <h3 className="skills-col-title">
              <span className="col-dot" style={{ background: "#7b2fff" }} />
              Backend & Other
            </h3>
            {backendSkills.map((skill) => (
              <SkillBar key={skill.name} skill={skill} visible={isVisible} />
            ))}
          </div>
        </div>

        <div
          className={`tools-section fade-in ${isVisible ? "visible" : ""}`}
          style={{ transitionDelay: "0.3s" }}
        >
          <h3 className="tools-title">
            <span
              className="section-label"
              style={{ display: "inline", marginBottom: 0 }}
            >
              // tools & environment
            </span>
          </h3>
          <div className="tools-grid">
            {tools.map((tool) => (
              <div key={tool.name} className="tool-chip glass-card">
                <span className="tool-emoji">{tool.icon}</span>
                <span className="tool-name">{tool.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
