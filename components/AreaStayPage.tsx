import Link from 'next/link';
import type { ReactNode } from 'react';
import type { Hotel } from '@/lib/data';
import type { QA } from '@/lib/hotel-faq';
import FaqSection from '@/components/FaqSection';
import StayTable from '@/components/StayTable';

export interface AreaSection {
    heading: string;
    body: ReactNode;
}

/** Shared layout for answer-first stay pages (Sangla, Chitkul, Reckong Peo). */
export default function AreaStayPage({
    eyebrow,
    title,
    heroImage,
    heroAlt,
    answer,
    hotels,
    tableHeading,
    sections,
    faqs,
    faqTitle,
    related,
}: {
    eyebrow: string;
    title: string;
    heroImage: string;
    heroAlt: string;
    answer: ReactNode;
    hotels: Hotel[];
    tableHeading: string;
    sections: AreaSection[];
    faqs: QA[];
    faqTitle: string;
    related: { href: string; label: string }[];
}) {
    return (
        <main className="min-h-screen bg-[var(--background)] selection:text-black selection:bg-[var(--gold-accent)]">
            <section className="relative h-[55vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0">
                    <img src={heroImage} alt={heroAlt} className="w-full h-full object-cover brightness-[0.4]" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)] via-transparent to-transparent" />
                </div>
                <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
                    <span className="block text-[var(--gold-accent)] font-mono text-xs uppercase tracking-[0.2em] mb-4">{eyebrow}</span>
                    <h1 className="text-4xl md:text-6xl font-serif text-white leading-tight">{title}</h1>
                </div>
            </section>

            <section className="pt-16 pb-8 px-6 container mx-auto max-w-4xl">
                <div className="text-xl md:text-2xl text-white/85 leading-relaxed">{answer}</div>
                <p className="text-white/40 text-sm mt-4">Updated December 2026 by the Himalayan Discovery team in Kalpa, Kinnaur.</p>
            </section>

            <section className="py-10 px-6 container mx-auto max-w-5xl">
                <h2 className="text-3xl font-serif text-white mb-6">{tableHeading}</h2>
                <StayTable hotels={hotels} />
            </section>

            {sections.map((s) => (
                <section key={s.heading} className="py-10 px-6 container mx-auto max-w-4xl">
                    <h2 className="text-3xl font-serif text-white mb-6">{s.heading}</h2>
                    <div className="prose prose-invert prose-lg max-w-none text-white/65">{s.body}</div>
                </section>
            ))}

            <FaqSection faqs={faqs} title={faqTitle} />

            <section className="pb-16 container mx-auto px-6 max-w-4xl">
                <h2 className="text-2xl font-serif text-white mb-6 text-center">Related pages</h2>
                <div className="flex flex-wrap justify-center gap-3">
                    {related.map((l) => (
                        <Link key={l.href} href={l.href} className="px-5 py-2 border border-white/20 rounded-full text-white/80 hover:bg-white hover:text-black transition-all text-sm">
                            {l.label}
                        </Link>
                    ))}
                </div>
            </section>

            <section className="py-20 bg-[var(--gold-accent)] text-black text-center px-6">
                <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Ask a local team in Kalpa</h2>
                <p className="max-w-2xl mx-auto text-black/70 mb-8 text-lg">Send your dates and group size on WhatsApp (+91 97362 85518). We reply with what is free and the rate.</p>
                <Link href="/contact" className="inline-block px-10 py-4 bg-black text-white font-bold uppercase tracking-widest rounded-full hover:scale-105 transition-transform">
                    Ask for a quote
                </Link>
            </section>
        </main>
    );
}
