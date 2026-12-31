import { Metadata } from 'next';
import { pagePreview } from '@/lib/og';
import Link from 'next/link';
import FaqSection from '@/components/FaqSection';

// Road status changes with the weather. Update CHECKED_ON and the "Right now"
// rows whenever the status is re-checked, and keep a source for each change.
const CHECKED_ON = 'December 29, 2026';

export const metadata: Metadata = {
    title: 'Kinnaur and Spiti Road Status: Shimla, Kalpa, Kaza, Kunzum Pass',
    description: `Which roads into Kinnaur and Spiti are open, checked ${CHECKED_ON}. The Manali side via Kunzum Pass is closed for winter; the Shimla to Kinnaur route is the winter way in. Month-by-month guide.`,
    keywords: ['Spiti road status', 'Kinnaur road status', 'Kunzum Pass status', 'Manali to Kaza road status', 'Shimla to Kaza road open', 'Kalpa road status'],
    alternates: { canonical: '/kinnaur-spiti-road-status' },
    ...pagePreview('Kinnaur and Spiti Road Status: Shimla, Kalpa, Kaza, Kunzum Pass', `Which roads into Kinnaur and Spiti are open, checked ${CHECKED_ON}. The Manali side via Kunzum Pass is closed for winter; the Shimla to Kinnaur route is the winter way in. Month-by-month guide.`, '/kinnaur-spiti-road-status', '/images/himalayan-road.webp'),
};

const now = [
    { road: 'Shimla to Kalpa (NH-5, via Rampur and Karcham)', status: 'Usually open', note: 'The winter route into Kinnaur. Snow or landslides can shut stretches for hours or a day or two.' },
    { road: 'Kalpa to Kaza (via Pooh, Nako and Tabo)', status: 'Usually open', note: 'The only winter way into Spiti. Expect snow and ice beyond Nako; a 4x4 or snow chains help.' },
    { road: 'Manali to Kaza (Gramphu to Losar, via Kunzum Pass)', status: 'Closed for winter', note: 'Shut by district order in early December 2026; usually reopens between mid-May and early June.' },
    { road: 'Karcham to Sangla and Chitkul', status: 'Open to Sangla; Chitkul depends on snow', note: 'The stretch beyond Sangla often closes after heavy snow in January and February.' },
];

const months = [
    { period: 'January to March', shimlaKinnaur: 'Open, snow delays', manaliKaza: 'Closed', chitkul: 'Often closed after snow' },
    { period: 'April to mid-May', shimlaKinnaur: 'Open', manaliKaza: 'Closed (snow clearing)', chitkul: 'Usually open' },
    { period: 'Mid-May to June', shimlaKinnaur: 'Open', manaliKaza: 'Opens, often early June', chitkul: 'Open' },
    { period: 'July to September', shimlaKinnaur: 'Open, monsoon landslides', manaliKaza: 'Open, slush and water crossings', chitkul: 'Open, landslide risk' },
    { period: 'October', shimlaKinnaur: 'Open', manaliKaza: 'Open, early snow possible', chitkul: 'Open' },
    { period: 'November to December', shimlaKinnaur: 'Open, first snow', manaliKaza: 'Closes (orders came Nov 23, 2024; Nov 25, 2025; early Dec 2026)', chitkul: 'Open until heavy snow' },
];

const faqs = [
    {
        question: 'Is the road to Spiti open in winter?',
        answer: 'Yes, from the Shimla side. The route through Kinnaur (Shimla, Rampur, Kalpa, Nako, Tabo, Kaza) is kept open through winter, with closures of a few hours to a few days after heavy snow or landslides. The Manali side via Kunzum Pass is closed from late November or early December until about June.',
    },
    {
        question: 'When does Kunzum Pass open?',
        answer: 'The Gramphu to Losar road over Kunzum Pass usually opens between mid-May and early June, once the Border Roads Organisation has cleared the snow and the district administration allows traffic.',
    },
    {
        question: 'When does the Manali to Kaza road close?',
        answer: 'The district administration of Lahaul and Spiti closes it by order once snow and ice make Kunzum Pass unsafe. Recent orders came on November 23, 2024, November 25, 2025 and in early December 2026. Snow can block the pass before an order is issued.',
    },
    {
        question: 'How far is Manali to Kaza when the road is open?',
        answer: 'About 180 km via the Atal Tunnel and Kunzum Pass, usually 7 to 10 hours depending on the road.',
    },
    {
        question: 'How do I get the latest road status before I drive?',
        answer: 'Message us on WhatsApp (+91 97362 85518) on the morning you travel. Our team is based in Kalpa on the Kinnaur route and hears from drivers on the road every day.',
    },
];

