import type { Metadata } from 'next';
import { hotels, totalRooms } from '@/lib/data';
import { hotelFaqs, faqJsonLd } from '@/lib/hotel-faq';
import { SITE_URL, SITE_NAME } from '@/lib/site';

// The hotel page itself is a client component, so its title, description,
// canonical and schema live here. Before this, every hotel page carried the
// homepage title and a canonical pointing at the homepage.

const titleCase = (s: string) =>
    s.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());

const findHotel = (id: string) => hotels.find((h) => h.id === id);

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
    const { id } = await params;
    const hotel = findHotel(id);
    if (!hotel) return { title: 'Hotel not found', robots: { index: false } };

    const name = titleCase(hotel.name);
    const title = `${name}, ${hotel.location}: Rooms, Photos & Booking`;
    const description = `${name} in ${hotel.location}, Himachal Pradesh. ${hotel.description} Check availability and book directly with ${SITE_NAME} on +91 97362 85518.`.slice(0, 300);

    return {
        title,
        description,
        alternates: { canonical: `/hotels/${hotel.id}` },
        openGraph: {
            title,
            description,
            url: `/hotels/${hotel.id}`,
            images: [{ url: hotel.image, alt: hotel.imageAlt || `${name}, ${hotel.location}` }],
            type: 'website',
        },
        twitter: {
            card: 'summary_large_image',
            title,
            description,
            images: [hotel.image],
        },
        keywords: [name, `${name} ${hotel.location}`, `hotels in ${hotel.location}`, `${hotel.location} hotel booking`],
    };
}

export default async function HotelLayout({
    children,
    params,
}: {
    children: React.ReactNode;
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const hotel = findHotel(id);

    const jsonLd = hotel
        ? [
              {
                  '@context': 'https://schema.org',
                  '@type': 'Hotel',
                  '@id': `${SITE_URL}/hotels/${hotel.id}#hotel`,
                  name: titleCase(hotel.name),
                  description: hotel.description,
                  url: `${SITE_URL}/hotels/${hotel.id}`,
                  image: [hotel.image, ...(hotel.gallery || []).slice(0, 5)].map((src) =>
                      src.startsWith('http') ? src : `${SITE_URL}${src}`
                  ),
                  address: {
                      '@type': 'PostalAddress',
                      addressLocality: hotel.location,
                      addressRegion: 'Himachal Pradesh',
                      addressCountry: 'IN',
                  },
                  amenityFeature: (hotel.features || []).map((f) => ({
                      '@type': 'LocationFeatureSpecification',
                      name: f,
                      value: true,
                  })),
                  ...(hotel.checkIn ? { checkinTime: hotel.checkIn } : {}),
                  ...(hotel.checkOut ? { checkoutTime: hotel.checkOut } : {}),
                  ...(totalRooms(hotel) ? { numberOfRooms: totalRooms(hotel) } : {}),
              },
              faqJsonLd(hotelFaqs(hotel)),
              {
                  '@context': 'https://schema.org',
                  '@type': 'BreadcrumbList',
                  itemListElement: [
                      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
                      { '@type': 'ListItem', position: 2, name: 'Hotels', item: `${SITE_URL}/hotels` },
                      { '@type': 'ListItem', position: 3, name: titleCase(hotel.name), item: `${SITE_URL}/hotels/${hotel.id}` },
                  ],
              },
          ]
        : null;

    return (
        <>
            {jsonLd && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
                />
            )}
            {children}
        </>
    );
}
