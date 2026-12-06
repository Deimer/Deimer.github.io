export type SkillItem = string | { name: string; match: string[] };

export type SkillGroup = {
    title: string;
    items: SkillItem[];
};

export type SkillSection = {
    id: string;
    title: string;
    description: string;
    groups: SkillGroup[];
};

export type SoftSkill = {
    name: string;
    description: string;
};

export const technicalSections: SkillSection[] = [
    {
        id: 'android',
        title: 'Android Engineering',
        description: 'Building native Android apps with modern, declarative UI and the Jetpack ecosystem.',
        groups: [
            {
                title: 'Modern UI',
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
                items: [
                    'Navigation 3',
                    { name: 'Type-safe Navigation Compose', match: ['Navigation Compose', 'Navigation Component'] },
                    'Deep Links',
                    { name: 'Multi-module Navigation', match: ['Explicit Intents', 'Interface Contracts'] }
                ]
            },
            {
                title: 'Concurrency & State',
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
        description: 'Structuring apps so they scale with the team: clear layers, modules and automated tests.',
        groups: [
            {
                title: 'Architecture & Patterns',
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
                items: ['Hilt', { name: 'Dagger', match: ['Dagger 2'] }, 'Koin']
            },
            {
                title: 'Testing',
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
        description: 'Moving data reliably between devices and services, online or offline.',
        groups: [
            {
                title: 'Networking & Serialization',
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
        description: 'Newer ground: on-device intelligence, secure fintech flows and shared Kotlin code.',
        groups: [
            {
                title: 'AI on Android',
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
                items: ['Kotlin Multiplatform (KMP)', 'Compose Multiplatform', 'Shared ViewModel, Room & DataStore']
            }
        ]
    },
    {
        id: 'delivery',
        title: 'Delivery & Ways of Working',
        description: 'Shipping safely and often, and working well with the people around the code.',
        groups: [
            {
                title: 'CI/CD & Delivery',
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
                items: ['Agile / Scrum', 'Code Reviews', 'Trunk-based Development', 'Technical Documentation', 'Pair Programming']
            }
        ]
    },
    {
        id: 'languages',
        title: 'Languages & Cross-Platform',
        description: 'The languages behind more than a decade of mobile and web work.',
        groups: [
            {
                title: 'Languages',
                items: [{ name: 'Kotlin (K2)', match: ['Kotlin'] }, 'Java', 'Dart', 'JavaScript', 'PHP', 'C#', 'Visual Basic', { name: 'XML', match: ['XML Layouts'] }]
            },
            {
                title: 'Cross-Platform & Web',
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
        description: 'Works closely with designers, backend engineers, product and QA to ship features end to end.'
    },
    {
        name: 'Responsibility & Professionalism',
        description: 'Reliable, punctual and committed to delivering what was agreed, with high quality standards.'
    },
    {
        name: 'Fast Learning',
        description: 'Picks up new tools, patterns and domains quickly, from fintech to e-commerce and enterprise apps.'
    },
    {
        name: 'Clear Communication',
        description: 'Good verbal fluency to explain technical decisions, review code and align with stakeholders.'
    },
    {
        name: 'Organization',
        description: 'Structures work into clear, manageable steps and keeps codebases and tasks tidy.'
    },
    {
        name: 'Creativity',
        description: 'Looks for simple, well-designed solutions to complex technical and product problems.'
    },
    {
        name: 'Motivation & Dedication',
        description: 'Passionate about mobile development and new technologies, always looking to improve.'
    }
];
