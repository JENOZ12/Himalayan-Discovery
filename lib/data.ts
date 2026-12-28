export interface Tour {
    id: string;
    title: string;
    price: string;
    days: string;
    route?: string;
    difficulty: string;
    image: string;
    category: string;
    highlights: string[];
    description: string;
    fullDescription?: string;
    idealFor?: string;
    itinerary?: { day: string; title: string; desc: string }[];
    inclusions?: string[];
    exclusions?: string[];
}

export interface Hotel {
    id: string;
    name: string;
    location: string;
    type: string;
    price: string;
    rating: number;
    image: string;
    /** Describes the cover photo for screen readers and image search. */
    imageAlt?: string;
    description: string;
    features?: string[];
    policies?: string[];
    gallery?: string[];
    /** One description per gallery photo, same order as gallery. */
    galleryAlts?: string[];
    /** Room categories as listed on the Himalayan Discovery partner system (b2b.himalayadiscovery.com). */
    rooms?: HotelRoom[];
    /** 24-hour times, e.g. "14:00". */
    checkIn?: string;
    checkOut?: string;
    /** One plain sentence on where the hotel sits, in our own words. */
    setting?: string;
    /** Who the hotel suits best, for comparison tables. */
    bestFor?: string;
    /** The view from the hotel, only where our photos show it. */
    view?: string;
    /** Season or opening note, e.g. closed in winter. */
    season?: string;
}

export interface HotelRoom {
    name: string;
    count?: number;
    note?: string;
}

/** Where to read more about stays in each hotel location. */
export const locationPages: Record<string, { href: string; label: string }> = {
    Kalpa: { href: '/best-hotels-in-kalpa', label: 'Hotels in Kalpa' },
    Sarahan: { href: '/hotels-in-sarahan-near-bhimakali-temple', label: 'Hotels in Sarahan' },
    Rakchham: { href: '/homestays-in-rakchham-kinnaur', label: 'Stays in Rakchham' },
    Kaza: { href: '/spiti-valley-hotels-homestays', label: 'Hotels in Kaza and Spiti' },
};

/** Total rooms, only when every category has a count. */
export const totalRooms = (hotel: Hotel): number | null => {
    if (!hotel.rooms?.length || hotel.rooms.some((r) => r.count === undefined)) return null;
    return hotel.rooms.reduce((sum, r) => sum + (r.count || 0), 0);
};

/** "14:00" -> "2:00 PM" */
export const formatTime = (t: string) => {
    const [h, m] = t.split(':').map(Number);
    const suffix = h >= 12 ? 'PM' : 'AM';
    const hour = h % 12 === 0 ? 12 : h % 12;
    return `${hour}:${String(m).padStart(2, '0')} ${suffix}`;
};

// Helper to generate multiple images
// Helper to generate multiple images
const genericHotels = [
    "/images/generic-room.webp",
    "/images/generic-view.webp",
    "/images/generic-exterior.webp",
    "/images/luxury-amenities.webp",
    "/images/spiti-hotel-hero.webp",
    "/images/kalpa-hero.webp",
    "/images/sarahan-hero.webp"
];

// Helper to check and get random images - simplistic rotation
const getGallery = (startIndex: number) => {
    const gallery = [];
    for (let i = 0; i < 6; i++) {
        gallery.push(genericHotels[(startIndex + i) % genericHotels.length]);
    }
    return gallery;
}

