export type SkillItem = string | { name: string; match: string[] };

export type SkillGroup = {
    title: string;
    titleEs?: string;
    items: SkillItem[];
};

export type SkillSection = {
    id: string;
    title: string;
    titleEs?: string;
    description: string;
    descriptionEs?: string;
    groups: SkillGroup[];
};

export type SoftSkill = {
    name: string;
    nameEs?: string;
    description: string;
    descriptionEs?: string;
};

export const technicalSections: SkillSection[] = [
    {
        id: 'android',
        title: 'Android Engineering',
        titleEs: 'Ingeniería Android',
        description: 'Building native Android apps with modern, declarative UI and the Jetpack ecosystem.',
        descriptionEs: 'Apps Android nativas con UI declarativa moderna y el ecosistema Jetpack.',
        groups: [
            {
                title: 'Modern UI',
                titleEs: 'UI moderna',
                items: [
                    'Jetpack Compose',
                    'Material 3 Expressive',
                    'Adaptive Layouts & Window Size Classes',
                    'Edge-to-Edge & Predictive Back',
                    'Compose Animations & Shared Elements',
                    'Design Systems',
                    'Glance Widgets',
                    'Accessibility',
                    { name: 'XML Views', match: ['XML Layouts'] }
                ]
            },
            {
                title: 'Navigation',
                titleEs: 'Navegación',
                items: [
                    'Navigation 3',
                    { name: 'Type-safe Navigation Compose', match: ['Navigation Compose', 'Navigation Component'] },
                    'Deep Links',
                    { name: 'Multi-module Navigation', match: ['Explicit Intents', 'Interface Contracts'] }
                ]
            },
            {
                title: 'Concurrency & State',
                titleEs: 'Concurrencia y estado',
                items: [
                    { name: 'Kotlin Coroutines', match: ['Coroutines', 'Kotlin Coroutines'] },
                    'Structured Concurrency',
                    { name: 'Flow / StateFlow / SharedFlow', match: ['Flow', 'StateFlow'] },
                    'Lifecycle-aware Collection',
                    { name: 'RxJava / RxAndroid', match: ['RxJava', 'RxAndroid'] }
                ]
            },
            {
                title: 'Device & Platform',
                titleEs: 'Dispositivo y plataforma',
                items: [
                    { name: 'Android SDK & AndroidX', match: ['Android SDK', 'AndroidX'] },
                    { name: 'Android POS & Thermal Printing', match: ['Android POS', 'Thermal Printing'] },
                    { name: 'GPS / Location', match: ['GPS Location API', 'Google Maps SDK'] },
                    { name: 'Bluetooth', match: ['Bluetooth API'] },
                    { name: 'Camera & Face Recognition', match: ['Biometrics'] },
                    'Gesture Recognition'
                ]
            }
        ]
    },
    {
        id: 'architecture',
        title: 'Architecture & Code Quality',
        titleEs: 'Arquitectura y calidad de código',
        description: 'Structuring apps so they scale with the team: clear layers, modules and automated tests.',
        descriptionEs: 'Apps estructuradas para crecer con el equipo: capas claras, módulos y pruebas automatizadas.',
        groups: [
            {
                title: 'Architecture & Patterns',
                titleEs: 'Arquitectura y patrones',
                items: [
                    'Clean Architecture',
                    'MVI',
                    'MVVM',
                    'Unidirectional Data Flow',
                    'Offline-First',
                    'Single Source of Truth',
                    'SOLID',
                    'Repository Pattern',
                    { name: 'MVP / MVC', match: ['MVP', 'MVC'] }
                ]
            },
            {
                title: 'Modularization & Build',
                titleEs: 'Modularización y build',
                items: [
                    { name: 'Multi-module Gradle Projects', match: ['Multi-module', 'Modularization'] },
                    'Feature & Core Modules',
                    'Gradle Kotlin DSL',
                    'Version Catalogs',
                    'Convention Plugins',
                    'KSP',
                    'R8'
                ]
            },
            {
                title: 'Dependency Injection',
                titleEs: 'Inyección de dependencias',
                items: ['Hilt', { name: 'Dagger', match: ['Dagger 2'] }, 'Koin']
            },
            {
                title: 'Testing',
                titleEs: 'Pruebas',
                items: [
                    { name: 'JUnit', match: ['JUnit', 'Unit Testing'] },
                    'MockK',
                    'Mockito',
                    'Turbine',
                    'Coroutines Test',
                    'Robolectric',
                    'Compose UI Testing',
                    { name: 'Espresso & UI Testing', match: ['Espresso', 'UI Testing'] },
                    'Screenshot Testing',
                    'TDD'
                ]
            },
            {
                title: 'Performance & Quality',
                titleEs: 'Rendimiento y calidad',
                items: [
                    'Baseline Profiles',
                    'Macrobenchmark',
                    'Compose Recomposition Optimization',
                    'App Startup Optimization',
                    'Android Vitals',
                    'Detekt & ktlint'
                ]
            }
        ]
    },
    {
        id: 'data',
        title: 'Data, Networking & Cloud',
        titleEs: 'Datos, redes y nube',
        description: 'Moving data reliably between devices and services, online or offline.',
        descriptionEs: 'Datos que viajan de forma confiable entre dispositivos y servicios, con o sin conexión.',
        groups: [
            {
                title: 'Networking & Serialization',
                titleEs: 'Redes y serialización',
                items: [
                    { name: 'REST APIs', match: ['REST APIs', 'Web Services'] },
                    'Retrofit',
                    'OkHttp',
                    'Ktor Client',
                    'kotlinx.serialization',
                    'Gson',
                    'Protobuf',
                    'Paging 3',
                    'Coil'
                ]
            },
            {
                title: 'Persistence & Background Work',
                titleEs: 'Persistencia y trabajo en segundo plano',
                items: [
                    { name: 'Room', match: ['Room', 'Room Database'] },
                    'SQLite',
                    { name: 'DataStore', match: ['Encrypted DataStore'] },
                    { name: 'Realm', match: ['Realm DB'] },
                    'WorkManager',
                    'Background Sync'
                ]
            },
            {
                title: 'Firebase & Cloud',
                titleEs: 'Firebase y nube',
                items: [
                    { name: 'Firebase', match: ['Firebase'] },
                    'Crashlytics',
                    { name: 'Remote Config', match: ['Firebase Remote Config', 'Remote Config'] },
                    'Cloud Messaging',
                    'Firebase Auth',
                    { name: 'Cloud Firestore', match: ['Firestore Database'] },
                    'Realtime Database',
                    'AWS'
                ]
            }
        ]
    },
    {
        id: 'ai-security',
        title: 'AI, Security & Multiplatform',
        titleEs: 'IA, seguridad y multiplataforma',
        description: 'Newer ground: on-device intelligence, secure fintech flows and shared Kotlin code.',
        descriptionEs: 'Terreno más reciente: inteligencia en el dispositivo, flujos fintech seguros y código Kotlin compartido.',
        groups: [
            {
                title: 'AI on Android',
                titleEs: 'IA en Android',
                items: [
                    'Conversational AI Agents',
                    'Agent-driven Dynamic UI',
                    'Gemini Nano',
                    'ML Kit GenAI APIs',
                    'AppFunctions (Android MCP)',
                    'AI-assisted Development'
                ]
            },
            {
                title: 'Security',
                titleEs: 'Seguridad',
                items: [
                    'Credential Manager & Passkeys',
                    { name: 'Biometric Authentication', match: ['Biometrics'] },
                    'Android Keystore',
                    'Play Integrity API',
                    { name: 'Secrets & Encrypted Storage', match: ['Encrypted DataStore', 'Cybersecurity'] },
                    { name: 'Secure Fintech Flows', match: ['Fintech'] }
                ]
            },
            {
                title: 'Kotlin Multiplatform',
                titleEs: 'Kotlin Multiplatform',
                items: ['Kotlin Multiplatform (KMP)', 'Compose Multiplatform', 'Shared ViewModel, Room & DataStore']
            }
        ]
    },
    {
        id: 'delivery',
        title: 'Delivery & Ways of Working',
        titleEs: 'Entrega y formas de trabajo',
        description: 'Shipping safely and often, and working well with the people around the code.',
        descriptionEs: 'Lanzar seguido y con seguridad, y trabajar bien con las personas alrededor del código.',
        groups: [
            {
                title: 'CI/CD & Delivery',
                titleEs: 'CI/CD y entrega',
                items: [
                    'Git',
                    'GitHub',
                    'GitLab',
                    'Bitbucket',
                    'GitHub Actions',
                    'GitLab CI',
                    'Bitrise',
                    { name: 'CI/CD Pipelines', match: ['CI/CD'] },
                    'Android App Bundles',
                    { name: 'Google Play Releases', match: ['Google Play Store'] },
                    'Staged Rollouts & Feature Flags'
                ]
            },
            {
                title: 'Methodologies',
                titleEs: 'Metodologías',
                items: ['Agile / Scrum', 'Code Reviews', 'Trunk-based Development', 'Technical Documentation', 'Pair Programming']
            }
        ]
    },
    {
        id: 'languages',
        title: 'Languages & Cross-Platform',
        titleEs: 'Lenguajes y multiplataforma',
        description: 'The languages behind more than a decade of mobile and web work.',
        descriptionEs: 'Los lenguajes detrás de más de una década de trabajo móvil y web.',
        groups: [
            {
                title: 'Languages',
                titleEs: 'Lenguajes',
                items: [{ name: 'Kotlin (K2)', match: ['Kotlin'] }, 'Java', 'Dart', 'JavaScript', 'PHP', 'C#', 'Visual Basic', { name: 'XML', match: ['XML Layouts'] }]
            },
            {
                title: 'Cross-Platform & Web',
                titleEs: 'Multiplataforma y web',
                items: [
                    'Flutter',
                    'Xamarin',
                    { name: 'PhoneGap', match: ['Phonegap'] },
                    'Laravel',
                    'Node.js',
                    'MySQL',
                    { name: 'HTML & CSS', match: ['HTML/CSS'] },
                    'Bootstrap',
                    'jQuery'
                ]
            }
        ]
    }
];

