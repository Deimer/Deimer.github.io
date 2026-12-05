export type SkillGroup = {
    title: string;
    items: string[];
};

export type SoftSkill = {
    name: string;
    description: string;
};

export const technicalSkills: SkillGroup[] = [
    {
        title: 'Languages',
        items: ['Kotlin (K2)', 'Java', 'Dart', 'JavaScript', 'PHP', 'C#', 'Visual Basic', 'XML']
    },
    {
        title: 'Modern Android UI',
        items: [
            'Jetpack Compose',
            'Material 3 Expressive',
            'Adaptive Layouts & Window Size Classes',
            'Edge-to-Edge & Predictive Back',
            'Compose Animations & Shared Elements',
            'Design Systems',
            'Glance Widgets',
            'XML Views'
        ]
    },
    {
        title: 'Navigation',
        items: ['Navigation 3', 'Type-safe Navigation Compose', 'Deep Links', 'Multi-module Navigation']
    },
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
            'MVP / MVC'
        ]
    },
    {
        title: 'Modularization & Build',
        items: [
            'Multi-module Gradle Projects',
            'Feature & Core Modules',
            'Gradle Kotlin DSL',
            'Version Catalogs',
            'Convention Plugins',
            'KSP',
            'R8'
        ]
    },
    {
        title: 'Concurrency & State',
        items: [
            'Kotlin Coroutines',
            'Structured Concurrency',
            'Flow / StateFlow / SharedFlow',
            'Lifecycle-aware Collection',
            'RxJava / RxAndroid'
        ]
    },
    {
        title: 'Dependency Injection',
        items: ['Hilt', 'Dagger', 'Koin']
    },
    {
        title: 'Networking & Serialization',
        items: ['REST APIs', 'Retrofit', 'OkHttp', 'Ktor Client', 'kotlinx.serialization', 'Gson', 'Protobuf', 'Paging 3']
    },
    {
        title: 'Persistence & Background Work',
        items: ['Room', 'DataStore', 'Encrypted Storage', 'Realm', 'WorkManager', 'Background Sync']
    },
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
        title: 'Kotlin Multiplatform',
        items: ['Kotlin Multiplatform (KMP)', 'Compose Multiplatform', 'Shared ViewModel, Room & DataStore']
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
    },
    {
        title: 'Security',
        items: [
            'Credential Manager & Passkeys',
            'Biometric Authentication',
            'Android Keystore',
            'Play Integrity API',
            'Secrets Management',
            'Secure Fintech Flows'
        ]
    },
    {
        title: 'Testing',
        items: [
            'JUnit',
            'MockK',
            'Mockito',
            'Turbine',
            'Coroutines Test',
            'Robolectric',
            'Compose UI Testing',
            'Espresso',
            'Screenshot Testing',
            'TDD'
        ]
    },
    {
        title: 'Firebase & Cloud',
        items: [
            'Firebase Analytics',
            'Crashlytics',
            'Remote Config',
            'Cloud Messaging',
            'Firebase Auth',
            'Cloud Firestore',
            'Realtime Database',
            'AWS'
        ]
    },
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
            'Android App Bundles',
            'Staged Rollouts & Feature Flags'
        ]
    },
    {
        title: 'Device & Platform Integrations',
        items: ['GPS / Location', 'Bluetooth', 'Camera & Face Recognition', 'Gesture Recognition']
    },
    {
        title: 'Methodologies',
        items: ['Agile / Scrum', 'Code Reviews', 'Trunk-based Development', 'Technical Documentation', 'Pair Programming']
    },
    {
        title: 'Cross-Platform & Web',
        items: ['Flutter', 'Xamarin', 'Laravel', 'Bootstrap', 'jQuery']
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
