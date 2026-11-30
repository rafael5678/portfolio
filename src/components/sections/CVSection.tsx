'use client';

import { useEffect, useState } from 'react';
import { Download, Eye } from 'lucide-react';
import { CVPreview } from './CVPreview';
import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/data/translations';

export const CVSection = () => {
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const { language } = useLanguage();
  const t = translations[language].cv;
  const [hasPdf, setHasPdf] = useState(false);

  useEffect(() => {
    let mounted = true;
    fetch('/cv-juan-rafael-calzada.pdf', { method: 'HEAD' })
      .then(r => {
        if (mounted) setHasPdf(r.ok);
      })
      .catch(() => {
        if (mounted) setHasPdf(false);
      });
    return () => { mounted = false };
  }, []);

  const handleDownload = async () => {
    try {
      const res = await fetch('/cv-juan-rafael-calzada.pdf', { method: 'HEAD' });
      if (res.ok) {
        const link = document.createElement('a');
        link.href = '/cv-juan-rafael-calzada.pdf';
        link.download = 'CV-Juan-Rafael-Calzada-Gonzalez.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        return;
      }
    } catch {}
    setIsPreviewOpen(true);
    setTimeout(() => window.print(), 300);
  };

  const handlePreview = () => {
    setIsPreviewOpen(true);
  };

  return (
    <section id="cv" className="py-14 sm:py-16 bg-secondary/30">
      <div className="mx-auto px-4 sm:px-6 md:px-8 max-w-[1200px]">
        <div className="text-center mb-10 sm:mb-12">
          <div className="inline-flex items-center px-3 py-1 text-xs sm:text-sm border border-border rounded-full mb-3 text-foreground">
            {t.badge}
          </div>
          <h2 className="mb-3 text-xl sm:text-2xl md:text-3xl font-bold text-foreground">
            {t.title}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-xs sm:text-sm md:text-base">
            {t.description}
          </p>
        </div>

        <div className="max-w-xl mx-auto">
          <div className="bg-card border border-border rounded-xl p-6 sm:p-8 shadow-sm">
            <div className="text-center space-y-4">
              <button 
                onClick={handlePreview}
                className="w-14 h-16 sm:w-16 sm:h-20 mx-auto bg-gradient-to-br from-primary to-primary/60 border border-border flex items-center justify-center rounded-xl shadow-md hover:scale-105 transition transform cursor-pointer"
                aria-label="Abrir CV"
              >
                <span className="text-white text-xs sm:text-sm font-bold">CV</span>
              </button>
              
              <div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-foreground">
                  Juan Rafael Calzada González
                </h3>
                <p className="text-xs sm:text-sm text-primary font-medium mt-1">
                  {t.role}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Universidad Cooperativa de Colombia (UCC - 7° Semestre)
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                <button 
                  className="px-5 py-2 sm:px-6 sm:py-2.5 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors text-xs sm:text-sm font-medium inline-flex items-center justify-center shadow-sm"
                  onClick={handleDownload}
                >
                  <Download className="w-4 h-4 mr-1.5" />
                  {t.download}
                </button>
                <button 
                  className="px-5 py-2 sm:px-6 sm:py-2.5 border border-border rounded-lg hover:bg-accent transition-colors text-xs sm:text-sm font-medium inline-flex items-center justify-center text-foreground hover:text-foreground"
                  onClick={handlePreview}
                >
                  <Eye className="w-4 h-4 mr-1.5" />
                  {t.preview}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4 text-center pt-4 border-t border-border/70">
                <div>
                  <div className="text-xs font-semibold text-foreground">Formato</div>
                  <div className="text-xs text-muted-foreground">Digital / PDF / Print</div>
                </div>
                <div>
                  <div className="text-xs font-semibold text-foreground">Actualizado</div>
                  <div className="text-xs text-muted-foreground">2026</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal de Vista Previa */}
      <CVPreview isOpen={isPreviewOpen} onClose={() => setIsPreviewOpen(false)} language={language} />
    </section>
  );
};
