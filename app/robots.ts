import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: '*',
            allow: '/',
            disallow: ['/api/', '/account/', '/checkout/', '/auth/', '/admin/'],
        },
        sitemap: 'https://nematperfumes.com/sitemap.xml',
    };
}
