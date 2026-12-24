import siteConfig from './site-config';
import type { Lang } from '../i18n';
import type { Hero } from '../types';

const heroEs: Hero = {
    ...siteConfig.hero,
    title: 'Deymer Villa',
    subtitle: 'Ingeniero Android Senior creando apps fintech usadas por millones, con Kotlin, Jetpack Compose y Clean Architecture.',
    status: 'Actualmente construyendo Yape en Arkano Software',
    facts: [
        { value: '13+ años', label: 'creando apps móviles desde 2013' },
        { value: '15M+ usuarios', label: 'atendidos a través de la app fintech de Yape' },
        { value: '14 equipos', label: 'desde startups hasta unicornios fintech' }
    ],
    text: 'Ingeniero de Sistemas enfocado en Android nativo: arquitecturas modulares, estado reactivo con Coroutines y Flow, pruebas automatizadas e IA en el dispositivo. También desarrollo multiplataforma con Kotlin Multiplatform y Flutter.',
    actions: [
        { text: 'Contáctame', href: '/es/contact' },
        { text: 'Ver proyectos', href: '/es/projects' },
        { text: 'Descargar CV', href: '/cv/Deymer-Villa-CV-ES.pdf' },
        { text: 'GitHub', href: 'https://github.com/deimer' }
    ]
};

export function getHero(lang: Lang): Hero {
    return lang === 'es' ? heroEs : (siteConfig.hero as Hero);
}

export const siteDescription = {
    en: siteConfig.description,
    es: 'Portafolio de Deymer Villa, Ingeniero Android Senior: desarrollo Android con Kotlin, Jetpack Compose, arquitectura móvil y soluciones multiplataforma.'
};
