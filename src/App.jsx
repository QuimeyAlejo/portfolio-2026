import { useEffect } from 'react';
import NavBar from "./components/navBar/NavBar";
import Hero from "./components/hero/Hero";
import About from "./components/about/About";
import Skills from "./components/skills/Skills";
import Portfolio from "./components/portfolio/Portfolio";
import Contact from "./components/contact/Contact";
import Footer from "./sections/Footer";
import { observeFadeInElements } from './scripts/fadeIn';
import './assets/css/portfolio.css';

function App() {
  useEffect(() => {
    observeFadeInElements();
    // Re-observe when component updates
    const timer = setTimeout(() => {
      observeFadeInElements();
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <NavBar />
      <Hero />
      <About />
      <Skills />
      <Portfolio />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
