// src/data.js
export const portfolioData = {
  name: "Andrés Jiménez.",
  title: "Software  Developer & UI/UX Specialist",
  description: "Transformo ideas complejas en aplicaciones web robustas, intuitivas y optimizadas a gran escala. Especializado en arquitecturas limpias, optimización de conversión (CRO) y experiencias digitales premium.",
  links: {
    agency: "https://trinitystartup.com/",
    instagram: "https://www.instagram.com/_andresjimenez._"
  },
  skills: [
    {
      category: "Lenguajes",
      icon: "</>",
      accent: "from-cyan-400 to-blue-500",
      items: [
        { name: "JavaScript", level: 70 },
        { name: "TypeScript", level: 65 },
        { name: "Python", level: 60 },
        { name: "PHP", level: 60 },
        { name: "Java", level: 50 }
      ]
    },
    {
      category: "Frontend",
      icon: "◉",
      accent: "from-pink-500 to-fuchsia-500",
      items: [
        { name: "React", level: 92 },
        { name: "HTML5/CSS3", level: 98 },
        { name: "Tailwind CSS", level: 88 },
        { name: "Vue.js", level: 45 }
      ]
    },
    {
      category: "Backend",
      icon: "▣",
      accent: "from-emerald-400 to-teal-500",
      items: [
        { name: "PHP (Symfony)", level: 89 },
        { name: "Express", level: 85 },
        { name: "Flask", level: 82 },
        { name: "REST APIs", level: 90 }
      ]
    },
    {
      category: "Bases de Datos",
      icon: "◫",
      accent: "from-orange-400 to-amber-500",
      items: [
        { name: "MySQL", level: 88 },
        { name: "MongoDB", level: 60 },
        { name: "PostgreSQL", level: 55 }
      ]
    },
    {
      category: "DevOps",
      icon: ">_",
      accent: "from-violet-500 to-indigo-500",
      items: [
        { name: "Linux", level: 85 },
        { name: "AWS", level: 70 },
        { name: "Docker", level: 65 },
        { name: "CI/CD", level: 70 },
        { name: "Nginx", level: 65 }
      ]
    },
    {
      category: "Herramientas",
      icon: "◧",
      accent: "from-pink-500 to-red-500",
      items: [
        { name: "Git / GitHub", level: 96 },
        { name: "Make (automatización)", level: 92 },
        { name: "Google Analytics & Looker Studio", level: 95 },
        { name: "SEO técnico", level: 96 },
        { name: "CMS & E-commerce", level: 100 }
      ]
    }
  ],
  projects: [
    {
      id: 1,
      title: "Sovereign Gold",
      description: "E-commerce premium desarrollado en Shopify para joyería de oro laminado. Enfoque absoluto en optimización de tasa de conversión (CRO) y diseño UI exclusivo.",
      tags: ["Shopify", "UI/UX", "E-commerce"],
      link: "#"
    },
    {
      id: 2,
      title: "Bellefarma",
      description: "Optimización UX integral y desarrollo a medida utilizando Liquid para mejorar los flujos de conversión de la pasarela y la experiencia de usuario nativa.",
      tags: ["Shopify", "Liquid", "UI/UX"],
      link: "https://bellefarma.com/"
    },
    {
      id: 3,
      title: "Ciprés | Bienestar & Marketing Educativo",
      description: "Plataforma especializada en marketing educativo y bienestar escolar. Implementación de estrategias digitales y metodologías Smartketing para adquisición de matrículas.",
      tags: ["WordPress", "PHP", "MySQL", "Python", "JavaScript"],
      link: "#"
    },
    {
      id: 4,
      title: "DentalDoktor",
      description: "Despliegue técnico y optimización de arquitectura de software para una de las plataformas de comercio electrónico y distribución de suministros médicos más grandes del sector.",
      tags: ["E-commerce", "Web Development", "Optimization"],
      link: "https://dentaldoktor.com/"
    },
    {
      id: 5,
      title: "Avalon",
      description: "Desarrollo web corporativo sobre WordPress enfocado en alto rendimiento, velocidad de carga premium, diseño a medida y optimización estructural SEO.",
      tags: ["WordPress", "PHP", "Web Development"],
      link: "https://avalon.com.co/"
    },
    {
      id: 6,
      title: "Plataforma de Gestión - Academia de Danza",
      description: "Sistema web a medida con roles de acceso administrativo para profesores y un calendario interactivo para la reserva de clases en tiempo real.",
      tags: ["React", "Node.js", "Tailwind CSS"],
      link: "#"
    },
    {
      id: 7,
      title: "Zymera Platform",
      description: "Despliegue técnico y de marca para una tienda multicanal automatizada, optimizando flujos de inventario complejos y pasarelas de pago integradas.",
      tags: ["Web Development", "Automations", "API Integration"],
      link: "#"
    }
  ]
};