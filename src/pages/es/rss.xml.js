import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import siteConfig from '../../data/site-config.ts';

export async function GET(context) {
    const posts = (await getCollection('blogEs')).sort((a, b) => b.data.publishDate.getTime() - a.data.publishDate.getTime());
    return rss({
        title: `${siteConfig.title} - Blog`,
        description: 'Artículos técnicos sobre Android, Kotlin, Jetpack Compose y arquitectura móvil.',
        site: context.site,
        items: posts.map((post) => ({
            title: post.data.title,
            description: post.data.description,
            link: post.data.externalUrl ?? `/es/blog/${post.id}/`,
            pubDate: post.data.publishDate,
            categories: post.data.tags
        }))
    });
}