export const softSkills: SoftSkill[] = [
    {
        name: 'Teamwork & Collaboration',
        nameEs: 'Trabajo en equipo y colaboración',
        descriptionEs: 'Trabajo de cerca con diseño, backend, producto y QA para entregar funcionalidades de principio a fin.',
        description: 'Works closely with designers, backend engineers, product and QA to ship features end to end.'
    },
    {
        name: 'Responsibility & Professionalism',
        nameEs: 'Responsabilidad y profesionalismo',
        descriptionEs: 'Confiable, puntual y comprometido con entregar lo acordado, con altos estándares de calidad.',
        description: 'Reliable, punctual and committed to delivering what was agreed, with high quality standards.'
    },
    {
        name: 'Fast Learning',
        nameEs: 'Aprendizaje rápido',
        descriptionEs: 'Aprendo rápido nuevas herramientas, patrones y dominios, desde fintech hasta e-commerce y apps empresariales.',
        description: 'Picks up new tools, patterns and domains quickly, from fintech to e-commerce and enterprise apps.'
    },
    {
        name: 'Clear Communication',
        nameEs: 'Comunicación clara',
        descriptionEs: 'Buena fluidez verbal para explicar decisiones técnicas, revisar código y alinearme con los interesados.',
        description: 'Good verbal fluency to explain technical decisions, review code and align with stakeholders.'
    },
    {
        name: 'Organization',
        nameEs: 'Organización',
        descriptionEs: 'Divido el trabajo en pasos claros y manejables, y mantengo ordenados el código y las tareas.',
        description: 'Structures work into clear, manageable steps and keeps codebases and tasks tidy.'
    },
    {
        name: 'Creativity',
        nameEs: 'Creatividad',
        descriptionEs: 'Busco soluciones simples y bien diseñadas para problemas técnicos y de producto complejos.',
        description: 'Looks for simple, well-designed solutions to complex technical and product problems.'
    },
    {
        name: 'Motivation & Dedication',
        nameEs: 'Motivación y dedicación',
        descriptionEs: 'Apasionado por el desarrollo móvil y las nuevas tecnologías, siempre buscando mejorar.',
        description: 'Passionate about mobile development and new technologies, always looking to improve.'
    }
];
