import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone, Sun, Zap, Info, Briefcase, DollarSign, BookOpen, MessageSquare, HelpCircle, Calendar, MapPin } from 'lucide-react';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Residential', path: '/residential' },
  { name: 'Commercial', path: '/commercial' },
  { name: 'Battery Backup', path: '/battery' },
  { name: 'Financing', path: '/financing' },
  { name: 'Case Studies', path: '/case-studies' },
  { name: 'About', path: '/about' },
];

export function Navbar({ transparent = false }: { transparent?: boolean }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isTransparent = transparent && !scrolled;
  const navTextColor = isTransparent ? 'text-white' : 'text-brand-navy';
  const logoSrc = isTransparent 
    ? "https://lh3.googleusercontent.com/d/1lpfvwtjvv76tQY3O3aaJD3q5-le9rhUZ" 
    : "https://lh3.googleusercontent.com/d/1__RXBZwlHBpAh1WI0w2qS-iVyrjf4lCw";

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-2 md:py-3' : isTransparent ? 'bg-transparent py-3 md:py-5' : 'bg-white py-3 md:py-4 shadow-sm'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center group">
            <img 
              src={logoSrc} 
              alt="Essential Solar Jamaica Logo"
              className="h-11 md:h-18 w-auto object-contain transition-all duration-300"
              referrerPolicy="no-referrer"
            />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-xs font-bold uppercase tracking-widest hover:text-brand-yellow transition-colors ${
                  location.pathname === link.path 
                    ? 'text-brand-yellow' 
                    : navTextColor
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link 
              to="/book" 
              className="bg-brand-yellow text-brand-navy px-6 py-3 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-brand-navy hover:text-white transition-all shadow-lg hover:shadow-brand-yellow/20"
            >
              Assessment
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="lg:hidden p-2" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? (
              <X className={navTextColor} />
            ) : (
              <Menu className={navTextColor} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-b border-gray-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-4 text-sm font-bold uppercase tracking-widest text-brand-navy hover:bg-gray-50 border-b border-gray-50 last:border-0"
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/book"
                onClick={() => setIsOpen(false)}
                className="mt-4 block w-full bg-brand-navy text-white text-center py-4 rounded-xl font-bold uppercase tracking-widest text-xs"
              >
                Free Solar Assessment
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="bg-brand-navy text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <Link to="/" className="inline-block mb-6">
              <img 
                src="https://lh3.googleusercontent.com/d/1lpfvwtjvv76tQY3O3aaJD3q5-le9rhUZ" 
                alt="Essential Solar Jamaica Logo"
                className="h-20 w-auto object-contain"
                referrerPolicy="no-referrer"
              />
            </Link>
            <p className="text-white/60 leading-relaxed max-w-sm">
              Helping Jamaican homeowners and businesses reduce electricity bills, gain backup power, and achieve energy independence through reliable solar systems.
            </p>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg mb-6 tracking-wide">Solutions</h4>
            <ul className="space-y-4 text-white/60">
              <li><Link to="/residential" className="hover:text-brand-yellow transition-colors">Residential Solar</Link></li>
              <li><Link to="/commercial" className="hover:text-brand-yellow transition-colors">Commercial Solar</Link></li>
              <li><Link to="/battery" className="hover:text-brand-yellow transition-colors">Battery Backup</Link></li>
              <li><Link to="/financing" className="hover:text-brand-yellow transition-colors">Financing Plans</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg mb-6 tracking-wide">Company</h4>
            <ul className="space-y-4 text-white/60">
              <li><Link to="/about" className="hover:text-brand-yellow transition-colors">Our Mission</Link></li>
              <li><Link to="/case-studies" className="hover:text-brand-yellow transition-colors">Case Studies</Link></li>
              <li><Link to="/faq" className="hover:text-brand-yellow transition-colors">Frequently Asked</Link></li>
              <li><Link to="/contact" className="hover:text-brand-yellow transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg mb-6 tracking-wide">Contact Kingston</h4>
            <ul className="space-y-4 text-white/60">
              <li className="flex items-start gap-3">
                <Info className="w-5 h-5 text-brand-yellow shrink-0 mt-1" />
                <span>123 Hope Road, Kingston 6, Jamaica</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-brand-yellow shrink-0" />
                <span>+1 (876) 555-SOLAR</span>
              </li>
              <li className="flex items-center gap-3">
                <MessageSquare className="w-5 h-5 text-brand-yellow shrink-0" />
                <span>info@essentialsolar.jm</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/40 uppercase tracking-widest font-bold">
          <p>© 2026 Essential Solar Systems Jamaica. All Rights Reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function Layout({ children, transparentNav = false }: { children: React.ReactNode, transparentNav?: boolean }) {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar transparent={transparentNav} />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
      {/* Floating WhatsApp CTA */}
      <a 
        href="#" 
        className="fixed bottom-6 right-6 z-40 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center group"
      >
        <MessageSquare className="w-6 h-6" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-3 transition-all duration-500 font-bold whitespace-nowrap text-xs uppercase tracking-widest">
          Chat with an Expert
        </span>
      </a>
    </div>
  );
}
