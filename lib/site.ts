// Single source of truth for the live site address and business details.
// The live site is served on www (non-www and http redirect there), so every
// canonical, sitemap entry and schema URL must use this exact origin.
export const SITE_URL = 'https://www.himalayadiscovery.com';
export const SITE_NAME = 'Himalayan Discovery';

export const BUSINESS = {
    name: SITE_NAME,
    alternateName: ['Himalaya Discovery', 'Himalaya Discovery Kalpa'],
    telephone: '+91-97362-85518',
    email: 'thakur@himalayadiscovery.com',
    address: {
        streetAddress: 'Hotel White Nest (Basement), Rogi Road',
        addressLocality: 'Kalpa',
        addressRegion: 'Himachal Pradesh',
        postalCode: '172108',
        addressCountry: 'IN',
    },
};

export const absoluteUrl = (path = '/') =>
    path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
