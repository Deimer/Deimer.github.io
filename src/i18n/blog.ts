import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from './index';

export type BlogPost = CollectionEntry<'blog'> | CollectionEntry<'blogEs'>;

export async function getPosts(lang: Lang): Promise<BlogPost[]> {
    const posts: BlogPost[] = lang === 'es' ? await getCollection('blogEs') : await getCollection('blog');
    return posts.sort((a, b) => b.data.publishDate.getTime() - a.data.publishDate.getTime());
}

export function readingMinutes(body: string | undefined) {
    const words = (body ?? '').replace(/```[\s\S]*?```/g, ' ').split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.round(words / 200));
}

export function postMinutes(post: BlogPost) {
    return post.data.readingTime ?? readingMinutes(post.body);
}

export async function blogDetailPaths(lang: Lang) {
    const posts = (await getPosts(lang)).filter((post) => post.data.externalUrl === undefined);
    return posts.map((post, index) => ({
        params: { id: post.id },
        props: {
            post,
            newer: index > 0 ? posts[index - 1] : null,
            older: index + 1 < posts.length ? posts[index + 1] : null
        }
    }));
}
