import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from './index';

type BodyEntry = CollectionEntry<'experiences' | 'projects' | 'pages' | 'experiencesEs' | 'projectsEs' | 'pagesEs'>;

export type LocalizedExperience = CollectionEntry<'experiences'> & { bodyEntry: BodyEntry; period: string };
export type LocalizedProject = CollectionEntry<'projects'> & { bodyEntry: BodyEntry };
export type LocalizedPage = CollectionEntry<'pages'> & { bodyEntry: BodyEntry };

function mergeSeo<T extends { seo?: { title?: string; description?: string } }>(base: T, translated?: { title?: string; description?: string }) {
    if (translated === undefined || base.seo === undefined) {
        return base.seo;
    }
    return { ...base.seo, ...Object.fromEntries(Object.entries(translated).filter(([, value]) => value !== undefined)) };
}

export async function getLocalizedExperiences(lang: Lang): Promise<LocalizedExperience[]> {
    const base = await getCollection('experiences');
    const translations = lang === 'es' ? new Map((await getCollection('experiencesEs')).map((entry) => [entry.id, entry])) : new Map();
    return base.map((entry) => {
        const tr = translations.get(entry.id) as CollectionEntry<'experiencesEs'> | undefined;
        if (tr === undefined) {
            return { ...entry, bodyEntry: entry, period: entry.data.publishDate };
        }
        return {
            ...entry,
            data: {
                ...entry.data,
                title: tr.data.title,
                excerpt: tr.data.excerpt ?? entry.data.excerpt,
                seo: mergeSeo(entry.data, tr.data.seo)
            },
            bodyEntry: tr,
            period: tr.data.period ?? entry.data.publishDate
        };
    });
}

export async function getLocalizedProjects(lang: Lang): Promise<LocalizedProject[]> {
    const base = await getCollection('projects');
    const translations = lang === 'es' ? new Map((await getCollection('projectsEs')).map((entry) => [entry.id, entry])) : new Map();
    return base.map((entry) => {
        const tr = translations.get(entry.id) as CollectionEntry<'projectsEs'> | undefined;
        if (tr === undefined) {
            return { ...entry, bodyEntry: entry };
        }
        return {
            ...entry,
            data: {
                ...entry.data,
                title: tr.data.title,
                description: tr.data.description ?? entry.data.description,
                seo: mergeSeo(entry.data, tr.data.seo)
            },
            bodyEntry: tr
        };
    });
}

export async function getLocalizedPages(lang: Lang): Promise<LocalizedPage[]> {
    const base = await getCollection('pages');
    const translations = lang === 'es' ? new Map((await getCollection('pagesEs')).map((entry) => [entry.id, entry])) : new Map();
    return base.map((entry) => {
        const tr = translations.get(entry.id) as CollectionEntry<'pagesEs'> | undefined;
        if (tr === undefined) {
            return { ...entry, bodyEntry: entry };
        }
        return { ...entry, data: { ...entry.data, title: tr.data.title, seo: tr.data.seo ?? entry.data.seo }, bodyEntry: tr };
    });
}