export const tours: Tour[] = [
    {
        id: "spiti-4x4-expedition",
        title: "Spiti 4x4 Expedition",
        price: "On Request",
        days: "8 Days",
        route: "Shimla → Kinnaur → Spiti",
        difficulty: "Moderate",
        image: "/images/spiti-suv.webp",
        category: "Adventure",
        highlights: ["High-altitude Villages", "Chandratal Lake", "Key Monastery", "Comfy 4x4"],
        description: "A comfortable 4x4 expedition through the middle land. From high-altitude villages to the majestic Chandratal Lake.",
        idealFor: "Families, explorers, photographers",
        itinerary: [
            { day: "Day 1", title: "Shimla to Sarahan", desc: "Drive through apple orchards to the gateway of Kinnaur. Visit the Bhimakali Temple." },
            { day: "Day 2", title: "Sarahan to Kalpa", desc: "Views of Kinner Kailash and old suicide point. Stay in the apple country." },
            { day: "Day 3", title: "Kalpa to Kaza via Nako", desc: "Entering Spiti Valley through the desert terrain. Stop at Nako Lake & Gue Mummy." },
            { day: "Day 4", title: "Kaza Sightseeing", desc: "Key Monastery, Kibber, and high altitude villages like Langza & Hikkim." },
            { day: "Day 5", title: "Kaza to Chandratal", desc: "Crossing Kunzum Pass to the moon lake. Camping under the stars." },
            { day: "Day 6", title: "Chandratal to Manali", desc: "The adventurous drive through Batal and Chatru via Atal Tunnel." },
            { day: "Day 7", title: "Manali Leisure", desc: "Explore Old Manali and cafes. Relax after the journey." },
            { day: "Day 8", title: "Departure", desc: "Transfer to Chandigarh/Delhi." }
        ],
        inclusions: ["Comfortable SUV (Innova/Scorpio)", "Standard Hotels/Homestays", "Breakfast & Dinner", "Oxygen Cylinder", "Tour Guide"],
        exclusions: ["Lunch", "Personal Expenses", "Entry Fees", "Tips"]
    },
    {
        id: "spiti-kinnaur-adventure",
        title: "Spiti & Kinnaur Adventure",
        price: "On Request",
        days: "10 Days",
        route: "Shimla → Kinnaur → Spiti → Manali",
        difficulty: "Moderate",
        image: "/visual-journey/dhankar.webp",
        category: "Adventure",
        highlights: ["Sangla Valley", "Chitkul", "Nako Lake", "Kalpa Views"],
        description: "The ultimate road trip combining the lush valleys of Kinnaur with the raw, rugged beauty of Spiti.",
        idealFor: "Long Himalayan journeys",
        itinerary: [
            { day: "Day 1", title: "Shimla to Sarahan", desc: "Start your journey through the lush green hills to the gateway of Kinnaur." },
            { day: "Day 2", title: "Sarahan to Sangla", desc: "Enter the stunning Baspa Valley. Visiting the ancient Kamru Fort." },
            { day: "Day 3", title: "Sangla to Chitkul to Kalpa", desc: "Visit India's last village, Chitkul. Drive to Kalpa for sunset views." },
            { day: "Day 4", title: "Kalpa to Tabo", desc: "Enter Spiti Valley. Visit Nako Lake and the 1000-year-old Tabo Monastery." },
            { day: "Day 5", title: "Tabo to Kaza via Dhankar", desc: "Visit Dhankar Monastery and Pin Valley before reaching Kaza." },
            { day: "Day 6", title: "Kaza Sightseeing", desc: "Langza, Hikkim (highest post office), and Komic (highest village)." },
            { day: "Day 7", title: "Kaza to Chandratal", desc: "Cross Kunzum Pass to the breathtaking Moon Lake." },
            { day: "Day 8", title: "Chandratal to Manali", desc: "Adventurous drive to Manali via Atal Tunnel." },
            { day: "Day 9", title: "Manali Local", desc: "Relaxation and local sightseeing in Manali." },
            { day: "Day 10", title: "Departure", desc: "Drive back to Chandigarh/Delhi." }
        ],
        inclusions: ["All Transfers in SUV", "Accommodation on Twin Share", "Breakfast & Dinner", "Inner Line Permits"],
        exclusions: ["Lunch", "Monastery Entry Fees", "Personal Expenses"]
    },
    {
        id: "shimla-spiti-overland",
        title: "Shimla to Spiti Overland",
        price: "On Request",
        days: "9 Days",
        route: "Shimla → Spiti → Manali",
        difficulty: "Easy-Moderate",
        image: "/visual-journey/nako.webp",
        category: "Road Trip",
        highlights: ["Tabo Monastery", "Dhankar Lake", "Gradual Ascent", "Scenic Highways"],
        description: "Perfect for first-timers. A gradual ascent from Shimla to Spiti allowing for better acclimatization and sightseeing.",
        idealFor: "First-time Spiti travelers",
        itinerary: [
            { day: "Day 1", title: "Arrival in Shimla", desc: "Acclimatize in the Queen of Hills." },
            { day: "Day 2", title: "Shimla to Sarahan", desc: "Drive to the home of Bhimakali Temple." },
            { day: "Day 3", title: "Sarahan to Kalpa", desc: "Spectacular views of the Kinner Kailash range." },
            { day: "Day 4", title: "Kalpa to Nako/Tabo", desc: "Crossing into the high desert landscape." },
            { day: "Day 5", title: "Tabo to Kaza", desc: "Via Dhankar Monastery and Pin Valley." },
            { day: "Day 6", title: "Kaza Exploration", desc: "Ki Monastery and Kibber Village." },
            { day: "Day 7", title: "Kaza to Chandratal", desc: "Camping by the pristine lake." },
            { day: "Day 8", title: "Chandratal to Manali", desc: "Crossing Rohtang or Atal Tunnel." },
            { day: "Day 9", title: "Departure", desc: "End of the journey." }
        ],
        inclusions: ["Transport", "Stay", "Meals (MAP Plan)", "Permits", "Driver Allowances"],
        exclusions: ["Lunch", "GST", "Any Airfare"]
    },
    {
        id: "rohru-spiti-roadtrip",
        title: "Rohru to Spiti Road Trip",
        price: "On Request",
        days: "8 Days",
        route: "Rohru → Pabbar Valley → Spiti",
        difficulty: "Challenging",
        image: "/images/chanshal-pass.webp",
        category: "Offbeat",
        highlights: ["Chanshal Pass", "Pabbar Valley", "Unseen Routes", "No Crowds"],
        description: "For the true adventurer. Cross the mighty Chanshal Pass and enter Spiti via the less-traveled Pabbar Valley.",
        idealFor: "Offbeat & adventure lovers",
        itinerary: [
            { day: "Day 1", title: "Shimla to Rohru", desc: "Drive along the Pabbar river through apple orchards." },
            { day: "Day 2", title: "Rohru to Larot/Chanshal", desc: "Stay near the mighty Chanshal Pass." },
            { day: "Day 3", title: "Crossing Chanshal to Dodra Kwar", desc: "A thrilling off-road experience to remote villages." },
            { day: "Day 4", title: "Dodra to Jakha (Trek/Drive)", desc: "Explore the beautiful Rupin valley." },
            { day: "Day 5", title: "Return to Rohru", desc: "Drive back via Chanshal Pass." },
            { day: "Day 6", title: "Rohru to Rampur", desc: "Connecting to the Sutlej valley." },
            { day: "Day 7", title: "Rampur to Shimla", desc: "Return journey." },
            { day: "Day 8", title: "Departure", desc: "Leave from Shimla." }
        ],
        inclusions: ["4x4 Vehicle", "Camping Gear", "Experienced Guide", "All Meals"],
        exclusions: ["Personal Gear", "Insurance", "Tips"]
    },
    {
        id: "rohru-kinnaur-expedition",
        title: "Rohru to Kinnaur Expedition",
        price: "On Request",
        days: "7 Days",
        route: "Rohru → Kinnaur",
        difficulty: "Moderate",
        image: "/images/kinnaur-valley.webp",
        category: "Cultural",
        highlights: ["Baspa Valley", "Tribal Culture", "Remote Villages", "Apple Orchards"],
        description: "Deep dive into the tribal heart of Himachal. Experience the unique culture and festivals of the Kinnauri people.",
        idealFor: "Cultural explorers",
        itinerary: [
            { day: "Day 1", title: "Shimla to Rohru", desc: "Journey into the apple heartland." },
            { day: "Day 2", title: "Rohru to Sungri to Sarahan", desc: "Crossing the Sungri grandeur." },
            { day: "Day 3", title: "Sarahan to Sangla", desc: "Into the beautiful Baspa Valley." },
            { day: "Day 4", title: "Sangla & Chitkul", desc: "Exploring the last Indian village." },
            { day: "Day 5", title: "Sangla to Kalpa", desc: "Views of the sacred Kinner Kailash." },
            { day: "Day 6", title: "Kalpa to Shimla", desc: "Long drive back via NH-5." },
            { day: "Day 7", title: "Departure", desc: "Tour ends." }
        ],
        inclusions: ["Homestay/Hotel", "Dinner & Breakfast", "Transport", "Local Guide"],
        exclusions: ["Lunch", "Personal expenses"]
    },
    {
        id: "grand-circuit",
        title: "Grand Circuit (Rohru-Kinnaur-Spiti)",
        price: "On Request",
        days: "12 Days",
        route: "Rohru → Kinnaur → Spiti",
        difficulty: "Challenging",
        image: "/images/camping-night.webp",
        category: "Expedition",
        highlights: ["Complete Circuit", "Remote Valleys", "Immersive Journey", "Diverse Lscapes"],
        description: "The magnum opus of Himalayan road trips. A complete circuit covering every shade of the mountains.",
        idealFor: "Serious travelers & explorers",
        itinerary: [
            { day: "Day 1-2", title: "Shimla - Rohru Zone", desc: "Explore Pabbar Valley and Chanshal." },
            { day: "Day 3-4", title: "Kinnaur Valley", desc: "Sungri, Sarahan, endless apple orchards." },
            { day: "Day 5-6", title: "Sangla & Kalpa", desc: "The tribal circuit of lower Kinnaur." },
            { day: "Day 7-9", title: "Spiti Valley", desc: "Nako, Tabo, Kaza, Key Monastery." },
            { day: "Day 10", title: "Chandratal", desc: "Night camping at 14,000 feet." },
            { day: "Day 11", title: "Manali", desc: "The return to civilization." },
            { day: "Day 12", title: "Departure", desc: "From Manali to Chandigarh." }
        ],
        inclusions: ["Dedicated SUV", "All Accommodation", "All Meals", "Permits", "Oxygen"],
        exclusions: ["Flights", "Personal Expenses", "Insurance"]
    }
];

