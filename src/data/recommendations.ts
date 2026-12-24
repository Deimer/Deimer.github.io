export type Recommendation = {
    name: string;
    role: string;
    roleEs?: string;
    relationship?: string;
    relationshipEs?: string;
    quote: string;
    quoteEs?: string;
    linkedin?: string;
};

export const recommendations: Recommendation[] = [];
