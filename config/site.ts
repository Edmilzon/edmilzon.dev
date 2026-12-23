import type { SiteConfig } from "@/types";

export const siteConfig: SiteConfig = {
  name: "Ariel Edmilzon Luna Tudela",
  title: "Ariel Edmilzon Luna Tudela — Desarrollador de software",
  description:
    "Portafolio de Ariel Edmilzon Luna Tudela, desarrollador de software full stack en Cochabamba, Bolivia, disponible para empleo y para desarrollar sistemas a medida. Java, Spring Boot, React, Angular, TypeScript, NestJS y PostgreSQL.",
  url: "https://edmilzon-dev.vercel.app",
  author: {
    name: "Ariel Edmilzon Luna Tudela",
    email: "edmilzon.luna@gmail.com",
    location: "Cochabamba, Bolivia",
    university: "Universidad Mayor de San Simón (UMSS)",
    role: "Desarrollador de software",
    semester: "9.º semestre",
    expectedGraduation: "2027",
  },
  links: {
    github: "https://github.com/Edmilzon",
    linkedin: "https://www.linkedin.com/in/edmilzon-tudela/",
    email: "mailto:edmilzon.luna@gmail.com",
  },
  experience: [
    {
      company: "Soft-Craft-Bol",
      role: "Desarrollador de software",
      period: "Julio–diciembre de 2026",
      summary:
        "Desarrollé software para farmacia, autopartes, cafetería y una plataforma multitienda, colaborando en interfaces, APIs, puntos de venta, compras e inventario.",
      areas: [
        {
          name: "Farmacia",
          description:
            "Implementé un endpoint REST paginado para el catálogo del punto de venta, con búsqueda y filtros; integré consultas y sincronización de productos AGEMED, y contribuí a mejoras de navegación, imágenes y vistas de Kardex en React y TypeScript.",
        },
        {
          name: "Autopartes",
          description:
            "Contribuí a APIs y módulos para compras masivas y a crédito, proveedores, sucursales y punto de venta.",
        },
        {
          name: "Cafetería",
          description:
            "Colaboré en consultas agrupadas para punto de venta, compras, recepción, ventas e inventario, y en mejoras de interfaz para producción, recetas e historial.",
        },
        {
          name: "Sistema multitienda",
          description:
            "Colaboré en el frontend con React y TypeScript y en la API con Java 21, Spring Boot y PostgreSQL. Trabajé en el punto de venta, compras e inventario: descuentos y redondeo de caja, costos y precios derivados de compras y promociones por sucursal. También optimicé consultas e índices para la búsqueda de productos.",
        },
      ],
      stack: ["Java 21", "Spring Boot", "React", "TypeScript", "PostgreSQL", "APIs REST"],
    },
    {
      company: "Universidad Mayor de San Simón (UMSS)",
      role: "Desarrollador de software",
      period: "Mayo–noviembre de 2024",
      employmentType: "Trabajo remunerado",
      summary:
        "Participé en el desarrollo del Sistema de Becas PBI dentro de la UMSS, como parte de un equipo de cuatro personas.",
      areas: [
        {
          name: "Sistema de Becas PBI",
          description:
            "Implementé el registro de estudiantes desde CSV y su asignación por área y nivel. La plataforma apoya convocatorias de becas y evaluación docente.",
        },
      ],
      stack: ["Next.js", "NestJS", "PostgreSQL"],
      links: [
        {
          label: "Frontend PBI",
          url: "https://github.com/Edmilzon/frontend_PBI",
        },
      ],
    },
  ],
  projects: [
    {
      title: "Lema",
      featured: true,
      category: "Web · importaciones",
      description:
        "Plataforma de importaciones con perfiles de administrador, importador y comprador: catálogo con imágenes, pedidos con estados, cargas con trazabilidad y posiciones en el mapa, y reportes operativos. Proyecto de grado. Los repositorios son privados.",
      stack: ["Angular", "Spring Boot", "Java 21", "PostgreSQL", "Flyway", "Docker"],
      status: "En desarrollo",
      links: [],
    },
    {
      title: "MicroRestore AI",
      featured: true,
      category: "IA · hackatón",
      description:
        "Reconstrucción de imágenes de microscopía con incertidumbre por píxel para el Microscopy Hackathon 2026 (reto «Trust the Fill»). 122 imágenes evaluadas en el servidor oficial: NRMSE 0,055 y cobertura del 90 % en 0,890, con estimadores clásicos y sin redes neuronales.",
      stack: ["TypeScript", "JavaScript", "Vite", "Node.js", "Vercel", "GitHub Actions"],
      status: "Hackatón terminada",
      links: [
        {
          label: "Repositorio",
          url: "https://github.com/Edmilzon/microrestore",
        },
        {
          label: "Demo",
          url: "https://microrestore-frontend.vercel.app",
        },
      ],
    },
    {
      title: "Vitals from Camera",
      category: "Escritorio · IA",
      description:
        "App de escritorio que mide pulso y frecuencia respiratoria en vivo con la cámara web mediante el SDK SmartSpectra de Presage, con consentimiento explícito y sin grabar video. Hecha para el Presage Challenge.",
      stack: ["Electron", "JavaScript", "SmartSpectra SDK"],
      links: [
        {
          label: "Repositorio",
          url: "https://github.com/Edmilzon/presage-challenge",
        },
      ],
    },
    {
      title: "PC Telemetry Deck",
      category: "Windows · web",
      description:
        "Panel de telemetría en el navegador del móvil: CPU, GPU, RAM, red y FPS en tiempo real desde un ejecutable único de Windows. Consumo medido de alrededor del 0,1 % de CPU.",
      stack: ["C#", ".NET", "WebSocket", "HTML"],
      links: [
        {
          label: "Repositorio",
          url: "https://github.com/Edmilzon/PcTelemetryDeck",
        },
      ],
    },
    {
      title: "Admin Recursos PC",
      category: "Android · Windows",
      description:
        "Panel Android conectado por USB a un agente de Windows para consultar CPU, RAM y sensores disponibles, incluida GPU NVIDIA cuando el equipo la expone. MVP probado en un TECNO CE9.",
      stack: ["React Native", "TypeScript", "C# · .NET", "WebSocket"],
      status: "MVP probado",
      links: [
        {
          label: "Repositorio",
          url: "https://github.com/Edmilzon/admin_recursos_pc",
        },
      ],
    },
    {
      title: "CDCI",
      featured: true,
      category: "Web · DevOps",
      description:
        "Plataforma para gestionar proyectos, miembros, permisos y auditoría, con flujos de CI/CD y releases. Las ejecuciones reales requieren configurar el runner Docker y la GitHub App.",
      stack: ["Next.js", "TypeScript", "Spring Boot", "Java 21", "PostgreSQL"],
      status: "En desarrollo",
      links: [
        {
          label: "Frontend",
          url: "https://github.com/Edmilzon/ci-cd_front",
        },
        {
          label: "Backend",
          url: "https://github.com/Edmilzon/ci-cd_back",
        },
      ],
    },
    {
      title: "Buscador semántico de mascotas",
      category: "Python · datos semánticos",
      description:
        "Aplicación que busca mascotas en lenguaje natural sobre una ontología RDF/OWL con SPARQL y razonamiento OWL. Incluye interfaz en español e inglés y datos de razas enriquecidos desde DBpedia.",
      stack: ["Python", "Streamlit", "spaCy", "RDF/OWL", "SPARQL"],
      links: [
        {
          label: "Repositorio",
          url: "https://github.com/Edmilzon/search_web",
        },
      ],
    },
    {
      title: "Eco Bocado",
      featured: true,
      category: "App móvil · API",
      description:
        "Desarrollé la aplicación móvil y su API para publicar excedentes de comida con descuento y vigencia, confirmar pedidos, coordinar el recojo y enviar avisos de preparación.",
      stack: ["Flutter", "Dart", "NestJS", "PostgreSQL", "TypeORM"],
      links: [
        {
          label: "App Flutter",
          url: "https://github.com/Edmilzon/reduccion_desperdicio_alimentos",
        },
        {
          label: "API NestJS",
          url: "https://github.com/Edmilzon/reduccion_desperdicio_backend",
        },
      ],
    },
    {
      title: "Plataforma de cursos",
      category: "Web · educación",
      description:
        "Plataforma educativa con perfiles de estudiante, profesor y administrador, cursos y seguimiento del progreso.",
      stack: ["Next.js", "NestJS", "PostgreSQL"],
      links: [
        {
          label: "Frontend",
          url: "https://github.com/Edmilzon/plataforma_cursos_frontend",
        },
        {
          label: "Backend",
          url: "https://github.com/Edmilzon/plataforma_cursos_backend",
        },
      ],
    },
    {
      title: "Nexo Finanzas",
      category: "Android · finanzas",
      description:
        "Aplicación Android nativa para registrar ingresos y gastos compartidos, con resúmenes por categoría, presupuestos, movimientos recurrentes y exportación. Funciona sin conexión con cola de sincronización y guarda la sesión cifrada con Android Keystore.",
      stack: ["Kotlin", "Jetpack Compose", "Neon Auth", "PostgreSQL"],
      status: "Terminado",
      links: [
        {
          label: "Repositorio",
          url: "https://github.com/Edmilzon/administracion_financiera",
        },
      ],
    },
  ],
  skills: [
    {
      category: "Backend y APIs",
      items: ["Java", "Spring Boot", "NestJS", "Node.js", "Python", "APIs REST", "JWT", "WebSocket"],
    },
    {
      category: "Web y móvil",
      items: ["TypeScript", "JavaScript", "Angular", "React", "Next.js", "Flutter", "Dart", "Kotlin"],
    },
    {
      category: "SQL y bases de datos",
      items: ["SQL", "PostgreSQL", "JPA", "TypeORM"],
    },
    {
      category: "Linux y entrega",
      items: ["Linux", "Docker", "GitHub Actions", "Jenkins", "Cypress"],
    },
  ],
  education: {
    degree: "Ingeniería en Sistemas",
    university: "Universidad Mayor de San Simón (UMSS)",
    stage: "9.º semestre",
    expectedGraduation: "2027",
    complementary: [
      "Facilitador en varias actividades académicas de Linux · UMSS · 120 horas · abril de 2026",
      "Enrutamiento de información en redes · UMSS · 20 horas · junio de 2026",
      "Enrutamiento con Packet Tracer · UMSS · 20 horas · abril de 2026",
      "Spring Boot y resolución de algoritmos · UMSS · 20 horas cada uno · 2024",
      "Ethical Hacking · UMSS y CraamTec · 24 horas · febrero de 2024",
      "Actualización en React · DTIC, UMSS · julio de 2024",
    ],
  },
};
