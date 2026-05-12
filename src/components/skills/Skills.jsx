import React, { useMemo } from 'react';
import { skillsData } from '../../data/skillsData';
import * as SiIcons from 'react-icons/si';
import { Sparkles } from 'lucide-react';

const Skills = () => {
  const categories = useMemo(() => [
    { key: 'frontend', title: 'Frontend',  },
    { key: 'backend', title: 'Backend', color: 'from-green-400 to-emerald-500' },
    { key: 'databases', title: 'Databases', color: 'from-orange-400 to-red-500' },
    { key: 'devops', title: 'DevOps & Cloud', color: 'from-purple-400 to-pink-500' },
    { key: 'tools', title: 'Tools', color: 'from-blue-400 to-indigo-500' },
    { key: 'methodologies', title: 'Methodologies', color: 'from-yellow-400 to-orange-500' },
    { key: 'lowCode', title: 'Low-Code Platforms', color: 'from-rose-400 to-pink-500' }
  ], []);

  const getIconComponent = (iconName) => {
    const IconComponent = SiIcons[iconName];
    return IconComponent || SiIcons.SiGithub;
  };

  return (
    <section id="skills" className="fade-in py-20">
      <div className="container">
        {/* Section Header */}
        <div className="section-header mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles className="w-6 h-6 text-cyan-400" />
            <h2 className="section-title">Skills & Technologies</h2>
            <Sparkles className="w-6 h-6 text-cyan-400" />
          </div>
          <p className="section-subtitle">
            Modern tech stack with proven expertise across full-stack development
          </p>
        </div>

        {/* Skills by Category */}
        <div className="space-y-12">
          {categories.map((category) => (
            <div key={category.key} className="group">
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6">
                <div className={`h-1 w-12 bg-gradient-to-r ${category.color}`}></div>
                <h3 className="text-xl font-bold text-white tracking-wide">
                  {category.title}
                </h3>
                <div className={`flex-1 h-px bg-gradient-to-r ${category.color} opacity-30`}></div>
              </div>

              {/* Skills Grid */}
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {skillsData[category.key]?.map((skill, index) => {
                  const IconComponent = getIconComponent(skill.icon);
                  return (
                    <div
                      key={index}
                      className="group/card relative"
                    >
                      {/* Glow background */}
                      <div className={`absolute inset-0 bg-gradient-to-r ${category.color} opacity-0 group-hover/card:opacity-20 rounded-xl blur-lg transition-all duration-300`}></div>
                      
                      {/* Card */}
                      <div className="relative h-full px-4 py-5 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-white/30 transition-all duration-300 group-hover/card:bg-white/10 cursor-default overflow-hidden">
                        {/* Hover shine effect */}
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover/card:translate-x-full transition-transform duration-700"></div>

                        {/* Content */}
                        <div className="relative flex flex-col items-center justify-center gap-2">
                          {/* Icon */}
                          <div className={`text-3xl sm:text-4xl transition-all duration-300 group-hover/card:scale-110 text-transparent bg-gradient-to-br ${category.color} bg-clip-text`}>
                            <IconComponent />
                          </div>
                          
                          {/* Tech Name */}
                          <p className="text-sm font-semibold text-white text-center leading-tight line-clamp-2">
                            {skill.name}
                          </p>
                        </div>

                        {/* Bottom accent */}
                        <div className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r ${category.color} scale-x-0 group-hover/card:scale-x-100 transition-transform duration-300 origin-left`}></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Stats Footer */}
        <div className="mt-16 pt-12 border-t border-white/10">
          <div className="grid grid-cols-3 gap-6 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                7+
              </div>
              <p className="text-sm text-white/60 mt-2">Categories</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
                40+
              </div>
              <p className="text-sm text-white/60 mt-2">Technologies</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
                2+
              </div>
              <p className="text-sm text-white/60 mt-2">Years XP</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;