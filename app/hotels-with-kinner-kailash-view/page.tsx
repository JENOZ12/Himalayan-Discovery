import { Metadata } from 'next';
import { pagePreview } from '@/lib/og';
import Link from 'next/link';
import { hotels } from '@/lib/data';
import { hotelDisplayName } from '@/lib/hotel-faq';
import FaqSection from '@/components/FaqSection';
import StayTable from '@/components/StayTable';

export const metadata: Metadata = {
    title: 'Hotels with a Kinner Kailash View in Kalpa | Himalayan Discovery',
    description: 'Hotel White Nest and Hotel Royal Voyages in Kalpa face the Kinner Kailash range. Compare rooms and views, see when the peaks are clearest, and book a view room on WhatsApp.',
    keywords: ['Kinner Kailash View Hotels', 'Kalpa Sunrise View', 'Best view hotels Kinnaur'],
    alternates: { canonical: '/hotels-with-kinner-kailash-view' },
    ...pagePreview('Hotels with a Kinner Kailash View in Kalpa | Himalayan Discovery', 'Hotel White Nest and Hotel Royal Voyages in Kalpa face the Kinner Kailash range. Compare rooms and views, see when the peaks are clearest, and book a view room on WhatsApp.', '/hotels-with-kinner-kailash-view', '/images/kalpa-hero.webp'),
};

