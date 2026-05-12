import { useState, useEffect } from 'react';
import { useLanguage } from '../../hooks/useLanguage';

const NavBar = () => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const { toggleLanguage, t } = useLanguage();

  const handleToggleMenu = () => {
    setOpen((prev) => !prev);
  };

  const handleCloseMenu = () => {
    setOpen(false);
  };

  const handleScrollTo = (id) => {
    document.getElementById(id).scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
    handleCloseMenu();
  };

  const handleDownloadCV = () => {
    const link = document.createElement('a');
    link.href = '/cv.pdf'; // Asumiendo que el CV está en public/cv.pdf
    link.download = 'CV_Lopez_Quimey_Alejo.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleScrollActiveSection = () => {
    const sections = document.querySelectorAll("section[id]");
    const scrollY = window.pageYOffset;

    sections.forEach((sec) => {
      const height = sec.offsetHeight;
      const top = sec.offsetTop - 120;
      const id = sec.getAttribute("id");

      if (scrollY > top && scrollY <= top + height) {
        setActive(id);
      }
    });
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScrollActiveSection);
    return () => window.removeEventListener("scroll", handleScrollActiveSection);
  }, []);

  return (
    <nav id="navbar">
      <div className="nav-container">
        <a
          onClick={() => handleScrollTo("home")}
          className="logo"
          style={{ cursor: "pointer" }}
        >
          <div className="logo-text">LQ</div>
        </a>

        <ul className="nav-links">
          {[
            { id: "about", label: t('nav.about') },
            { id: "skills", label: t('nav.skills') },
            { id: "portfolio", label: t('nav.projects') },
            { id: "contact", label: t('nav.contact') }
          ].map(({ id, label }) => (
            <li key={id}>
              <a
                onClick={() => handleScrollTo(id)}
                className={active === id ? "active" : ""}
                style={{ cursor: "pointer" }}
              >
                {label}
              </a>
            </li>
          ))}
          <li>
            <a
              onClick={handleDownloadCV}
              style={{ cursor: "pointer" }}
            >
              {t('nav.downloadCV')}
            </a>
          </li>
          <li>
            <button
              onClick={toggleLanguage}
              className="language-toggle"
            >
              {t('nav.toggleLanguage')}
            </button>
          </li>
        </ul>

        <div
          className={`mobile-menu-btn ${open ? "active" : ""}`}
          onClick={handleToggleMenu}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>

      <div className={`mobile-nav ${open ? "active" : ""}`}>
        <ul>
          {[
            { id: "about", label: t('nav.about') },
            { id: "skills", label: t('nav.skills') },
            { id: "portfolio", label: t('nav.projects') },
            { id: "contact", label: t('nav.contact') }
          ].map(({ id, label }) => (
            <li key={id}>
              <a
                onClick={() => handleScrollTo(id)}
                className={active === id ? "active" : ""}
                style={{ cursor: "pointer" }}
              >
                {label}
              </a>
            </li>
          ))}
          <li>
            <a
              onClick={handleDownloadCV}
              style={{ cursor: "pointer" }}
            >
              {t('nav.downloadCV')}
            </a>
          </li>
          <li>
            <button
              onClick={toggleLanguage}
              className="language-toggle"
            >
              {t('nav.toggleLanguage')}
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default NavBar;
