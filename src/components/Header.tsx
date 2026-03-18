import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Package } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Track Shipment", href: "#tracking" },
  { label: "Pricing", href: "#pricing" },
  { label: "About Us", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-navy/90 backdrop-blur-lg border-b border-navy-foreground/10">
      
      <div className="container flex items-center justify-between h-16 md:h-20 px-4 sm:px-6 lg:px-8">
        
        {/* Logo */}
        <a href="#home" className="flex items-center gap-2 text-navy-foreground">
          <Package className="w-6 h-6 sm:w-7 sm:h-7 text-ocean" />
          <span className="font-display text-lg sm:text-xl font-bold tracking-tight">
            SwiftShip
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-2">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3 py-2 text-sm text-navy-foreground/70 hover:text-navy-foreground transition-colors font-medium"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Button */}
        <div className="hidden md:block">
          <Button variant="hero" size="lg" className="px-6 py-5 text-sm">
            Get a Quote
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-navy-foreground p-2 rounded-md hover:bg-navy-foreground/10 transition"
          aria-label="Toggle menu"
        >
          {mobileOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-navy/95 backdrop-blur-lg border-t border-navy-foreground/10"
          >
            <nav className="container flex flex-col py-4 px-4 sm:px-6 gap-2">
              
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="px-3 py-3 rounded-md text-navy-foreground/80 hover:text-navy-foreground hover:bg-navy-foreground/10 transition font-medium"
                >
                  {link.label}
                </motion.a>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Button className="mt-3 w-full py-5 text-sm" variant="hero">
                  Get a Quote
                </Button>
              </motion.div>

            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;