export default function RoadStatusPage() {
    return (
        <main className="min-h-screen bg-[var(--background)] text-white">
            <section className="pt-36 pb-10 px-6 container mx-auto max-w-4xl">
                <span className="block text-[var(--gold-accent)] font-mono text-xs uppercase tracking-[0.2em] mb-4">Updated by our team in Kalpa</span>
                <h1 className="text-4xl md:text-6xl font-serif leading-tight mb-6">Kinnaur and Spiti Road Status</h1>
                <p className="text-xl md:text-2xl text-white/85 leading-relaxed">
                    As of {CHECKED_ON}, the Manali to Kaza road over Kunzum Pass is closed for winter, and the way into Spiti is the Shimla to Kinnaur route
                    through Kalpa and Nako. Snow can still shut stretches of that route for a few hours or days, so check with us on the morning you drive.
                </p>
                <p className="text-white/40 text-sm mt-4">Last checked {CHECKED_ON}. Road conditions change quickly in the mountains; treat this page as a guide, not a guarantee.</p>
            </section>

            <section className="py-10 px-6 container mx-auto max-w-5xl">
                <h2 className="text-3xl font-serif mb-6">Right now</h2>
                <div className="overflow-x-auto rounded-2xl border border-white/10">
                    <table className="w-full text-left text-sm border-collapse">
                        <thead>
                            <tr className="bg-white/5 text-xs uppercase tracking-widest text-white/50">
                                <th className="p-4 font-medium">Road</th>
                                <th className="p-4 font-medium">Status</th>
                                <th className="p-4 font-medium">What to expect</th>
                            </tr>
                        </thead>
                        <tbody>
                            {now.map((r) => (
                                <tr key={r.road} className="border-t border-white/10 align-top">
                                    <td className="p-4 font-semibold">{r.road}</td>
                                    <td className="p-4 text-[var(--gold-accent)]">{r.status}</td>
                                    <td className="p-4 text-white/70">{r.note}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

            <section className="py-10 px-6 container mx-auto max-w-5xl">
                <h2 className="text-3xl font-serif mb-6">Month by month</h2>
                <div className="overflow-x-auto rounded-2xl border border-white/10">
                    <table className="w-full text-left text-sm border-collapse">
                        <thead>
                            <tr className="bg-white/5 text-xs uppercase tracking-widest text-white/50">
                                <th className="p-4 font-medium">When</th>
                                <th className="p-4 font-medium">Shimla to Kinnaur and Spiti</th>
                                <th className="p-4 font-medium">Manali to Kaza (Kunzum)</th>
                                <th className="p-4 font-medium">Sangla to Chitkul</th>
                            </tr>
                        </thead>
                        <tbody>
                            {months.map((m) => (
                                <tr key={m.period} className="border-t border-white/10 align-top">
                                    <td className="p-4 font-semibold">{m.period}</td>
                                    <td className="p-4 text-white/70">{m.shimlaKinnaur}</td>
                                    <td className="p-4 text-white/70">{m.manaliKaza}</td>
                                    <td className="p-4 text-white/70">{m.chitkul}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <p className="text-white/40 text-sm mt-4">
                    Typical patterns from recent years, not fixed dates. Closure dates for the Gramphu to Losar stretch come from orders of the Lahaul and Spiti
                    district administration as reported by <a href="https://www.tribuneindia.com/news/himachal/gramphu-losar-stretch-shut-for-winter-as-spiti-braces-for-isolation" className="underline" rel="noopener" target="_blank">The Tribune</a>.
                </p>
            </section>

            <FaqSection faqs={faqs} title="Road status: common questions" />

            <section className="pb-20 container mx-auto px-6 max-w-4xl">
                <h2 className="text-2xl font-serif mb-6 text-center">Plan the route</h2>
                <div className="flex flex-wrap justify-center gap-3">
                    {[
                        { href: '/best-hotels-in-kalpa', label: 'Hotels in Kalpa' },
                        { href: '/hotels-in-sarahan-near-bhimakali-temple', label: 'Hotels in Sarahan' },
                        { href: '/spiti-valley-hotels-homestays', label: 'Hotels in Kaza and Spiti' },
                        { href: '/winter-spiti-valley-hotels', label: 'Winter Spiti stays' },
                        { href: '/destinations/manali-to-spiti-road-trip', label: 'Manali to Spiti guide' },
                        { href: '/destinations/kinnaur-spiti-road-trip', label: 'Kinnaur and Spiti road trip' },
                    ].map((l) => (
                        <Link key={l.href} href={l.href} className="px-5 py-2 border border-white/20 rounded-full text-white/80 hover:bg-white hover:text-black transition-all text-sm">
                            {l.label}
                        </Link>
                    ))}
                </div>
            </section>
        </main>
    );
}
