import { Metadata } from 'next';
import { pagePreview } from '@/lib/og';
import Link from 'next/link';
import { hotels, totalRooms } from '@/lib/data';
import { hotelDisplayName } from '@/lib/hotel-faq';
import FaqSection from '@/components/FaqSection';
import StayTable from '@/components/StayTable';
import { ArrowUpRight, Check } from 'lucide-react';

export const metadata: Metadata = {
    title: 'Hotels in Kalpa, Kinnaur: 3 Stays with Kinner Kailash Views',
    description: 'Hotels in Kalpa we book directly: Hotel White Nest, Hotel Royal Voyages and Hotel Him Paradise. Compare rooms, views and who each suits, then book on WhatsApp with a local Kalpa team.',
    keywords: ['Hotels in Kalpa', 'Kalpa hotels', 'Kalpa hotel booking', 'Kinner Kailash view hotels', 'Hotel White Nest Kalpa', 'Hotel Him Paradise Kalpa', 'Royal Voyages Kalpa'],
    alternates: {
        canonical: '/best-hotels-in-kalpa',
    },
    ...pagePreview('Hotels in Kalpa, Kinnaur: 3 Stays with Kinner Kailash Views', 'Hotels in Kalpa we book directly: Hotel White Nest, Hotel Royal Voyages and Hotel Him Paradise. Compare rooms, views and who each suits, then book on WhatsApp with a local Kalpa team.', '/best-hotels-in-kalpa', '/images/kalpa-hero.webp'),
};

const kalpaFaqs = [
    {
        question: 'Which hotels in Kalpa have a Kinner Kailash view?',
        answer: 'Of the Kalpa hotels we book, Hotel White Nest and Hotel Royal Voyages face the Kinner Kailash range; Royal Voyages has balcony rooms looking straight at the peaks. Tell us you want a view room when you book, because a few rooms (such as the Classic rooms at White Nest) have no balcony.',
    },
    {
        question: 'Which Kalpa hotel is best for families?',
        answer: 'Hotel White Nest has a family suite and a 4-bed Deluxe room, and Hotel Him Paradise has a group stay with a shared kitchen. Children under 5 stay free in all three hotels if they share the bed.',
    },
    {
        question: 'How far is Kalpa from Shimla, Reckong Peo and Chitkul?',
        answer: 'Kalpa is about 223 km from Shimla by road, about 8 km uphill from Reckong Peo, about 38 km from Sangla and about 61 km from Chitkul. Many travellers break the Shimla drive with a night in Sarahan.',
    },
    {
        question: 'What is the altitude of Kalpa?',
        answer: 'Kalpa sits at about 2,960 m (9,700 ft). Most people are fine here, but drink plenty of water and go easy on the first evening if you have driven up in one day.',
    },
    {
        question: 'What are check-in and check-out times at Kalpa hotels?',
        answer: 'At Hotel White Nest, Hotel Royal Voyages and Hotel Him Paradise, check-in is from 2:00 PM and check-out is by 11:00 AM.',
    },
    {
        question: 'Can I visit Kalpa in winter?',
        answer: 'Yes. The Shimla to Kinnaur highway is the winter route into the area and usually stays open, though snow or landslides can close it for a day or two. Kalpa often gets snow from December to February, so message us before you book to confirm which hotels are open for your dates and how the road looks.',
    },
];

