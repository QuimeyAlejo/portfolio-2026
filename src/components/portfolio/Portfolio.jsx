import React from 'react';
// import { useLanguage } from '../../hooks/useLanguage';
import { projectsData } from '../../data/projectsData';

const Portfolio = () => {
  // const { t } = useLanguage();

  return (
    <section id="portfolio" className="fade-in">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Proyectos</h2>
          <p className="section-subtitle">
            Proyectos destacados que demuestran mis habilidades
          </p>
        </div>

        <div className="projects-grid">
          {projectsData.map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-content">
                <h3 className="project-title">{project.name}</h3>
                <p className="project-description">{project.description}</p>

                <div className="project-tech">
                  {project.technologies.map((tech, index) => (
                    <span key={index} className="tech-tag">{tech}</span>
                  ))}
                </div>

                <div className="project-links">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link github"
                  >
                    Ver GitHub
                  </a>
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link demo"
                    >
                      Ver Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;