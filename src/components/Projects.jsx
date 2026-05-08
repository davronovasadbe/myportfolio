import { useState } from 'react';
import { useInView } from '../hooks/useInView';
import { projects } from '../data/portfolio';
import './Projects.css';

const GitHubIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
  </svg>
);

const ExternalLinkIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
  
  </svg>
);

const ProjectCard = ({ project }) => (
  <div className="project-card glass-card">
    <div className="project-emoji-area" style={{ background: `${project.color}10`, borderBottom: `1px solid ${project.color}20` }}>
      <span className="project-emoji">{project.emoji}</span>
      {project.featured && <span className="featured-badge">Featured</span>}
    </div>

    <div className="project-body">
      <h3 className="project-title">{project.title}</h3>
      <p className="project-desc">{project.description}</p>

      <div className="project-tags">
        {project.tags.map(tag => (
          <span key={tag} className="project-tag" style={{ color: project.color, background: `${project.color}12`, borderColor: `${project.color}25` }}>
            {tag}
          </span>
        ))}
      </div>

      <div className="project-links">
        <a href={project.github} className="btn btn-outline project-btn" target="_blank" rel="noopener noreferrer">
          <GitHubIcon /> GitHub
        </a>
        <a href={project.demo} className="btn btn-primary project-btn" target="_blank" rel="noopener noreferrer">
          <ExternalLinkIcon /> Live Demo
        </a>
      </div>
    </div>
  </div>
);

const Projects = () => {
  const { ref, isVisible } = useInView();
  const [showAll, setShowAll] = useState(false);

  const displayed = showAll ? projects : projects.slice(0, 4);

  return (
    <section className="section projects-section" id="projects">
      <div className="container">
        <div className="section-header">
          <span className="section-label">// projects</span>
          <h2 className="section-title">Things I've <span className="gradient-text">Built</span></h2>
          <p className="section-subtitle">A selection of projects I'm proud of — from design systems to full-stack apps.</p>
        </div>

        <div ref={ref} className={`projects-grid fade-in ${isVisible ? 'visible' : ''}`}>
          {displayed.map(project => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {!showAll && projects.length > 4 && (
          <div className="projects-more">
            <button className="btn btn-outline" onClick={() => setShowAll(true)}>
              View All Projects ({projects.length - 4} more)
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;