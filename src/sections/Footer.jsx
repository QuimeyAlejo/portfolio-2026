import React from 'react';
// import { useLanguage } from '../hooks/useLanguage';

const Footer = () => {
  // const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-info">
            <h3>Lopez Quimey Alejo</h3>
            <p>Construyendo el futuro, una línea de código a la vez.</p>
          </div>

          <div className="footer-social">
            <a href="https://linkedin.com/in/lopezquimeyalejo" target="_blank" rel="noopener noreferrer">
              💼 LinkedIn
            </a>
            <a href="https://github.com/lopezquimeyalejo" target="_blank" rel="noopener noreferrer">
              🐙 GitHub
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} Lopez Quimey Alejo. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;