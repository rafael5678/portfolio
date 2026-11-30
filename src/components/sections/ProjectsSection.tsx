'use client';

import { Github, ExternalLink } from 'lucide-react';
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

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto items-stretch">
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
  const hasSite = Boolean(project.demoUrl && !project.demoUrl.includes('github.com'));
  const status = translatedProject.status || t.completed;
  const live = status.toLowerCase().includes('produc') || status.toLowerCase() === 'live';

  return (
    <article className="bg-card border border-border rounded-xl overflow-hidden hover:shadow-md transition-shadow flex flex-col h-full">
      {project.image && (
        <div className="relative aspect-[16/10] bg-muted overflow-hidden border-b border-border">
          <img
            src={project.image}
            alt={translatedProject.title}
            className="w-full h-full object-cover object-top"
          />
        </div>
      )}

      <div className="p-4 sm:p-5 flex flex-col flex-grow gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className={`inline-flex items-center px-2 py-0.5 text-[11px] font-medium rounded-full ${live ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground'}`}>
            {status}
          </span>
          <span className="inline-flex items-center px-2 py-0.5 text-[11px] font-medium rounded-full border border-border text-muted-foreground">
            {translatedProject.type}
          </span>
        </div>

        <div>
          <h3 className="text-base font-semibold text-foreground leading-snug">
            {translatedProject.title}
          </h3>
          <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
            {translatedProject.description}
          </p>
        </div>

        <div className="mt-auto space-y-3 pt-1">
          <div className="flex flex-wrap gap-1.5">
            {project.tech.map((tech) => (
              <span key={tech} className="inline-flex items-center px-2 py-0.5 text-[11px] font-medium rounded-md bg-secondary text-secondary-foreground">
                {tech}
              </span>
            ))}
          </div>

          <div className="flex gap-2">
            {project.repoUrl && (
              <button
                className="px-3 py-2 border border-border rounded-md hover:bg-accent transition-colors font-medium text-xs flex-1 inline-flex items-center justify-center text-foreground"
                onClick={() => window.open(project.repoUrl, '_blank')}
              >
                <Github className="w-3.5 h-3.5 mr-1.5" />
                {t.code}
              </button>
            )}
            {hasSite && (
              <button
                className="px-3 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors font-medium text-xs flex-1 inline-flex items-center justify-center"
                onClick={() => window.open(project.demoUrl, '_blank')}
              >
                <ExternalLink className="w-3.5 h-3.5 mr-1.5" />
                {t.demo}
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};
