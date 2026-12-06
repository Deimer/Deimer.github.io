export type EducationItem = {
    title: string;
    institution: string;
    location?: string;
    period: string;
    details?: string[];
};

export const degrees: EducationItem[] = [
    {
        title: 'B.Sc. in Systems Engineering',
        institution: 'Universidad de la Costa CUC',
        location: 'Barranquilla, Colombia',
        period: '2008 – 2013',
        details: [
            'Emphasis on software development.',
            'Thesis: "Mobile Application as an Early Warning System", presented in December 2014 and graded 4.5 / 5.0 (Meritorious).'
        ]
    },
    {
        title: 'Technical Bachelor in Computer Science',
        institution: 'Institución Bachillerato Oficial de Soledad',
        location: 'Soledad, Atlántico, Colombia',
        period: '2002 – 2007'
    }
];

export const complementary: EducationItem[] = [
    {
        title: 'The Challenge of Mobile Technologies',
        institution: 'Universidad del Norte',
        location: 'Barranquilla',
        period: 'Nov 2016 · 8 hours',
        details: ['The current state of app development and where it is heading.']
    },
    {
        title: 'Mobile Technologies Workshop',
        institution: 'Apps.co & Universidad del Norte',
        location: 'Barranquilla',
        period: 'Nov 2015 · 24 hours',
        details: ['Hands-on sessions with experts in native Android development.']
    },
    {
        title: 'Congress of Engineering in Latin America',
        institution: 'Apps.co & Universidad del Norte',
        location: 'Barranquilla',
        period: 'Nov 2013 · 16 hours',
        details: ['Engineering for internationalization and sustainable development in Latin America and the Caribbean.']
    },
    {
        title: 'Technology Congress',
        institution: 'Universidad de la Costa CUC',
        location: 'Barranquilla',
        period: 'Nov 2012 · 16 hours',
        details: ['Information and communication technologies.']
    }
];

export const degreesEs: EducationItem[] = [
    {
        title: 'Ingeniería de Sistemas',
        institution: 'Universidad de la Costa CUC',
        location: 'Barranquilla, Colombia',
        period: '2008 – 2013',
        details: [
            'Énfasis en desarrollo de software.',
            'Tesis: "Aplicación móvil como sistema de alerta temprana", sustentada en diciembre de 2014 con calificación de 4.5 / 5.0 (Meritoria).'
        ]
    },
    {
        title: 'Bachiller Técnico en Informática',
        institution: 'Institución Bachillerato Oficial de Soledad',
        location: 'Soledad, Atlántico, Colombia',
        period: '2002 – 2007'
    }
];

export const complementaryEs: EducationItem[] = [
    {
        title: 'El Reto de las Tecnologías Móviles',
        institution: 'Universidad del Norte',
        location: 'Barranquilla',
        period: 'Nov 2016 · 8 horas',
        details: ['El estado actual del desarrollo de apps y hacia dónde se dirige.']
    },
    {
        title: 'Taller de Tecnologías Móviles',
        institution: 'Apps.co y Universidad del Norte',
        location: 'Barranquilla',
        period: 'Nov 2015 · 24 horas',
        details: ['Sesiones prácticas con expertos en desarrollo Android nativo.']
    },
    {
        title: 'Congreso de Ingeniería en Latinoamérica',
        institution: 'Apps.co y Universidad del Norte',
        location: 'Barranquilla',
        period: 'Nov 2013 · 16 horas',
        details: ['Ingeniería para la internacionalización y el desarrollo sostenible en Latinoamérica y el Caribe.']
    },
    {
        title: 'Congreso de Tecnología',
        institution: 'Universidad de la Costa CUC',
        location: 'Barranquilla',
        period: 'Nov 2012 · 16 horas',
        details: ['Tecnologías de la información y las comunicaciones.']
    }
];
