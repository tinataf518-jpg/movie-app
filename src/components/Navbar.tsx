import { useState, useEffect, ChangeEvent } from 'react';
import { Search, Bell, User, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  onSearch: (query: string) => void;
}

export default function Navbar({ onSearch }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    onSearch(query);
  };

  return (
    <nav 
      id="main-nav"
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? 'bg-black/80 backdrop-blur-2xl shadow-2xl py-3 border-b border-white/5' : 'bg-gradient-to-b from-black/90 to-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <motion.h1 
            id="logo"
            whileHover={{ scale: 1.05, rotate: -2 }}
            whileTap={{ scale: 0.95 }}
            className="text-brand-primary text-2xl md:text-3xl font-display font-black tracking-tighter cursor-pointer italic px-2 py-1 border-2 border-brand-primary/20 rounded"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            ETHIO MOVIE
          </motion.h1>
          
          <div className="hidden lg:flex items-center gap-6 text-sm font-medium text-gray-300">
            <a href="#" className="hover:text-white transition-colors">Home</a>
            <a href="#" className="hover:text-white transition-colors">TV Shows</a>
            <a href="#" className="hover:text-white transition-colors">Movies</a>
            <a href="#" className="hover:text-white transition-colors">New & Popular</a>
            <a href="#" className="hover:text-white transition-colors">My List</a>
          </div>
        </div>

        <div className="flex items-center gap-4 md:gap-6">
          <div className="relative flex items-center">
            <AnimatePresence>
              {isSearchOpen && (
                <motion.input
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 240, opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  type="text"
                  placeholder="Titles, people, genres..."
                  className="bg-black/60 border border-white/20 rounded-full py-1.5 pl-4 pr-10 text-sm focus:outline-none focus:border-brand-primary transition-all"
                  value={searchQuery}
                  onChange={handleSearchChange}
                  autoFocus
                />
              )}
            </AnimatePresence>
            <button 
              id="search-btn"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="p-2 hover:bg-white/10 rounded-full transition-colors relative z-10"
            >
              {isSearchOpen ? <X size={20} /> : <Search size={20} />}
            </button>
          </div>

          <button id="notif-btn" className="hidden md:block p-2 hover:bg-white/10 rounded-full transition-colors">
            <Bell size={20} />
          </button>
          
          <div id="user-menu" className="flex items-center gap-2 cursor-pointer p-1 rounded-full hover:bg-white/10 transition-colors">
            <div className="w-8 h-8 rounded-md bg-gradient-to-br from-brand-primary to-brand-secondary flex items-center justify-center text-white font-bold">
              <User size={18} />
            </div>
          </div>
          
          <button id="mobile-menu" className="lg:hidden p-2 hover:bg-white/10 rounded-full">
            <Menu size={24} />
          </button>
        </div>
      </div>
    </nav>
  );
}
