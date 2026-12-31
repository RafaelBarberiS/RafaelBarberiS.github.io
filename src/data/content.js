export const contact = {
  email: 'rafaelbarberis@gmail.com',
  linkedin: 'https://www.linkedin.com/in/rafael-barberi-informatica',
  github: 'https://github.com/RafaelBarberiS',
  cv: '/CV_Desarrollador_Rafael_Barberi.pdf',
}

export function mailtoHref(subject) {
  return `mailto:${contact.email}?subject=${encodeURIComponent(subject)}`
}

export const ui = {
  es: {
    skip: 'Saltar al contenido',
    homeTitle: 'Rafael Barberi · Portafolio',
    metaDescription:
      'Portafolio de Rafael Barberi, desarrollador junior. Proyectos universitarios con React, APIs REST y persistencia.',
    navLabel: 'Principal',
    navAbout: 'Sobre mí',
    navSkills: 'Tecnologías',
    navProjects: 'Proyectos',
    navContact: 'Contacto',
    langLabel: 'Idioma',
    langChanged: 'Idioma cambiado a español',
    downloadCv: 'Descargar CV',
    cvConfirmTitle: '¿Descargar el CV?',
    cvConfirmBody: 'Se va a descargar el PDF de Rafael Barberi.',
    cvConfirmCancel: 'Cancelar',
    cvConfirmAccept: 'Descargar',
    heroKicker: 'Desarrollador junior',
    heroTitle: 'Rafael Alberto Barberi Salcedo',
    heroLead:
      'Estudiante de Licenciatura en Informática en la UNAHUR. Construyo aplicaciones web con React, APIs REST y persistencia relacional.',
    heroCtaProjects: 'Ver proyectos',
    heroCtaContact: 'Contacto',
    aboutTitle: 'Sobre mí',
    aboutBody:
      'Estudio Licenciatura en Informática en la Universidad Nacional de Hurlingham, con cerca del 50% de la carrera aprobada y los requisitos cumplidos para el título intermedio de Técnico/a Universitario/a en Programación, pendiente de emisión. Trabajo en POO, estructuras de datos, bases de datos e interfaces. En los trabajos grupales participé de punta a punta: frontend, backend y persistencia.',
    educationTitle: 'Formación',
    educationItems: [
      'Universidad Nacional de Hurlingham — Licenciatura en Informática, en curso',
      'Instituto Cambridge — Estudios superiores de inglés, 2020',
      'Desarrollo de Sitios Web — Escuela Da Vinci',
      'Curso profesional de Python — Código Facilito',
      'Data Analytics con Python — Talento Tech',
    ],
    skillsTitle: 'Tecnologías',
    skillsLead: 'Lenguajes, frameworks y herramientas que trabajo en la carrera y en los proyectos.',
    skillGroups: [
      {
        title: 'Lenguajes',
        items: ['Java', 'Python', 'JavaScript', 'TypeScript', 'SQL', 'HTML', 'CSS'],
      },
      {
        title: 'Frontend',
        items: ['React', 'React Router', 'Vite', 'Bootstrap'],
      },
      {
        title: 'Backend y APIs',
        items: ['Node.js', 'Express', 'NestJS', 'APIs REST', 'JWT'],
      },
      {
        title: 'Persistencia',
        items: ['PostgreSQL', 'Sequelize', 'Prisma'],
      },
      {
        title: 'Herramientas',
        items: ['Git', 'GitHub', 'Docker', 'Vercel'],
      },
    ],
    projectsTitle: 'Proyectos universitarios',
    projectsLead:
      'Trabajos grupales de la UNAHUR. En cada ficha está el problema, el stack y las decisiones técnicas.',
    viewProject: 'Ver detalle',
    viewDemo: 'Ver demo',
    contactTitle: 'Contacto',
    contactLead: 'Estoy buscando mi primera experiencia como desarrollador. Podés escribirme por email o LinkedIn.',
    emailLabel: 'Email',
    copyEmail: 'Copiar email',
    emailCopied: 'Email copiado',
    mailSubject: 'Consulta desde el portafolio',
    linkedinLabel: 'LinkedIn',
    githubLabel: 'GitHub',
    backHome: 'Volver al inicio',
    backToProjects: 'Volver a proyectos',
    backToTop: 'Volver arriba',
    prevProject: 'Proyecto anterior',
    nextProject: 'Proyecto siguiente',
    projectNavLabel: 'Otros proyectos',
    opensNewTab: 'se abre en una pestaña nueva',
    roleLabel: 'Rol',
    courseLabel: 'Materia',
    stackLabel: 'Stack',
    featuresTitle: 'Qué hace',
    techTitle: 'Parte técnica',
    linksTitle: 'Links',
    demoLabel: 'Demo',
    repoLabel: 'Repositorio',
    repoBackendLabel: 'Repositorio backend',
    swaggerLabel: 'Swagger',
    adminLabel: 'Admin',
    notFoundTitle: 'Página no encontrada',
    notFoundBody: 'Esa ruta no existe en el portafolio.',
    footerLead: 'Desarrollador junior. Portafolio de proyectos universitarios de la UNAHUR.',
    footerNavLabel: 'Contacto y CV',
  },
  en: {
    skip: 'Skip to content',
    homeTitle: 'Rafael Barberi · Portfolio',
    metaDescription:
      'Portfolio of Rafael Barberi, junior developer. University projects with React, REST APIs, and persistence.',
    navLabel: 'Primary',
    navAbout: 'About',
    navSkills: 'Skills',
    navProjects: 'Projects',
    navContact: 'Contact',
    langLabel: 'Language',
    langChanged: 'Language changed to English',
    downloadCv: 'Download CV',
    cvConfirmTitle: 'Download the CV?',
    cvConfirmBody: 'This will download Rafael Barberi’s PDF.',
    cvConfirmCancel: 'Cancel',
    cvConfirmAccept: 'Download',
    heroKicker: 'Junior developer',
    heroTitle: 'Rafael Alberto Barberi Salcedo',
    heroLead:
      'Informatics student at UNAHUR. I build web apps with React, REST APIs, and relational persistence.',
    heroCtaProjects: 'View projects',
    heroCtaContact: 'Contact',
    aboutTitle: 'About me',
    aboutBody:
      'I am studying Informatics Engineering at Universidad Nacional de Hurlingham, with about 50% of the degree completed and the requirements met for the intermediate Programming Technician degree, still pending issue. I work with OOP, data structures, databases, and interfaces. In group projects I contributed across the stack: frontend, backend, and persistence.',
    educationTitle: 'Education',
    educationItems: [
      'Universidad Nacional de Hurlingham — Informatics Engineering, in progress',
      'Instituto Cambridge — Advanced English studies, 2020',
      'Web Development — Escuela Da Vinci',
      'Professional Python — Código Facilito',
      'Data Analytics with Python — Talento Tech',
    ],
    skillsTitle: 'Skills',
    skillsLead: 'Languages, frameworks, and tools I use in the degree and in the projects.',
    skillGroups: [
      {
        title: 'Languages',
        items: ['Java', 'Python', 'JavaScript', 'TypeScript', 'SQL', 'HTML', 'CSS'],
      },
      {
        title: 'Frontend',
        items: ['React', 'React Router', 'Vite', 'Bootstrap'],
      },
      {
        title: 'Backend and APIs',
        items: ['Node.js', 'Express', 'NestJS', 'REST APIs', 'JWT'],
      },
      {
        title: 'Persistence',
        items: ['PostgreSQL', 'Sequelize', 'Prisma'],
      },
      {
        title: 'Tools',
        items: ['Git', 'GitHub', 'Docker', 'Vercel'],
      },
    ],
    projectsTitle: 'University projects',
    projectsLead:
      'UNAHUR group work. Each project page covers the problem, the stack, and the technical decisions.',
    viewProject: 'View details',
    viewDemo: 'View demo',
    contactTitle: 'Contact',
    contactLead: 'I am looking for my first developer role. You can reach me by email or LinkedIn.',
    emailLabel: 'Email',
    copyEmail: 'Copy email',
    emailCopied: 'Email copied',
    mailSubject: 'Inquiry from the portfolio',
    linkedinLabel: 'LinkedIn',
    githubLabel: 'GitHub',
    backHome: 'Back to home',
    backToProjects: 'Back to projects',
    backToTop: 'Back to top',
    prevProject: 'Previous project',
    nextProject: 'Next project',
    projectNavLabel: 'Other projects',
    opensNewTab: 'opens in a new tab',
    roleLabel: 'Role',
    courseLabel: 'Course',
    stackLabel: 'Stack',
    featuresTitle: 'What it does',
    techTitle: 'Technical notes',
    linksTitle: 'Links',
    demoLabel: 'Demo',
    repoLabel: 'Repository',
    repoBackendLabel: 'Backend repository',
    swaggerLabel: 'Swagger',
    adminLabel: 'Admin',
    notFoundTitle: 'Page not found',
    notFoundBody: 'That route does not exist in this portfolio.',
    footerLead: 'Junior developer. Portfolio of UNAHUR university projects.',
    footerNavLabel: 'Contact and CV',
  },
}

