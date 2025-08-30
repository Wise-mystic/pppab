import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const whatsappUrl = "https://wa.me/233248331650?text=Hello!%20I'd%20like%20to%20get%20a%20quote.";


  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out ${
          isScrolled ? 'h-20 bg-white/80 backdrop-blur-xl shadow-lg' : 'h-24 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-full">
            <Link to="/" className="flex-shrink-0">
              <div className="flex items-center space-x-3">
                <img 
                  src="https://horizons-cdn.hostinger.com/d204806c-92ef-423a-b139-738d9259c45d/76fecc3b65bcfcbef9e376a956018484.png" 
                  alt="Permanent Printing Press Logo" 
                  className={`transition-all duration-300 ${isScrolled ? 'h-12' : 'h-14'}`}
                />
               
              </div>
            </Link>

            <div className="hidden md:flex items-center space-x-1">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`relative font-semibold px-4 py-2 rounded-md transition-colors duration-300 ${
                    location.pathname === item.path
                      ? 'text-primary-orange'
                      : 'text-gray-700 hover:text-primary-orange'
                  }`}
                >
                  {item.name}
                  {location.pathname === item.path && (
                    <motion.div
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-orange"
                      layoutId="underline"
                    />
                  )}
                </Link>
              ))}
            </div>
            
            <div className="hidden md:flex items-center ml-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-button text-sm px-6 py-2"
              >
                Get a Quote
              </a>
            </div>

            <div className="md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-gray-700 hover:text-primary-orange transition-colors p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-orange"
                aria-label="Open menu"
              >
                {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl"
            >
              <div className="px-4 pt-4 pb-8 space-y-2">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    className={`block text-lg font-semibold px-4 py-3 rounded-md transition-colors duration-200 ${
                      location.pathname === item.path
                        ? 'bg-primary-orange/10 text-primary-orange'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
                <div className="px-4 pt-4">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cta-button w-full"
                  >
                    Get a Quote
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
};

export default Navbar;