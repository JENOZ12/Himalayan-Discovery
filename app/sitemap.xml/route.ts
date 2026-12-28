import { tours, hotels } from '@/lib/data';
import { seoPages } from '@/lib/seo-data';
import { SITE_URL } from '@/lib/site';

// Every indexable page, on the www origin the live site is served from.
// lastmod is left out on purpose: it used to be "now" on every request,
// which tells Google nothing and teaches it to ignore the field.
const staticPaths = [
    '/',
    '/about',
    '/contact',
    '/tours',
    '/hotels',
    '/destinations',
    '/privacy-policy',
];

// These landing pages existed but were never added to the sitemap.
const landingPaths = [
    '/best-hotels-in-kalpa',
    '/family-hotels-in-kalpa-kinnaur',
    '/hotels-with-kinner-kailash-view',
    '/luxury-hotels-in-kinnaur-valley',
    '/homestays-in-rakchham-kinnaur',
    '/homestays-in-nako-lake-kinnaur',
    '/hotels-in-sarahan-near-bhimakali-temple',
    '/spiti-valley-hotels-homestays',
    '/budget-hotels-in-kaza-spiti',
    '/winter-spiti-valley-hotels',
    '/honeymoon-hotels-in-spiti-kinnaur',
    '/best-mountain-view-hotels-himachal',
    '/shimla-to-spiti-road-trip-hotels',
    '/spiti-travel-guide-2026',
    '/hotels-in-sangla',
    '/hotels-in-chitkul',
    '/hotels-in-reckong-peo',
    '/kinnaur-spiti-road-status',
];

export async function GET() {
    const paths = [
        ...staticPaths,
        ...landingPaths,
        ...hotels.map((hotel) => `/hotels/${hotel.id}`),
        ...tours.map((tour) => `/tours/${tour.id}`),
        ...seoPages.map((page) => `/destinations/${page.slug}`),
    ];

    const urls = Array.from(new Set(paths))
        .map((path) => `  <url><loc>${SITE_URL}${path === '/' ? '/' : path}</loc></url>`)
        .join('\n');

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

    return new Response(xml, {
        headers: {
            'Content-Type': 'application/xml',
            'Cache-Control': 'public, max-age=3600',
        },
    });
}
