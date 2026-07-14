import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Button from './Button';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Tournaments', path: '/tournaments' },
    { name: 'Teams', path: '/teams' },
    { name: 'Services', path: '/services' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out animate-fade-in-down ${isScrolled ? 'bg-medaan-bg/95 backdrop-blur-md border-b border-white/10 py-3' : 'bg-transparent py-6'}`}>
      <div className="w-full px-6 md:px-16 lg:px-24">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <img 
              src="https://medaan-esports-2.vercel.app/images/Logo.jpg" 
              alt="Medaan Esports Logo" 
              className="site-logo bg-black border border-white/10 group-hover:border-medaan-primary/50 transition-colors shadow-lg" 
            />
            <span className="font-display text-2xl tracking-wider text-white group-hover:text-medaan-secondary transition-colors uppercase">MEDAAN ESPORTS</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-bold uppercase tracking-wider transition-colors duration-200 ${isActive(link.path) ? 'text-medaan-secondary' : 'text-gray-300 hover:text-white'}`}
              >
                {link.name}
              </Link>
            ))}
            <Link to="/tournaments">
              <Button size="sm" variant="primary" className="rounded-none skew-x-[-10deg]" as="div">
                <span className="skew-x-[10deg]">Join Now</span>
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-300 hover:text-white focus:outline-none"
            >
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-medaan-bg/95 backdrop-blur-xl border-b border-white/10 absolute top-full left-0 right-0 animate-fade-in-down h-screen">
          <div className="px-6 py-8 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block px-4 py-3 rounded-none skew-x-[-5deg] text-lg font-bold uppercase tracking-wider ${isActive(link.path) ? 'text-black bg-medaan-secondary' : 'text-gray-300 hover:text-white hover:bg-white/5'}`}
              >
                <span className="skew-x-[5deg] inline-block">{link.name}</span>
              </Link>
            ))}
            <div className="pt-6">
              <Link to="/tournaments" onClick={() => setIsMobileMenuOpen(false)}>
                <Button fullWidth className="rounded-none skew-x-[-5deg] text-xl py-4" as="div">
                  <span className="skew-x-[5deg]">Join Tournaments</span>
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;