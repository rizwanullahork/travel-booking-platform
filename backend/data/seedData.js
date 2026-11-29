const today = new Date();
const tomorrow = new Date(today);
tomorrow.setDate(tomorrow.getDate() + 1);
const nextWeek = new Date(today);
nextWeek.setDate(nextWeek.getDate() + 7);

export const users = [
    {
        name: 'Admin User',
        email: 'admin@travel.com',
        password: 'password123',
        isAdmin: true,
    },
    {
        name: 'John Doe',
        email: 'john@example.com',
        password: 'password123',
        isAdmin: false,
    },
];

export const flights = [
    {
        airline: 'Emirates',
        airlineLogo: 'https://upload.wikimedia.org/wikipedia/commons/d/d0/Emirates_logo.svg',
        flightNumber: 'EK101',
        origin: 'New York (JFK)',
        destination: 'Dubai (DXB)',
        departureTime: tomorrow,
        arrivalTime: new Date(tomorrow.getTime() + 12 * 60 * 60 * 1000), // 12 hours later
        price: 850,
        totalSeats: 300,
        availableSeats: 45,
    },
    {
        airline: 'Qatar Airways',
        airlineLogo: 'https://upload.wikimedia.org/wikipedia/en/2/22/Qatar_Airways_logo.svg',
        flightNumber: 'QR202',
        origin: 'London (LHR)',
        destination: 'Tokyo (NRT)',
        departureTime: nextWeek,
        arrivalTime: new Date(nextWeek.getTime() + 14 * 60 * 60 * 1000),
        price: 1100,
        totalSeats: 250,
        availableSeats: 120,
    },
    {
        airline: 'Singapore Airlines',
        airlineLogo: 'https://upload.wikimedia.org/wikipedia/en/6/6b/Singapore_Airlines_Logo_2.svg',
        flightNumber: 'SQ303',
        origin: 'Singapore (SIN)',
        destination: 'Sydney (SYD)',
        departureTime: tomorrow,
        arrivalTime: new Date(tomorrow.getTime() + 8 * 60 * 60 * 1000),
        price: 550,
        totalSeats: 280,
        availableSeats: 21,
    },
];

export const hotels = [
    {
        name: 'Burj Al Arab',
        location: 'Dubai, UAE',
        description: 'Luxury 7-star hotel with stunning ocean views and premium suites.',
        rating: 4.9,
        pricePerNight: 1200,
        images: ['https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1600&auto=format&fit=crop'],
        amenities: ['Pool', 'Spa', 'Free WiFi', 'Gym', 'Restaurant'],
    },
    {
        name: 'The Ritz-Carlton',
        location: 'Tokyo, Japan',
        description: 'Elegant luxury hotel located in the heart of Tokyo with panoramic city views.',
        rating: 4.8,
        pricePerNight: 850,
        images: ['https://images.unsplash.com/photo-1542314831-c6a4d14d8629?q=80&w=1600&auto=format&fit=crop'],
        amenities: ['Spa', 'Fitness Center', 'Bar', 'Room Service'],
    },
    {
        name: 'Marina Bay Sands',
        location: 'Singapore',
        description: 'Iconic resort complex featuring the world-famous infinity pool.',
        rating: 4.7,
        pricePerNight: 650,
        images: ['https://images.unsplash.com/photo-1583196884690-3cb83e3aa9d7?q=80&w=1600&auto=format&fit=crop'],
        amenities: ['Infinity Pool', 'Casino', 'Shopping Mall', 'Spa'],
    },
];
