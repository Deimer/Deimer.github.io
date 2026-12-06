import { type CollectionEntry } from 'astro:content';
import { slugify } from './common-utils';

function parseStartDate(dateVal: Date | string | undefined): Date {
    if (!dateVal) return new Date();
    if (dateVal instanceof Date) return dateVal;
    const startDatePart = dateVal.split('-')[0].trim();
    const parsed = new Date(startDatePart);
    return isNaN(parsed.getTime()) ? new Date() : parsed;
}

type Dated = { data: { publishDate: Date | string } };

export function sortItemsByDateDesc(itemA: Dated, itemB: Dated) {
    const dateA = parseStartDate(itemA.data.publishDate);
    const dateB = parseStartDate(itemB.data.publishDate);
    return dateB.getTime() - dateA.getTime();
}

export function getAllTags(experiences: CollectionEntry<'experiences'>[]) {
    const tags: string[] = [...new Set(experiences.flatMap((exp) => exp.data.tags || []).filter(Boolean))];
    return tags
        .map((tag) => {
            return {
                name: tag,
                id: slugify(tag)
            };
        })
        .filter((obj, pos, arr) => {
            return arr.map((mapObj) => mapObj.id).indexOf(obj.id) === pos;
        });
}

export function getExperiencesByTag(experiences: CollectionEntry<'experiences'>[], tagId: string) {
    const filteredExperiences: CollectionEntry<'experiences'>[] = experiences.filter((exp) =>
        (exp.data.tags || []).map((tag) => slugify(tag)).includes(tagId)
    );
    return filteredExperiences;
}

export type TaggedEntry =
    | { kind: 'experience'; id: string; entry: CollectionEntry<'experiences'> }
    | { kind: 'project'; id: string; entry: CollectionEntry<'projects'> };

const entryTags = (item: TaggedEntry) => (item.kind === 'experience' ? item.entry.data.tags : item.entry.data.stack) || [];

export function getTaggedEntries(experiences: CollectionEntry<'experiences'>[], projects: CollectionEntry<'projects'>[]): TaggedEntry[] {
    return [
        ...[...experiences].sort(sortItemsByDateDesc).map((entry) => ({ kind: 'experience' as const, id: `experience-${entry.id}`, entry })),
        ...[...projects].sort(sortItemsByDateDesc).map((entry) => ({ kind: 'project' as const, id: `project-${entry.id}`, entry }))
    ];
}

export function getAllEntryTags(entries: TaggedEntry[]) {
    const seen = new Set<string>();
    return entries
        .flatMap(entryTags)
        .filter(Boolean)
        .map((tag) => ({ name: tag, id: slugify(tag) }))
        .filter((tag) => {
            if (seen.has(tag.id)) {
                return false;
            }
            seen.add(tag.id);
            return true;
        });
}

export function getEntriesByTag(entries: TaggedEntry[], tagId: string) {
    return entries.filter((item) => entryTags(item).map((tag) => slugify(tag)).includes(tagId));
}
