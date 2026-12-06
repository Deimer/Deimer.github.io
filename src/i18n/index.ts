export const languages = { en: 'English', es: 'Español' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'en';

export function getLang(url: URL): Lang {
    return url.pathname === '/es' || url.pathname.startsWith('/es/') ? 'es' : 'en';
}

export function localizePath(path: string, lang: Lang): string {
    if (/^(https?:|mailto:|tel:|#)/.test(path)) {
        return path;
    }
    const clean = path.startsWith('/') ? path : `/${path}`;
    if (lang === 'en') {
        return clean;
    }
    return clean === '/' ? '/es/' : `/es${clean}`;
}

export function stripLang(pathname: string): string {
    if (pathname === '/es' || pathname === '/es/') {
        return '/';
    }
    return pathname.startsWith('/es/') ? pathname.slice(3) : pathname;
}

export function switchLangPath(url: URL, to: Lang): string {
    return localizePath(stripLang(url.pathname), to);
}

const ui = {
    en: {
        'nav.home': 'Home',
        'nav.projects': 'Projects',
        'nav.experiences': 'Experience',
        'nav.education': 'Education',
        'nav.skills': 'Skills',
        'nav.about': 'About',
        'nav.contact': 'Contact',
        'nav.terms': 'Terms',
        'nav.open': 'Open Menu',
        'nav.close': 'Close Menu',
        'nav.theme': 'Toggle dark mode',
        'nav.language': 'Change language',
        'nav.profile': 'View profile of Deymer Villa',
        'home.how': 'How I build',
        'home.featuredProjects': 'Featured projects',
        'home.featuredProjectsSub': 'Technical assessments and apps built end to end.',
        'home.recentExperience': 'Recent experience',
        'home.recentExperienceSub': 'Fintech and product teams across Latin America and the US.',
        'home.viewAll': 'View all',
        'home.viewAllProjects': 'View all projects',
        'home.viewAllExperiences': 'View all experiences',
        'pillar.1.title': 'Native Android at scale',
        'pillar.1.text': 'Jetpack Compose, Material 3 and Coroutines powering fintech apps with millions of daily users.',
        'pillar.2.title': 'Architecture that lasts',
        'pillar.2.text': 'Clean Architecture, MVI and multi-module Gradle builds that let teams move fast without breaking things.',
        'pillar.3.title': 'Quality built in',
        'pillar.3.text': 'Unit, UI and screenshot tests, Baseline Profiles and CI pipelines that keep releases boring.',
        'phone.greeting': 'Good to see you',
        'phone.title': 'Portfolio',
        'phone.role': 'Senior Android Engineer',
        'phone.years': '13+ yrs',
        'phone.yearsSub': 'shipping native Android apps',
        'phone.recent': 'Recent roles',
        'phone.now': 'Now',
        'phone.hire': 'Hire me',
        'phone.tab.home': 'Home',
        'phone.tab.projects': 'Projects',
        'phone.tab.work': 'Work',
        'phone.tab.skills': 'Skills',
        'projects.title': 'Projects',
        'projects.description': 'Android apps and technical assessments built end to end, from modular architecture and offline-first data to tested Compose UIs.',
        'projects.seo': 'Android projects by Deymer Villa: technical assessments and apps built with Kotlin, Jetpack Compose and Clean Architecture.',
        'projects.view': 'View project',
        'projects.code': 'Code',
        'projects.all': 'All projects',
        'projects.viewCode': 'View code on GitHub',
        'projects.demo': 'Live demo',
        'projects.more': 'More projects',
        'stack.title': 'Tech stack',
        'stack.showMore': 'Show {n} more',
        'experiences.title': 'Experience',
        'experiences.description': 'Thirteen years across fintech, e-commerce, logistics and enterprise teams, from early native Android to Compose, KMP and on-device AI.',
        'experiences.all': 'All experience',
        'experiences.current': 'Current role',
        'experiences.keepReading': 'Keep reading',
        'experiences.share': 'Share',
        'experiences.copyLink': 'Copy link',
        'tags.title': 'All tags',
        'tags.description': 'Every technology and practice across my experience and projects.',
        'tags.back': 'Skills',
        'tags.entries': '{n} entries across my work experience and projects.',
        'tags.entry': '1 entry across my work experience and projects.',
        'tags.work': 'Work experience',
        'tags.projects': 'Projects',
        'tags.seo': 'Work experiences and projects where Deymer Villa used {tag}.',
        'tags.pageTitle': 'Entries tagged {tag}',
        'pagination.page': 'Page {n} of {total}',
        'pagination.goto': 'Go to page {n} of {total}',
        'footer.cta': "Let's build your next Android app.",
        'footer.sub': 'Open to senior Android and mobile engineering roles.',
        'footer.button': 'Get in touch',
        'education.title': 'Education',
        'education.description': 'A Systems Engineering degree focused on software development, plus workshops and congresses on mobile technologies.',
        'education.seo': 'Academic background of Deymer Villa: Systems Engineering at Universidad de la Costa CUC and complementary studies in mobile technologies.',
        'education.formal': 'Formal Education',
        'education.complementary': 'Complementary Studies & Events',
        'skills.title': 'Skills',
        'skills.seo': 'Technical and soft skills of Deymer Villa, Android developer: Kotlin, Jetpack Compose, Clean Architecture, testing, CI/CD and teamwork.',
        'skills.intro': '{years}+ years building mobile and web products, since {since}, across {roles} roles. The figure next to each skill is how long I have used it professionally.',
        'skills.core': 'Core stack',
        'skills.areas': 'Skill areas',
        'skills.legend.seasoned': '3+ years of professional use',
        'skills.legend.working': 'Working knowledge',
        'skills.legend.links': 'Every skill links to the roles and projects behind it.',
        'skills.soft': 'Soft Skills',
        'skills.softSub': 'How I work with the people around the code.',
        'skills.projects': 'Projects',
        'unit.yr': 'yr',
        'unit.yrs': 'yrs',
        'unit.mos': 'mos',
        'unit.role': 'role',
        'unit.roles': 'roles',
        'unit.project': 'project',
        'unit.projects': 'projects',
        'profile.close': 'Close profile',
        'profile.copy': 'Copy email',
        'profile.copied': 'Email copied',
        'profile.about': 'About me',
        'profile.gmail': 'Open in Gmail',
        'profile.mailApp': 'Mail app',
        'profile.call': 'Call',
        'profile.social': 'Social profiles',
        'screens.label': 'App screens'
    },
    es: {
        'nav.home': 'Inicio',
        'nav.projects': 'Proyectos',
        'nav.experiences': 'Experiencia',
        'nav.education': 'Educación',
        'nav.skills': 'Habilidades',
        'nav.about': 'Sobre mí',
        'nav.contact': 'Contacto',
        'nav.terms': 'Términos',
        'nav.open': 'Abrir menú',
        'nav.close': 'Cerrar menú',
        'nav.theme': 'Cambiar modo oscuro',
        'nav.language': 'Cambiar idioma',
        'nav.profile': 'Ver el perfil de Deymer Villa',
        'home.how': 'Cómo construyo',
        'home.featuredProjects': 'Proyectos destacados',
        'home.featuredProjectsSub': 'Pruebas técnicas y apps construidas de principio a fin.',
        'home.recentExperience': 'Experiencia reciente',
        'home.recentExperienceSub': 'Equipos de fintech y producto en Latinoamérica y Estados Unidos.',
        'home.viewAll': 'Ver todo',
        'home.viewAllProjects': 'Ver todos los proyectos',
        'home.viewAllExperiences': 'Ver toda la experiencia',
        'pillar.1.title': 'Android nativo a escala',
        'pillar.1.text': 'Jetpack Compose, Material 3 y Coroutines impulsando apps fintech con millones de usuarios diarios.',
        'pillar.2.title': 'Arquitectura que perdura',
        'pillar.2.text': 'Clean Architecture, MVI y proyectos Gradle multimódulo que permiten a los equipos avanzar rápido sin romper nada.',
        'pillar.3.title': 'Calidad desde el diseño',
        'pillar.3.text': 'Pruebas unitarias, de UI y de screenshots, Baseline Profiles y pipelines de CI para lanzamientos sin sorpresas.',
        'phone.greeting': 'Qué bueno verte',
        'phone.title': 'Portafolio',
        'phone.role': 'Ingeniero Android Senior',
        'phone.years': '13+ años',
        'phone.yearsSub': 'creando apps Android nativas',
        'phone.recent': 'Roles recientes',
        'phone.now': 'Hoy',
        'phone.hire': 'Contrátame',
        'phone.tab.home': 'Inicio',
        'phone.tab.projects': 'Proyectos',
        'phone.tab.work': 'Trabajo',
        'phone.tab.skills': 'Skills',
        'projects.title': 'Proyectos',
        'projects.description': 'Apps Android y pruebas técnicas construidas de principio a fin, desde arquitectura modular y datos offline-first hasta interfaces Compose con pruebas.',
        'projects.seo': 'Proyectos Android de Deymer Villa: pruebas técnicas y apps construidas con Kotlin, Jetpack Compose y Clean Architecture.',
        'projects.view': 'Ver proyecto',
        'projects.code': 'Código',
        'projects.all': 'Todos los proyectos',
        'projects.viewCode': 'Ver código en GitHub',
        'projects.demo': 'Demo en vivo',
        'projects.more': 'Más proyectos',
        'stack.title': 'Stack tecnológico',
        'stack.showMore': 'Ver {n} más',
        'experiences.title': 'Experiencia',
        'experiences.description': 'Trece años en equipos de fintech, e-commerce, logística y empresas, desde el Android nativo temprano hasta Compose, KMP e IA en el dispositivo.',
        'experiences.all': 'Toda la experiencia',
        'experiences.current': 'Rol actual',
        'experiences.keepReading': 'Sigue leyendo',
        'experiences.share': 'Compartir',
        'experiences.copyLink': 'Copiar enlace',
        'tags.title': 'Todas las etiquetas',
        'tags.description': 'Cada tecnología y práctica presente en mi experiencia y mis proyectos.',
        'tags.back': 'Habilidades',
        'tags.entries': '{n} entradas entre mi experiencia laboral y mis proyectos.',
        'tags.entry': '1 entrada entre mi experiencia laboral y mis proyectos.',
        'tags.work': 'Experiencia laboral',
        'tags.projects': 'Proyectos',
        'tags.seo': 'Experiencias y proyectos donde Deymer Villa usó {tag}.',
        'tags.pageTitle': 'Entradas con {tag}',
        'pagination.page': 'Página {n} de {total}',
        'pagination.goto': 'Ir a la página {n} de {total}',
        'footer.cta': 'Construyamos tu próxima app Android.',
        'footer.sub': 'Abierto a roles senior de Android e ingeniería móvil.',
        'footer.button': 'Contáctame',
        'education.title': 'Educación',
        'education.description': 'Ingeniería de Sistemas con énfasis en desarrollo de software, más talleres y congresos sobre tecnologías móviles.',
        'education.seo': 'Formación académica de Deymer Villa: Ingeniería de Sistemas en la Universidad de la Costa CUC y estudios complementarios en tecnologías móviles.',
        'education.formal': 'Educación formal',
        'education.complementary': 'Estudios complementarios y eventos',
        'skills.title': 'Habilidades',
        'skills.seo': 'Habilidades técnicas y blandas de Deymer Villa, desarrollador Android: Kotlin, Jetpack Compose, Clean Architecture, pruebas, CI/CD y trabajo en equipo.',
        'skills.intro': 'Más de {years} años creando productos móviles y web, desde {since}, en {roles} roles. El dato junto a cada habilidad indica cuánto tiempo la he usado profesionalmente.',
        'skills.core': 'Stack principal',
        'skills.areas': 'Áreas de habilidad',
        'skills.legend.seasoned': '3+ años de uso profesional',
        'skills.legend.working': 'Conocimiento práctico',
        'skills.legend.links': 'Cada habilidad enlaza a los roles y proyectos que la respaldan.',
        'skills.soft': 'Habilidades blandas',
        'skills.softSub': 'Cómo trabajo con las personas alrededor del código.',
        'skills.projects': 'Proyectos',
        'unit.yr': 'año',
        'unit.yrs': 'años',
        'unit.mos': 'meses',
        'unit.role': 'rol',
        'unit.roles': 'roles',
        'unit.project': 'proyecto',
        'unit.projects': 'proyectos',
        'profile.close': 'Cerrar perfil',
        'profile.copy': 'Copiar email',
        'profile.copied': 'Email copiado',
        'profile.about': 'Sobre mí',
        'profile.gmail': 'Abrir en Gmail',
        'profile.mailApp': 'App de correo',
        'profile.call': 'Llamar',
        'profile.social': 'Redes sociales',
        'screens.label': 'Pantallas de la app'
    }
} as const;

export type UiKey = keyof (typeof ui)['en'];

export function useTranslations(lang: Lang) {
    return (key: UiKey, vars: Record<string, string | number> = {}) => {
        let text: string = ui[lang][key] ?? ui.en[key];
        for (const [name, value] of Object.entries(vars)) {
            text = text.replaceAll(`{${name}}`, String(value));
        }
        return text;
    };
}

export const navKeyByHref: Record<string, UiKey> = {
    '/': 'nav.home',
    '/projects': 'nav.projects',
    '/experiences': 'nav.experiences',
    '/education': 'nav.education',
    '/skills': 'nav.skills',
    '/about': 'nav.about',
    '/contact': 'nav.contact',
    '/terms': 'nav.terms'
};