export const hotels: Hotel[] = [
    {
        id: "sarahan-inn",
        name: "SARAHAN INN",
        location: "Sarahan",
        type: "PREMIUM",
        price: "On Request",
        rating: 4,
        image: "/images/hotels/hotel-sarahan-inn/01.webp",
        imageAlt: "Hotel Sarahan Inn, a four-storey hotel on the hillside road into Sarahan",
        description: "Breathtaking mountain views, in-house restaurant, and cozy rooms. Wake up to the majestic Shrikhand Mahadev peak directly from your window.",
        features: ["Mountain View", "Family Friendly", "Free WiFi", "Restaurant", "Hot Water", "Parking"],
        policies: ["No Pets"],
        gallery: [
            "/images/hotels/hotel-sarahan-inn/01.webp",
            "/images/hotels/hotel-sarahan-inn/02.webp",
            "/images/hotels/hotel-sarahan-inn/03.webp",
            "/images/hotels/hotel-sarahan-inn/04.webp",
            "/images/hotels/hotel-sarahan-inn/05.webp",
            "/images/hotels/hotel-sarahan-inn/06.webp",
            "/images/hotels/hotel-sarahan-inn/07.webp",
            "/images/hotels/hotel-sarahan-inn/08.webp"
        ],
        galleryAlts: [
            "Hotel Sarahan Inn, a four-storey hotel on the hillside road into Sarahan",
            "Terrace with flower pots above a deep green valley",
            "Cloud filling the valley below Sarahan at dawn",
            "Rooftop terrace with tables, prayer flags and mountain views",
            "Super Deluxe room with a carved bed and rug",
            "Wood-panelled dining hall with guests at dinner",
            "Deluxe room with a sitting corner and TV",
            "Pine-panelled reception and lobby"
        ],
        rooms: [
            { name: "Super Deluxe Room", count: 9 },
            { name: "Deluxe Room", count: 10 },
            { name: "Semi-Deluxe Room", count: 8 },
            { name: "Dormitory", note: "Beds sold per person, no balcony" }
        ],
        checkIn: "14:00",
        checkOut: "11:00",
        setting: "On the hillside road into Sarahan, the temple village about 85 km before Kalpa on the Shimla to Kinnaur route.",
        bestFor: "Families and groups breaking the drive from Shimla to Kalpa",
        view: "Valley and Shrikhand range from the rooftop terrace"
    },

    {
        id: "white-nest",
        name: "HOTEL WHITE NEST",
        location: "Kalpa",
        type: "PREMIUM",
        price: "On Request",
        rating: 5,
        image: "/images/hotels/white-nest.webp",
        imageAlt: "Hotel White Nest in Kalpa under fresh winter snow",
        description: "Central location with stunning views of the holy Kinner Kailash peak. Experience luxury in the lap of the Himalayas with wooden interiors.",
        features: ["Mountain View", "Family Friendly", "Kinner Kailash View", "Premium Rooms", "Central Location", "Led TV", "Room Service"],
        policies: ["Couples Friendly", "No Smoking in Rooms"],
        gallery: [
            "/images/hotels/white-nest.webp",
            "/images/hotels/hotel-white-nest-kalpa/01.webp",
            "/images/hotels/hotel-white-nest-kalpa/02.webp",
            "/images/hotels/hotel-white-nest-kalpa/03.webp",
            "/images/hotels/hotel-white-nest-kalpa/04.webp",
            "/images/hotels/hotel-white-nest-kalpa/05.webp",
            "/images/hotels/hotel-white-nest-kalpa/06.webp"
        ],
        galleryAlts: [
            "Hotel White Nest in Kalpa under fresh winter snow",
            "Family room with a sofa and two beds at Hotel White Nest",
            "Super Deluxe room panelled in pine",
            "Deluxe double room with a wooden bed",
            "Double room with a Kinnauri rug",
            "Room with a carved wooden headboard",
            "Twin room at Hotel White Nest"
        ],
        rooms: [
            { name: "Super Deluxe Room", count: 3 },
            { name: "Deluxe Room", count: 6 },
            { name: "Classic Room", count: 4, note: "No balcony" },
            { name: "Family Suite", count: 1 },
            { name: "4-Bed Deluxe Room", note: "Sleeps 4" }
        ],
        checkIn: "14:00",
        checkOut: "11:00",
        setting: "On Rogi Road in Kalpa village; the Himalayan Discovery office is in the hotel's basement.",
        bestFor: "Couples and families who want the Kinner Kailash view and the widest choice of rooms",
        view: "Kinner Kailash range"
    },
    {
        id: "him-paradise",
        name: "HOTEL HIM PARADISE",
        location: "Kalpa",
        type: "BUDGET",
        price: "On Request",
        rating: 4,
        image: "/images/hotels/hotel-him-paradise-kalpa/01.webp",
        imageAlt: "Deluxe room at Hotel Him Paradise with a pine-and-brick wall",
        description: "Perfect for families, featuring a restaurant and 24/7 assistance. Enjoy the warm hospitality and delicious local cuisine.",
        features: ["Budget Friendly", "Family Friendly", "Restaurant", "24/7 Assistance", "Power Backup"],
        policies: ["Children Welcome", "Extra Bed Available"],
        gallery: [
            "/images/hotels/hotel-him-paradise-kalpa/01.webp",
            "/images/hotels/him-paradise.webp",
            "/images/hotels/hotel-him-paradise-kalpa/02.webp",
            "/images/hotels/hotel-him-paradise-kalpa/03.webp",
            "/images/hotels/hotel-him-paradise-kalpa/04.webp",
            "/images/hotels/hotel-him-paradise-kalpa/05.webp",
            "/images/hotels/hotel-him-paradise-kalpa/06.webp"
        ],
        galleryAlts: [
            "Deluxe room at Hotel Him Paradise with a pine-and-brick wall",
            "Hotel Him Paradise in Kalpa at night with snow at its entrance",
            "Double bed against pine panelling",
            "Classic room with a carved headboard",
            "Room with warm wood and turquoise walls",
            "Room with a built-in desk and TV",
            "Wide view of a Classic room"
        ],
        rooms: [
            { name: "Deluxe Room", count: 4 },
            { name: "Classic Room", count: 5 },
            { name: "Group stay", note: "Shared kitchen access" }
        ],
        checkIn: "14:00",
        checkOut: "11:00",
        setting: "In Kalpa village, a short walk from the other two Kalpa hotels we work with.",
        bestFor: "Budget trips, families and groups who want a shared kitchen"
    },
    {
        id: "royal-voyages",
        name: "HOTEL ROYAL VOYAGES",
        location: "Kalpa",
        type: "BUDGET",
        price: "On Request",
        rating: 4,
        image: "/images/hotels/hotel-royal-voyages-kalpa/01.webp",
        imageAlt: "The Kinner Kailash range rising above the clouds from a Hotel Royal Voyages balcony",
        description: "Comfortable balcony rooms with hot water and a dedicated travel desk. Arranging your local sightseeing tours right from the reception.",
        features: ["Budget Friendly", "Balcony Rooms", "Hot Water", "Travel Desk", "Car Rental"],
        policies: [],
        gallery: [
            "/images/hotels/hotel-royal-voyages-kalpa/01.webp",
            "/images/hotels/hotel-royal-voyages-kalpa/02.webp",
            "/images/hotels/hotel-royal-voyages-kalpa/03.webp",
            "/images/hotels/hotel-royal-voyages-kalpa/04.webp",
            "/images/hotels/hotel-royal-voyages-kalpa/05.webp",
            "/images/hotels/hotel-royal-voyages-kalpa/06.webp",
            "/images/hotels/hotel-royal-voyages-kalpa/07.webp"
        ],
        galleryAlts: [
            "The Kinner Kailash range rising above the clouds from a Hotel Royal Voyages balcony",
            "A balcony chair facing the peaks at dawn",
            "Buffet counter in the hotel's dining hall",
            "Dining hall with wooden tables and wide windows",
            "Room with a wall of windows onto the mountains",
            "Deluxe double room at Hotel Royal Voyages",
            "Room with twin windows and a writing desk"
        ],
        rooms: [
            { name: "Deluxe Room", count: 6 },
            { name: "Classic Room", count: 7 },
            { name: "Group stay", note: "Shared kitchen access" }
        ],
        checkIn: "14:00",
        checkOut: "11:00",
        setting: "In Kalpa, with balconies that face the Kinner Kailash range.",
        bestFor: "Budget travellers who still want a balcony view of the peaks",
        view: "Kinner Kailash range from the balconies"
    },
    {
        id: "rupin-river-view",
        name: "HOTEL LEGENDARY RUPIN RIVER VIEW",
        location: "Rakchham",
        type: "PREMIUM",
        price: "On Request",
        rating: 4.5,
        image: "/images/hotels/legendary-rupin-river-view-rakchham/01.webp",
        imageAlt: "Rakchham's orchards and the Sangla valley under winter snow, seen from the hotel",
        description: "Situated right on the banks of the Baspa river, offering the best uninterrupted views of the valley. Famous for its wooden architecture and balcony views.",
        features: ["River View", "Balconies", "Bonfire", "Garden", "Parking"],
        policies: ["Couples Welcome", "Breakfast Included"],
        gallery: [
            "/images/hotels/legendary-rupin-river-view-rakchham/01.webp",
            "/images/hotels/legendary-rupin-river-view-rakchham/02.webp",
            "/images/hotels/legendary-rupin-river-view-rakchham/03.webp",
            "/images/hotels/legendary-rupin-river-view-rakchham/04.webp",
            "/images/hotels/legendary-rupin-river-view-rakchham/05.webp"
        ],
        galleryAlts: [
            "Rakchham's orchards and the Sangla valley under winter snow, seen from the hotel",
            "Hotel Legendary Rupin River View, a red-roofed hotel below snow peaks and pine forest in Rakchham",
            "The hotel's front under fresh snow",
            "The Sangla valley and the Baspa river below Rakchham",
            "Restaurant with tall windows onto the forest"
        ],
        rooms: [
            { name: "Executive Room", count: 4 },
            { name: "Deluxe Room", count: 7 },
            { name: "Classic Room", count: 3 },
            { name: "Family Suite", count: 1 },
            { name: "4-Bed Deluxe Room", count: 1, note: "Sleeps 4" }
        ],
        checkIn: "14:00",
        checkOut: "11:00",
        setting: "In Rakchham, on the Baspa river between Sangla and Chitkul in the Sangla valley.",
        bestFor: "Families and small groups visiting Chitkul and the Sangla valley",
        view: "Sangla valley, Baspa river and snow peaks"
    }, {
        id: "shambhu-lodge",
        name: "SHAMBHU LODGE",
        location: "Rakchham",
        type: "PREMIUM",
        price: "On Request",
        rating: 4,
        image: "/images/hotels/the-shambhu-lodge-rakchham/01.webp",
        imageAlt: "The Shambhu Lodge, a stone-and-timber lodge in Rakchham under mountain cloud",
        description: "A warm and welcoming lodge in the beautiful village of Rakchham. Experience the local culture and hospitality.",
        features: ["Mountain View", "Family Friendly", "Valley View", "Home Cooked Food", "Cozy Rooms", "Parking"],
        policies: ["Cash Only"],
        gallery: [
            "/images/hotels/the-shambhu-lodge-rakchham/01.webp",
            "/images/hotels/the-shambhu-lodge-rakchham/02.webp",
            "/images/hotels/the-shambhu-lodge-rakchham/03.webp",
            "/images/hotels/the-shambhu-lodge-rakchham/04.webp"
        ],
        galleryAlts: [
            "The Shambhu Lodge, a stone-and-timber lodge in Rakchham under mountain cloud",
            "The lodge's wooden sun deck facing the forested walls of the Sangla valley",
            "Open-air deck and sitting area at The Shambhu Lodge",
            "A pine-panelled double room at The Shambhu Lodge"
        ],
        rooms: [
            { name: "Super Deluxe Room" },
            { name: "Classic Room" },
            { name: "Group stay", note: "Shared kitchen access" }
        ],
        checkIn: "14:00",
        checkOut: "11:00",
        setting: "A stone-and-timber lodge in Rakchham village in the Sangla valley.",
        bestFor: "Couples and small groups who want a quiet village lodge",
        view: "Forested walls of the Sangla valley from the sun deck"
    },
    {
        id: "palvey",
        name: "HOTEL PALVEY",
        location: "Kaza",
        type: "PREMIUM",
        price: "On Request",
        rating: 4,
        image: "/images/hotels/hotel-palvey-kaza/01.webp",
        imageAlt: "Hotel Palvey's balconied front on a Kaza street below the mountains",
        description: "Known for offering some of the best mountain views in the Spiti Valley. The hotel combines traditional Spitian hospitality with modern comforts, featuring clean, well-furnished rooms with wooden interiors and high-speed Wi-Fi.",
        features: ["Mountain View", "Family Friendly", "Central Location", "Restaurant", "Wooden Interiors", "High-Speed WiFi"],
        policies: ["Cash Payment Preferred", "Couples Friendly"],
        gallery: [
            "/images/hotels/hotel-palvey-kaza/01.webp",
            "/images/hotels/hotel-palvey-kaza/02.webp",
            "/images/hotels/hotel-palvey-kaza/03.webp",
            "/images/hotels/hotel-palvey-kaza/04.webp",
            "/images/hotels/hotel-palvey-kaza/05.webp",
            "/images/hotels/hotel-palvey-kaza/06.webp",
            "/images/hotels/hotel-palvey-kaza/07.webp",
            "/images/hotels/hotel-palvey-kaza/08.webp"
        ],
        galleryAlts: [
            "Hotel Palvey's balconied front on a Kaza street below the mountains",
            "Spiti mountains framed by a room window at Hotel Palvey",
            "Window table looking out over Kaza",
            "Room with a wide window onto the Spiti range",
            "Super Deluxe room with a window seat",
            "Reception with Tibetan thangkas and an endless-knot carving",
            "Dining hall with long wooden tables",
            "Pine-panelled double room"
        ],
        rooms: [
            { name: "Deluxe Room", count: 6 },
            { name: "Super Deluxe Room", count: 6 }
        ],
        checkIn: "14:00",
        checkOut: "11:00",
        setting: "On a street in Kaza town, the main base for Spiti valley trips.",
        bestFor: "Summer Spiti trips based in Kaza",
        view: "Spiti mountains from the room windows",
        season: "Closed in winter. Message us for this season's opening dates."
    },
    {
        id: "delek-house",
        name: "HOTEL DELEK HOUSE",
        location: "Kaza",
        type: "PREMIUM",
        price: "On Request",
        rating: 4.5,
        image: "/images/hotels/the-delek-house-kaza/01.webp",
        imageAlt: "The Delek House among Kaza's rooftops below the bare Spiti mountains",
        description: "A cozy 3-star property in the heart of Kaza, near the D.F.O. Forest Office. Hotel Delek House is renowned for its warm Himalayan hospitality, homely atmosphere, and the in-house restaurant 'Sizzle-In' serving local and multi-cuisine meals. An ideal base for exploring monasteries, markets, and scenic trails.",
        features: ["Mountain View", "Free WiFi", "Restaurant (Sizzle-In)", "Free Parking", "Room Service", "Laundry", "24/7 Front Desk", "Pet Friendly", "Tour Assistance"],
        policies: ["Couples Welcome", "Welcome Drink on Arrival"],
        gallery: [
            "/images/hotels/the-delek-house-kaza/01.webp",
            "/images/hotels/the-delek-house-kaza/02.webp",
            "/images/hotels/the-delek-house-kaza/03.webp",
            "/images/hotels/the-delek-house-kaza/04.webp",
            "/images/hotels/the-delek-house-kaza/05.webp",
            "/images/hotels/the-delek-house-kaza/06.webp",
            "/images/hotels/the-delek-house-kaza/07.webp"
        ],
        galleryAlts: [
            "The Delek House among Kaza's rooftops below the bare Spiti mountains",
            "Front of The Delek House with carved Spitian windows",
            "Dining room with a hand-painted Buddhist mural",
            "Lounge with Tibetan-style ceiling and wooden cabinets",
            "Deluxe double room at The Delek House",
            "Twin room with wooden floors",
            "Super Deluxe room with a writing chair"
        ],
        rooms: [
            { name: "Deluxe Room", count: 6 },
            { name: "Super Deluxe Room", count: 6 },
            { name: "Group stay", note: "Shared kitchen access" }
        ],
        checkIn: "14:00",
        checkOut: "11:00",
        setting: "In the heart of Kaza near the D.F.O. Forest Office, among the town's rooftops.",
        bestFor: "Couples and groups based in Kaza for monastery and village day trips",
        view: "The bare Spiti mountains around Kaza"
    },
    {
        id: "golden-peak",
        name: "GOLDEN PEAK MANALI",
        location: "Manali",
        type: "PREMIUM",
        price: "On Request",
        rating: 4.5,
        image: "https://goldenpeakmanali.com/gallery/1.jpg",
        description: "A serene resort located in the peaceful Prini area of Manali, away from the noise of Mall Road. Breathtaking views of the snow-capped Himalayan peaks, cozy wooden interiors, and personalized service.",
        features: ["Snow Peak Views", "Wooden Interiors", "Restaurant", "Balcony Rooms", "Peaceful Location"],
        policies: ["Check-in: 12 PM", "Check-out: 11 AM", "Couples Friendly"],
        gallery: [
            "https://goldenpeakmanali.com/gallery/1.jpg",
            "https://goldenpeakmanali.com/gallery/2.jpg",
            "https://goldenpeakmanali.com/gallery/3.jpg",
            "https://goldenpeakmanali.com/gallery/4.jpg",
            "https://goldenpeakmanali.com/gallery/5.jpg",
            "https://goldenpeakmanali.com/gallery/6.jpg",
            "https://goldenpeakmanali.com/gallery/7.jpg"
        ]
    }
];

