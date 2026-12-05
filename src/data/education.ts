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
