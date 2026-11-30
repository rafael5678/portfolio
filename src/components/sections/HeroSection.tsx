'use client';

import { ArrowDown, Github, Linkedin } from 'lucide-react';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';
import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/data/translations';

interface HeroSectionProps {
  onSectionClick: (sectionId: string) => void;
}

export const HeroSection = ({ onSectionClick }: HeroSectionProps) => {
  const { language } = useLanguage();
  const t = translations[language].hero;

  return (
    <section id="inicio" className="min-h-screen flex items-center justify-center bg-background">
      <div className="mx-auto px-4 sm:px-6 md:px-8 py-8 sm:py-10 max-w-[90%] sm:max-w-[85%] md:max-w-[80%] lg:max-w-[950px]">
        <div className="text-center max-w-2xl sm:max-w-3xl mx-auto">
          <div className="inline-flex items-center px-3 py-1 text-xs sm:text-sm font-medium border border-border rounded-full mb-3 text-primary bg-primary/5">
            {t.badge}
          </div>
          <h1 className="mb-3 text-2xl sm:text-3xl md:text-4xl text-foreground font-bold tracking-tight">
            Juan Rafael Calzada González
          </h1>
          <div className="mb-4">
            <div className="w-32 h-44 sm:w-36 sm:h-48 md:w-44 md:h-56 mx-auto mb-3 bg-gradient-to-br from-primary to-primary/60 border-2 border-border overflow-hidden shadow-lg rounded-full">
              {/* Foto de perfil profesional */}
              <img 
                src="/profile-photo.jpg" 
                alt="Juan Rafael Calzada González" 
                className="w-full h-full object-cover object-center"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  const parent = e.currentTarget.parentElement;
                  if (parent) {
                    parent.innerHTML = '<div class="w-full h-full flex items-center justify-center"><span class="text-white text-xl sm:text-2xl font-bold">JRCG</span></div>';
                  }
                }}
              />
            </div>
          </div>
          <p className="mb-5 text-xs sm:text-sm md:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            {t.description}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-5">
            <button 
              className="px-5 py-2 sm:px-6 sm:py-2.5 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors text-xs sm:text-sm md:text-base font-medium shadow-sm hover:shadow"
              onClick={() => onSectionClick('proyectos')}
            >
              {t.viewProjects}
            </button>
            <button 
              className="px-5 py-2 sm:px-6 sm:py-2.5 border border-border rounded-md hover:bg-accent transition-colors text-xs sm:text-sm md:text-base font-medium text-foreground"
              onClick={() => onSectionClick('contacto')}
            >
              {t.contact}
            </button>
          </div>
          <div className="flex items-center justify-center space-x-2.5 mb-5">
            <a 
              href="https://github.com/rafael5678" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="Perfil de GitHub"
              className="p-2 border border-border hover:bg-accent transition-colors rounded-md text-foreground"
            >
              <Github className="w-4 h-4" />
            </a>
            <a 
              href="https://www.linkedin.com/in/juan-rafael-calzada-65566a387" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="Perfil de LinkedIn"
              className="p-2 border border-border hover:bg-accent transition-colors rounded-md text-foreground"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a 
              href="https://wa.me/573103602816" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="Contacto por WhatsApp"
              className="p-2 border border-border hover:bg-accent transition-colors rounded-md text-foreground"
            >
              <WhatsAppIcon className="w-4 h-4" />
            </a>
          </div>
          <button
            onClick={() => onSectionClick('cv')}
            className="inline-flex items-center text-xs sm:text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowDown className="w-3.5 h-3.5 mr-1.5 animate-bounce" />
            {t.moreInfo}
          </button>
        </div>
      </div>
    </section>
  );
};
