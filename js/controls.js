/* ============================================================
   controls.js — Theme toggle (dark/light) + Language toggle (EN/ES)
   ============================================================ */

(function initControls() {

  const html      = document.documentElement;
  const themeBtn  = document.getElementById('themeToggle');
  const langToggle = document.getElementById('langToggle');
  const langSlider = document.getElementById('langSlider');

  /* ── TRANSLATIONS ──────────────────────────────────────────── */
  const i18n = {
    en: {
      "exp.skeepers.date": "Jul. 2026 (approx.)",
      "exp.skeepers.role": "Freelance Full Stack Developer",
      "exp.skeepers.desc": "Public website and private admin panel built with React, Node.js and PostgreSQL. Modeled 18 tables, 11 charts and 35 SQL queries for analytics; automated event summaries and Excel reports.",
      "exp.skeepers.link": "Explore the project and its implementation ↗",
      "exp.astra.date": "Nov. 2026",
      "exp.astra.role": "Freelance Web Developer",
      "exp.astra.desc": "Home medical and veterinary care website built with React (JSX), Vite and Framer Motion, published on a server on Railway. Includes a chatbot with two virtual assistants that answer users' questions.",
      "exp.astra.link": "Explore the project and its implementation ↗",

      'hero.role.main': "Full Stack Developer",
      'hero.badge': "React · Node.js · PostgreSQL",
      'nav.data': 'Data',
      'nav.experience': 'Experience',
      'data.expand': 'Explore the technical work with data',
      'stack.cat.data': 'Data &amp; Analysis',
      'int.data.title': 'Data Analysis',
      'int.data.desc': 'SQL, dashboards, KPIs and data-driven decisions',
      'data.eyebrow': "Production backend",
      'data.title': 'Data Experience',
      'data.lead': 'Real evidence from a system in production: the Los Skeepers admin panel, which I designed and built end to end.',
      'data.stat.queries': 'SQL queries with COUNT, AVG, GROUP BY and date_trunc',
      'data.stat.tables': 'tables modeled in PostgreSQL',
      'data.stat.charts': 'dashboard charts + a day × hour heatmap',
      'data.stat.days': 'days of raw events, rolled up into daily totals',
      'data.c1.title': 'Modeling &amp; SQL',
      'data.c1.desc': 'Relational database design in PostgreSQL for three systems (Los Skeepers, FleetControl, SecureGate) and graph databases with Neo4J at university.',
      'data.c2.title': 'Collection &amp; processing',
      'data.c2.desc': 'Anonymous event tracking (visits, clicks, time per section) and an automatic daily job that summarizes raw data and purges old detail — a small ETL pipeline.',
      'data.c3.title': 'Dashboards &amp; KPIs',
      'data.c3.desc': 'Active visitors and visits per day, week and month, conversion funnels, most-clicked elements, device and browser breakdown, and location grouping by country, region and city.',
      'data.c4.title': 'Reports',
      'data.c4.desc': 'Excel exports generated from the database so the client can analyze and share the data without technical knowledge.',
      'data.c5.title': 'Data ethics &amp; privacy',
      'data.c5.desc': 'Anonymous IDs, IP never stored, approximate location only. Certified in Ethics in Research with Human Subjects (UVG).',
      'data.c6.title': 'Communicating results',
      'data.c6.desc': 'Experience explaining to non-technical people (clients, children and parents at the museum) and agile work with Jira.',
      'nav.featured':        'Projects',
      'hero.cta.pdf':        'PDF résumé',
      'stack.cat.cloud':     'Cloud &amp; Deploy',
      'stack.lead':          'My core web stack. Select a technology to explore the projects where I used it.',
      'stack.explorer.hint': 'Tap a technology to see where I used it',
      'featured.eyebrow':    'Delivered to clients',
      'featured.title':      'Featured Projects',
      'featured.lead': 'Selected client work. The problem, my contribution and what I delivered.',
      'featured.more':       'See all projects',
      'download.eyebrow':    'Résumé',
      'download.title':      'Download my CV',
      'download.desc':       'One page, ready to print or attach to an application. Typeset in LaTeX.',
      'download.lang':       'Spanish',
      'download.updated':    "Updated November 2026",
      'download.btn':        'Download PDF',
      'download.view':       'View in browser',
      // Nav
      'nav.about':      'About',
      'nav.stack':      'Stack',
      'nav.education':  'Education',
      'nav.portfolio':  'Portfolio',
      'nav.contact':    'Contact',

      // Hero
      'hero.eyebrow':       "Available · Part time · Mornings",
      'hero.role.suffix': "Junior · Computer Science Student",
      'hero.desc': "I build web applications that connect interfaces, backend and data. Real projects, from idea to production.",
      'hero.cta.whatsapp':  'WhatsApp',
      'hero.cta.contact':   'Contact',
      'hero.cta.portfolio': 'View portfolio',
      'hero.stat.clients':  'Freelance Clients',
      'hero.stat.projects': 'Projects',
      'hero.stat.impact':   'SQL tables · Los Skeepers',

      // About
      'about.eyebrow': 'Who I am',
      'about.title':   'Profile',
      'about.p1': "I am completing my third year of <strong>Computer Science and IT Engineering at UVG</strong>. I combine university training with software projects delivered to real clients.",
      'about.p2': 'My focus is <strong>Full Stack</strong> development: from modern interfaces to robust backend systems, relational and graph databases, Docker containers and microcontroller programming.',
      'about.p3': "I work in sprints with Jira, taking projects from requirements through implementation and delivery. My experience with clients helps me explain technical decisions clearly.",
      'about.lang.es':              'Spanish',
      'about.lang.en':              'English',
      'about.card.age.label':       "Availability",
      'about.card.age.value':       "Part time · Mornings",
      'about.card.location.label':  'Location',
      'about.card.location.value':  'Zone 10, Guatemala',
      'about.card.university.label':'University',
      'about.card.university.value':'UVG — CS Eng.',
      'about.card.transport.label': 'Transport',
      'about.card.transport.value': 'Own vehicle',
      'about.card.billing.label':   "Work mode",
      'about.card.billing.value':   "Hybrid · On-site · Remote",
      'about.card.method.label':    'Methodology',
      'about.card.method.value':    'Agile · Jira',

      // Stack
      'stack.eyebrow':        'Tools',
      'stack.title':          'Tech Stack',
      'stack.cat.frontend':   'Frontend',
      'stack.cat.backend':    'Backend &amp; Languages',
      'stack.cat.db':         'Databases',
      'stack.cat.devops':     'DevOps &amp; Tools',
      'stack.cat.iot':        'Hardware &amp; IoT',
      'stack.docker.title':   'Docker — Deployed Projects',
      'stack.docker.sub':     'Containers in production and development',
      'stack.docker.proj1.desc': 'Containerized web portfolio for consistent deployment',
      'stack.docker.proj2.desc': 'Node.js + PostgreSQL in production on Railway',
      'stack.docker.proj3.desc': 'Docker to replicate team environments exactly',

      // Skills
      'skills.eyebrow': 'Technical Level',
      'skills.title':   'Skills',
      'skills.db':      'Databases',

      // Education
      'edu.eyebrow':    'Training',
      'edu.title':      'Education',
      'edu.uvg.degree': 'Computer Science and IT Engineering',
      'edu.uvg.date':   "2024 – Present",
      'edu.uvg.desc':   "Completing my third year. Coursework focused on software development, databases and human–computer interaction.",
      'edu.db.degree':  'Bachelor in Sciences and Letters — Computing',
      'edu.db.desc':    'Computer fundamentals and introduction to programming.',
      'edu.db.badge':   'Graduated CUM LAUDE',

      // Experience
      'exp.eyebrow':      'Background',
      'exp.title':        'Experience',
      'exp.museo.date':   'Apr 2025 – Oct 2025',
      'exp.museo.role':   'Educational Guide',
      'exp.museo.desc':   'Attention to children and parents, effective communication, creation of digital educational content and dynamic activities. Development of presentation and pedagogy skills.',
      'exp.museo.tag1':   'Communication',
      'exp.museo.tag2':   'Digital Content',
      'exp.museo.tag3':   'Education',
      'exp.bershka.date': 'Nov 2022 – Jan 2023',
      'exp.bershka.role': 'Store Clerk',
      'exp.bershka.desc': 'Customer service, cashier support during high traffic, basic inventory control and store organization.',
      'exp.bershka.tag1': 'Customer Service',
      'exp.bershka.tag2': 'Inventory',
      'exp.fleet.date':   'Apr 1–15, 2026 · 30 h',
      'exp.fleet.role':   'Freelance Software Developer',
      'exp.fleet.desc':   'Developed and delivered a full web system for truck fleet management. The system solves the problem of identifying which driver received a traffic fine on a given day. Drivers log in via username/password and access records through a QR-linked web interface. Includes photo evidence and maintenance history per vehicle.',
      'exp.fleet.sold':   'Sold · Delivered',

      // Certifications
      'certs.eyebrow': 'Certifications',
      'certs.title':   "Certifications",
      'cert1.name':    'Ethics in Research with Human Subjects',
      'cert1.issuer':  'Universidad del Valle de Guatemala — CCSS',
      'cert1.date':    'May 7, 2026 · Code CECCSSS 0343',
      'cert1.desc':    '8-hour online course organized by the Research Ethics Committee of the Faculty of Social Sciences.',
      'cert2.name':    'HCI — Human-Computer Interaction',
      'cert2.date':    'UVG · University course',
      'cert2.desc':    'Usability principles, user-centered design, interface evaluation and digital experience prototyping.',
      'cert3.name':    'Web Page Creation — HTML, CSS, JavaScript',
      'cert3.issuer':  'INTECAP — Intermediate Level',
      'cert3.date':    'Official certification',
      'cert3.desc':    'Certification after successfully completing the web development training program. Applied in this portfolio.',

      // Interests
      'int.eyebrow':        'Direction',
      'int.title':          'Areas of Interest',
      'int.cyber.title':    'Cybersecurity',
      'int.cyber.desc':     'Offensive and defensive security, vulnerability analysis',
      'int.ai.title':       'Artificial Intelligence',
      'int.ai.desc':        'Machine learning, language models, automation',
      'int.web.title':      'Web Development',
      'int.web.desc':       'Modern full stack, robust APIs, high performance',
      'int.mobile.title':   'Mobile Apps',
      'int.mobile.desc':    'Native Android with Kotlin, Jetpack Compose, MVVM',
      'int.hw.title':       'Systems &amp; Hardware',
      'int.hw.desc':        'Arduino, ESP32, IoT, C/C++ low level',
      'int.backend.title':  'Backend &amp; APIs',
      'int.backend.desc':   'Systems architecture, REST, databases',

      // Contact
      'contact.eyebrow':   "Let's Talk",
      'contact.title':     'Contact',
      'contact.subtitle':  "Looking for a junior developer role, part time in the mornings. Available in Guatemala for hybrid, on-site or remote work. Let’s talk.",
      'contact.portfolio': 'View projects',
      'contact.primary.label': 'Fastest way to reach me',

      // Portfolio page
      'pf.eyebrow':     'Work',
      'pf.title':       'Portfolio',
      'pf.sub':         'Projects for clients, small businesses, university and personal work. Each one explains how it is built.',
      'pf.footer.note': 'Do you have a project in mind? I am available for freelance, collaborations and professional internships.',
      'pf.footer.cta':  'Contact',
    },

    es: {
      "exp.skeepers.date": "Jul. 2026 (aprox.)",
      "exp.skeepers.role": "Desarrollador Full Stack Freelance",
      "exp.skeepers.desc": "Desarrollo freelance del sitio público y panel de administración. Implementación de contenido editable, analítica y reportes con React, Node.js y PostgreSQL.",
      "exp.skeepers.link": "Ver el proyecto y su implementación ↗",
      "exp.astra.date": "Nov. 2026",
      "exp.astra.role": "Desarrollador Web Freelance",
      "exp.astra.desc": "Sitio de atención médica y veterinaria a domicilio con React (JSX), Vite y Framer Motion, publicado en un servidor en Railway. Incluye un chatbot con dos asistentes virtuales que resuelven las dudas de los usuarios.",
      "exp.astra.link": "Ver el proyecto y su implementación ↗",

      'hero.role.main': "Desarrollador Full Stack",
      'hero.badge': "React · Node.js · PostgreSQL",
      'nav.data': 'Datos',
      'nav.experience': 'Experiencia',
      'data.expand': 'Explorar el trabajo técnico con datos',
      'stack.cat.data': 'Datos &amp; Análisis',
      'int.data.title': 'Análisis de Datos',
      'int.data.desc': 'SQL, dashboards, KPIs y decisiones basadas en datos',
      'data.eyebrow': "Backend en producción",
      'data.title': 'Experiencia con datos',
      'data.lead': 'Evidencia real de un sistema en producción: el panel de administración de Los Skeepers, que diseñé y construí de principio a fin.',
      'data.stat.queries': 'consultas SQL con COUNT, AVG, GROUP BY y date_trunc',
      'data.stat.tables': 'tablas modeladas en PostgreSQL',
      'data.stat.charts': 'gráficas en el dashboard + un mapa de calor día × hora',
      'data.stat.days': 'días de eventos crudos, resumidos en totales diarios',
      'data.c1.title': 'Modelado y SQL',
      'data.c1.desc': 'Diseño de bases de datos relacionales en PostgreSQL para tres sistemas (Los Skeepers, FleetControl, SecureGate) y bases de datos de grafos con Neo4J en la universidad.',
      'data.c2.title': 'Recolección y procesamiento',
      'data.c2.desc': 'Registro anónimo de eventos (visitas, clics, tiempo por sección) y un proceso automático diario que resume los datos crudos y purga el detalle viejo: un pequeño pipeline ETL.',
      'data.c3.title': 'Dashboards y KPIs',
      'data.c3.desc': 'Visitantes activos y visitas por día, semana y mes, embudos de conversión, elementos más clickeados, uso por dispositivo y navegador, y agrupación de ubicaciones por país, región y ciudad.',
      'data.c4.title': 'Reportes',
      'data.c4.desc': 'Exportación a Excel generada desde la base de datos para que el cliente analice y comparta los datos sin conocimientos técnicos.',
      'data.c5.title': 'Ética y privacidad de datos',
      'data.c5.desc': 'IDs anónimos, la IP nunca se guarda, solo ubicación aproximada. Certificado en Ética en Investigación con Sujetos Humanos (UVG).',
      'data.c6.title': 'Comunicar resultados',
      'data.c6.desc': 'Experiencia explicando a personas no técnicas (clientes, niños y padres en el museo) y trabajo ágil con Jira.',
      'nav.featured':        'Proyectos',
      'hero.cta.pdf':        'CV en PDF',
      'stack.cat.cloud':     'Nube &amp; Despliegue',
      'stack.lead':          'Mi stack principal para desarrollo web. Selecciona una tecnología para explorar dónde la he usado.',
      'stack.explorer.hint': 'Toca una tecnología para ver dónde la usé',
      'featured.eyebrow':    'Entregados a clientes',
      'featured.title':      'Proyectos destacados',
      'featured.lead': 'Trabajo para clientes. El problema, mi aporte y lo que entregué.',
      'featured.more':       'Ver todos los proyectos',
      'download.eyebrow':    'Currículum',
      'download.title':      'Descarga mi CV',
      'download.desc':       'Una página, lista para imprimir o adjuntar a una postulación. Hecho en LaTeX.',
      'download.lang':       'Español',
      'download.updated':    "Actualizado en noviembre de 2026",
      'download.btn':        'Descargar PDF',
      'download.view':       'Ver en el navegador',
      // Nav
      'nav.about':      'Perfil',
      'nav.stack':      'Stack',
      'nav.education':  'Formación',
      'nav.portfolio':  'Portafolio',
      'nav.contact':    'Contacto',

      // Hero
      'hero.eyebrow':       "Disponible · Medio tiempo · Mañanas",
      'hero.role.suffix': "Junior · Estudiante de Computación",
      'hero.desc': "Construyo aplicaciones web que conectan interfaz, backend y datos. Proyectos reales, de la idea a producción.",
      'hero.cta.whatsapp':  'WhatsApp',
      'hero.cta.contact':   'Contactar',
      'hero.cta.portfolio': 'Ver portafolio',
      'hero.stat.clients':  'Clientes Freelance',
      'hero.stat.projects': 'Proyectos',
      'hero.stat.impact':   'Tablas SQL · Los Skeepers',

      // About
      'about.eyebrow': 'Quién soy',
      'about.title':   'Perfil',
      'about.p1': "Estoy cerrando tercer año de <strong>Ingeniería en Ciencias de la Computación y TI en la UVG</strong>. Combino mi formación universitaria con proyectos de software entregados a clientes reales.",
      'about.p2': 'Mi enfoque es el desarrollo <strong>Full Stack</strong>: desde interfaces modernas hasta sistemas backend robustos, bases de datos relacionales y de grafos, contenedores Docker y programación de microcontroladores.',
      'about.p3': "Trabajo por sprints con Jira, desde los requerimientos hasta la implementación y entrega. Mi experiencia con clientes me ayuda a explicar decisiones técnicas con claridad.",
      'about.lang.es':              'Español',
      'about.lang.en':              'Inglés',
      'about.card.age.label':       "Disponibilidad",
      'about.card.age.value':       "Medio tiempo · Mañanas",
      'about.card.location.label':  'Ubicación',
      'about.card.location.value':  'Zona 10, Guatemala',
      'about.card.university.label':'Universidad',
      'about.card.university.value':'UVG — Ing. CS',
      'about.card.transport.label': 'Transporte',
      'about.card.transport.value': 'Vehículo propio',
      'about.card.billing.label':   "Modalidad",
      'about.card.billing.value':   "Híbrido · Presencial · Remoto",
      'about.card.method.label':    'Metodología',
      'about.card.method.value':    'Agile · Jira',

      // Stack
      'stack.eyebrow':        'Herramientas',
      'stack.title':          'Tech Stack',
      'stack.cat.frontend':   'Frontend',
      'stack.cat.backend':    'Backend &amp; Lenguajes',
      'stack.cat.db':         'Bases de Datos',
      'stack.cat.devops':     'DevOps &amp; Herramientas',
      'stack.cat.iot':        'Hardware &amp; IoT',
      'stack.docker.title':   'Docker — Proyectos desplegados',
      'stack.docker.sub':     'Contenedores en producción y desarrollo',
      'stack.docker.proj1.desc': 'Portafolio web containerizado para despliegue consistente',
      'stack.docker.proj2.desc': 'Node.js + PostgreSQL en producción en Railway',
      'stack.docker.proj3.desc': 'Docker para replicar entornos de equipo de forma exacta',

      // Skills
      'skills.eyebrow': 'Nivel técnico',
      'skills.title':   'Habilidades',
      'skills.db':      'Bases de Datos',

      // Education
      'edu.eyebrow':    'Formación',
      'edu.title':      'Educación',
      'edu.uvg.degree': 'Ingeniería en Ciencia de la Computación y TI',
      'edu.uvg.date':   "2024 – Presente",
      'edu.uvg.desc':   "En cierre de tercer año. Formación en desarrollo de software, bases de datos e interacción humano-computadora.",
      'edu.db.degree':  'Bachiller en Ciencias y Letras — Computación',
      'edu.db.desc':    'Fundamentos de computación e introducción a la programación.',
      'edu.db.badge':   'Graduado CUM LAUDE',

      // Experience
      'exp.eyebrow':      'Trayectoria',
      'exp.title':        'Experiencia',
      'exp.museo.date':   'Abr 2025 – Oct 2025',
      'exp.museo.role':   'Guía Educativo',
      'exp.museo.desc':   'Atención a niños y padres, comunicación efectiva, creación de contenido educativo digital y actividades dinámicas. Desarrollo de habilidades de presentación y pedagogía.',
      'exp.museo.tag1':   'Comunicación',
      'exp.museo.tag2':   'Contenido Digital',
      'exp.museo.tag3':   'Educación',
      'exp.bershka.date': 'Nov 2022 – Ene 2023',
      'exp.bershka.role': 'Dependiente de Tienda',
      'exp.bershka.desc': 'Atención al cliente, apoyo en caja durante alta afluencia, control básico de inventario y organización de tienda.',
      'exp.bershka.tag1': 'Atención al cliente',
      'exp.bershka.tag2': 'Inventario',
      'exp.fleet.date':   '1–15 abr 2026 · 30 h',
      'exp.fleet.role':   'Desarrollador de Software Freelance',
      'exp.fleet.desc':   'Desarrollo y entrega de un sistema web completo para el control de flota de camiones. El sistema resuelve el problema de identificar qué piloto fue multado en determinado día. Los pilotos acceden mediante usuario y contraseña, con registro vinculado por QR. Incluye evidencia fotográfica e historial de mantenimiento por vehículo.',
      'exp.fleet.sold':   'Vendido · Entregado',

      // Certifications
      'certs.eyebrow': 'Certificaciones',
      'certs.title':   "Certificaciones",
      'cert1.name':    'Ética en Investigación con Sujetos Humanos',
      'cert1.issuer':  'Universidad del Valle de Guatemala — CCSS',
      'cert1.date':    '7 de mayo de 2026 · Cód. CECCSSS 0343',
      'cert1.desc':    'Curso en línea de 8 horas organizado por el Comité de Ética de Investigación de la Facultad de Ciencias Sociales.',
      'cert2.name':    'HCI — Interacción Humano-Computadora',
      'cert2.date':    'UVG · Curso universitario',
      'cert2.desc':    'Principios de usabilidad, diseño centrado en el usuario, evaluación de interfaces y prototipado de experiencias digitales.',
      'cert3.name':    'Creación de Páginas Web — HTML, CSS, JavaScript',
      'cert3.issuer':  'INTECAP — Nivel Intermedio',
      'cert3.date':    'Certificación oficial',
      'cert3.desc':    'Certificación tras completar satisfactoriamente el programa de formación en desarrollo web. Aplicada en este portafolio.',

      // Interests
      'int.eyebrow':        'Dirección',
      'int.title':          'Áreas de interés',
      'int.cyber.title':    'Ciberseguridad',
      'int.cyber.desc':     'Seguridad ofensiva y defensiva, análisis de vulnerabilidades',
      'int.ai.title':       'Inteligencia Artificial',
      'int.ai.desc':        'Machine learning, modelos de lenguaje, automatización',
      'int.web.title':      'Desarrollo Web',
      'int.web.desc':       'Full stack moderno, APIs robustas, alta performance',
      'int.mobile.title':   'Apps Móviles',
      'int.mobile.desc':    'Android nativo con Kotlin, Jetpack Compose, MVVM',
      'int.hw.title':       'Sistemas &amp; Hardware',
      'int.hw.desc':        'Arduino, ESP32, IoT, C/C++ de bajo nivel',
      'int.backend.title':  'Backend &amp; APIs',
      'int.backend.desc':   'Arquitectura de sistemas, REST, bases de datos',

      // Contact
      'contact.eyebrow':   'Hablemos',
      'contact.title':     'Contacto',
      'contact.subtitle':  "Busco una oportunidad como desarrollador junior, medio tiempo por las mañanas. Disponible en Guatemala para trabajo híbrido, presencial o remoto. Conversemos.",
      'contact.portfolio': 'Ver proyectos',
      'contact.primary.label': 'La forma más rápida de contactarme',

      // Portfolio page
      'pf.eyebrow':     'Trabajo',
      'pf.title':       'Portafolio',
      'pf.sub':         'Proyectos para clientes, emprendedores, la universidad y personales. Cada uno explica cómo está hecho.',
      'pf.footer.note': '¿Tienes un proyecto en mente? Estoy disponible para freelance, colaboraciones y prácticas profesionales.',
      'pf.footer.cta':  'Contactar',
    }
  };

  /* ── LANGUAGE ───────────────────────────────────────────────── */

  function updateLangSlider(lang) {
    if (!langToggle || !langSlider) return;
    const activeOpt = langToggle.querySelector('.lang-opt.' + lang);
    if (!activeOpt) return;
    langSlider.style.left  = activeOpt.offsetLeft + 'px';
    langSlider.style.width = activeOpt.offsetWidth + 'px';
  }

  function applyLang(lang) {
    const dict = i18n[lang];
    if (!dict) return;

    html.setAttribute('data-lang', lang);
    html.lang = lang;
    localStorage.setItem('lang', lang);

    /* Swap text / innerHTML for every tagged element */
    document.querySelectorAll('[data-i18n]').forEach(function(el) {
      var key  = el.getAttribute('data-i18n');
      var text = dict[key];
      if (text === undefined) return;
      /* Use innerHTML to support <strong> in paragraph translations */
      el.innerHTML = text;
    });

    /* Update active class on lang options */
    langToggle && langToggle.querySelectorAll('.lang-opt').forEach(function(opt) {
      opt.classList.toggle('active', opt.classList.contains(lang));
    });

    /* Animate slider after a micro-tick so offsetLeft is accurate */
    requestAnimationFrame(function() { updateLangSlider(lang); });

    /* Avisa a las secciones generadas con JS (proyectos, explorador) */
    document.dispatchEvent(new CustomEvent('langchange', { detail: lang }));
  }

  /* Init lang from localStorage (default EN) */
  var savedLang = localStorage.getItem('lang') || 'es';
  applyLang(savedLang);

  /* Reposition slider on resize */
  window.addEventListener('resize', function() {
    updateLangSlider(html.getAttribute('data-lang') || 'en');
  }, { passive: true });

  /* Click: toggle between EN and ES */
  if (langToggle) {
    langToggle.addEventListener('click', function() {
      var current = html.getAttribute('data-lang') || 'en';
      applyLang(current === 'en' ? 'es' : 'en');
    });
    langToggle.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        langToggle.click();
      }
    });
  }

  /* ── MENÚ EN CELULAR ──────────────────────────────────────────── */
  const menuBtn = document.getElementById('navMenuBtn');
  const navEl = document.getElementById('mainNav');
  if (menuBtn && navEl) {
    const setMenu = function (open) {
      navEl.classList.toggle('menu-open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.innerHTML = '<i class="fa-solid fa-' + (open ? 'xmark' : 'bars') + '"></i>';
    };
    menuBtn.addEventListener('click', function () { setMenu(!navEl.classList.contains('menu-open')); });
    navEl.querySelectorAll('.nav-links a').forEach(function (a) {
      a.addEventListener('click', function () { setMenu(false); });
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  }

  /* ── THEME ───────────────────────────────────────────────────── */

  function applyTheme(theme) {
    html.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }

  /* Init theme from localStorage (default light) */
  var savedTheme = localStorage.getItem('theme') || 'dark';
  applyTheme(savedTheme);

  if (themeBtn) {
    themeBtn.addEventListener('click', function() {
      var current = html.getAttribute('data-theme') || 'light';
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });
  }

})();
