import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'About Us: Local Travel Team in Kalpa, Kinnaur',
    description: 'Himalayan Discovery is a travel team based in Kalpa, Kinnaur. We plan Kinnaur and Spiti trips and book stays we have checked ourselves.',
    alternates: { canonical: '/about' },
    openGraph: { title: 'About Us: Local Travel Team in Kalpa, Kinnaur', description: 'Himalayan Discovery is a travel team based in Kalpa, Kinnaur. We plan Kinnaur and Spiti trips and book stays we have checked ourselves.', url: '/about' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
