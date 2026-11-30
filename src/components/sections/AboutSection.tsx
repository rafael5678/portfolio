'use client';

import { Mail, MapPin, GraduationCap, Calendar } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/data/translations';

export const AboutSection = () => {
  const { language } = useLanguage();
  const t = translations[language].about;

  return (
    <section id="sobre-mi" className="py-14 sm:py-16 bg-background">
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

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto items-start">
          <div>
            <h3 className="mb-4 text-lg sm:text-xl font-bold text-foreground">{t.myStory}</h3>
            <div className="space-y-3.5 text-xs sm:text-sm md:text-base text-muted-foreground leading-relaxed">
              <p className="break-words">{t.story1}</p>
              <p className="break-words">{t.story2}</p>
              <p className="break-words">{t.story3}</p>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-lg sm:text-xl font-bold text-foreground">{t.personalInfo}</h3>
            <div className="space-y-3">
              <div className="bg-card border border-border rounded-lg p-3.5 sm:p-4">
                <div className="flex items-center space-x-3.5">
                  <div className="p-2 border border-border rounded-md text-foreground flex-shrink-0 bg-background">
                    <Mail className="w-4 h-4 text-primary" />
                  </div>
                  <div className="min-w-0 flex-1 overflow-hidden">
                    <div className="text-xs text-muted-foreground font-medium">Email</div>
                    <div className="text-xs sm:text-sm font-medium text-foreground break-all">juanrafaelcalzada1087@gmail.com</div>
                  </div>
                </div>
              </div>
              
              <div className="bg-card border border-border rounded-lg p-3.5 sm:p-4">
                <div className="flex items-center space-x-3.5">
                  <div className="p-2 border border-border rounded-md text-foreground flex-shrink-0 bg-background">
                    <MapPin className="w-4 h-4 text-primary" />
                  </div>
                  <div className="min-w-0 flex-1 overflow-hidden">
                    <div className="text-xs text-muted-foreground font-medium">{language === 'es' ? 'Ubicación' : 'Location'}</div>
                    <div className="text-xs sm:text-sm font-medium text-foreground">{t.location}</div>
                  </div>
                </div>
              </div>
              
              <div className="bg-card border border-border rounded-lg p-3.5 sm:p-4">
                <div className="flex items-center space-x-3.5">
                  <div className="p-2 border border-border rounded-md text-foreground flex-shrink-0 bg-background">
                    <GraduationCap className="w-4 h-4 text-primary" />
                  </div>
                  <div className="min-w-0 flex-1 overflow-hidden">
                    <div className="text-xs text-muted-foreground font-medium">{language === 'es' ? 'Universidad y Programa' : 'University & Degree'}</div>
                    <div className="text-xs sm:text-sm font-medium text-foreground">{t.university} (7° Semestre)</div>
                  </div>
                </div>
              </div>
              
              <div className="bg-card border border-border rounded-lg p-3.5 sm:p-4">
                <div className="flex items-center space-x-3.5">
                  <div className="p-2 border border-border rounded-md text-foreground flex-shrink-0 bg-background">
                    <Calendar className="w-4 h-4 text-primary" />
                  </div>
                  <div className="min-w-0 flex-1 overflow-hidden">
                    <div className="text-xs text-muted-foreground font-medium">{language === 'es' ? 'Formación Continua' : 'Ongoing Education'}</div>
                    <div className="text-xs sm:text-sm font-medium text-foreground">{language === 'es' ? 'Diplomado en Arquitectura de Software' : 'Diploma in Software Architecture'}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5 bg-accent/40 border border-border rounded-lg p-4">
              <h4 className="mb-2 text-xs sm:text-sm font-bold text-foreground">{language === 'es' ? 'Estado Actual y Enfoque' : 'Current Status & Focus'}</h4>
              <p className="text-xs sm:text-sm text-muted-foreground mb-3">
                {t.currentlyStudying}
              </p>
              <div className="flex flex-wrap gap-1.5">
                <span className="inline-flex items-center px-2 py-0.5 text-xs font-medium rounded-full bg-primary/10 text-primary border border-primary/20">Arquitectura Modular</span>
                <span className="inline-flex items-center px-2 py-0.5 text-xs font-medium rounded-full bg-secondary text-secondary-foreground">Microservicios</span>
                <span className="inline-flex items-center px-2 py-0.5 text-xs font-medium rounded-full bg-secondary text-secondary-foreground">Java & Spring Boot</span>
                <span className="inline-flex items-center px-2 py-0.5 text-xs font-medium rounded-full bg-secondary text-secondary-foreground">gRPC & Azure</span>
                <span className="inline-flex items-center px-2 py-0.5 text-xs font-medium rounded-full bg-secondary text-secondary-foreground">PostgreSQL / Supabase</span>
                <span className="inline-flex items-center px-2 py-0.5 text-xs font-medium rounded-full bg-secondary text-secondary-foreground">Cursor AI & Gemini</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
