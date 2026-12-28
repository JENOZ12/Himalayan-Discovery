import { faqJsonLd, type QA } from '@/lib/hotel-faq';

/** FAQPage schema for a page whose FAQ is already written out in its JSX. Keep the text identical to what is shown. */
export default function FaqSchema({ faqs }: { faqs: QA[] }) {
    return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faqs)) }} />;
}
