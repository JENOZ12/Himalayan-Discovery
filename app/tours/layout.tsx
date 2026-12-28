import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Spiti and Kinnaur Tour Packages: Road Trips & 4x4 Expeditions',
    description: 'Spiti and Kinnaur road trips from Shimla, Rohru and Manali, run by a local team based in Kalpa. Day-by-day itineraries, stays, permits and drivers included.',
    alternates: { canonical: '/tours' },
    openGraph: { title: 'Spiti and Kinnaur Tour Packages: Road Trips & 4x4 Expeditions', description: 'Spiti and Kinnaur road trips from Shimla, Rohru and Manali, run by a local team based in Kalpa. Day-by-day itineraries, stays, permits and drivers included.', url: '/tours' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
