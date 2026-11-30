import { MenuItem, Theme, Project, Testimonial, Skills, Service } from '@/types';

export const menuItems: MenuItem[] = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'cv', label: 'CV' },
  { id: 'sobre-mi', label: 'Sobre mí' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'testimonios', label: 'Testimonios' },
  { id: 'experiencia', label: 'Experiencia' },
  { id: 'habilidades', label: 'Habilidades' },
  { id: 'servicios', label: 'Servicios' },
  { id: 'estadisticas', label: 'Estadísticas' },
  { id: 'logros', label: 'Logros' },
  { id: 'contacto', label: 'Contacto' }
];

export const themes: Theme[] = [
  { id: 'light', name: 'Claro', class: '' },
  { id: 'dark', name: 'Oscuro', class: 'dark' },
  { id: 'blue', name: 'Azul', class: 'theme-blue' },
  { id: 'green', name: 'Verde', class: 'theme-green' },
  { id: 'purple', name: 'Púrpura', class: 'theme-purple' }
];

export const projects: Project[] = [
  {
    title: "TriageIA — Triaje hospitalario",
    description: "Urgencias por gravedad, no por orden de llegada. Microservicios con Spring Boot, gRPC y Gemini, en Azure.",
    tech: ["Spring Boot", "gRPC", "Azure", "PostgreSQL"],
    status: "En producción",
    type: "Microservicios",
    demoUrl: "https://triaje.rafael-hospy-ecoscan.xyz/",
    repoUrl: "https://github.com/rafael5678/Triage_backend",
    image: "/projects/triage.jpg"
  },
  {
    title: "EcoScan — Reciclaje inteligente",
    description: "Subes una foto del residuo y el sistema indica el contenedor correcto, con el impacto ambiental.",
    tech: ["React", "TypeScript", "Visión artificial", "PostgreSQL"],
    status: "En producción",
    type: "Visión artificial",
    demoUrl: "https://ecoscan.rafael-hospy-ecoscan.xyz/",
    repoUrl: "https://github.com/rafael5678/Reciclaje_frotend-",
    image: "/projects/ecoscan.jpg"
  },
  {
    title: "Hospy — Hospital y farmacia",
    description: "Citas, historia clínica y farmacia en una sola plataforma, con inventario y acceso por roles.",
    tech: ["Next.js", "Spring", "PostgreSQL", "RBAC"],
    status: "En producción",
    type: "Salud",
    demoUrl: "https://hospy.rafael-hospy-ecoscan.xyz/",
    repoUrl: "https://github.com/rafael5678/Proyecto_Hospital_Frotend",
    image: "/projects/hospy.jpg"
  },
  {
    title: "ECOS — Alerta epidemiológica",
    description: "Anticipa brotes en Colombia combinando datos abiertos y modelos que explican su predicción.",
    tech: ["Next.js", "FastAPI", "Python", "PostgreSQL"],
    status: "Académico",
    type: "Salud y ML",
    repoUrl: "https://github.com/rafael5678/ECOS",
    image: "/projects/ecos.png"
  },
  {
    title: "PITAYA — Analítica de campañas",
    description: "Mide qué anuncios convierten, cuánto retornan y cómo repartir el siguiente presupuesto.",
    tech: ["Next.js", "FastAPI", "scikit-learn", "Python"],
    status: "En producción",
    type: "Datos",
    demoUrl: "https://pitaya-nine.vercel.app",
    repoUrl: "https://github.com/rafael5678/PITAYA",
    image: "/projects/pitaya.jpg"
  },
  {
    title: "CrediCheck — Pruebas y mantenimiento",
    description: "Decisión de crédito con pruebas automatizadas. Me encargué de la calidad: contratos, CI y carga.",
    tech: ["Python", "pytest", "CI/CD", "Docker"],
    status: "Académico",
    type: "Calidad",
    repoUrl: "https://github.com/Juan-Camilo-Martinez-B/creditos_pm",
    image: "/projects/credicheck.jpg"
  }
];

