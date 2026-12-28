import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Kinnaur and Spiti Travel Guides: Kalpa, Chitkul, Kaza, Chandratal',
    description: 'Travel guides for Kinnaur and Spiti Valley: when to go, road conditions, permits, where to stay and what to see in Kalpa, Chitkul, Kaza, Pin Valley and Chandratal.',
    alternates: { canonical: '/destinations' },
    openGraph: { title: 'Kinnaur and Spiti Travel Guides: Kalpa, Chitkul, Kaza, Chandratal', description: 'Travel guides for Kinnaur and Spiti Valley: when to go, road conditions, permits, where to stay and what to see in Kalpa, Chitkul, Kaza, Pin Valley and Chandratal.', url: '/destinations' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
