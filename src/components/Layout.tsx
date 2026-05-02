import { Link, Outlet, useLocation } from "react-router-dom";
import { ShoppingBag, Menu, X, Instagram, Facebook } from "lucide-react";
import { useState, useEffect } from "react";
import { WhatsAppButton } from "./WhatsAppButton";
import { motion, AnimatePresence } from "motion/react";

function FloatingWhatsApp() {
  return (
    <div className="fixed bottom-6 right-6 z-50">
      <WhatsAppButton iconOnly className="!shadow-2xl hover:-translate-y-1" />
    </div>
  );
}

export function Layout() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Men", path: "/shop?dept=Men" },
    { name: "Women", path: "/shop?dept=Women" },
    { name: "Kids", path: "/shop?dept=Kids" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-4" : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold tracking-tighter text-teal-900 font-display">
            DOT.
          </Link>
          
          <nav className="hidden md:flex gap-8">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path}
                className="text-sm font-medium text-gray-600 hover:text-teal-900 transition-colors uppercase tracking-widest"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
             <Link to="/shop" className="text-gray-900 hover:text-teal-900 transition-colors">
                <ShoppingBag className="w-5 h-5" />
             </Link>
          </div>

          <button 
            className="md:hidden text-gray-900"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
           <motion.div 
             initial={{ opacity: 0, y: -20 }}
             animate={{ opacity: 1, y: 0 }}
             exit={{ opacity: 0, y: -20 }}
             className="fixed inset-0 z-50 bg-white p-6 md:hidden flex flex-col"
           >
              <div className="flex justify-between items-center mb-12">
                <Link to="/" className="text-2xl font-bold tracking-tighter text-teal-900 font-display">DOT.</Link>
                <button onClick={() => setMobileMenuOpen(false)}>
                  <X className="w-6 h-6 text-gray-900" />
                </button>
              </div>
              <div className="flex flex-col gap-6 text-2xl font-display font-medium">
                {navLinks.map((link) => (
                  <Link 
                    key={link.name} 
                    to={link.path}
                    className="text-gray-900 border-b border-gray-100 pb-4"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
           </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-1">
        <Outlet />
      </main>

      <FloatingWhatsApp />

      <footer className="bg-[#0B2F2F] text-white pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-2xl font-bold tracking-tighter font-display mb-6">DOT.</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Minimal style, maximum impact. Premium clothing brand based in Karachi.
            </p>
            <div className="flex gap-4">
               <a href="https://www.instagram.com/d.o.t_pk" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors" aria-label="Instagram">
                 <Instagram className="w-5 h-5" />
               </a>
               <a href="https://www.facebook.com/DotElevateYourEveryday?utm_source=ig&utm_medium=social&utm_content=link_in_bio" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors" aria-label="Facebook">
                 <Facebook className="w-5 h-5" />
               </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-6 uppercase tracking-widest text-xs text-gray-300">Shop</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><Link to="/categories" className="hover:text-white transition-colors">All Categories</Link></li>
              <li><Link to="/shop" className="hover:text-white transition-colors">New Arrivals</Link></li>
              <li><Link to="/shop" className="hover:text-white transition-colors">Best Sellers</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-6 uppercase tracking-widest text-xs text-gray-300">Brand</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
              <li><Link to="#" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="#" className="hover:text-white transition-colors">FAQ</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-6 uppercase tracking-widest text-xs text-gray-300">Contact</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li>0334 3862848</li>
              <li>dot101023@gmail.com</li>
              <li className="leading-relaxed">G-13, AQ Supermarket<br/>Opposite Imtiaz Mega Mall<br/>Bahria Town Karachi</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-teal-800 text-sm text-gray-500 flex flex-col md:flex-row justify-between items-center">
          <p>&copy; {new Date().getFullYear()} DOT. Clothing. All rights reserved.</p>
          <div className="flex items-center gap-2 mt-4 md:mt-0">
             <span className="text-yellow-500">★★★★★</span>
             <span>5.0 Rating</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
