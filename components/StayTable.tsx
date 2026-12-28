import Link from 'next/link';
import { Hotel, totalRooms } from '@/lib/data';
import { hotelDisplayName } from '@/lib/hotel-faq';

/** Comparison table for landing pages: built only from facts in lib/data.ts. */
export default function StayTable({ hotels, caption }: { hotels: Hotel[]; caption?: string }) {
    if (!hotels.length) return null;
    return (
        <div className="overflow-x-auto rounded-2xl border border-white/10">
            <table className="w-full text-left text-sm text-white/80 border-collapse">
                {caption && <caption className="text-left text-white/40 text-xs uppercase tracking-widest p-4">{caption}</caption>}
                <thead>
                    <tr className="bg-white/5 text-xs uppercase tracking-widest text-white/50">
                        <th className="p-4 font-medium">Stay</th>
                        <th className="p-4 font-medium">Where</th>
                        <th className="p-4 font-medium">Rooms</th>
                        <th className="p-4 font-medium">View</th>
                        <th className="p-4 font-medium">Best for</th>
                    </tr>
                </thead>
                <tbody>
                    {hotels.map((h) => {
                        const total = totalRooms(h);
                        return (
                            <tr key={h.id} className="border-t border-white/10 align-top">
                                <td className="p-4">
                                    <Link href={`/hotels/${h.id}`} className="text-white font-semibold hover:text-[var(--gold-accent)] underline-offset-4 hover:underline">
                                        {hotelDisplayName(h)}
                                    </Link>
                                </td>
                                <td className="p-4">{h.location}</td>
                                <td className="p-4">
                                    {total ? `${total} rooms` : h.rooms?.length ? `${h.rooms.length} room types` : 'Ask us'}
                                    {h.rooms?.some((r) => /family|4-bed/i.test(r.name)) ? ', family rooms' : ''}
                                    {h.rooms?.some((r) => /group/i.test(r.name)) ? ', group stay with kitchen' : ''}
                                </td>
                                <td className="p-4">{h.view ?? '—'}</td>
                                <td className="p-4 text-white/60">{h.bestFor ?? '—'}</td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}
