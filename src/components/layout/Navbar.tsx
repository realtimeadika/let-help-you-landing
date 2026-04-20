import React, { useState, useEffect } from 'react';
import { Menu, X, Palette, LayoutDashboard, Home, Briefcase, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';

interface NavbarProps {
  onNavigate: (page: 'home' | 'admin') => void;
  currentPage: 'home' | 'admin';
}

export function Navbar({ onNavigate, currentPage }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', icon: Home, id: 'home' as const },
    { name: 'Services', icon: Briefcase, id: 'services' },
    { name: 'Portfolio', icon: Palette, id: 'portfolio' },
    { name: 'Admin', icon: LayoutDashboard, id: 'admin' as const },
  ];

  const handleLinkClick = (id: 'home' | 'admin') => {
    onNavigate(id);
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-background/80 backdrop-blur-md shadow-md py-2' : 'bg-transparent py-4'
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => handleLinkClick('home')}
        >
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-primary-foreground">
            <Palette className="w-6 h-6" />
          </div>
          <span className="font-bold text-xl tracking-tight hidden sm:block">
            Karatina <span className="text-primary">Comrades</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => (link.id === 'home' || link.id === 'admin') ? handleLinkClick(link.id) : null}
              className={`text-sm font-medium transition-colors hover:text-primary ${
                (link.id === currentPage) ? 'text-primary' : 'text-muted-foreground'
              }`}
            >
              {link.name}
            </button>
          ))}
          <Button onClick={() => handleLinkClick('home')} variant="default" className="rounded-full px-6">
            Get Started
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-foreground"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background border-t"
          >
            <div className="flex flex-col p-4 gap-4">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => (link.id === 'home' || link.id === 'admin') ? handleLinkClick(link.id) : setIsMobileMenuOpen(false)}
                  className="flex items-center gap-3 p-2 text-muted-foreground hover:text-primary transition-colors"
                >
                  <link.icon className="w-5 h-5" />
                  <span>{link.name}</span>
                </button>
              ))}
              <Button onClick={() => handleLinkClick('home')} className="w-full mt-2">Get Started</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}