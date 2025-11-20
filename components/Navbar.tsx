import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Wallet, Bell, Menu, User, ChevronDown, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    {
      name: 'Explore',
      path: '/explore',
      dropdown: [
        { label: 'All NFTs', to: '/explore' },
        { label: 'Trending', to: '/explore?sort=trending' },
        { label: 'New Arrivals', to: '/explore?sort=new' },
        { label: 'Collections', to: '/explore?type=collections' }
      ]
    },
    {
      name: 'OTC Deals',
      path: '/otc',
      dropdown: null
    },
    {
      name: 'Create',
      path: '/create',
      dropdown: [
        { label: 'Create Single NFT', to: '/create?type=single' },
        { label: 'Create Collection', to: '/create?type=collection' },
        { label: 'Batch Upload', to: '/create?type=batch' }
      ]
    },
    {
      name: 'Activity',
      path: '/activity',
      dropdown: null
    },
    {
      name: 'Docs',
      path: '#',
      dropdown: [
        { label: 'How It Works', to: '#' },
        { label: 'FAQ', to: '#' },
        { label: 'Developer API', to: '#' },
        { label: 'Terms of Service', to: '#' }
      ]
    }
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-whisky-dark/95 backdrop-blur-md border-b border-whisky-border' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-whisky-gold to-whisky-panel flex items-center justify-center border border-whisky-gold">
                <span className="text-whisky-dark font-serif font-bold text-lg">W</span>
              </div>
              <span className="font-serif font-bold text-xl text-whisky-gold tracking-wide hidden sm:block">WHISKY CASK</span>
            </Link>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <div 
                key={link.name} 
                className="relative group"
                onMouseEnter={() => setActiveDropdown(link.name)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link 
                  to={link.path} 
                  className={`flex items-center gap-1 text-sm font-medium transition-colors hover:text-whisky-gold ${location.pathname.startsWith(link.path) && link.path !== '#' ? 'text-whisky-gold' : 'text-whisky-light'}`}
                >
                  {link.name}
                  {link.dropdown && <ChevronDown size={14} />}
                </Link>
                
                {link.dropdown && activeDropdown === link.name && (
                  <div className="absolute left-0 mt-0 w-48 bg-whisky-panel border border-whisky-border rounded-md shadow-lg py-1 animate-in fade-in slide-in-from-top-2 duration-200">
                    {link.dropdown.map((item) => (
                      <Link 
                        key={item.label} 
                        to={item.to} 
                        className="block px-4 py-2 text-sm text-whisky-light hover:bg-whisky-panelHover hover:text-whisky-gold"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            <div className="hidden lg:flex relative">
              <input 
                type="text" 
                placeholder="Search..." 
                className="bg-whisky-panel/50 border border-whisky-border text-whisky-light text-sm rounded-full pl-10 pr-4 py-1.5 focus:outline-none focus:border-whisky-gold focus:ring-1 focus:ring-whisky-gold placeholder-whisky-muted w-40 lg:w-64 transition-all"
              />
              <Search className="absolute left-3 top-2 text-whisky-muted" size={16} />
            </div>

            <button className="text-whisky-light hover:text-whisky-gold transition-colors relative">
              <Bell size={20} />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>

            <Link to="/profile" className="hidden md:block text-whisky-light hover:text-whisky-gold transition-colors">
              <div className="w-8 h-8 rounded-full bg-whisky-panel border border-whisky-border flex items-center justify-center overflow-hidden">
                <img src="https://picsum.photos/100/100" alt="Profile" className="w-full h-full object-cover" />
              </div>
            </Link>

            <button className="bg-gradient-to-r from-whisky-gold to-[#b08050] text-whisky-darkest font-semibold text-sm px-4 py-2 rounded-full hover:shadow-[0_0_15px_rgba(212,165,116,0.4)] transition-all duration-300 flex items-center gap-2">
              <Wallet size={16} />
              <span className="hidden sm:inline">Connect</span>
            </button>

            <button className="md:hidden text-whisky-light" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-whisky-dark border-b border-whisky-border">
          <div className="px-4 pt-2 pb-4 space-y-1">
            {navLinks.map((link) => (
              <div key={link.name} className="py-2">
                <Link 
                  to={link.path} 
                  className="block text-base font-medium text-whisky-light hover:text-whisky-gold"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
                {link.dropdown && (
                  <div className="pl-4 mt-2 space-y-2 border-l border-whisky-border ml-2">
                    {link.dropdown.map((item) => (
                      <Link 
                        key={item.label} 
                        to={item.to} 
                        className="block text-sm text-whisky-muted hover:text-whisky-gold"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;