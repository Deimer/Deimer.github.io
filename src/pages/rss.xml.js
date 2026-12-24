import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import siteConfig from '../data/site-config.ts';

export async function GET(context) {
    const posts = (await getCollection('blog')).sort((a, b) => b.data.publishDate.getTime() - a.data.publishDate.getTime());
    return rss({
        title: `${siteConfig.title} - Blog`,
        description: 'Technical articles on Android, Kotlin, Jetpack Compose and mobile architecture.',
        site: context.site,
        items: posts.map((post) => ({
            title: post.data.title,
            description: post.data.description,
            link: post.data.externalUrl ?? `/blog/${post.id}/`,
            pubDate: post.data.publishDate,
            categories: post.data.tags
        }))
    });
}
