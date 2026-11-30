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
      <div className="mx-auto px-4 sm:px-6 md:px-8 py-8 sm:py-10 md:py-12 max-w-[90%] sm:max-w-[85%] md:max-w-[80%] lg:max-w-[1000px]">
        <div className="text-center max-w-2xl sm:max-w-3xl mx-auto">
          <div className="inline-flex items-center px-3.5 py-1.5 text-xs sm:text-sm font-medium border border-border rounded-full mb-3 sm:mb-4 text-primary bg-primary/5">
            {t.badge}
          </div>
          <h1 className="mb-3 sm:mb-4 text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-foreground font-bold tracking-tight">
            Juan Rafael Calzada González
          </h1>
          <div className="mb-4 sm:mb-5">
            <div className="w-40 h-52 sm:w-44 sm:h-60 md:w-52 md:h-72 lg:w-60 lg:h-80 mx-auto mb-3 sm:mb-4 bg-gradient-to-br from-primary to-primary/60 border-2 border-border overflow-hidden shadow-xl rounded-full">
              {/* Foto de perfil profesional */}
              <img 
                src="/profile-photo.jpg" 
                alt="Juan Rafael Calzada González" 
                className="w-full h-full object-cover object-center"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  const parent = e.currentTarget.parentElement;
                  if (parent) {
                    parent.innerHTML = '<div class="w-full h-full flex items-center justify-center"><span class="text-white text-2xl sm:text-3xl md:text-4xl font-bold">JRCG</span></div>';
                  }
                }}
              />
            </div>
          </div>
          <p className="mb-5 sm:mb-6 text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            {t.description}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-6 sm:mb-7">
            <button 
              className="px-6 py-2.5 sm:px-7 sm:py-3 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors text-base sm:text-lg font-medium shadow-sm hover:shadow"
              onClick={() => onSectionClick('proyectos')}
            >
              {t.viewProjects}
            </button>
            <button 
              className="px-6 py-2.5 sm:px-7 sm:py-3 border border-border rounded-md hover:bg-accent transition-colors text-base sm:text-lg font-medium text-foreground"
              onClick={() => onSectionClick('contacto')}
            >
              {t.contact}
            </button>
          </div>
          <div className="flex items-center justify-center space-x-3 mb-6">
            <a 
              href="https://github.com/rafael5678" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="Perfil de GitHub"
              className="p-2.5 border border-border hover:bg-accent transition-colors rounded-md text-foreground"
            >
              <Github className="w-5 h-5" />
            </a>
            <a 
              href="https://www.linkedin.com/in/juan-rafael-calzada-65566a387" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="Perfil de LinkedIn"
              className="p-2.5 border border-border hover:bg-accent transition-colors rounded-md text-foreground"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a 
              href="https://wa.me/573103602816" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="Contacto por WhatsApp"
              className="p-2.5 border border-border hover:bg-accent transition-colors rounded-md text-foreground"
            >
              <WhatsAppIcon className="w-5 h-5" />
            </a>
          </div>
          <button
            onClick={() => onSectionClick('cv')}
            className="inline-flex items-center text-sm sm:text-base text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowDown className="w-4 h-4 sm:w-5 sm:h-5 mr-2 animate-bounce" />
            {t.moreInfo}
          </button>
        </div>
      </div>
    </section>
  );
};
