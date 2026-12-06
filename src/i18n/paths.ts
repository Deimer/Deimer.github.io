import type { PaginateFunction } from 'astro';
import siteConfig from '../data/site-config';
import { getAllEntryTags, getEntriesByTag, getTaggedEntries, sortItemsByDateDesc } from '../utils/data-utils';
import { getLocalizedExperiences, getLocalizedPages, getLocalizedProjects } from './content';
import type { Lang } from './index';

export async function experienceListPaths(paginate: PaginateFunction, lang: Lang) {
    const experiences = (await getLocalizedExperiences(lang)).sort(sortItemsByDateDesc);
    return paginate(experiences, { pageSize: siteConfig.experiencesPerPage || 4 });
}

export async function experienceDetailPaths(lang: Lang) {
    const experiences = (await getLocalizedExperiences(lang)).sort(sortItemsByDateDesc);
    return experiences.map((experience, index) => ({
        params: { id: experience.id },
        props: {
            experience,
            prevExperience: index + 1 !== experiences.length ? experiences[index + 1] : null,
            nextExperience: index !== 0 ? experiences[index - 1] : null
        }
    }));
}

export async function projectListPaths(paginate: PaginateFunction, lang: Lang) {
    const projects = (await getLocalizedProjects(lang)).sort(sortItemsByDateDesc);
    return paginate(projects, { pageSize: siteConfig.projectsPerPage || 6 });
}

export async function projectDetailPaths(lang: Lang) {
    const projects = (await getLocalizedProjects(lang)).sort(sortItemsByDateDesc);
    return projects.map((project, index) => ({
        params: { id: project.id },
        props: {
            project,
            prevProject: index + 1 !== projects.length ? projects[index + 1] : null,
            nextProject: index !== 0 ? projects[index - 1] : null
        }
    }));
}

export async function tagPaths(paginate: PaginateFunction, lang: Lang) {
    const entries = getTaggedEntries(await getLocalizedExperiences(lang), await getLocalizedProjects(lang));
    return getAllEntryTags(entries).flatMap((tag) =>
        paginate(getEntriesByTag(entries, tag.id), {
            params: { id: tag.id },
            props: { tagName: tag.name },
            pageSize: (siteConfig.experiencesPerPage || 4) * 2
        })
    );
}

export async function pagePaths(lang: Lang) {
    const pages = await getLocalizedPages(lang);
    return pages.map((page) => ({ params: { id: page.id }, props: { page } }));
}
