import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Contact Us: Plan Your Kinnaur or Spiti Trip',
    description: 'Call or WhatsApp +91 97362 85518, or visit us at Hotel White Nest (Basement), Rogi Road, Kalpa, Kinnaur, HP 172108.',
    alternates: { canonical: '/contact' },
    openGraph: { title: 'Contact Us: Plan Your Kinnaur or Spiti Trip', description: 'Call or WhatsApp +91 97362 85518, or visit us at Hotel White Nest (Basement), Rogi Road, Kalpa, Kinnaur, HP 172108.', url: '/contact' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
