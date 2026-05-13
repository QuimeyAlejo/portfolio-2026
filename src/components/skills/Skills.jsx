import React, { useMemo } from 'react';
import { skillsData } from '../../data/skillsData';
import * as SiIcons from 'react-icons/si';
import { Sparkles } from 'lucide-react';

const Skills = () => {
  const categories = useMemo(() => [
    { key: 'frontend', title: 'Frontend', color: 'from-blue-400 to-cyan-500' },
    { key: 'backend', title: 'Backend', color: 'from-green-400 to-emerald-500' },
    { key: 'databases', title: 'Databases', color: 'from-orange-400 to-red-500' },
    { key: 'devops', title: 'DevOps & Cloud', color: 'from-purple-400 to-pink-500' },
    { key: 'tools', title: 'Tools', color: 'from-blue-400 to-indigo-500' },
    { key: 'methodologies', title: 'Methodologies', color: 'from-yellow-400 to-orange-500' },
    { key: 'lowCode', title: 'Low-Code Platforms', color: 'from-rose-400 to-pink-500' }
  ], []);

  const getIconComponent = (iconName) => {
    if (!iconName) return SiIcons.SiCodepen;
    const IconComponent = SiIcons[iconName];
    if (!IconComponent) {
      console.warn(`Ícono no encontrado: ${iconName}`);
      return SiIcons.SiCodepen;
    }
    return IconComponent;
  };

  return (
    <section id="skills" className="fade-in py-20 bg-[#0a0a0f]">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="section-header">
          <h2 className="section-title">Habilidades & Tecnologías</h2>
          <p className="section-subtitle">
            Tecnologías y habilidades que utilizo en mis proyectos
          </p>
        </div>

        {/* Skills Grid */}
        <div className="skills-grid">
          {categories.map((category) => {
            const skills = skillsData[category.key] || [];
            return (
              <div key={category.key} className="skill-category-card">
                {/* Category Header */}
                <div className="skill-category-header">
                  <div 
                    className={`skill-category-bar bg-gradient-to-r ${category.color}`}
                  ></div>
                  <h3 className="skill-category-title">
                    {category.title}
                  </h3>
                </div>

                {/* Skills List */}
                <div>
                  {skills.map((skill, index) => {
                    const IconComponent = getIconComponent(skill.icon);
                    return (
                      <div key={index} className="skill-item">
                        <div className={`skill-icon text-transparent bg-gradient-to-br ${category.color} bg-clip-text`}>
                          <IconComponent />
                        </div>
                        <p className="skill-name">{skill.name}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;