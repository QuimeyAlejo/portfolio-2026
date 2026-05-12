import React from 'react';
// import { useLanguage } from '../../hooks/useLanguage';

const About = () => {
  // const { t } = useLanguage();

  return (
    <section id="about" className="fade-in">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Sobre mí</h2>
          <p className="section-subtitle">
            Soy un Desarrollador Full Stack con una sólida base en programación de la Universidad Tecnológica Nacional (UTN) de Rosario. Mi orientación profesional se centra en el desarrollo backend y tecnologías web, donde combino conocimientos técnicos con una pasión por crear soluciones eficientes y escalables.
          </p>
        </div>

        <div className="about-content">
          <div className="about-intro">
            <div className="about-text">
              <h3>Sobre mí</h3>
              <p>Soy un Desarrollador Full Stack con una sólida base en programación de la Universidad Tecnológica Nacional (UTN) de Rosario. Mi orientación profesional se centra en el desarrollo backend y tecnologías web, donde combino conocimientos técnicos con una pasión por crear soluciones eficientes y escalables.</p>
              <p>Completé mis estudios como Técnico Universitario en Programación en la UTN Rosario, donde adquirí una comprensión integral de los principios y mejores prácticas del desarrollo de software.</p>
              <p>A lo largo de mi carrera, he trabajado con diversas tecnologías y metodologías, manteniendo siempre un enfoque en el aprendizaje continuo y el crecimiento profesional. Mi experiencia incluye trabajar con hardware y tecnología, permitiéndome entender el ciclo completo de desarrollo.</p>
              <p>Estoy comprometido a mantenerme actualizado con las últimas tecnologías y tendencias en el desarrollo de software, asegurando que mis soluciones sean siempre modernas y eficientes.</p>
            </div>
          </div>

          <div className="about-cards">
            <div className="about-card">
              <h4>🎯 Formación</h4>
              <p>Completé mis estudios como Técnico Universitario en Programación en la UTN Rosario, donde adquirí una comprensión integral de los principios y mejores prácticas del desarrollo de software.</p>
            </div>

            <div className="about-card">
              <h4>💡 Enfoque</h4>
              <p>A lo largo de mi carrera, he trabajado con diversas tecnologías y metodologías, manteniendo siempre un enfoque en el aprendizaje continuo y el crecimiento profesional. Mi experiencia incluye trabajar con hardware y tecnología, permitiéndome entender el ciclo completo de desarrollo.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
