import { faqJsonLd, type QA } from '@/lib/hotel-faq';

/**
 * Visible FAQ plus matching FAQPage schema. Use one per page so the schema
 * always matches what readers see.
 */
export default function FaqSection({ faqs, title = 'Frequently asked questions' }: { faqs: QA[]; title?: string }) {
    if (!faqs.length) return null;
    return (
        <section className="py-20 container mx-auto px-6 max-w-3xl">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faqs)) }} />
            <h2 className="text-3xl font-serif text-white mb-10 text-center">{title}</h2>
            <div className="space-y-6">
                {faqs.map((f) => (
                    <div key={f.question} className="bg-white/5 border border-white/10 p-6 rounded-xl">
                        <h3 className="text-lg font-bold text-white mb-2">{f.question}</h3>
                        <p className="text-white/60">{f.answer}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}
