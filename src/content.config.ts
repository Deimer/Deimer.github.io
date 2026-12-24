import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { defineCollection, type ImageFunction } from 'astro:content';

const imageSchema = (image: ImageFunction) =>
    z.object({
        src: image(),
        alt: z.string().optional()
    });

const seoSchema = (image: ImageFunction) =>
    z.object({
        title: z.string().min(5).max(120).optional(),
        description: z.string().min(15).max(160).optional(),
        image: imageSchema(image).optional(),
        pageType: z.enum(['website', 'article']).optional()
    });

const experiences = defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/experiences' }),
    schema: ({ image }) =>
        z.object({
            title: z.string(),
            excerpt: z.string().optional(),
            publishDate: z.string(),
            updatedDate: z.coerce.date().optional(),
            isFeatured: z.boolean().default(false),
            tags: z.array(z.string()).default([]),
            cover: imageSchema(image).optional(),
            seo: seoSchema(image).optional()
        })
});

const pages = defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/pages' }),
    schema: ({ image }) =>
        z.object({
            title: z.string(),
            seo: seoSchema(image).optional()
        })
});

const projects = defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
    schema: ({ image }) =>
        z.object({
            title: z.string(),
            description: z.string().optional(),
            publishDate: z.coerce.date(),
            stack: z.array(z.string()).default([]),
            coverDark: imageSchema(image).optional(),
            repository: z.url().optional(),
            demo: z.url().optional(),
            cover: imageSchema(image).optional(),
            isFeatured: z.boolean().default(false),
            seo: seoSchema(image).optional()
        })
});

const translatedSeo = z
    .object({
        title: z.string().min(5).max(120).optional(),
        description: z.string().min(15).max(160).optional()
    })
    .optional();

const experiencesEs = defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/es/experiences' }),
    schema: z.object({
        title: z.string(),
        excerpt: z.string().optional(),
        period: z.string().optional(),
        seo: translatedSeo
    })
});

const projectsEs = defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/es/projects' }),
    schema: z.object({
        title: z.string(),
        description: z.string().optional(),
        seo: translatedSeo
    })
});

const pagesEs = defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/es/pages' }),
    schema: ({ image }) =>
        z.object({
            title: z.string(),
            seo: seoSchema(image).optional()
        })
});

const blogSchema = z.object({
    title: z.string(),
    description: z.string().min(15).max(200),
    publishDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    externalUrl: z.url().optional(),
    externalSource: z.string().optional(),
    readingTime: z.number().optional(),
    contentLang: z.enum(['en', 'es']).optional()
});

const blog = defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog/en' }),
    schema: blogSchema
});

const blogEs = defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog/es' }),
    schema: blogSchema
});

export const collections = {
    blog,
    blogEs, experiences, pages, projects, experiencesEs, projectsEs, pagesEs };
