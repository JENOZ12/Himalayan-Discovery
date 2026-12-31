import { Metadata } from 'next';
import { pagePreview } from '@/lib/og';
import Link from 'next/link';
import { hotels } from '@/lib/data';
import AreaStayPage from '@/components/AreaStayPage';

export const metadata: Metadata = {
    title: 'Hotels in Sangla Valley, Kinnaur: Where to Stay in 2027',
    description: 'Where to stay in the Sangla valley: our two stays are in Rakchham, between Sangla and Chitkul on the Baspa river. Rooms, distances from Kalpa and Shimla, and booking on WhatsApp.',
    keywords: ['Hotels in Sangla', 'Sangla valley hotels', 'Where to stay in Sangla', 'Rakchham hotels', 'Sangla Kinnaur stay'],
    alternates: { canonical: '/hotels-in-sangla' },
    ...pagePreview('Hotels in Sangla Valley, Kinnaur: Where to Stay in 2027', 'Where to stay in the Sangla valley: our two stays are in Rakchham, between Sangla and Chitkul on the Baspa river. Rooms, distances from Kalpa and Shimla, and booking on WhatsApp.', '/hotels-in-sangla', '/images/rakchham-hero.webp'),
};

const faqs = [
    {
        question: 'Where should I stay in the Sangla valley?',
        answer: 'Sangla town is the busiest spot, but many travellers stay further up the valley in Rakchham, which is quieter and closer to Chitkul. We book two stays there: Hotel Legendary Rupin River View and The Shambhu Lodge.',
    },
    {
        question: 'How far is Sangla from Kalpa?',
        answer: 'About 38 km. The road drops to Karcham on the Shimla to Kinnaur highway and then climbs the Baspa gorge to Sangla.',
    },
    {
        question: 'How far is Chitkul from Sangla?',
        answer: 'Chitkul is about 24 km beyond Sangla, at the end of the valley road. Rakchham lies on the way, so staying there cuts the drive to Chitkul.',
    },
    {
        question: 'Is the Sangla valley open in winter?',
        answer: 'Sangla is reachable most of the winter, but heavy snow can close the road for a few days, and the stretch to Chitkul often closes in January and February. Check with us before you travel.',
    },
    {
        question: 'Which Sangla valley stay suits families?',
        answer: 'Hotel Legendary Rupin River View has a family suite and a 4-bed Deluxe room. Children under 5 stay free if they share the bed.',
    },
];

export default function SanglaHotelsPage() {
    const valleyStays = hotels.filter((h) => h.location === 'Rakchham');
    return (
        <AreaStayPage
            eyebrow="Sangla valley, Kinnaur"
            title="Hotels in Sangla Valley"
            heroImage="/images/rakchham-hero.webp"
            heroAlt="The Sangla valley and the Baspa river near Rakchham"
            answer={
                <p>
                    For a stay in the Sangla valley we book two places in Rakchham, up the valley from Sangla on the way to Chitkul:{' '}
                    <Link href="/hotels/rupin-river-view" className="text-[var(--gold-accent)] hover:underline">Hotel Legendary Rupin River View</Link>, with
                    16 rooms including a family suite, and <Link href="/hotels/shambhu-lodge" className="text-[var(--gold-accent)] hover:underline">The Shambhu Lodge</Link>,
                    a smaller stone-and-timber lodge. Sangla is about 38 km from Kalpa and Chitkul is about 24 km beyond Sangla.
                </p>
            }
            hotels={valleyStays}
            tableHeading="Sangla valley stays compared"
            sections={[
                {
                    heading: 'Sangla or Rakchham: which base is better?',
                    body: (
                        <>
                            <p>
                                Sangla is the valley&apos;s main village, with shops, the Kamru Fort above it and the most traffic.
                                Rakchham sits higher up the Baspa river, closer to the snow line and to Chitkul, and is much quieter at night.
                                If your plan is Chitkul, the Baspa riverside and slow walks, Rakchham is the better base. If you want to be near
                                shops and the fort, stay in Sangla.
                            </p>
                        </>
                    ),
                },
                {
                    heading: 'Getting to the Sangla valley',
                    body: (
                        <ul>
                            <li>From Kalpa: about 38 km, down to Karcham and up the Baspa gorge.</li>
                            <li>From Shimla: take the Shimla to Kinnaur highway to Karcham, then turn up the valley. Most people break the trip in Sarahan.</li>
                            <li>The gorge road beyond Karcham is narrow; avoid driving it after dark.</li>
                        </ul>
                    ),
                },
            ]}
            faqs={faqs}
            faqTitle="Sangla valley stays: common questions"
            related={[
                { href: '/homestays-in-rakchham-kinnaur', label: 'Stays in Rakchham' },
                { href: '/hotels-in-chitkul', label: 'Stays near Chitkul' },
                { href: '/best-hotels-in-kalpa', label: 'Hotels in Kalpa' },
                { href: '/destinations/sangla-valley-guide', label: 'Sangla valley guide' },
                { href: '/kinnaur-spiti-road-status', label: 'Kinnaur road status' },
            ]}
        />
    );
}
