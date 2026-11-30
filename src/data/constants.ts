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
    title: "TriageIA - Triaje Hospitalario Inteligente",
    description: "Sistema de triaje hospitalario de alta concurrencia basado en arquitectura de microservicios con Spring Boot, comunicación gRPC, pasarela API Gateway, Supabase PostgreSQL y recomendación clínica con Google Gemini AI, desplegado en Microsoft Azure Container Apps.",
    tech: ["Java 17", "Spring Boot", "Microservicios", "gRPC", "Azure", "Supabase", "Gemini AI"],
    status: "Completado",
    type: "Producción",
    demoUrl: "https://triaje.rafael-hospy-ecoscan.xyz/",
    repoUrl: "https://github.com/rafael5678/Triage_backend.git",
    image: "/projects/triaje.svg"
  },
  {
    title: "EcoScan - Clasificación Inteligente de Residuos",
    description: "Plataforma web con modelos de visión artificial y machine learning para la identificación y clasificación automatizada de residuos sólidos en tiempo real, métricas de impacto ecológico y arquitectura cloud escalable.",
    tech: ["React + Vite", "TypeScript", "Computer Vision", "Tailwind CSS", "PostgreSQL", "Cloud"],
    status: "Completado",
    type: "Producción",
    demoUrl: "https://ecoscan.rafael-hospy-ecoscan.xyz/",
    repoUrl: "https://github.com/rafael5678/Reciclaje_frotend-.git",
    image: "/projects/ecoscan.svg"
  },
  {
    title: "Hospy - Sistema de Gestión Hospitalaria y Farmacia",
    description: "Sistema integral para el sector salud con gestión de historias clínicas digitales, citas médicas, módulo de farmacia con control estricto de inventarios, seguridad con autenticación multi-rol RBAC y persistencia relacional.",
    tech: ["Next.js", "TypeScript", "Java / Spring", "PostgreSQL", "Tailwind CSS", "Seguridad RBAC"],
    status: "Completado",
    type: "Producción",
    demoUrl: "https://hospy.rafael-hospy-ecoscan.xyz/",
    repoUrl: "https://github.com/rafael5678/Proyecto_Hospital_Frotend.git",
    image: "/projects/hospy.png"
  }
];

export const testimonials: Testimonial[] = [
  {
    name: "José Cotes",
    role: "Colega Universitario",
    company: "Universidad de Nariño (UDENAR)",
    content: "Juan Rafael es un ingeniero de software talentoso, apasionado por la arquitectura y la ingeniería de alta concurrencia. Su capacidad para diseñar microservicios e integrar tecnologías cloud como Azure y Docker es de primer nivel.",
    rating: 5,
    initials: "JC"
  },
  {
    name: "Isabel Cervera",
    role: "Colega de Equipo",
    company: "Colaboración Académica",
    content: "Un desarrollador con una energía increíble, siempre buscando soluciones eficientes y bien estructuradas. Su dominio de herramientas de IA como Cursor y su disciplina técnica hacen que cualquier proyecto avance rápido y con calidad.",
    rating: 5,
    initials: "IC"
  },
  {
    name: "Don Jhon",
    role: "Referencia Personal",
    company: "Comunidad Local",
    content: "Una persona sumamente trabajadora, honesta y comprometida con su profesión. Ver los sistemas que construye y su dedicación al estudio en ingeniería de software demuestra el gran futuro y capacidad que tiene.",
    rating: 5,
    initials: "DJ"
  }
];

export const skills: Skills = {
  backend: [
    { name: "Java 17 / Spring Boot 3", icon: "☕" },
    { name: "Arquitectura de Microservicios", icon: "🏗️" },
    { name: "gRPC & Protocol Buffers", icon: "⚡" },
    { name: "Spring Cloud API Gateway", icon: "🚪" },
    { name: "Python / APIs RESTful", icon: "🐍" }
  ],
  cloudDevops: [
    { name: "Microsoft Azure Container Apps", icon: "☁️" },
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
    { name: "Arquitectura Limpia & Hexagonal", icon: "📐" }
  ],
  frontend: [
    { name: "TypeScript", icon: "🔷" },
    { name: "React.js & Next.js 14", icon: "⚛️" },
    { name: "Tailwind CSS", icon: "🎨" },
    { name: "Vite & Tooling Moderno", icon: "⚡" }
  ]
};

export const services: Omit<Service, 'icon'>[] = [
  {
    title: "Arquitectura de Microservicios",
    description: "Diseño de sistemas distribuidos, desacoplados y resilientes utilizando Spring Boot 3, gRPC y API Gateway",
    features: ["Spring Boot 3", "gRPC / Protobuf", "API Gateway"]
  },
  {
    title: "Cloud Computing & DevOps",
    description: "Despliegue y orquestación de contenedores en Microsoft Azure Container Apps con pipelines de CI/CD",
    features: ["Azure Container Apps", "Docker Compose", "GitHub Actions"]
  },
  {
    title: "Bases de Datos & Concurrencia",
    description: "Diseño relacional avanzado, pool de conexiones de alta concurrencia y optimización de consultas",
    features: ["PostgreSQL", "Supabase Pooler", "Optimización SQL"]
  },
  {
    title: "Desarrollo con Inteligencia Artificial",
    description: "Integración de modelos LLM con Google Gemini API y desarrollo acelerado de software con Cursor AI",
    features: ["Gemini API", "Cursor AI", "Full Stack AI"]
  }
];