export const projects = [
  {
    slug: 'coronados-tech',
    title: 'Coronados Tech-Hardware',
    image: '/projects/coronados-tech.png',
    stack: ['React', 'React Router', 'Vite', 'Bootstrap', 'Context API', 'localStorage'],
    links: [
      { key: 'demo', href: 'https://coronados.vercel.app/' },
      { key: 'repo', href: 'https://github.com/coronados-tech/tienda' },
    ],
    es: {
      course: 'Construcción de Interfaces de Usuario',
      courseShort: 'Interfaces de Usuario',
      role: 'Trabajo grupal fullstack: interfaces de catálogo y checkout, estado global del carrito y persistencia en el navegador.',
      imageAlt: 'Pantalla de inicio de Coronados Tech-Hardware con el catálogo de hardware',
      summary:
        'SPA de una tienda de hardware de PC. El usuario explora el catálogo, filtra productos, arma un carrito y completa una compra simulada.',
      features: [
        'Catálogo con búsqueda, filtros por categoría, precio y stock, y orden por precio',
        'Detalle de producto con galería, características técnicas y productos relacionados por categoría',
        'Carrito con cantidades, control de stock, descuento por volumen y cupón',
        'Checkout con formulario validado y página de confirmación',
        'Favoritos y modo claro/oscuro persistidos en el navegador',
      ],
      tech: [
        'React 19 con componentes funcionales, hooks y React Router para rutas de catálogo, detalle, carrito y checkout',
        'Context API para carrito, favoritos y tema, con persistencia en localStorage',
        'Patrón Strategy para filtros, ordenamiento y reglas de descuento',
        'Validación de formularios en el checkout y feedback visual al agregar productos',
      ],
    },
    en: {
      course: 'User Interface Construction',
      courseShort: 'User Interfaces',
      role: 'Group full-stack work: catalog and checkout UI, cart global state, and browser persistence.',
      imageAlt: 'Coronados Tech-Hardware home screen with the hardware catalog',
      summary:
        'SPA for a PC hardware store. Users browse the catalog, filter products, build a cart, and complete a simulated purchase.',
      features: [
        'Catalog with search, category, price and stock filters, and price sorting',
        'Product detail with gallery, technical specs, and category navigation',
        'Cart with quantities, stock control, volume discount, and coupon',
        'Checkout with a validated form and confirmation page',
        'Favorites and light/dark mode persisted in the browser',
      ],
      tech: [
        'React 19 with functional components, hooks, and React Router for catalog, detail, cart, and checkout routes',
        'Context API for cart, favorites, and theme, persisted in localStorage',
        'Strategy pattern for filters, sorting, and discount rules',
        'Checkout form validation and visual feedback when adding products',
      ],
    },
  },
  {
    slug: 'anti-social-net',
    title: 'UnaHur Anti-Social Net',
    image: '/projects/anti-social-net.png',
    stack: ['React', 'TypeScript', 'Vite', 'Node.js', 'Express', 'Sequelize', 'PostgreSQL', 'JWT', 'Swagger'],
    links: [
      { key: 'demo', href: 'https://red-anti-social.vercel.app/' },
      { key: 'repo', href: 'https://github.com/coronados-tech/red-anti-social' },
      { key: 'repoBackend', href: 'https://github.com/coronados-tech/red-anti-social-backend-relacional' },
      { key: 'swagger', href: 'https://red-anti-social-backend-relacional.vercel.app/swagger' },
    ],
    es: {
      course: 'Construcción de Interfaces de Usuario y Estrategia de Persistencia',
      courseShort: 'Interfaces y persistencia',
      role: 'Trabajo grupal fullstack: frontend tipado, API REST con JWT y modelo relacional en PostgreSQL.',
      imageAlt: 'Feed de UnaHur Anti-Social Net con buscador y publicaciones',
      summary:
        'Red social universitaria con feed, perfiles y publicaciones. El frontend consume una API propia con autenticación JWT y base PostgreSQL.',
      features: [
        'Registro, login con email o nickname y sesión restaurada al recargar',
        'Feed paginado con scroll infinito, filtros y me gusta',
        'Perfiles públicos, seguimiento de usuarios y gestión del perfil propio',
        'Crear, editar y comentar publicaciones, con carga de imágenes',
        'Documentación de la API en Swagger',
      ],
      tech: [
        'Frontend React + TypeScript con Context API para sesión y tema, y un cliente HTTP que adjunta el JWT',
        'Backend Node.js/Express con Sequelize, PostgreSQL, validaciones y endpoints CRUD',
        'Relaciones de posts, tags, comentarios, likes y followers en el modelo relacional',
        'Caché en memoria de posts, filtro de comentarios por antigüedad y deploy en Vercel',
      ],
    },
    en: {
      course: 'User Interface Construction and Persistence Strategy',
      courseShort: 'UI and persistence',
      role: 'Group full-stack work: typed frontend, REST API with JWT, and a relational PostgreSQL model.',
      imageAlt: 'UnaHur Anti-Social Net feed with search and posts',
      summary:
        'University social network with feed, profiles, and posts. The frontend consumes a custom API with JWT authentication and a PostgreSQL database.',
      features: [
        'Sign up, login with email or nickname, and session restore on reload',
        'Paginated feed with infinite scroll, filters, and likes',
        'Public profiles, following users, and editing your own profile',
        'Create, edit, and comment on posts, including image uploads',
        'API documentation in Swagger',
      ],
      tech: [
        'React + TypeScript frontend with Context API for session and theme, and an HTTP client that attaches the JWT',
        'Node.js/Express backend with Sequelize, PostgreSQL, validations, and CRUD endpoints',
        'Relational model for posts, tags, comments, likes, and followers',
        'In-memory post cache, comment age filter, and Vercel deployment',
      ],
    },
  },
  {
    slug: 'mordi',
    title: 'Mordi · Pedidos de delivery',
    image: '/projects/mordi.png',
    stack: ['React', 'Vite', 'NestJS', 'TypeScript', 'Prisma', 'PostgreSQL', 'Docker', 'JWT'],
    links: [
      { key: 'demo', href: 'https://mordi-web.vercel.app/' },
      { key: 'admin', href: 'https://mordi-admin.vercel.app/' },
      { key: 'repo', href: 'https://github.com/DesApp-2026c2-Grupo-2/fastfood-delivery' },
    ],
    es: {
      course: 'Desarrollo de Aplicaciones, 2C 2026',
      courseShort: 'Desarrollo de Aplicaciones',
      role: 'Trabajo grupal fullstack: web de clientes, panel de administración y API NestJS sobre PostgreSQL.',
      imageAlt: 'Catálogo de productos de Mordi, la app de pedidos',
      summary:
        'App de pedidos para una cadena de comida rápida. Hay una web para clientes, un panel de administración y una API NestJS sobre PostgreSQL.',
      features: [
        'Catálogo de productos disponibles, detalle, adicionales y carrito',
        'Checkout como invitado o con cuenta, con direcciones y sucursal más cercana',
        'Panel admin para categorías, productos y sucursales',
        'Login JWT con roles de cliente y administrador',
        'Base PostgreSQL levantada con Docker en desarrollo',
      ],
      tech: [
        'Tres piezas en un mismo repo: frontend cliente, admin en React y API NestJS',
        'Prisma como ORM, con reglas de negocio en el servidor: stock visible, sucursales activas y totales con adicionales',
        'JWT en Authorization Bearer; el API valida usuario y rol contra la base',
        'Pedido de invitado y migración del carrito al iniciar sesión',
      ],
    },
    en: {
      course: 'Application Development, 2nd term 2026',
      courseShort: 'Application Development',
      role: 'Group full-stack work: customer website, admin panel, and a NestJS API on PostgreSQL.',
      imageAlt: 'Mordi product catalog for the ordering app',
      summary:
        'Ordering app for a fast-food chain. It includes a customer website, an admin panel, and a NestJS API on PostgreSQL.',
      features: [
        'Catalog of available products, detail view, extras, and cart',
        'Guest or signed-in checkout, with addresses and nearest branch assignment',
        'Admin panel for categories, products, and branches',
        'JWT login with customer and admin roles',
        'PostgreSQL database running with Docker in development',
      ],
      tech: [
        'Three apps in one repo: customer frontend, React admin, and NestJS API',
        'Prisma as ORM, with server-side rules for availability, active branches, and totals with extras',
        'JWT in the Authorization Bearer header; the API checks user and role against the database',
        'Guest checkout and cart merge after login',
      ],
    },
  },
]

export function getProject(slug) {
  return projects.find((project) => project.slug === slug)
}

export function getProjectDemo(project) {
  return project.links.find((link) => link.key === 'demo')
}
