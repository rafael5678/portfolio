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
    title: "TriageIA — Triaje Hospitalario Inteligente",
    description: "Sistema de triaje hospitalario de alta concurrencia basado en arquitectura de microservicios con Spring Boot, comunicación gRPC, pasarela API Gateway, Supabase PostgreSQL y recomendación clínica con Google Gemini AI, desplegado en Microsoft Azure Container Apps.",
    tech: ["Java 17", "Spring Boot", "Microservicios", "gRPC", "Azure", "Supabase", "Gemini AI"],
    status: "Completado",
    type: "Microservicios",
    demoUrl: "https://triaje.rafael-hospy-ecoscan.xyz/",
    repoUrl: "https://github.com/rafael5678/Triage_backend.git",
    image: "/projects/triage.png"
  },
  {
    title: "EcoScan — Clasificación Inteligente de Residuos",
    description: "Plataforma web con modelos de visión artificial y machine learning para la identificación y clasificación automatizada de residuos sólidos en tiempo real, métricas de impacto ecológico y arquitectura cloud escalable.",
    tech: ["React + Vite", "TypeScript", "Computer Vision", "Tailwind CSS", "PostgreSQL", "Cloud"],
    status: "Completado",
    type: "Visión Artificial",
    demoUrl: "https://ecoscan.rafael-hospy-ecoscan.xyz/",
    repoUrl: "https://github.com/rafael5678/Reciclaje_frotend-.git",
    image: "/projects/ecoscan.png"
  },
  {
    title: "Hospy — Sistema de Gestión Hospitalaria y Farmacia",
    description: "Sistema integral para el sector salud con gestión de historias clínicas digitales, citas médicas, módulo de farmacia con control estricto de inventarios, seguridad con autenticación multi-rol RBAC y persistencia relacional.",
    tech: ["Next.js", "TypeScript", "Java / Spring", "PostgreSQL", "Tailwind CSS", "Seguridad RBAC"],
    status: "Completado",
    type: "Full Stack",
    demoUrl: "https://hospy.rafael-hospy-ecoscan.xyz/",
    repoUrl: "https://github.com/rafael5678/Proyecto_Hospital_Frotend.git",
    image: "/projects/hospy.png"
  },
  {
    title: "ECOS — Alerta Temprana Epidemiológica",
    description: "Plataforma nacional de alerta temprana para enfermedades de alto impacto en Colombia. Combina datos abiertos, señales tempranas y modelos predictivos explicables para anticipar brotes con 2 a 4 semanas de anticipación.",
    tech: ["Next.js", "FastAPI", "Python", "PostgreSQL", "CRISP-ML", "Machine Learning"],
    status: "Completado",
    type: "Salud & ML",
    demoUrl: "https://github.com/rafael5678/ECOS",
    repoUrl: "https://github.com/rafael5678/ECOS.git",
    image: "/projects/ecos.png"
  },
  {
    title: "PITAYA — Analítica Predictiva & Atribución de Campañas",
    description: "Predictive Investment, Testing & Attribution for Yield Analytics. Plataforma analítica para campañas de Facebook Ads con modelos offline, inferencia con FastAPI y dashboard interactivo en Next.js 16 para optimización de presupuesto.",
    tech: ["Next.js 16", "FastAPI", "Python 3.12", "scikit-learn", "Tailwind CSS", "Recharts"],
    status: "Completado",
    type: "Marketing & ML",
    demoUrl: "https://pitaya-nine.vercel.app",
    repoUrl: "https://github.com/rafael5678/PITAYA.git",
    image: "/projects/pitaya.svg"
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
    { name: "GitHub Container Registry (GHCR)", icon: "📦" },
    { name: "CI/CD & GitHub Actions", icon: "🔄" }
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
    { name: "Antigravity & AI Agents", icon: "🚀" },
    { name: "Diseño Guiado por el Dominio (DDD)", icon: "🧩" }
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
