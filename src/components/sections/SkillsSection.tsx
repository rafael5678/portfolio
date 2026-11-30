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
    <section id="habilidades" className="py-14 sm:py-16 bg-secondary/30">
      <div className="mx-auto px-4 sm:px-6 md:px-8 max-w-[1200px]">
        <div className="text-center mb-10 sm:mb-12">
          <div className="inline-flex items-center px-3 py-1 text-xs sm:text-sm border border-border rounded-full mb-3 text-foreground">
            {t.badge}
          </div>
          <h2 className="mb-3 text-xl sm:text-2xl md:text-3xl font-bold text-foreground">
            {t.title}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-xs sm:text-sm md:text-base">
            {t.subtitle}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto items-start">
          {categories.map((category) => (
            <div key={category.id} className="bg-card/70 border border-border rounded-xl p-4 sm:p-5 shadow-sm hover:border-primary/40 transition-colors">
              <h3 className="mb-3.5 text-center text-sm sm:text-base text-foreground font-bold border-b border-border/70 pb-2.5">
                {category.title}
              </h3>
              <div className="space-y-2">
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
    <div className="bg-card border border-border rounded-lg p-2.5 hover:shadow-sm hover:border-primary/50 transition-all flex items-center space-x-3">
      <span className="text-xl sm:text-2xl flex-shrink-0">{skill.icon}</span>
      <span className="text-xs sm:text-sm font-medium text-foreground">{skill.name}</span>
    </div>
  );
};
