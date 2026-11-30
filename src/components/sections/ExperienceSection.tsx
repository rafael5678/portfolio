'use client';

import { GraduationCap, Code, Sparkles } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/data/translations';

export const ExperienceSection = () => {
  const { language } = useLanguage();
  const t = translations[language].experienceSection;

  return (
    <section id="experiencia" className="py-14 sm:py-16 bg-secondary/30">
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

        <div className="max-w-4xl mx-auto space-y-5">
          <ExperienceCard
            icon={<GraduationCap className="w-4 h-4 text-primary" />}
            title={t.education.title}
            period={t.education.period}
            company={t.education.company}
            description={t.education.description}
            achievements={[
              t.education.achievement1,
              t.education.achievement2,
              t.education.achievement3
            ]}
          />

          <ExperienceCard
            icon={<Code className="w-4 h-4 text-primary" />}
            title={t.work.title}
            period={t.work.period}
            company={t.work.company}
            description={t.work.description}
            achievements={[
              t.work.achievement1,
              t.work.achievement2,
              t.work.achievement3
            ]}
          />

          {t.logistics && (
            <ExperienceCard
              icon={<Sparkles className="w-4 h-4 text-primary" />}
              title={t.logistics.title}
              period={t.logistics.period}
              company={t.logistics.company}
              description={t.logistics.description}
              achievements={[
                t.logistics.achievement1,
                t.logistics.achievement2,
                t.logistics.achievement3
              ]}
            />
          )}
        </div>

        <div className="text-center mt-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-lg mx-auto">
            <div>
              <div className="text-xl sm:text-2xl font-bold text-foreground">7°</div>
              <div className="text-xs text-muted-foreground">{language === 'es' ? 'Semestre UCC' : 'Semester UCC'}</div>
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-foreground">1</div>
              <div className="text-xs text-muted-foreground">{language === 'es' ? 'Diplomado Arquitectura' : 'Architecture Diploma'}</div>
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-foreground">3</div>
              <div className="text-xs text-muted-foreground">{language === 'es' ? 'Proyectos en Producción' : 'Live Platforms'}</div>
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-foreground">100%</div>
              <div className="text-xs text-muted-foreground">{language === 'es' ? 'Dedicación' : 'Dedication'}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

interface ExperienceCardProps {
  icon: React.ReactNode;
  title: string;
  period: string;
  company: string;
  description: string;
  achievements: string[];
}

const ExperienceCard = ({ 
  icon, 
  title, 
  period, 
  company, 
  description, 
  achievements 
}: ExperienceCardProps) => {
  return (
    <div className="bg-card border border-border rounded-xl p-5 sm:p-6 shadow-sm">
      <div className="flex items-start space-x-3.5 mb-3.5">
        <div className="p-2 border border-border bg-background rounded-md text-foreground flex-shrink-0">
          {icon}
        </div>
        <div className="flex-1">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-1 gap-1">
            <h3 className="text-sm sm:text-base font-bold text-foreground">{title}</h3>
            <div className="text-[11px] sm:text-xs border border-border rounded-full px-2.5 py-0.5 w-fit text-muted-foreground">
              {period}
            </div>
          </div>
          <p className="text-xs text-primary font-medium">
            {company}
          </p>
        </div>
      </div>
      
      <div>
        <p className="text-xs sm:text-sm text-muted-foreground mb-3 leading-relaxed">
          {description}
        </p>
        
        <div>
          <ul className="space-y-1.5">
            {achievements.map((achievement, index) => (
              <li key={index} className="flex items-start text-xs text-muted-foreground">
                <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2 mt-1.5 flex-shrink-0" />
                <span>{achievement}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
