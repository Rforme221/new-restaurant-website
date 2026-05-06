import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

export default function Navbar({ currentPage, onPageChange }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: 'Home', id: 'home' },
    { name: 'Menu', id: 'menu' },
    { name: 'About Us', id: 'about' },
    { name: 'Contact', id: 'contact' },
  ];

  return (
    <nav className="fixed top-0 w-full border-b border-brand-clay/20 bg-brand-charcoal/95 z-50 transition-all duration-300">
      <div className="max-w-[1200px] mx-auto flex justify-between items-center h-20 px-6">
        <button 
          onClick={() => onPageChange('home')}
          className="text-2xl font-display-xl tracking-tighter text-brand-clay hover:opacity-80 transition-opacity"
        >
          KATHMANDU NOIR
        </button>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8 uppercase tracking-[0.2em] text-xs font-headline">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onPageChange(item.id)}
              className={`pb-1 border-b transition-all duration-300 ${
                currentPage === item.id 
                  ? 'text-brand-clay border-brand-clay' 
                  : 'text-neutral-400 border-transparent hover:text-brand-clay'
              }`}
            >
              {item.name}
            </button>
          ))}
        </div>

        <button className="hidden md:block border border-brand-clay/40 text-brand-clay font-body uppercase tracking-widest text-[10px] px-6 py-3 hover:bg-brand-clay/10 transition-colors">
          Reserve Table
        </button>

        {/* Mobile Toggle */}
        <button className="md:hidden text-brand-clay" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-brand-charcoal border-b border-brand-clay/20 px-6 py-8 flex flex-col space-y-6 uppercase tracking-[0.2em] text-sm animate-in slide-in-from-top duration-300">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                onPageChange(item.id);
                setIsOpen(false);
              }}
              className={currentPage === item.id ? 'text-brand-clay text-left' : 'text-neutral-400 text-left'}
            >
              {item.name}
            </button>
          ))}
          <button className="border border-brand-clay/40 text-brand-clay px-6 py-3 text-xs tracking-widest">
            Reserve Table
          </button>
        </div>
      )}
    </nav>
  );
}
