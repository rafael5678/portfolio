import { Github, Linkedin, Instagram } from 'lucide-react';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';

export const Footer = () => {
  return (
    <footer className="bg-secondary/30 border-t border-border">
      <div className="mx-auto px-4 sm:px-6 md:px-8 py-8 max-w-[1200px]">
        <div className="text-center space-y-3.5">
          <div>
            <h3 className="text-lg sm:text-xl mb-1 font-bold text-foreground">Juan Rafael Calzada González</h3>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Ingeniero de Software en Formación | Diplomado en Arquitectura de Software
            </p>
          </div>

          <div className="flex justify-center space-x-3">
            <SocialLink
              href="https://github.com/rafael5678"
              icon={<Github className="w-4 h-4" />}
              label="GitHub"
            />
            <SocialLink
              href="https://www.linkedin.com/in/juan-rafael-calzada-65566a387"
              icon={<Linkedin className="w-4 h-4" />}
              label="LinkedIn"
            />
            <SocialLink
              href="https://www.instagram.com/rafael108778"
              icon={<Instagram className="w-4 h-4" />}
              label="Instagram"
            />
            <SocialLink
              href="https://wa.me/573103602816"
              icon={<WhatsAppIcon className="w-4 h-4" />}
              label="WhatsApp"
            />
          </div>

          <div className="pt-3 border-t border-border/70">
            <p className="text-xs sm:text-sm text-muted-foreground">
              © 2026 Juan Rafael Calzada González. Todos los derechos reservados.
            </p>
            <p className="text-[11px] sm:text-xs text-muted-foreground mt-0.5">
              Desarrollado con Next.js 14, React, TypeScript y Tailwind CSS
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

interface SocialLinkProps {
  href: string;
  icon: React.ReactNode;
  label: string;
}

const SocialLink = ({ href, icon, label }: SocialLinkProps) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="p-2 border border-border hover:bg-accent transition-colors rounded-lg text-foreground inline-flex items-center justify-center"
    aria-label={label}
  >
    {icon}
  </a>
);
