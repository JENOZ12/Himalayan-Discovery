import { Metadata } from 'next';
import { pagePreview } from '@/lib/og';
import Link from 'next/link';
import { hotels } from '@/lib/data';
import { hotelDisplayName } from '@/lib/hotel-faq';
import FaqSection from '@/components/FaqSection';
import StayTable from '@/components/StayTable';

export const metadata: Metadata = {
    title: 'Family Hotels in Kalpa, Kinnaur: Family Suites and Group Stays',
    description: 'Family hotels in Kalpa: Hotel White Nest has a family suite and a 4-bed room, Hotel Him Paradise and Royal Voyages have group stays with a kitchen. Kids under 5 stay free.',
    keywords: ['Family Hotels Kalpa', 'Hotels for kids Kinnaur', 'Safe hotels in Kalpa', 'Him Paradise Kalpa'],
    alternates: { canonical: '/family-hotels-in-kalpa-kinnaur' },
    ...pagePreview('Family Hotels in Kalpa, Kinnaur: Family Suites and Group Stays', 'Family hotels in Kalpa: Hotel White Nest has a family suite and a 4-bed room, Hotel Him Paradise and Royal Voyages have group stays with a kitchen. Kids under 5 stay free.', '/family-hotels-in-kalpa-kinnaur', '/images/family-hero.webp'),
};