export const testimonials: Testimonial[] = [
  {
    name: "José Cotes",
    role: "Colega Universitario",
    company: "Universidad de Nariño (UDENAR)",
    content: "Juan Rafael es un estudiante y futuro ingeniero de software con gran dedicación a la arquitectura y desarrollo backend. Su capacidad para estructurar sistemas, microservicios y desplegar en la nube demuestra un alto compromiso y calidad.",
    rating: 5,
    initials: "JC"
  },
  {
    name: "Isabel Cervera",
    role: "Colega de Equipo",
    company: "Colaboración Académica",
    content: "Un desarrollador con una energía excelente y muchas ganas de aprender. Su enfoque en estructurar código modular y su aprovechamiento de herramientas modernas como Cursor hacen que los proyectos avancen de forma rápida y ordenada.",
    rating: 5,
    initials: "IC"
  },
  {
    name: "Don Jhon",
    role: "Referencia Personal",
    company: "Comunidad Local",
    content: "Una persona muy trabajadora, responsable y enfocada en sus estudios de ingeniería. Ver los sistemas funcionales que construye refleja su disciplina y entusiasmo por la tecnología.",
    rating: 5,
    initials: "DJ"
  }
];

export const skills: Skills = {
  backend: [
    { name: "Arquitectura Modular y Monolitos Modulares", icon: "📦" },
    { name: "Arquitectura de Microservicios", icon: "🏗️" },
    { name: "Arquitectura Hexagonal & Clean Code", icon: "📐" },
    { name: "Java 17 / Spring Boot 3", icon: "☕" },
    { name: "gRPC & Protocol Buffers", icon: "⚡" },
    { name: "Spring Cloud API Gateway", icon: "🚪" },
    { name: "Python / APIs RESTful (FastAPI)", icon: "🐍" }
  ],
  cloudDevops: [
    { name: "Microsoft Azure (Container Apps)", icon: "☁️" },
    { name: "Docker & Docker Compose", icon: "🐳" },
    { name: "CI/CD con GitHub Actions", icon: "🔄" },
    { name: "Pruebas: pytest, contrato y carga", icon: "🧪" }
  ],
  database: [
    { name: "PostgreSQL", icon: "🐘" },
    { name: "Supabase (Session Pooler)", icon: "⚡" },
    { name: "Modelado Relacional & SQL", icon: "📊" },
    { name: "MongoDB Atlas", icon: "🍃" }
  ],
  aiTools: [
    { name: "Cursor AI (Desarrollo Avanzado)", icon: "✨" },
    { name: "Google Gemini API", icon: "🤖" },
    { name: "Modelos de ML y visión artificial", icon: "👁️" },
    { name: "Diseño guiado por el dominio (DDD)", icon: "🧩" }
  ],
  frontend: [
    { name: "TypeScript", icon: "🔷" },
    { name: "React.js & Next.js 14 / 16", icon: "⚛️" },
    { name: "Tailwind CSS", icon: "🎨" },
    { name: "Vite & Tooling Moderno", icon: "⚡" }
  ]
};

export const services: Omit<Service, 'icon'>[] = [
  {
    title: "Arquitectura de Software y Microservicios",
    description: "Diseño e implementación de arquitecturas modulares, limpias y microservicios con Spring Boot 3, gRPC y API Gateway",
    features: ["Arquitectura Modular", "Spring Boot & gRPC", "API Gateway"]
  },
  {
    title: "Cloud Computing & Contenedores",
    description: "Contenerización con Docker y despliegue en Microsoft Azure Container Apps con flujos de integración continua",
    features: ["Azure Container Apps", "Docker Compose", "GitHub Actions"]
  },
  {
    title: "Bases de Datos & Persistencia",
    description: "Modelado relacional, configuración de pools de conexión con Supabase y optimización de consultas SQL",
    features: ["PostgreSQL", "Supabase Pooler", "Optimización SQL"]
  },
  {
    title: "Desarrollo Asistido por Inteligencia Artificial",
    description: "Integración de Google Gemini API y desarrollo acelerado con Cursor AI para construir soluciones ágiles y de calidad",
    features: ["Gemini API", "Cursor AI", "Desarrollo Full Stack"]
  }
];
