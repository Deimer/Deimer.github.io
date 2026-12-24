import avatar from '../assets/images/avatar.png';
import ogImage from '../assets/images/og/home.png';
import type { SiteConfig } from '../types';

const siteConfig: SiteConfig = {
    website: 'https://deimer.github.io',
    avatar: {
        src: avatar,
        alt: 'Deymer Villa Pedraza'
    },
    title: 'Deymer Villa',
    subtitle: 'Android & Mobile Software Engineer 👨‍💻',
    description: 'Personal portfolio and tech blog focused on Android development, Kotlin, mobile architecture, and cross-platform solutions.',
    image: {
        src: ogImage,
        alt: 'Deymer Villa, Senior Android Engineer, portfolio preview with Android app screens'
    },
    headerNavLinks: [
        {
            text: 'Home',
            href: '/'
        },
        {
            text: 'Projects',
            href: '/projects'
        },
        {
            text: 'Experiences',
            href: '/experiences'
        },
        {
            text: 'Education',
            href: '/education'
        },
        {
            text: 'Skills',
            href: '/skills'
        },
        {
            text: 'Blog',
            href: '/blog'
        }
    ],
    footerNavLinks: [
        {
            text: 'About',
            href: '/about'
        },
        {
            text: 'Contact',
            href: '/contact'
        },
        {
            text: 'Terms',
            href: '/terms'
        }
    ],
    socialLinks: [
        {
            text: 'GitHub',
            href: 'https://github.com/deimer'
        },
        {
            text: 'LinkedIn',
            href: 'https://www.linkedin.com/in/deimer/'
        },
        {
            text: 'Instagram',
            href: 'https://www.instagram.com/deimer.llosehp/'
        }
    ],
    hero: {
        title: 'Deymer Villa',
        subtitle: 'Senior Android Engineer building fintech apps used by millions, with Kotlin, Jetpack Compose and Clean Architecture.',
        status: 'Currently building Yape at Arkano Software',
        facts: [
            { value: '13+ years', label: 'building mobile apps since 2013' },
            { value: '15M+ users', label: "served through Yape's fintech app" },
            { value: '14 teams', label: 'from startups to fintech unicorns' }
        ],
        text: 'Systems Engineer focused on native Android: modular architectures, reactive state with Coroutines and Flow, automated testing and on-device AI. I also ship cross-platform work with Kotlin Multiplatform and Flutter.',
        actions: [
            {
                text: 'Get in touch',
                href: '/contact'
            },
            {
                text: 'View projects',
                href: '/projects'
            },
            {
                text: 'Download CV',
                href: '/cv/Deymer-Villa-CV-EN.pdf'
            },
            {
                text: 'GitHub',
                href: 'https://github.com/deimer'
            }
        ]
    },
    subscribe: {
        enabled: false,
        title: 'Subscribe to Deymer Newsletter',
        text: 'Articles and insights on Android development, Kotlin, and mobile architecture delivered straight to your inbox.',
        form: {
            action: '#'
        }
    },
    experiencesPerPage: 8,
    projectsPerPage: 8
};

export default siteConfig;
