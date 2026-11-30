'use client';

import { Star } from 'lucide-react';
import { Testimonial } from '@/types';
import { testimonials } from '@/data/constants';
import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/data/translations';

export const TestimonialsSection = () => {
  const { language } = useLanguage();
  const t = translations[language].testimonials;

  return (
    <section id="testimonios" className="py-14 sm:py-16 bg-background">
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

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto items-stretch">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} testimonial={testimonial} index={index} />
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="grid grid-cols-3 gap-4 max-w-md mx-auto">
            <div>
              <div className="text-xl sm:text-2xl font-bold text-foreground">100%</div>
              <div className="text-xs text-muted-foreground">{t.satisfactionRate}</div>
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-foreground">3</div>
              <div className="text-xs text-muted-foreground">{t.completedProjects}</div>
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-foreground">7°</div>
              <div className="text-xs text-muted-foreground">{language === 'es' ? 'Semestre UCC' : 'Semester UCC'}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

interface TestimonialCardProps {
  testimonial: Testimonial;
  index: number;
}

const TestimonialCard = ({ testimonial, index }: TestimonialCardProps) => {
  const { language } = useLanguage();
  const t = translations[language].testimonials;
  const translatedTestimonial = t.items[index] || testimonial;
  
  return (
    <div className="bg-card border border-border rounded-xl p-4 sm:p-5 flex flex-col h-full shadow-sm hover:border-primary/40 transition-colors">
      <div className="flex items-center space-x-1 mb-3">
        {[...Array(testimonial.rating)].map((_, i) => (
          <Star key={i} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
        ))}
      </div>
      
      <p className="text-xs sm:text-sm text-muted-foreground italic mb-4 flex-grow leading-relaxed">
        "{translatedTestimonial.content}"
      </p>
      
      <div className="flex items-center space-x-3 mt-auto pt-3 border-t border-border/60">
        <div className="w-8 h-8 sm:w-9 sm:h-9 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
          {translatedTestimonial.initials}
        </div>
        <div className="min-w-0 flex-1 overflow-hidden">
          <div className="text-xs sm:text-sm font-semibold text-foreground truncate">{translatedTestimonial.name}</div>
          <div className="text-[11px] text-muted-foreground truncate">
            {translatedTestimonial.role} • {translatedTestimonial.company}
          </div>
        </div>
      </div>
    </div>
  );
};
