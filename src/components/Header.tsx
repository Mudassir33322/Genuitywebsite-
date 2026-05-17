import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ChevronDown, Terminal, Smartphone, Briefcase, ShieldCheck, ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';
import { SERVICES } from '../data';

const NAV_LINKS = [
  { name: 'Home', href: '/' },
  { name: 'Services', href: '/services', mega: true },
  { name: 'Solutions', href: '/solutions' },
  { name: 'Case Studies', href: '/case-studies' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeMega, setActiveMega] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on navigation
  useEffect(() => {
    setIsOpen(false);
    setActiveMega(null);
  }, [location]);

  return (
    <header
      className={cn(
        'fixed top-0 w-full z-50 transition-all duration-300 border-b',
        isScrolled 
          ? 'bg-white/80 backdrop-blur-md py-4 border-slate-200 shadow-sm'
          : 'bg-transparent py-6 border-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto px-8 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl group-hover:scale-110 transition-transform">
            G
          </div>
          <span className="text-2xl font-bold tracking-tight text-slate-900">
            Genuity<span className="text-blue-600">Web</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-10">
          {NAV_LINKS.map((link) => (
            <div
              key={link.name}
              className="relative group"
              onMouseEnter={() => link.mega && setActiveMega(link.name)}
              onMouseLeave={() => link.mega && setActiveMega(null)}
            >
              <Link
                to={link.href}
                className={cn(
                  'text-sm font-semibold uppercase tracking-tighter transition-colors flex items-center gap-1',
                  location.pathname === link.href ? 'text-blue-600' : 'text-slate-600 hover:text-blue-600'
                )}
              >
                {link.name}
                {link.mega && <ChevronDown className="w-4 h-4" />}
              </Link>

              {link.mega && (
                <AnimatePresence>
                  {activeMega === link.name && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-[600px] bg-white rounded-xl shadow-2xl border border-slate-100 p-6 overflow-hidden"
                    >
                      <div className="grid grid-cols-2 gap-4">
                        {SERVICES.map((service) => (
                          <Link
                            key={service.id}
                            to={`/services#${service.id}`}
                            className="flex items-start gap-4 p-4 rounded-lg hover:bg-slate-50 transition-colors group/item"
                          >
                            <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 group-hover/item:bg-blue-600 group-hover/item:text-white transition-colors">
                              {service.icon === 'terminal' && <Terminal className="w-5 h-5" />}
                              {service.icon === 'smartphone' && <Smartphone className="w-5 h-5" />}
                              {service.icon === 'briefcase' && <Briefcase className="w-5 h-5" />}
                              {service.icon === 'shield-check' && <ShieldCheck className="w-5 h-5" />}
                            </div>
                            <div>
                              <div className="text-sm font-bold text-slate-900 mb-1">{service.title}</div>
                              <div className="text-xs text-slate-500 leading-relaxed">{service.description}</div>
                            </div>
                          </Link>
                        ))}
                      </div>
                      <div className="mt-4 pt-4 border-t border-slate-100">
                        <Link to="/services" className="text-sm font-bold text-blue-600 flex items-center gap-2 hover:underline">
                          View All Services <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              )}
            </div>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <Link
            to="/contact"
            className="bg-blue-600 text-white px-6 py-2.5 rounded-lg text-sm font-bold tracking-tight hover:brightness-110 shadow-lg shadow-blue-600/20 active:scale-95 transition-all"
          >
            Get a Quote
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-slate-900" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-slate-100 overflow-hidden"
          >
            <div className="px-8 py-6 space-y-4">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className={cn(
                    'block text-lg font-bold tracking-tighter transition-colors',
                    location.pathname === link.href ? 'text-blue-600' : 'text-slate-600'
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4">
                <Link
                  to="/contact"
                  className="block w-full bg-blue-600 text-white px-6 py-4 rounded-xl text-center font-bold tracking-tight shadow-xl shadow-blue-600/20"
                >
                  Book Consultation
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
