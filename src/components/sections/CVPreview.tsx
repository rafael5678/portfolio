'use client';

import { MapPin, Mail, Linkedin, Calendar, X, Download, Github, Globe, Award, Briefcase, GraduationCap, Code, Printer, ExternalLink } from 'lucide-react';
import { Language } from '@/contexts/LanguageContext';
import { translations } from '@/data/translations';
import { useEffect, useRef, useState } from 'react';

interface CVPreviewProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
}

export const CVPreview = ({ isOpen, onClose, language }: CVPreviewProps) => {
  const [activeTab, setActiveTab] = useState<'digital' | 'pdf'>('digital');
  const [hasStaticPdf, setHasStaticPdf] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    let mounted = true;
    fetch('/cv-juan-rafael-calzada.pdf', { method: 'HEAD' })
      .then(r => {
        if (mounted) setHasStaticPdf(r.ok);
      })
      .catch(() => {
        if (mounted) setHasStaticPdf(false);
      });

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      mounted = false;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const t = translations[language].cvPreview;

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = () => {
    if (hasStaticPdf) {
      const link = document.createElement('a');
      link.href = '/cv-juan-rafael-calzada.pdf';
      link.download = 'CV-Juan-Rafael-Calzada-Gonzalez.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      window.print();
    }
  };

  const handleBackdrop = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div 
      onMouseDown={handleBackdrop} 
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 overflow-y-auto print:p-0 print:bg-white print:static"
    >
      <div 
        ref={containerRef} 
        className="bg-background border border-border rounded-2xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl flex flex-col print:border-none print:shadow-none print:max-w-none print:max-h-none print:rounded-none" 
        onMouseDown={(e) => e.stopPropagation()}
      >
        {/* Barra superior de controles - No imprimible */}
        <div className="sticky top-0 bg-card border-b border-border px-4 sm:px-6 py-3.5 flex items-center justify-between z-20 print:hidden">
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => setActiveTab('digital')}
              className={`px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-colors ${
                activeTab === 'digital' 
                  ? 'bg-primary text-primary-foreground shadow-sm' 
                  : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
              }`}
            >
              CV Interactivo 2026
            </button>
            {hasStaticPdf && (
              <button 
                onClick={() => setActiveTab('pdf')}
                className={`px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-colors ${
                  activeTab === 'pdf' 
                    ? 'bg-primary text-primary-foreground shadow-sm' 
                    : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
                }`}
              >
                Visor PDF
              </button>
            )}
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handlePrint}
              className="px-3 py-1.5 border border-border text-foreground hover:bg-accent rounded-md text-xs sm:text-sm font-medium inline-flex items-center transition-colors"
              title="Imprimir o Guardar como PDF"
            >
              <Printer className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5" />
              <span className="hidden sm:inline">Imprimir / PDF</span>
            </button>
            <button
              onClick={handleDownloadPDF}
              className="px-3 py-1.5 bg-primary text-primary-foreground hover:bg-primary/90 rounded-md text-xs sm:text-sm font-medium inline-flex items-center transition-colors shadow-sm"
            >
              <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5" />
              <span className="hidden sm:inline">Descargar</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 hover:bg-secondary rounded-md text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Cerrar modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Vista PDF estático si está seleccionada */}
        {activeTab === 'pdf' && hasStaticPdf ? (
          <div className="p-0 flex-1 min-h-[75vh]">
            <iframe
              src="/cv-juan-rafael-calzada.pdf"
              title="CV Juan Rafael Calzada González"
              className="w-full h-[78vh] border-none"
            />
          </div>
        ) : (
          /* Vista Digital Completa ATS-Ready */
          <div className="p-6 sm:p-8 md:p-10 space-y-7 text-foreground font-sans print:p-0 print:space-y-4">
            {/* Header del CV */}
            <div className="border-b border-border pb-6 print:pb-3">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-foreground">
                JUAN RAFAEL CALZADA GONZÁLEZ
              </h1>
              <p className="text-base sm:text-lg md:text-xl font-semibold text-primary mt-1">
                Ingeniero de Software | Especialista en Microservicios, Cloud & IA
              </p>
              
              <div className="flex flex-wrap gap-x-4 gap-y-1.5 mt-3 text-xs sm:text-sm text-muted-foreground">
                <span className="inline-flex items-center">
                  <MapPin className="w-3.5 h-3.5 mr-1 text-primary flex-shrink-0" />
                  Tumaco, Nariño, Colombia
                </span>
                <span className="inline-flex items-center">
                  <Mail className="w-3.5 h-3.5 mr-1 text-primary flex-shrink-0" />
                  juanrafaelcalzada1087@gmail.com
                </span>
                <span className="inline-flex items-center">
                  <Linkedin className="w-3.5 h-3.5 mr-1 text-primary flex-shrink-0" />
                  linkedin.com/in/juan-rafael-calzada-65566a387
                </span>
                <span className="inline-flex items-center">
                  <Github className="w-3.5 h-3.5 mr-1 text-primary flex-shrink-0" />
                  github.com/rafael5678
                </span>
                <span className="inline-flex items-center">
                  <Globe className="w-3.5 h-3.5 mr-1 text-primary flex-shrink-0" />
                  portfolio-d8ro.vercel.app
                </span>
              </div>
            </div>

            {/* Perfil Profesional */}
            <div>
              <h2 className="text-sm sm:text-base font-bold text-foreground uppercase tracking-wider border-b border-border/80 pb-1 mb-2.5 flex items-center">
                <Briefcase className="w-4 h-4 mr-1.5 text-primary" />
                Perfil Profesional
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Estudiante de 7° Semestre de Ingeniería de Software en la Universidad Cooperativa de Colombia (UCC) con sólida formación práctica en <strong>Arquitectura de Microservicios</strong>, desarrollo backend empresarial con <strong>Java 17 y Spring Boot 3</strong>, comunicación de alta velocidad vía <strong>gRPC y Protocol Buffers</strong>, orquestación con <strong>Docker</strong> y despliegue en la nube en <strong>Microsoft Azure Container Apps</strong>. Experiencia demostrada en administración de bases de datos <strong>PostgreSQL con Supabase</strong> (connection pooling de alta concurrencia) e integración de Inteligencia Artificial (<strong>Google Gemini API</strong> y flujo de ingeniería avanzado con <strong>Cursor AI</strong>). Creador y mantenedor de 3 plataformas web activas en producción con dominios personalizados propios.
              </p>
            </div>

            {/* Competencias Técnicas Clave */}
            <div>
              <h2 className="text-sm sm:text-base font-bold text-foreground uppercase tracking-wider border-b border-border/80 pb-1 mb-3 flex items-center">
                <Code className="w-4 h-4 mr-1.5 text-primary" />
                Competencias Técnicas y Tecnologías
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                <div className="bg-card/70 border border-border rounded-lg p-3">
                  <div className="font-semibold text-foreground mb-1">Backend & Microservicios</div>
                  <div className="text-muted-foreground">Java 17/21, Spring Boot 3, Spring Cloud Gateway, gRPC, Protocol Buffers, APIs RESTful, Arquitectura Hexagonal y Limpia, Python.</div>
                </div>
                <div className="bg-card/70 border border-border rounded-lg p-3">
                  <div className="font-semibold text-foreground mb-1">Cloud Computing & DevOps</div>
                  <div className="text-muted-foreground">Microsoft Azure (Container Apps, ACR), Docker & Docker Compose, GitHub Actions (CI/CD), GitHub Container Registry (GHCR).</div>
                </div>
                <div className="bg-card/70 border border-border rounded-lg p-3">
                  <div className="font-semibold text-foreground mb-1">Bases de Datos & Concurrencia</div>
                  <div className="text-muted-foreground">PostgreSQL, Supabase (Session Pooler de alta concurrencia), Modelado Relacional, Optimización SQL, MongoDB Atlas.</div>
                </div>
                <div className="bg-card/70 border border-border rounded-lg p-3">
                  <div className="font-semibold text-foreground mb-1">Inteligencia Artificial & Frontend</div>
                  <div className="text-muted-foreground">Cursor AI (desarrollo acelerado por IA), Google Gemini API (Modelos 2.5/Flash), Antigravity, TypeScript, React.js, Next.js 14, Tailwind CSS.</div>
                </div>
              </div>
            </div>

            {/* Proyectos Insignia en Producción */}
            <div>
              <h2 className="text-sm sm:text-base font-bold text-foreground uppercase tracking-wider border-b border-border/80 pb-1 mb-3 flex items-center">
                <Award className="w-4 h-4 mr-1.5 text-primary" />
                Proyectos Insignia en Producción (Dominios Propios Activos)
              </h2>
              <div className="space-y-4 text-xs sm:text-sm">
                {/* TriageIA */}
                <div className="border-l-2 border-primary pl-3.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-1">
                    <h3 className="font-bold text-foreground text-sm sm:text-base">
                      TriageIA — Sistema Hospitalario Inteligente de Urgencias
                    </h3>
                    <a 
                      href="https://triaje.rafael-hospy-ecoscan.xyz/" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-primary hover:underline font-mono text-xs inline-flex items-center"
                    >
                      triaje.rafael-hospy-ecoscan.xyz <ExternalLink className="w-3 h-3 ml-0.5" />
                    </a>
                  </div>
                  <p className="text-xs font-semibold text-muted-foreground mt-0.5">
                    Spring Boot 3 | gRPC | Spring Cloud Gateway | Azure Container Apps | Supabase PostgreSQL | Gemini AI
                  </p>
                  <ul className="list-disc list-inside mt-1.5 space-y-1 text-muted-foreground">
                    <li>Diseño e implementación de 4 microservicios independientes: <code className="text-foreground">ms-pacientes-auth</code>, <code className="text-foreground">ms-evaluacion-triaje</code>, <code className="text-foreground">ms-ia-recomendacion</code> y <code className="text-foreground">ms-cola-espera</code>.</li>
                    <li>Comunicación inter-servicios de alta velocidad mediante gRPC con contratos tipados en Protocol Buffers y puerta de enlace unificada con Spring Cloud Gateway.</li>
                    <li>Persistencia optimizada en Supabase PostgreSQL con Session Pooler para soportar picos de concurrencia hospitalaria.</li>
                    <li>Evaluación clínica asistida por IA integrando Google Gemini API con control de cuotas y resiliencia.</li>
                    <li>Despliegue cloud automatizado en Microsoft Azure Container Apps vía GitHub Container Registry y Azure CLI.</li>
                  </ul>
                </div>

                {/* EcoScan */}
                <div className="border-l-2 border-emerald-500 pl-3.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-1">
                    <h3 className="font-bold text-foreground text-sm sm:text-base">
                      EcoScan — Clasificación Inteligente de Residuos Sólidos
                    </h3>
                    <a 
                      href="https://ecoscan.rafael-hospy-ecoscan.xyz/" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-emerald-500 hover:underline font-mono text-xs inline-flex items-center"
                    >
                      ecoscan.rafael-hospy-ecoscan.xyz <ExternalLink className="w-3 h-3 ml-0.5" />
                    </a>
                  </div>
                  <p className="text-xs font-semibold text-muted-foreground mt-0.5">
                    React + Vite | TypeScript | Computer Vision | PostgreSQL | Tailwind CSS
                  </p>
                  <ul className="list-disc list-inside mt-1.5 space-y-1 text-muted-foreground">
                    <li>Plataforma de impacto ambiental con modelos de visión por computador para identificación automatizada de materiales reciclables.</li>
                    <li>Métricas de impacto ecológico y cálculo de reducción de huella de carbono en tiempo real.</li>
                    <li>Despliegue continuo en la nube y persistencia de reportes ambientales en PostgreSQL.</li>
                  </ul>
                </div>

                {/* Hospy */}
                <div className="border-l-2 border-blue-500 pl-3.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-1">
                    <h3 className="font-bold text-foreground text-sm sm:text-base">
                      Hospy — Sistema de Gestión Hospitalaria y Farmacia
                    </h3>
                    <a 
                      href="https://hospy.rafael-hospy-ecoscan.xyz/" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-blue-500 hover:underline font-mono text-xs inline-flex items-center"
                    >
                      hospy.rafael-hospy-ecoscan.xyz <ExternalLink className="w-3 h-3 ml-0.5" />
                    </a>
                  </div>
                  <p className="text-xs font-semibold text-muted-foreground mt-0.5">
                    Next.js 14 | TypeScript | Spring / Java | PostgreSQL | Seguridad RBAC
                  </p>
                  <ul className="list-disc list-inside mt-1.5 space-y-1 text-muted-foreground">
                    <li>Gestión completa de historias clínicas digitales, citas médicas y flujo de pacientes.</li>
                    <li>Módulo farmacéutico automatizado con control de dispensación, lotes y stock en tiempo real.</li>
                    <li>Arquitectura de seguridad basada en roles (RBAC) para médicos, farmacéuticos y administradores.</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Formación Académica */}
            <div>
              <h2 className="text-sm sm:text-base font-bold text-foreground uppercase tracking-wider border-b border-border/80 pb-1 mb-2.5 flex items-center">
                <GraduationCap className="w-4 h-4 mr-1.5 text-primary" />
                Formación Académica
              </h2>
              <div className="space-y-2 text-xs sm:text-sm">
                <div className="flex flex-wrap justify-between items-baseline">
                  <div>
                    <span className="font-bold text-foreground">Ingeniería de Software (7° Semestre en curso)</span> — Universidad Cooperativa de Colombia (UCC)
                  </div>
                  <span className="text-muted-foreground text-xs">2022 - Presente</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Enfoque en sistemas distribuidos, compiladores, ingeniería de software basada en componentes, bases de datos relacionales avanzadas y cloud computing.
                </p>
                <div className="flex flex-wrap justify-between items-baseline pt-1">
                  <div>
                    <span className="font-bold text-foreground">Bachiller Técnico</span> — Institución Educativa Rafael Pombo, Tumaco (Nariño)
                  </div>
                  <span className="text-muted-foreground text-xs">Graduado</span>
                </div>
              </div>
            </div>

            {/* Idiomas y Habilidades Blandas */}
            <div>
              <h2 className="text-sm sm:text-base font-bold text-foreground uppercase tracking-wider border-b border-border/80 pb-1 mb-2.5 flex items-center">
                <Globe className="w-4 h-4 mr-1.5 text-primary" />
                Idiomas y Habilidades Profesionales
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-muted-foreground">
                <div>
                  <strong className="text-foreground">Idiomas:</strong> Español (Nativo), Inglés (Lectura y comprensión técnica fluida).
                </div>
                <div>
                  <strong className="text-foreground">Habilidades:</strong> Liderazgo técnico, resolución de problemas bajo presión, comunicación asertiva, disciplina deportiva (taekwondo y baloncesto).
                </div>
              </div>
            </div>

            {/* Footer del CV */}
            <div className="border-t border-border pt-4 text-center text-xs text-muted-foreground">
              {t.footer} • {t.footerUpdated}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
