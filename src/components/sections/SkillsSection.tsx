'use client';

import { skills } from '@/data/constants';
import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/data/translations';

export const SkillsSection = () => {
  const { language } = useLanguage();
  const t = translations[language].skillsSection;

  const categories = [
    { id: 'backend', title: t.backend, items: skills.backend },
    { id: 'cloudDevops', title: t.cloudDevops, items: skills.cloudDevops },
    { id: 'database', title: t.database, items: skills.database },
    { id: 'aiTools', title: t.aiTools, items: skills.aiTools },
    { id: 'frontend', title: t.frontend, items: skills.frontend }
  ];

  return (
    <section id="habilidades" className="py-16 bg-secondary/30">
      <div className="mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 max-w-[90%] sm:max-w-[85%] md:max-w-[80%] lg:max-w-[1200px]">
        <div className="text-center mb-12 sm:mb-14 md:mb-16">
          <div className="inline-flex items-center px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm md:text-base border border-border rounded-full mb-3 sm:mb-4 text-foreground">
            {t.badge}
          </div>
          <h2 className="mb-4 sm:mb-5 md:mb-6 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-medium text-foreground">
            {t.title}
          </h2>
          <p className="text-muted-foreground max-w-xl sm:max-w-2xl md:max-w-2xl lg:max-w-3xl mx-auto text-base sm:text-lg md:text-xl">
            {t.subtitle}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 md:gap-8 max-w-6xl mx-auto">
          {categories.map((category) => (
            <div key={category.id} className="bg-card/60 backdrop-blur-sm border border-border rounded-xl p-5 md:p-6 shadow-sm hover:border-primary/40 transition-colors">
              <h3 className="mb-5 text-center text-lg md:text-xl text-foreground font-semibold border-b border-border/70 pb-3">
                {category.title}
              </h3>
              <div className="space-y-3">
                {category.items.map((skill, index) => (
                  <SkillCard key={index} skill={skill} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

interface SkillCardProps {
  skill: { name: string; icon: string };
}

const SkillCard = ({ skill }: SkillCardProps) => {
  return (
    <div className="bg-card border border-border rounded-lg p-3 sm:p-3.5 hover:shadow-md hover:border-primary/50 transition-all flex items-center space-x-3.5">
      <span className="text-2xl sm:text-3xl flex-shrink-0">{skill.icon}</span>
      <span className="text-sm sm:text-base font-medium text-foreground">{skill.name}</span>
    </div>
  );
};
