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
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            
            <h2 className="section-title text-4xl md:text-5xl font-bold">Habilidades & Tecnologías</h2>
            
          </div>
          
        </div>

        {/* Cards principales */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))',
          gap: '2rem',
          maxWidth: '1400px',
          margin: '0 auto'
        }}>
          {categories.map((category) => {
            const skills = skillsData[category.key] || [];
            return (
              <div
                key={category.key}
                className="group relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 hover:border-white/30 hover:-translate-y-3 transition-all duration-500 overflow-hidden"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid rgba(255,255,255,0.1)'
                }}
              >
                {/* Glow */}
                <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-10 rounded-3xl blur-3xl transition-all`}></div>

                {/* Título de Categoría */}
                <div className="flex items-center gap-4 mb-10">
                  <div className={`h-3 w-16 bg-gradient-to-r ${category.color} rounded-full`}></div>
                  <h3 className="text-3xl font-bold text-white tracking-wider">
                    {category.title.toUpperCase()}
                  </h3>
                </div>

                {/* Lista de tecnologías (ícono + nombre en línea) */}
                <div className="space-y-5">
                  {skills.map((skill, index) => {
                    const IconComponent = getIconComponent(skill.icon);
                    return (
                      <div key={index} className="flex items-center gap-4 group/skill">
                        <div className={`text-4xl transition-transform duration-300 group-hover/skill:scale-110 text-transparent bg-gradient-to-br ${category.color} bg-clip-text`}>
                          <IconComponent />
                        </div>
                        <p className="text-xl font-medium text-white">{skill.name}</p>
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