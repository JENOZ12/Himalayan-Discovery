import type { Metadata } from 'next';

const DEFAULT_IMAGE = '/hero/spiti.webp';

// Gives a page its own Open Graph and Twitter preview, so links shared on
// WhatsApp, Facebook or X show this page's title, text, URL and photo
// instead of falling back to the homepage's.
export function pagePreview(
    title: string,
    description: string,
    path: string,
    image: string = DEFAULT_IMAGE,
): Pick<Metadata, 'openGraph' | 'twitter'> {
    return {
        openGraph: {
            title,
            description,
            url: path,
            siteName: 'Himalayan Discovery',
            locale: 'en_US',
            type: 'website',
            images: [{ url: image, alt: title }],
        },
        twitter: {
            card: 'summary_large_image',
            title,
            description,
            images: [image],
        },
    };
}
