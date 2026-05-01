import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu and handle hash scrolling on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    if (location.hash) {
      setTimeout(() => {
        const element = document.getElementById(location.hash.slice(1));
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else if (location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [location.pathname, location.hash]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/#about' },
    { name: 'Services', path: '/services/lasik' },
    { name: 'Doctors', path: '/doctors' },
    { name: 'Contact', path: '/book' },
  ];

  const isHome = location.pathname === '/';
  const transparentNav = isHome && !isScrolled;

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          transparentNav
            ? 'bg-transparent py-6'
            : 'bg-white/75 backdrop-blur-lg shadow-sm border-b border-white/20 py-3'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-8 lg:px-16 flex justify-between items-center">
          {/* Left: Logo */}
          <div className="flex-1 flex justify-start">
            <Link to="/" className={`font-display font-bold text-[24px] tracking-[0.05em] transition-colors flex-shrink-0 translate-y-[1px] ${transparentNav ? 'text-white' : 'text-navy'}`}>
              ClearVision
            </Link>
          </div>

          {/* Center: Nav Links */}
          <div className="hidden md:flex flex-[2] justify-center">
            <div className={`flex items-center gap-1 rounded-full px-2 py-1.5 transition-colors ${transparentNav ? 'bg-white/10 backdrop-blur-md border border-white/20' : ''}`}>
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`font-sans font-medium text-[14px] px-5 py-2 rounded-full transition-all ${
                    transparentNav
                      ? (link.name === 'Home' ? 'bg-white text-navy font-semibold' : 'text-white/90 hover:text-white hover:bg-white/10')
                      : 'text-charcoal hover:bg-navy/5'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Right: CTA */}
          <div className="flex-1 flex justify-end items-center gap-4">
            <Link
              to="/book"
              className={`font-sans font-medium text-[14px] px-[24px] py-[12px] rounded-full flex items-center gap-2 transition-all shadow-md hover:scale-[1.02] ${
                transparentNav
                  ? 'bg-white text-navy'
                  : 'bg-teal text-white shadow-glow hover:bg-teal-light'
              }`}
            >
              <Phone size={16} />
              Call Now
            </Link>
            
            <button
              className="md:hidden"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={24} className={transparentNav ? 'text-white' : 'text-navy'} />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] bg-white flex flex-col pt-6 px-6"
          >
            <div className="flex justify-between items-center mb-12">
              <Link to="/" className="font-display font-bold text-[20px] text-navy">
                ClearVision
              </Link>
              <button
                className="text-navy"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
              >
                <X size={24} />
              </button>
            </div>
            
            <div className="flex flex-col gap-6">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + index * 0.1, duration: 0.3 }}
                >
                  <Link
                    to={link.path}
                    className="font-display font-bold text-[28px] text-navy block"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.3 }}
                className="mt-8"
              >
                <Link
                  to="/book"
                  className="bg-teal text-white font-sans font-medium text-[16px] px-8 py-4 rounded-full shadow-glow block text-center"
                >
                  Book Now
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
