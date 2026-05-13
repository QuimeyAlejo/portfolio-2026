import React from 'react';
// import { useLanguage } from '../../hooks/useLanguage';

const Hero = () => {
  // const { t } = useLanguage();

  const handleDownloadCV = () => {
    const link = document.createElement('a');
    link.href = '/cv.pdf';
    link.download = 'CV_Lopez_Quimey_Alejo.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleScrollTo = (id) => {
    document.getElementById(id).scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section id="home" className="hero fade-in">
      <div className="hero-bg-animation">
        <div className="floating-shape shape-1"></div>
        <div className="floating-shape shape-2"></div>
        <div className="floating-shape shape-3"></div>

        <div className="geo-shape geo-1"></div>
        <div className="geo-shape geo-2"></div>

        <div className="particles">
          {Array.from({ length: 10 }).map((_, i) => (
            <span key={i} className="particle"></span>
          ))}
        </div>
      </div>

      <div className="hero-content">
        <h1>Lopez Quimey Alejo</h1>
        <p className="subtitle">Técnico Universitario en Programación | Full Stack Developer</p>
        <p>Desarrollador Full Stack apasionado con experiencia en tecnologías web modernas. Especializado en desarrollo backend con .NET y Node.js, y frontend con React. Comprometido con el aprendizaje continuo y la entrega de soluciones de alta calidad.</p>

        <div className="cta-buttons">
          <button onClick={() => handleScrollTo('portfolio')} className="cta-primary">
            Ver Proyectos
          </button>
          <button onClick={handleDownloadCV} className="cta-secondary">
            Descargar CV
          </button>
        </div>

        <div className="stats-section">
          <div className="stat-card">
            <span className="stat-number">3+</span>
            <span className="stat-label">Projects</span>
          </div>
        {/*    <div className="stat-card">
            <span className="stat-number">2+</span>
            <span className="stat-label">Years</span>
          </div>  */}
          <div className="stat-card">
            <span className="stat-number">10+</span>
            <span className="stat-label">Technologies</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
