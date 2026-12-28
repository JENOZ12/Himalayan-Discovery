import { Hotel, formatTime, totalRooms, hotels } from '@/lib/data';
import { BUSINESS } from '@/lib/site';

export interface QA {
    question: string;
    answer: string;
}

const titleCase = (s: string) => s.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());

export const hotelDisplayName = (hotel: Hotel) => titleCase(hotel.name);

/**
 * Visible FAQ for a hotel page, built only from facts held in lib/data.ts.
 * The same list feeds the page and its FAQPage schema, so the two always match.
 */
export function hotelFaqs(hotel: Hotel): QA[] {
    const name = hotelDisplayName(hotel);
    const faqs: QA[] = [];

    if (hotel.setting) {
        faqs.push({ question: `Where is ${name}?`, answer: hotel.setting });
    }

    if (hotel.rooms?.length) {
        const total = totalRooms(hotel);
        const list = hotel.rooms
            .map((r) => `${r.name}${r.count ? ` (${r.count})` : ''}${r.note ? `, ${r.note.toLowerCase()}` : ''}`)
            .join('; ');
        faqs.push({
            question: `What rooms does ${name} have?`,
            answer: `${total ? `${total} rooms in ${hotel.rooms.length} categories: ` : ''}${list}.`,
        });
    }

    if (hotel.checkIn && hotel.checkOut) {
        faqs.push({
            question: `What are the check-in and check-out times at ${name}?`,
            answer: `Check-in is from ${formatTime(hotel.checkIn)} and check-out is by ${formatTime(hotel.checkOut)}. Ask us if you need an early arrival or a late departure.`,
        });
    }

    if (hotel.rooms?.length) {
        faqs.push({
            question: `Do children stay free at ${name}?`,
            answer: 'Children under 5 stay free without an extra bed. Extra beds for older children and adults are charged per person per night.',
        });
    }

    if (hotel.season) {
        faqs.push({ question: `Is ${name} open in winter?`, answer: hotel.season });
    }

    if (hotel.view) {
        faqs.push({ question: `What is the view from ${name}?`, answer: `From ${name} you look out at the ${hotel.view.charAt(0).toLowerCase()}${hotel.view.slice(1)}. Ask for a room on the view side when you book.` });
    }

    faqs.push({
        question: `How do I book ${name}?`,
        answer: `Message or call Himalayan Discovery on ${BUSINESS.telephone.replace(/-/g, ' ')} (WhatsApp works too) with your dates and number of guests. We confirm the room and the rate for your dates; GST is extra as applicable.`,
    });

    return faqs;
}

/** Other hotels in the same place, for internal links. */
export const nearbyHotels = (hotel: Hotel) => hotels.filter((h) => h.location === hotel.location && h.id !== hotel.id);

export const faqJsonLd = (faqs: QA[]) => ({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
});
