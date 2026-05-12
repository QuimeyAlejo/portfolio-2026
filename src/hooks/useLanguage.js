import { useState } from 'react';

// Traducciones
import { en } from '../translations/en.js';
import { es } from '../translations/es.js';

const translations = { en, es };

// Obtener idioma inicial desde localStorage o usar 'es' por defecto
const getInitialLanguage = () => {
  const savedLanguage = localStorage.getItem('language');
  return (savedLanguage && translations[savedLanguage]) ? savedLanguage : 'es';
};

export const useLanguage = () => {
  const [language, setLanguage] = useState(getInitialLanguage);

  // Función para cambiar idioma
  const toggleLanguage = () => {
    const newLanguage = language === 'es' ? 'en' : 'es';
    setLanguage(newLanguage);
    localStorage.setItem('language', newLanguage);
  };

  // Función para traducir
  const t = (key) => {
    const keys = key.split('.');
    let value = translations[language];

    for (const k of keys) {
      value = value?.[k];
    }

    return value || key; // Retorna la key si no encuentra traducción
  };

  return { language, toggleLanguage, t };
};