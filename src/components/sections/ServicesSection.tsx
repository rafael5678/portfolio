'use client';

import { Code, Database, Globe, Server } from 'lucide-react';
import { Service } from '@/types';
import { services } from '@/data/constants';
import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/data/translations';

export const ServicesSection = () => {
  const { language } = useLanguage();
  const t = translations[language].services;

  const servicesData = [
    { ...services[0], icon: <Code className="w-4 h-4" />, title: t.service1.title, description: t.service1.description, features: [t.service1.feature1, t.service1.feature2, t.service1.feature3] },
    { ...services[1], icon: <Server className="w-4 h-4" />, title: t.service2.title, description: t.service2.description, features: [t.service2.feature1, t.service2.feature2, t.service2.feature3] },
    { ...services[2], icon: <Database className="w-4 h-4" />, title: t.service3.title, description: t.service3.description, features: [t.service3.feature1, t.service3.feature2, t.service3.feature3] },
    { ...services[3], icon: <Globe className="w-4 h-4" />, title: t.service4.title, description: t.service4.description, features: [t.service4.feature1, t.service4.feature2, t.service4.feature3] }
  ];

  return (
    <section id="servicios" className="py-14 sm:py-16 bg-secondary/30">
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

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 max-w-6xl mx-auto items-stretch">
          {servicesData.map((service, index) => (
            <ServiceCard key={index} service={service} />
          ))}
        </div>

        <div className="text-center mt-10">
          <div className="space-y-2">
            <p className="text-xs sm:text-sm text-foreground">
              {language === 'es' ? '¿Tienes un proyecto o idea en mente?' : 'Do you have a project or idea?'}
            </p>
            <button 
              className="px-5 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-all text-xs sm:text-sm font-medium shadow-sm"
              onClick={() => {
                const contactSection = document.getElementById('contacto');
                contactSection?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              {language === 'es' ? 'Hablemos de tu proyecto' : "Let's talk about your project"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

interface ServiceCardProps {
  service: Service;
}

const ServiceCard = ({ service }: ServiceCardProps) => {
  const { language } = useLanguage();
  
  return (
    <div className="bg-card border border-border rounded-xl p-4 sm:p-5 hover:bg-accent/40 transition-colors group flex flex-col h-full hover:border-primary/40">
      <div className="flex-grow">
        <div className="flex items-center space-x-3 mb-3">
          <div className="p-2 border border-border group-hover:bg-primary group-hover:text-primary-foreground transition-colors rounded-md bg-background">
            {service.icon}
          </div>
          <h3 className="text-xs sm:text-sm font-bold text-foreground leading-snug">{service.title}</h3>
        </div>
        <p className="text-xs text-muted-foreground mb-4 leading-relaxed">
          {service.description}
        </p>
        
        <div className="flex flex-wrap gap-1.5 mb-4">
          {service.features.map((feature, featureIndex) => (
            <span key={featureIndex} className="inline-flex items-center px-2 py-0.5 text-[11px] font-medium rounded-md bg-secondary text-secondary-foreground">
              {feature}
            </span>
          ))}
        </div>
      </div>
      
      <button 
        className="px-4 py-2 border border-border rounded-md hover:border-primary hover:bg-primary hover:text-primary-foreground transition-all text-xs font-medium w-full text-foreground mt-auto"
        onClick={() => window.open('https://www.linkedin.com/in/juan-rafael-calzada-65566a387', '_blank')}
      >
        {language === 'es' ? 'Contactar' : 'Get in touch'}
      </button>
    </div>
  );
};
