import { Metadata } from 'next';
import { pagePreview } from '@/lib/og';
import Link from 'next/link';
import { hotels } from '@/lib/data';
import AreaStayPage from '@/components/AreaStayPage';

export const metadata: Metadata = {
    title: 'Where to Stay Near Chitkul, Kinnaur: Rakchham Hotels and Tips',
    description: 'Planning Chitkul? Stay in Rakchham, a short drive down the Baspa valley, at Hotel Legendary Rupin River View or The Shambhu Lodge. Distances, winter access and booking help.',
    keywords: ['Hotels in Chitkul', 'Stay near Chitkul', 'Chitkul hotels', 'Rakchham hotels', 'Chitkul last village stay'],
    alternates: { canonical: '/hotels-in-chitkul' },
    ...pagePreview('Where to Stay Near Chitkul, Kinnaur: Rakchham Hotels and Tips', 'Planning Chitkul? Stay in Rakchham, a short drive down the Baspa valley, at Hotel Legendary Rupin River View or The Shambhu Lodge. Distances, winter access and booking help.', '/hotels-in-chitkul', '/images/rakchham-hero.webp'),
};

const faqs = [
    {
        question: 'Where should I stay to visit Chitkul?',
        answer: 'Chitkul has its own simple guesthouses and homestays. For a larger hotel, stay in Rakchham, a short drive down the valley: we book Hotel Legendary Rupin River View and The Shambhu Lodge there.',
    },
    {
        question: 'How far is Chitkul from Kalpa?',
        answer: 'About 61 km, via Karcham and Sangla. It is a long day trip from Kalpa, which is why many travellers spend a night in the Sangla valley.',
    },
    {
        question: 'Can I visit Chitkul in winter?',
        answer: 'The road beyond Sangla often closes after heavy snow in January and February, and Chitkul gets very cold. From March to November it is usually open. Ask us for the current state of the road before you go.',
    },
    {
        question: 'Why is Chitkul called the last village?',
        answer: 'Chitkul is the last inhabited village on the road up the Baspa valley before the border area, which is why signboards there call it the last village of India on this route.',
    },
    {
        question: 'Do Indian travellers need a permit for Chitkul?',
        answer: 'Indian citizens do not need a permit to visit Chitkul; carry a photo ID. Foreign nationals should check permit rules for the border area before travelling.',
    },
];

export default function ChitkulStaysPage() {
    const valleyStays = hotels.filter((h) => h.location === 'Rakchham');
    return (
        <AreaStayPage
            eyebrow="Chitkul, Kinnaur"
            title="Where to Stay Near Chitkul"
            heroImage="/visual-journey/chitkul.webp"
            heroAlt="Chitkul village and the upper Baspa valley"
            answer={
                <p>
                    To see Chitkul without a very long drive, stay in Rakchham, the village just down the Baspa valley. We book{' '}
                    <Link href="/hotels/rupin-river-view" className="text-[var(--gold-accent)] hover:underline">Hotel Legendary Rupin River View</Link> and{' '}
                    <Link href="/hotels/shambhu-lodge" className="text-[var(--gold-accent)] hover:underline">The Shambhu Lodge</Link> there. Chitkul is about
                    24 km beyond Sangla and about 61 km from Kalpa, and the road often closes after heavy snow in January and February.
                </p>
            }
            hotels={valleyStays}
            tableHeading="Stays near Chitkul compared"
            sections={[
                {
                    heading: 'A simple Chitkul plan',
                    body: (
                        <ol>
                            <li>Drive from Kalpa or Sarahan to Rakchham and check in by mid-afternoon.</li>
                            <li>Next morning, drive up to Chitkul early, when the light is clear and the village is quiet.</li>
                            <li>Walk to the Baspa riverbank and the old wooden temple, then return to Rakchham or continue to Kalpa.</li>
                        </ol>
                    ),
                },
            ]}
            faqs={faqs}
            faqTitle="Chitkul: common questions"
            related={[
                { href: '/hotels-in-sangla', label: 'Hotels in Sangla valley' },
                { href: '/homestays-in-rakchham-kinnaur', label: 'Stays in Rakchham' },
                { href: '/destinations/chitkul-last-village-india', label: 'Chitkul travel guide' },
                { href: '/best-hotels-in-kalpa', label: 'Hotels in Kalpa' },
                { href: '/kinnaur-spiti-road-status', label: 'Kinnaur road status' },
            ]}
        />
    );
}
