'use client';

import { Code, Github, ExternalLink } from 'lucide-react';
import { Project } from '@/types';
import { projects } from '@/data/constants';
import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/data/translations';

export const ProjectsSection = () => {
  const { language } = useLanguage();
  const t = translations[language].projects;

  return (
    <section id="proyectos" className="py-14 sm:py-16 bg-secondary/30">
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

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto items-stretch">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-sm sm:text-base mb-4 text-foreground">{t.moreProjects}</p>
          <button 
            className="px-6 py-2.5 border border-border rounded-md hover:bg-accent transition-colors text-xs sm:text-sm font-medium inline-flex items-center text-foreground"
            onClick={() => window.open('https://github.com/rafael5678?tab=repositories', '_blank')}
          >
            <Github className="w-4 h-4 mr-2 text-foreground" />
            {t.viewOnGithub}
          </button>
        </div>
      </div>
    </section>
  );
};

interface ProjectCardProps {
  project: Project;
  index: number;
}

const ProjectCard = ({ project, index }: ProjectCardProps) => {
  const { language } = useLanguage();
  const t = translations[language].projects;
  const translatedProject = t.items[index] || project;
  
  return (
    <div className="bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-all group flex flex-col h-full hover:border-primary/40">
      {/* Captura de pantalla real de la plataforma */}
      {project.image && (
        <div className="w-full h-44 sm:h-48 md:h-52 bg-muted/40 relative overflow-hidden flex-shrink-0 border-b border-border">
          <img 
            src={project.image} 
            alt={translatedProject.title}
            className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
              const parent = e.currentTarget.parentElement;
              if (parent) {
                parent.innerHTML = '<div class="w-full h-full flex items-center justify-center bg-secondary/40 text-muted-foreground text-xs">Captura no disponible</div>';
              }
            }}
          />
        </div>
      )}
      
      <div className="p-4 sm:p-5 flex flex-col flex-grow">
        <div className="pb-3 flex-grow">
          <div className="flex items-start justify-between mb-2.5 gap-2">
            <div className="p-2 border border-border rounded-md text-foreground flex-shrink-0 bg-background">
              <Code className="w-4 h-4 text-foreground" />
            </div>
            <div className="flex flex-wrap gap-1.5 flex-shrink-0">
              <span className="inline-flex items-center px-2 py-0.5 text-xs font-medium rounded-full bg-primary text-primary-foreground">
                {t.completed}
              </span>
              <span className="inline-flex items-center px-2 py-0.5 text-xs font-medium rounded-full border border-border text-foreground">
                {translatedProject.type || t.personal}
              </span>
            </div>
          </div>
          <h3 className="text-sm sm:text-base font-bold mb-2 text-foreground leading-snug">
            {translatedProject.title}
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground mb-4 leading-relaxed line-clamp-4">
            {translatedProject.description}
          </p>
        </div>
        
        <div className="space-y-3.5 mt-auto pt-2 border-t border-border/50">
          <div className="flex flex-wrap gap-1.5">
            {project.tech.map((tech, techIndex) => (
              <span key={techIndex} className="inline-flex items-center px-2 py-0.5 text-[11px] font-medium rounded-md bg-secondary text-secondary-foreground">
                {tech}
              </span>
            ))}
          </div>
          
          <div className="flex space-x-2 pt-1">
            {project.repoUrl && (
              <button 
                className="px-3 py-2 border border-border rounded-md hover:bg-accent transition-colors font-medium text-xs flex-1 min-w-0 inline-flex items-center justify-center text-foreground"
                onClick={() => window.open(project.repoUrl, '_blank')}
              >
                <Github className="w-3.5 h-3.5 mr-1.5 flex-shrink-0 text-foreground" />
                <span className="truncate">{t.code}</span>
              </button>
            )}
            {project.demoUrl && (
              <button 
                className="px-3 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors font-medium text-xs flex-1 min-w-0 inline-flex items-center justify-center shadow-sm"
                onClick={() => window.open(project.demoUrl, '_blank')}
              >
                <ExternalLink className="w-3.5 h-3.5 mr-1.5 flex-shrink-0" />
                <span className="truncate">{t.demo}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
