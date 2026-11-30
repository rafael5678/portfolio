import { Github, Linkedin, Instagram } from 'lucide-react';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';

export const Footer = () => {
  return (
    <footer className="bg-secondary/30 border-t border-border">
      <div className="mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 py-8 max-w-[90%] sm:max-w-[85%] md:max-w-[80%] lg:max-w-[1200px]">
        <div className="text-center space-y-4">
          <div>
            <h3 className="text-xl md:text-2xl mb-2 font-bold text-foreground">Juan Rafael Calzada González</h3>
            <p className="text-base md:text-lg text-muted-foreground">
              Ingeniero de Software | Especialista en Microservicios, Cloud & IA
            </p>
          </div>

          <div className="flex justify-center space-x-4">
            <SocialLink
              href="https://github.com/rafael5678"
              icon={<Github className="w-5 h-5" />}
              label="GitHub"
            />
            <SocialLink
              href="https://www.linkedin.com/in/juan-rafael-calzada-65566a387"
              icon={<Linkedin className="w-5 h-5" />}
              label="LinkedIn"
            />
            <SocialLink
              href="https://www.instagram.com/rafael108778"
              icon={<Instagram className="w-5 h-5" />}
              label="Instagram"
            />
            <SocialLink
              href="https://wa.me/573103602816"
              icon={<WhatsAppIcon className="w-5 h-5" />}
              label="WhatsApp"
            />
          </div>

          <div className="pt-4 border-t border-border">
            <p className="text-sm md:text-base text-muted-foreground">
              © 2026 Juan Rafael Calzada González. Todos los derechos reservados.
            </p>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1">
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
    className="p-2.5 border border-border hover:bg-accent transition-colors rounded-lg text-foreground inline-flex items-center justify-center"
    aria-label={label}
  >
    {icon}
  </a>
);