export default function PeakViewPage() {
    const peakHotels = hotels.filter((h) => h.view?.includes('Kinner Kailash'));
    const faqs = [
        {
            question: 'Which hotels have a view of Kinner Kailash?',
            answer: 'Of the hotels we book, Hotel White Nest and Hotel Royal Voyages in Kalpa face the Kinner Kailash range. Royal Voyages has balcony rooms looking at the peaks; at White Nest, ask for a room with a balcony, because the Classic rooms have none.',
        },
        {
            question: 'Is the view better from Kalpa or Reckong Peo?',
            answer: 'Kalpa. It sits about 8 km above Reckong Peo and looks straight across the Sutlej valley at the range, while Peo is lower and more built up.',
        },
        {
            question: 'When is Kinner Kailash most clearly visible?',
            answer: 'Early mornings are usually clearest, when the first sun lights the snow before the valley. Autumn and the dry winter days tend to give the sharpest views; summer afternoons and the monsoon bring more cloud.',
        },
        {
            question: 'How high is Kinner Kailash?',
            answer: 'The Kinner Kailash peak is about 6,050 m. Jorkanden, the highest summit of the range, is about 6,473 m, and Raldang is about 5,499 m.',
        },
    ];

    return (
        <main className="min-h-screen bg-[var(--background)]">
            <section className="h-screen relative flex items-center justify-center">
                <div className="absolute inset-0 z-0">
                    <img src="/images/kalpa-hero.webp" alt="The Kinner Kailash range seen from Kalpa" className="w-full h-full object-cover brightness-50" />
                </div>
                <div className="relative z-10 text-center px-6">
                    <h1 className="text-5xl md:text-8xl font-serif text-white mb-8 tracking-tighter">Hotels with a<br />Kinner Kailash View</h1>
                    <p className="text-xl text-white/80 font-light mb-12">Two Kalpa hotels that face the range, booked directly with our team in Kalpa.</p>

                    <div className="grid gap-4 max-w-lg mx-auto">
                        {peakHotels.map(hotel => (
                            <Link key={hotel.id} href={`/hotels/${hotel.id}`} className="bg-white/10 backdrop-blur border border-white/20 p-4 rounded-xl flex items-center justify-between hover:bg-white hover:text-black transition-all group">
                                <span className="font-bold">{hotelDisplayName(hotel)}</span>
                                <span className="opacity-0 group-hover:opacity-100 transition-opacity">Book Now →</span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Answer and comparison */}
            <section className="py-20 container mx-auto px-6 max-w-5xl">
                <p className="text-xl md:text-2xl text-white/85 leading-relaxed mb-4">
                    For a Kinner Kailash view from your room, stay in Kalpa: <Link href="/hotels/white-nest" className="text-[var(--gold-accent)] hover:underline">Hotel White Nest</Link> and <Link href="/hotels/royal-voyages" className="text-[var(--gold-accent)] hover:underline">Hotel Royal Voyages</Link> both
                    face the range. Ask for a balcony room when you book.
                </p>
                <p className="text-white/40 text-sm mb-10">Updated December 2026 by the Himalayan Discovery team in Kalpa.</p>
                <StayTable hotels={peakHotels} />
                <p className="text-white/50 mt-6">
                    Want more choice in Kalpa? See all <Link href="/best-hotels-in-kalpa" className="text-[var(--gold-accent)] hover:underline">hotels in Kalpa</Link> or our <Link href="/family-hotels-in-kalpa-kinnaur" className="text-[var(--gold-accent)] hover:underline">family hotels in Kalpa</Link>.
                </p>
            </section>

            {/* Mythology & Facts */}
            <section className="py-24 bg-white text-black">
                <div className="container mx-auto px-6 max-w-4xl text-center">
                    <span className="text-[var(--gold-accent)] font-bold tracking-widest uppercase text-xs mb-4 block">The Legend</span>
                    <h2 className="text-3xl md:text-5xl font-serif mb-8">The Abode of Lord Shiva</h2>
                    <p className="text-lg text-black/70 leading-relaxed mb-12">
                        The Kinner Kailash (6,050m) is considered the winter abode of Lord Shiva. The prominent 79-foot vertical rock formation on top resembles a 'Shivling'.
                        It is said that the rock changes colors throughout the day—from silver in the morning to gold at sunset.
                    </p>
                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="p-6 bg-gray-50 rounded-xl">
                            <h3 className="font-bold text-xl mb-2">Kinner Kailash</h3>
                            <p className="text-sm text-gray-500">6,050m • The Main Peak</p>
                        </div>
                        <div className="p-6 bg-gray-50 rounded-xl">
                            <h3 className="font-bold text-xl mb-2">Jorkanden</h3>
                            <p className="text-sm text-gray-500">6,473m • The Higher Peak</p>
                        </div>
                        <div className="p-6 bg-gray-50 rounded-xl">
                            <h3 className="font-bold text-xl mb-2">Raldang</h3>
                            <p className="text-sm text-gray-500">5,499m • The Sharp Pinnacle</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Viewing Tips */}
            <section className="py-20 bg-black text-white">
                <div className="container mx-auto px-6 max-w-3xl">
                    <h2 className="text-3xl font-serif mb-12 text-center text-[var(--gold-accent)]">How to get the best view?</h2>
                    <ul className="space-y-6">
                        <li className="flex gap-4 items-start">
                            <span className="text-4xl text-white/20 font-serif">01</span>
                            <div>
                                <h4 className="font-bold text-lg">Stay in Kalpa, not Peo</h4>
                                <p className="text-white/60 text-sm">Reckong Peo is the busy town below. Kalpa is 8km higher and offers significantly better, unobstructed views.</p>
                            </div>
                        </li>
                        <li className="flex gap-4 items-start">
                            <span className="text-4xl text-white/20 font-serif">02</span>
                            <div>
                                <h4 className="font-bold text-lg">Wake up at 5 AM</h4>
                                <p className="text-white/60 text-sm">The "Alpenglow"—when the sun hits the snow peaks before the valley—lasts only 15 minutes. Don't miss it.</p>
                            </div>
                        </li>
                        <li className="flex gap-4 items-start">
                            <span className="text-4xl text-white/20 font-serif">03</span>
                            <div>
                                <h4 className="font-bold text-lg">Visit the Suicide Point</h4>
                                <p className="text-white/60 text-sm">A short walk from our listed hotels leads to the Suicide Point (Roghi Road), offering a deadly vertical drop view of the valley.</p>
                            </div>
                        </li>
                    </ul>
                </div>
            </section>
            <FaqSection faqs={faqs} title="Kinner Kailash view: common questions" />
        </main>
    );
}
