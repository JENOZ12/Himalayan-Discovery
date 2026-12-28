import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Hotels & Homestays in Kinnaur and Spiti: Kalpa, Rakchham, Sarahan, Kaza',
    description: 'Hand-picked hotels and homestays in Kalpa, Rakchham, Sarahan and Kaza, checked by our team in Kalpa. Kinner Kailash view rooms, family stays and budget options. Book direct.',
    alternates: { canonical: '/hotels' },
    openGraph: { title: 'Hotels & Homestays in Kinnaur and Spiti: Kalpa, Rakchham, Sarahan, Kaza', description: 'Hand-picked hotels and homestays in Kalpa, Rakchham, Sarahan and Kaza, checked by our team in Kalpa. Kinner Kailash view rooms, family stays and budget options. Book direct.', url: '/hotels' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