export default function FamilyKalpaPage() {
    const familyHotels = hotels.filter((h) => h.location === 'Kalpa');
    const faqs = [
        {
            question: 'Which hotel in Kalpa is best for a family?',
            answer: 'Hotel White Nest has a family suite and a 4-bed Deluxe room, so a family of four can share one room. For bigger groups, Hotel Him Paradise and Hotel Royal Voyages offer a group stay with a shared kitchen.',
        },
        {
            question: 'Do children stay free in Kalpa hotels?',
            answer: 'At Hotel White Nest, Hotel Royal Voyages and Hotel Him Paradise, children under 5 stay free if they share the bed. Extra beds are charged per person per night.',
        },
        {
            question: 'Is Kalpa safe for children?',
            answer: 'Kalpa is at about 2,960 m (9,700 ft). Most children are fine, but travel up from Shimla slowly, keep them drinking water and resting on the first day, and watch for headaches or vomiting, which are signs of altitude sickness.',
        },
        {
            question: 'Is there a hospital near Kalpa?',
            answer: 'Reckong Peo, the district headquarters, is about 8 km below Kalpa and has the district hospital.',
        },
        {
            question: 'What should we pack for kids?',
            answer: 'Even in summer, nights are cold. Pack thermals, a fleece, a windproof jacket, woollen caps and socks, plus any medicines your children take.',
        },
    ];

    return (
        <main className="min-h-screen bg-[var(--background)] selection:text-black selection:bg-[var(--gold-accent)]">
            <section className="relative h-[60vh] flex items-center justify-center overflow-hidden border-b border-white/10">
                <div className="absolute inset-0">
                    <img src="/images/family-hero.webp" alt="Family Vacation" className="w-full h-full object-cover brightness-[0.4]" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)] via-transparent to-transparent" />
                </div>
                <div className="relative z-10 text-center px-6">
                    <h1 className="text-4xl md:text-6xl font-serif text-white mb-4">Family Stays in Kalpa</h1>
                    <p className="text-white/80 text-xl">Safe, warm, and memorable for all ages.</p>
                </div>
            </section>

            <section className="pt-16 px-6 container mx-auto max-w-5xl">
                <p className="text-xl md:text-2xl text-white/85 leading-relaxed mb-4">
                    For a family stay in Kalpa, <Link href="/hotels/white-nest" className="text-[var(--gold-accent)] hover:underline">Hotel White Nest</Link> has a family suite and a 4-bed room,
                    while <Link href="/hotels/him-paradise" className="text-[var(--gold-accent)] hover:underline">Hotel Him Paradise</Link> and <Link href="/hotels/royal-voyages" className="text-[var(--gold-accent)] hover:underline">Hotel Royal Voyages</Link> suit
                    larger groups with a shared kitchen. Children under 5 stay free in all three.
                </p>
                <p className="text-white/40 text-sm mb-10">Updated December 2026 by the Himalayan Discovery team in Kalpa.</p>
                <StayTable hotels={familyHotels} />
            </section>

            <section className="py-20 px-6 container mx-auto">
                <div className="max-w-4xl mx-auto grid gap-8">
                    {familyHotels.map(hotel => (
                        <div key={hotel.id} className="bg-white/5 p-8 rounded-2xl hover:bg-white/10 transition-colors">
                            <div className="flex flex-col md:flex-row gap-8 items-center">
                                <div className="w-full md:w-1/3 h-48 rounded-lg overflow-hidden">
                                    <img src={hotel.image} alt={hotel.imageAlt || hotel.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                                </div>
                                <div className="w-full md:w-2/3">
                                    <h3 className="text-2xl font-serif text-white mb-2">{hotelDisplayName(hotel)}</h3>
                                    {hotel.rooms && <p className="text-white/60 text-sm mb-3">Rooms: {hotel.rooms.map((r) => r.name).join(', ')}.</p>}
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {hotel.features?.map((f, i) => (
                                            <span key={i} className="text-xs bg-black/30 text-white/70 px-2 py-1 rounded">{f}</span>
                                        ))}
                                    </div>
                                    <Link href={`/hotels/${hotel.id}`} className="text-[var(--gold-accent)] font-bold uppercase text-xs tracking-widest hover:underline">View Family Room Options</Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Parent's Checklist */}
            <section className="py-20 bg-white/5 border-y border-white/10">
                <div className="container mx-auto px-6 max-w-5xl">
                    <h2 className="text-3xl font-serif text-white mb-12 text-center">The Parent's Checklist</h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div className="bg-[#0f0f0f] p-6 rounded-xl border border-white/10 text-center">
                            <span className="text-3xl mb-4 block">💊</span>
                            <h3 className="text-white font-bold mb-2">Medical Aid</h3>
                            <p className="text-white/50 text-xs">Carry your own first-aid kit; the district hospital is in Reckong Peo, about 8 km away.</p>
                        </div>
                        <div className="bg-[#0f0f0f] p-6 rounded-xl border border-white/10 text-center">
                            <span className="text-3xl mb-4 block">🍲</span>
                            <h3 className="text-white font-bold mb-2">Kid's Menu</h3>
                            <p className="text-white/50 text-xs">Ask the hotel for less spice or plain food for children when you arrive.</p>
                        </div>
                        <div className="bg-[#0f0f0f] p-6 rounded-xl border border-white/10 text-center">
                            <span className="text-3xl mb-4 block">🛏️</span>
                            <h3 className="text-white font-bold mb-2">Extra Beds</h3>
                            <p className="text-white/50 text-xs">Extra beds are available and charged per person per night; under-5s sharing a bed stay free.</p>
                        </div>
                        <div className="bg-[#0f0f0f] p-6 rounded-xl border border-white/10 text-center">
                            <span className="text-3xl mb-4 block">🔥</span>
                            <h3 className="text-white font-bold mb-2">Heating</h3>
                            <p className="text-white/50 text-xs">Nights are cold most of the year; ask us about heating for your dates.</p>
                        </div>
                    </div>
                </div>
            </section>

            <FaqSection faqs={faqs} title="Family trips to Kalpa: common questions" />

            <section className="pb-20 container mx-auto px-6 text-center">
                <Link href="/best-hotels-in-kalpa" className="text-[var(--gold-accent)] hover:underline mr-6">All hotels in Kalpa</Link>
                <Link href="/hotels-with-kinner-kailash-view" className="text-[var(--gold-accent)] hover:underline">Kinner Kailash view hotels</Link>
            </section>
        </main>
    );
}

