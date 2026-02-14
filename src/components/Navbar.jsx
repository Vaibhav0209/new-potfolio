import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'Services', path: '/services' },
        { name: 'Process', path: '/#process' },
        { name: 'Testimonials', path: '/#testimonials' },
        { name: 'Contact', path: '/contact' },
    ];

    return (
        <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-md shadow-sm z-50">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <div className="flex justify-between items-center h-20">
                    {/* Logo */}
                    <div className="flex-shrink-0 flex items-center">
                        <Link to="/" className="font-bold text-2xl tracking-tighter flex items-center">
                            <span className="text-primary text-4xl">.</span>
                            <span className="text-secondary">Try</span>
                            <span className="text-primary">do</span>
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-center space-x-8">
                            {navLinks.map((link) => {
                                const isHash = link.path.includes('#');
                                if (isHash) {
                                    return (
                                        <a
                                            key={link.name}
                                            href={link.path}
                                            className="text-gray-700 hover:text-primary px-3 py-2 text-sm font-black transition-colors duration-300 uppercase tracking-wide"
                                        >
                                            {link.name}
                                        </a>
                                    );
                                }
                                return (
                                    <Link
                                        key={link.name}
                                        to={link.path}
                                        className={`px-3 py-2 text-sm font-black transition-colors duration-300 uppercase tracking-wide ${location.pathname === link.path ? 'text-primary' : 'text-gray-700 hover:text-primary'
                                            }`}
                                    >
                                        {link.name}
                                    </Link>
                                );
                            })}
                            <Link to="/" className="bg-secondary text-white px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-widest hover:bg-primary hover:text-secondary transition-all transform hover:scale-105 shadow-md">
                                Hire Me
                            </Link>
                        </div>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="-mr-2 flex md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            type="button"
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-primary focus:outline-none"
                        >
                            <span className="sr-only">Open main menu</span>
                            {!isOpen ? (
                                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            ) : (
                                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white shadow-lg border-t border-gray-50">
                        {navLinks.map((link) => {
                            const isHash = link.path.includes('#');
                            if (isHash) {
                                return (
                                    <a
                                        key={link.name}
                                        href={link.path}
                                        className="text-gray-700 hover:text-primary block px-3 py-2 rounded-md text-base font-bold uppercase tracking-wide"
                                        onClick={() => setIsOpen(false)}
                                    >
                                        {link.name}
                                    </a>
                                );
                            }
                            return (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    className={`block px-3 py-2 rounded-md text-base font-bold uppercase tracking-wide ${location.pathname === link.path ? 'text-primary' : 'text-gray-700 hover:text-primary'
                                        }`}
                                    onClick={() => setIsOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            );
                        })}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
