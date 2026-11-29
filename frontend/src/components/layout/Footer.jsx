import { useState } from 'react';
import { PlaneTakeoff } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
    const [email, setEmail] = useState('');
    const [subscribed, setSubscribed] = useState(false);

    const handleSubscribe = (e) => {
        e.preventDefault();
        if (!email.trim()) return;
        setSubscribed(true);
        setEmail('');
    };

    return (
        <footer className="glass border-t border-white/10 mt-20 text-gray-300 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="space-y-4">
                    <Link to="/" className="flex items-center gap-2">
                        <PlaneTakeoff className="h-6 w-6 text-blue-400" />
                        <span className="font-bold text-lg bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300">
                            AeroStay
                        </span>
                    </Link>
                    <p className="text-sm text-gray-400">
                        Your ultimate destination for booking luxury flights and premium hotels around the world.
                    </p>
                </div>

                <div>
                    <h3 className="font-semibold text-white mb-4">Quick Links</h3>
                    <ul className="space-y-2 text-sm text-gray-400">
                        <li><Link to="/flights" className="hover:text-blue-400 transition">Search Flights</Link></li>
                        <li><Link to="/hotels" className="hover:text-blue-400 transition">Search Hotels</Link></li>
                        <li><Link to="/dashboard" className="hover:text-blue-400 transition">My Bookings</Link></li>
                    </ul>
                </div>

                <div>
                    <h3 className="font-semibold text-white mb-4">Support</h3>
                    <ul className="space-y-2 text-sm text-gray-400">
                        <li><Link to="/" className="hover:text-blue-400 transition">Help Center</Link></li>
                        <li><Link to="/" className="hover:text-blue-400 transition">Cancellation Policy</Link></li>
                        <li><Link to="/" className="hover:text-blue-400 transition">Contact Us</Link></li>
                    </ul>
                </div>

                <div>
                    <h3 className="font-semibold text-white mb-4">Newsletter</h3>
                    <p className="text-sm text-gray-400 mb-4">Subscribe for the latest travel deals.</p>
                    {subscribed ? (
                        <p className="text-sm text-green-400 bg-green-500/10 border border-green-500/30 rounded-md px-3 py-2">
                            Thanks for subscribing!
                        </p>
                    ) : (
                        <form onSubmit={handleSubscribe} className="flex">
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Email address"
                                className="bg-white/5 border border-white/10 rounded-l-md px-4 py-2 text-sm w-full focus:outline-none focus:border-blue-500"
                            />
                            <button type="submit" className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-r-md text-sm transition">
                                Subscribe
                            </button>
                        </form>
                    )}
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-white/10 text-center text-sm text-gray-500">
                <p>&copy; {new Date().getFullYear()} AeroStay. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
