import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PlaneTakeoff, LogIn, Menu, X, UserCircle, LogOut, LayoutDashboard } from 'lucide-react';
import { AuthContext } from '../../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const handleLogout = () => {
        logout();
        setDropdownOpen(false);
        setMobileMenuOpen(false);
        navigate('/');
    };

    const firstName = user?.name ? user.name.split(' ')[0] : 'Account';

    return (
        <nav className="fixed w-full z-50 glass border-b border-white/10 top-0 left-0">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex items-center">
                        <Link to="/" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2 group">
                            <PlaneTakeoff className="h-8 w-8 text-blue-400 group-hover:text-blue-300 transition-colors" />
                            <span className="font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300">
                                AeroStay
                            </span>
                        </Link>
                    </div>

                    <div className="hidden md:flex items-center gap-8">
                        <Link to="/flights" className="text-gray-300 hover:text-white transition-colors">Flights</Link>
                        <Link to="/hotels" className="text-gray-300 hover:text-white transition-colors">Hotels</Link>
                    </div>

                    <div className="hidden md:flex items-center gap-4 relative">
                        {user ? (
                            <div className="relative">
                                <button
                                    type="button"
                                    onClick={() => setDropdownOpen(!dropdownOpen)}
                                    className="flex items-center gap-2 text-white bg-white/10 hover:bg-white/20 px-4 py-2 rounded-full border border-white/10 transition-colors"
                                >
                                    <UserCircle className="w-5 h-5" />
                                    <span className="font-medium text-sm">{firstName}</span>
                                </button>

                                {dropdownOpen && (
                                    <div className="absolute right-0 mt-2 w-48 glass-panel rounded-xl border border-white/10 shadow-2xl py-2 flex flex-col items-start overflow-hidden">
                                        <Link
                                            to="/dashboard"
                                            onClick={() => setDropdownOpen(false)}
                                            className="w-full text-left px-4 py-2 hover:bg-white/10 text-sm text-gray-200 flex items-center gap-2"
                                        >
                                            <LayoutDashboard className="w-4 h-4" /> Dashboard
                                        </Link>
                                        {user.isAdmin && (
                                            <Link
                                                to="/admin"
                                                onClick={() => setDropdownOpen(false)}
                                                className="w-full text-left px-4 py-2 hover:bg-white/10 text-sm text-gray-200 flex items-center gap-2 border-b border-white/10"
                                            >
                                                <UserCircle className="w-4 h-4" /> Admin Panel
                                            </Link>
                                        )}
                                        <button
                                            type="button"
                                            onClick={handleLogout}
                                            className="w-full text-left px-4 py-2 hover:bg-white/10 text-sm text-red-400 flex items-center gap-2"
                                        >
                                            <LogOut className="w-4 h-4" /> Sign Out
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <>
                                <Link to="/login" className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors px-3 py-2">
                                    <LogIn className="h-4 w-4" />
                                    <span>Login</span>
                                </Link>
                                <Link to="/register" className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-full font-medium transition-all shadow-[0_0_15px_rgba(59,130,246,0.5)] hover:shadow-[0_0_25px_rgba(59,130,246,0.6)]">
                                    Sign Up
                                </Link>
                            </>
                        )}
                    </div>

                    <div className="md:hidden flex items-center">
                        <button
                            type="button"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            aria-label="Toggle navigation menu"
                            className="text-gray-300 hover:text-white p-1"
                        >
                            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>

                {mobileMenuOpen && (
                    <div className="md:hidden pb-4 pt-2 border-t border-white/10 flex flex-col gap-2">
                        <Link to="/flights" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/5">
                            Flights
                        </Link>
                        <Link to="/hotels" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/5">
                            Hotels
                        </Link>
                        {user ? (
                            <>
                                <Link to="/dashboard" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/5 flex items-center gap-2">
                                    <LayoutDashboard className="w-4 h-4" /> Dashboard
                                </Link>
                                {user.isAdmin && (
                                    <Link to="/admin" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/5 flex items-center gap-2">
                                        <UserCircle className="w-4 h-4" /> Admin Panel
                                    </Link>
                                )}
                                <button
                                    type="button"
                                    onClick={handleLogout}
                                    className="text-left px-3 py-2 rounded-lg text-red-400 hover:bg-white/5 flex items-center gap-2"
                                >
                                    <LogOut className="w-4 h-4" /> Sign Out
                                </button>
                            </>
                        ) : (
                            <div className="flex flex-col gap-2 pt-2 border-t border-white/10">
                                <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/5">
                                    Login
                                </Link>
                                <Link to="/register" onClick={() => setMobileMenuOpen(false)} className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-center font-medium">
                                    Sign Up
                                </Link>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