export const reviews = [
    { id: 1, name: "Aarav Patel", tourId: "spiti-4x4-expedition", text: "The Spiti expedition was life-changing. Every turn was a postcard." },
    { id: 2, name: "Sneha Reddy", tourId: "rohru-kinnaur-expedition", text: "Impeccable planning. The homestays in Kinnaur felt like family." },
    { id: 3, name: "Vikram Singh", tourId: "spiti-4x4-expedition", text: "Professional drivers and guides. Felt safe even on the toughest roads." },
    { id: 4, name: "Meera Kapoor", tourId: "shimla-spiti-overland", text: "Chandratal lake at sunrise is a memory I will cherish forever." },
    { id: 5, name: "Rohan Das", tourId: "grand-circuit", text: "The food instructions and acclimatization tips were spot on." },
    { id: 6, name: "Priya Malhotra", tourId: "spiti-kinnaur-adventure", text: "A true Himalayan experience. Not just a tour, but a journey." },
    { id: 7, name: "Amitabh Joshi", tourId: "shimla-spiti-overland", text: "Kaza was vibrant and beautiful. The monastery visits were spiritual." },
    { id: 8, name: "Nisha Gupta", tourId: "rohru-spiti-roadtrip", text: "Highly recommend the offbeat Rohru circuit. Zero crowds, pure nature." },
    { id: 9, name: "Karan Mehta", tourId: "spiti-4x4-expedition", text: "Everything from the SUV to the tents was premium quality." },
    { id: 10, name: "Sanya Iyer", tourId: "spiti-kinnaur-adventure", text: "Best decision to book with them. They know the mountains inside out." },
    { id: 11, name: "Rahul Khanna", tourId: "shimla-spiti-overland", text: "The night sky in Tabo left me speechless. Seamless logistics." },
    { id: 12, name: "Anjali Nair", tourId: "spiti-kinnaur-adventure", text: "Friendly team, great vibes, and unforgettable landscapes." },
    { id: 13, name: "Arjun Rao", tourId: "grand-circuit", text: "The drive through Kunzum Pass was thrilling yet safe. Kudos to the driver." },
    { id: 14, name: "Kavita Sharma", tourId: "spiti-4x4-expedition", text: "Just go for it. value for money and an experience of a lifetime." },
    { id: 15, name: "Vivek Chatterjee", tourId: "rohru-spiti-roadtrip", text: "Authentic local food and warm hospitality everywhere we stayed." },
    { id: 16, name: "Divya Agarwal", tourId: "rohru-spiti-roadtrip", text: "They took us to places that weren't even on Google Maps." },
    { id: 17, name: "Siddharth Jain", tourId: "spiti-kinnaur-adventure", text: "The itinerary was well-paced. Didn't feel rushed at all." },
    { id: 18, name: "Pooja Saxena", tourId: "shimla-spiti-overland", text: "My kids loved the snow and the yaks. Very family-friendly team." },
    { id: 19, name: "Manish Tiwari", tourId: "rohru-spiti-roadtrip", text: "A photographer's paradise. Thank you for stopping at every view point!" },
    { id: 20, name: "Riya Sen", tourId: "rohru-kinnaur-expedition", text: "Chitkul is truly the last village. So peaceful and pristine." },
    { id: 21, name: "Aditya Roy", tourId: "grand-circuit", text: "Grand Circuit is a must for serious travelers. Epic 12 days." },
    { id: 22, name: "Neha Bhatia", tourId: "spiti-4x4-expedition", text: "Safety was their priority. I traveled solo and felt completely secure." },
    { id: 23, name: "Varun Chopra", tourId: "rohru-kinnaur-expedition", text: "The glamping setup in Sangla was luxurious and cozy." },
    { id: 24, name: "Esha Deol", tourId: "grand-circuit", text: "Magical winters in Spiti. The White Spiti tour is a different world." },
    { id: 25, name: "Harsh Vardhan", tourId: "spiti-kinnaur-adventure", text: "Local expertise matters. These guys are the real deal." },
    { id: 26, name: "Zoya Khan", tourId: "grand-circuit", text: "Can't wait to come back for the Ladakh trip next year!" }
];
