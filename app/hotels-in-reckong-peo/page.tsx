import { Metadata } from 'next';
import { pagePreview } from '@/lib/og';
import Link from 'next/link';
import { hotels } from '@/lib/data';
import AreaStayPage from '@/components/AreaStayPage';

export const metadata: Metadata = {
    title: 'Hotels Near Reckong Peo: Stay in Kalpa, 8 km Above | Kinnaur',
    description: 'Staying near Reckong Peo? Kalpa is about 8 km uphill with views of Kinner Kailash. Compare Hotel White Nest, Royal Voyages and Him Paradise, and book with a local team.',
    keywords: ['Hotels in Reckong Peo', 'Reckong Peo hotels', 'Stay near Reckong Peo', 'Kalpa hotels', 'Peo Kinnaur hotel'],
    alternates: { canonical: '/hotels-in-reckong-peo' },
    ...pagePreview('Hotels Near Reckong Peo: Stay in Kalpa, 8 km Above | Kinnaur', 'Staying near Reckong Peo? Kalpa is about 8 km uphill with views of Kinner Kailash. Compare Hotel White Nest, Royal Voyages and Him Paradise, and book with a local team.', '/hotels-in-reckong-peo', '/images/kalpa-hero.webp'),
};

const faqs = [
    {
        question: 'Should I stay in Reckong Peo or Kalpa?',
        answer: 'Stay in Kalpa unless you need to be in town early for an office, a bus or the hospital. Kalpa is about 8 km above Peo, quieter, and looks straight at the Kinner Kailash range.',
    },
    {
        question: 'How far is Kalpa from Reckong Peo?',
        answer: 'About 8 km by road, usually 20 to 30 minutes uphill.',
    },
    {
        question: 'What is in Reckong Peo?',
        answer: 'Peo is the district headquarters of Kinnaur, with the bus stand, banks and ATMs, fuel, the district hospital and government offices.',
    },
    {
        question: 'Where do foreign travellers get the permit for upper Kinnaur and Spiti?',
        answer: 'The permit for the border stretch is handled by the district administration; the SDM office in Reckong Peo is the usual place to complete it in person. Check the current process before you travel and plan for a weekday.',
    },
];

export default function ReckongPeoStaysPage() {
    const kalpaHotels = hotels.filter((h) => h.location === 'Kalpa');
    return (
        <AreaStayPage
            eyebrow="Reckong Peo and Kalpa, Kinnaur"
            title="Hotels Near Reckong Peo"
            heroImage="/visual-journey/kalpa.webp"
            heroAlt="Kalpa village on the slope above Reckong Peo"
            answer={
                <p>
                    Most travellers who search for Reckong Peo end up sleeping in Kalpa, about 8 km uphill, where the rooms look at Kinner Kailash. We book three hotels there:{' '}
                    <Link href="/hotels/white-nest" className="text-[var(--gold-accent)] hover:underline">Hotel White Nest</Link>,{' '}
                    <Link href="/hotels/royal-voyages" className="text-[var(--gold-accent)] hover:underline">Hotel Royal Voyages</Link> and{' '}
                    <Link href="/hotels/him-paradise" className="text-[var(--gold-accent)] hover:underline">Hotel Him Paradise</Link>. Peo stays useful for
                    the bus stand, banks, fuel and the district hospital.
                </p>
            }
            hotels={kalpaHotels}
            tableHeading="Kalpa hotels near Reckong Peo"
            sections={[
                {
                    heading: 'Peo and Kalpa in one line each',
                    body: (
                        <ul>
                            <li><strong>Reckong Peo:</strong> the district town on the main road, busy, with shops, offices and transport.</li>
                            <li><strong>Kalpa:</strong> the old village above it at about 2,960 m, with apple orchards, temples and the view.</li>
                        </ul>
                    ),
                },
            ]}
            faqs={faqs}
            faqTitle="Reckong Peo stays: common questions"
            related={[
                { href: '/best-hotels-in-kalpa', label: 'Hotels in Kalpa' },
                { href: '/hotels-with-kinner-kailash-view', label: 'Kinner Kailash view hotels' },
                { href: '/hotels-in-sangla', label: 'Hotels in Sangla valley' },
                { href: '/destinations/kalpa-kinnaur-guide', label: 'Kalpa travel guide' },
                { href: '/kinnaur-spiti-road-status', label: 'Kinnaur road status' },
            ]}
        />
    );
}