export default function KalpaHotelsPage() {
    const kalpaHotels = hotels.filter((h) => h.location === 'Kalpa');

    return (
        <main className="min-h-screen bg-[var(--background)] selection:text-black selection:bg-[var(--gold-accent)]">

            {/* Hero Section */}
            <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0">
                    <img src="/images/kalpa-hero.webp" alt="Kalpa village below the Kinner Kailash range" className="w-full h-full object-cover brightness-[0.4]" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)] via-transparent to-transparent" />
                </div>

                <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
                    <span className="block text-[var(--gold-accent)] font-mono text-xs uppercase tracking-[0.2em] mb-4">
                        Kalpa, Kinnaur
                    </span>
                    <h1 className="text-4xl md:text-7xl font-serif text-white mb-6 leading-tight">
                        Hotels in Kalpa with a <br />
                        <span className="text-[var(--gold-accent)]">Kinner Kailash View</span>
                    </h1>
                    <Link
                        href="#compare"
                        className="inline-flex items-center gap-2 px-8 py-4 bg-white text-black font-bold uppercase tracking-widest text-xs rounded-full hover:bg-[var(--gold-accent)] transition-colors"
                    >
                        Compare Stays <ArrowUpRight className="w-4 h-4" />
                    </Link>
                </div>
            </section>

            {/* Answer first */}
            <section className="pt-16 pb-8 px-6 container mx-auto max-w-4xl">
                <p className="text-xl md:text-2xl text-white/85 leading-relaxed">
                    We book three hotels in Kalpa directly: <Link href="/hotels/white-nest" className="text-[var(--gold-accent)] hover:underline">Hotel White Nest</Link> for
                    the widest choice of rooms and the Kinner Kailash view, <Link href="/hotels/royal-voyages" className="text-[var(--gold-accent)] hover:underline">Hotel Royal Voyages</Link> for
                    balcony rooms facing the peaks on a budget, and <Link href="/hotels/him-paradise" className="text-[var(--gold-accent)] hover:underline">Hotel Him Paradise</Link> for
                    families and groups who want a shared kitchen. Rates depend on your dates and meal plan, so message us on WhatsApp for a quote.
                </p>
                <p className="text-white/40 text-sm mt-4">Updated December 2026 by the Himalayan Discovery team, whose office is in Kalpa.</p>
            </section>

            {/* Comparison table */}
            <section id="compare" className="py-12 px-6 container mx-auto max-w-5xl">
                <h2 className="text-3xl font-serif text-white mb-6">Kalpa hotels compared</h2>
                <StayTable hotels={kalpaHotels} />
            </section>

            {/* Why Kalpa */}
            <section className="py-16 px-6 container mx-auto">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-3xl font-serif text-white mb-6">Why stay in Kalpa rather than Reckong Peo?</h2>
                        <div className="prose prose-invert prose-lg text-white/60">
                            <p>
                                Kalpa sits about 8 km above Reckong Peo, the district town, at roughly 2,960 m. From the village the
                                Kinner Kailash range fills the skyline across the Sutlej valley, which is why most travellers on the
                                Kinnaur route sleep here and drive down to Peo only for shops, fuel or the hospital.
                            </p>
                            <p>It also makes an easy base for day trips:</p>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 not-prose mt-4">
                                {['Sangla, about 38 km', 'Chitkul, about 61 km', 'Reckong Peo, about 8 km', 'Sarahan, about 85 km'].map((item) => (
                                    <li key={item} className="flex items-center gap-2 text-white/80 text-sm">
                                        <Check className="w-4 h-4 text-[var(--gold-accent)]" /> {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                    <div className="relative h-[400px] rounded-2xl overflow-hidden border border-white/10">
                        <img src="/images/apple-orchards.webp" alt="Apple orchards around Kalpa village" className="w-full h-full object-cover" />
                    </div>
                </div>
            </section>

            {/* Featured Hotels Listing */}
            <section id="featured-stays" className="py-20 bg-white/5 mx-4 rounded-3xl">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-serif text-white mb-4">The three Kalpa hotels in detail</h2>
                    </div>

                    <div className="grid grid-cols-1 gap-12 max-w-5xl mx-auto">
                        {kalpaHotels.map((hotel) => {
                            const total = totalRooms(hotel);
                            return (
                                <div key={hotel.id} className="group relative bg-[#0f0f0f] border border-white/10 rounded-2xl overflow-hidden md:flex hover:border-[var(--gold-accent)]/50 transition-all duration-300">
                                    <div className="md:w-5/12 relative h-[300px] md:h-auto overflow-hidden">
                                        <img
                                            src={hotel.image}
                                            alt={hotel.imageAlt || hotel.name}
                                            referrerPolicy="no-referrer"
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                        />
                                        {total && (
                                            <div className="absolute top-4 left-4">
                                                <span className="bg-black/70 backdrop-blur text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider border border-white/10">
                                                    {total} rooms
                                                </span>
                                            </div>
                                        )}
                                    </div>
                                    <div className="md:w-7/12 p-8 flex flex-col justify-center">
                                        <h3 className="text-2xl font-serif text-white mb-3 group-hover:text-[var(--gold-accent)] transition-colors">
                                            {hotelDisplayName(hotel)}
                                        </h3>
                                        <p className="text-white/60 mb-4">{hotel.setting ?? hotel.description}</p>
                                        {hotel.rooms && (
                                            <p className="text-white/50 text-sm mb-6">
                                                Rooms: {hotel.rooms.map((r) => r.name).join(', ')}.
                                            </p>
                                        )}

                                        <div className="flex items-center justify-between mt-auto pt-6 border-t border-white/10">
                                            <div>
                                                <span className="block text-white/30 text-xs uppercase tracking-widest mb-1">Best for</span>
                                                <span className="text-sm text-white">{hotel.bestFor}</span>
                                            </div>
                                            <Link
                                                href={`/hotels/${hotel.id}`}
                                                className="shrink-0 ml-4 px-6 py-3 bg-white text-black font-bold text-xs uppercase tracking-widest rounded-lg hover:bg-[var(--gold-accent)] transition-colors"
                                            >
                                                View Rooms
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            <FaqSection faqs={kalpaFaqs} title="Kalpa hotels: common questions" />

            {/* Related pages */}
            <section className="pb-20 container mx-auto px-6 max-w-4xl">
                <h2 className="text-2xl font-serif text-white mb-6 text-center">Planning more of Kinnaur?</h2>
                <div className="flex flex-wrap justify-center gap-3">
                    {[
                        { href: '/hotels-with-kinner-kailash-view', label: 'Kinner Kailash view hotels' },
                        { href: '/family-hotels-in-kalpa-kinnaur', label: 'Family hotels in Kalpa' },
                        { href: '/hotels-in-reckong-peo', label: 'Staying near Reckong Peo' },
                        { href: '/hotels-in-sangla', label: 'Hotels in Sangla' },
                        { href: '/hotels-in-chitkul', label: 'Stays near Chitkul' },
                        { href: '/destinations/kalpa-kinnaur-guide', label: 'Kalpa travel guide' },
                    ].map((l) => (
                        <Link key={l.href} href={l.href} className="px-5 py-2 border border-white/20 rounded-full text-white/80 hover:bg-white hover:text-black transition-all text-sm">
                            {l.label}
                        </Link>
                    ))}
                </div>
            </section>

            {/* Bottom CTA */}
            <section className="py-24 bg-[var(--gold-accent)] text-black text-center">
                <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">Book a Kalpa hotel with a local team</h2>
                <p className="max-w-2xl mx-auto text-black/70 mb-10 text-lg">
                    Tell us your dates, group size and whether you want a view room. We reply with what is free and the rate.
                </p>
                <Link
                    href="/contact"
                    className="inline-block px-10 py-4 bg-black text-white font-bold uppercase tracking-widest rounded-full hover:scale-105 transition-transform"
                >
                    Ask for a quote
                </Link>
            </section>

        </main>
    );
}
