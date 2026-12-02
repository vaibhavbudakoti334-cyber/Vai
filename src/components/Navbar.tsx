import { useState, useEffect } from 'react';
import { Menu, X, ExternalLink } from 'lucide-react';
import {
  ZEPTO_STORE_URL,
  BLINKIT_STORE_URL,
  ZEPTO_LOGO_URL,
  BLINKIT_LOGO_URL,
} from '../utils/cart';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string, extra?: string) => void;
  onOpenJournal?: () => void;
  onOpenRecipes?: () => void;
}

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 25);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (page: string, e: React.MouseEvent) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  const navItems = [
    { id: 'home', label: 'Home', href: '#' },
    { id: 'breads', label: 'Products', href: '#breads' },
    { id: 'story', label: 'Our story', href: '#story' },
    { id: 'recipes-blog', label: 'Recipes & Blog', href: '#recipes-blog' },
    { id: 'faq', label: 'Delivery & FAQs', href: '#faq' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        isScrolled
          ? 'bg-[#F7F3EC]/95 backdrop-blur-md shadow-xs border-b border-[#E6DEC9]'
          : 'bg-[#F7F3EC] border-b border-[#EADFCB]/70'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Header Row: Centered Logo with Quick Commerce Links on Right */}
        <div className={`relative flex items-center justify-between transition-all duration-300 ${
          isScrolled ? 'pt-2 pb-1 sm:pt-3 sm:pb-1.5' : 'pt-4 pb-2 sm:pt-5 sm:pb-3'
        }`}>
          
          {/* Left: Mobile Menu Toggle / Desktop Heritage Mark */}
          <div className="flex items-center w-28 sm:w-52">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-[#2B2623] hover:text-[#5C6B52] focus:outline-hidden cursor-pointer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <a
              href="#"
              onClick={(e) => handleLinkClick('home', e)}
              className="hidden md:inline-flex flex-col text-left group cursor-pointer"
            >
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#8C8275] group-hover:text-[#2B2623] font-light transition-colors">
                Est. 1985 · Ludhiana
              </span>
              <span className="text-[9px] uppercase tracking-[0.2em] text-[#5C6B52] font-medium">
                Artisanal Bakehouse
              </span>
            </a>
          </div>

          {/* Middle Above: Centered Brand Logo */}
          <div className="flex-1 flex justify-center">
            <a
              href="#"
              onClick={(e) => handleLinkClick('home', e)}
              aria-label="LA Americana Gourmet Bakehouse home"
              className="group flex flex-col items-center justify-center transition-transform hover:scale-[1.02] duration-200 cursor-pointer"
            >
              <img
                src="/assets/aistudio/black_logo_934694a0.png"
                alt="LA Americana Gourmet Bakehouse"
                className={`w-auto object-contain filter contrast-125 transition-all duration-300 ${
                  isScrolled ? 'h-11 sm:h-14' : 'h-14 sm:h-20'
                }`}
              />
            </a>
          </div>

          {/* Right: Quick Commerce Order Redirects (Zepto & Blinkit) */}
          <div className="flex items-center justify-end gap-2 w-28 sm:w-52">
            <a
              href={ZEPTO_STORE_URL}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-[#FAF5FF] border border-[#E6DEC9] rounded-lg transition-all shadow-2xs hover:scale-105"
              title="Order on Zepto (10-minute delivery)"
            >
              <img
                src={ZEPTO_LOGO_URL}
                alt="Zepto"
                className="h-4 w-auto object-contain"
              />
              <ExternalLink className="w-2.5 h-2.5 text-[#8B2CF5] opacity-70" />
            </a>

            <a
              href={BLINKIT_STORE_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-[#FEFCE8] border border-[#E6DEC9] rounded-lg transition-all shadow-2xs hover:scale-105"
              title="Order on Blinkit (10-minute delivery)"
            >
              <img
                src={BLINKIT_LOGO_URL}
                alt="Blinkit"
                className="h-4 w-auto object-contain"
              />
              <ExternalLink className="w-2.5 h-2.5 text-[#16A34A] opacity-70" />
            </a>
          </div>

        </div>

        {/* Bottom Row: Centered Navigation Menu Links Below Logo */}
        <nav
          aria-label="Main navigation"
          className={`hidden md:flex items-center justify-center space-x-8 lg:space-x-10 transition-all duration-300 border-t border-[#E8DEC9]/50 ${
            isScrolled ? 'py-2' : 'py-3'
          }`}
        >
          {navItems.map((item) => {
            const isActive =
              currentPage === item.id ||
              (item.id === 'breads' && currentPage === 'product') ||
              (item.id === 'recipes-blog' &&
                (currentPage === 'recipes' || currentPage === 'blog'));

            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleLinkClick(item.id, e)}
                className={`text-xs uppercase tracking-[0.22em] font-medium transition-colors relative py-1 cursor-pointer ${
                  isActive
                    ? 'text-[#5C6B52] font-semibold after:content-[\'\'] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-[#5C6B52]'
                    : 'text-[#2B2623] hover:text-[#5C6B52] after:content-[\'\'] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-[#5C6B52] hover:after:w-full after:transition-all'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E6DEC9] bg-[#F7F3EC] px-6 py-6 space-y-5 shadow-lg animate-in slide-in-from-top-2 duration-200">
          <nav className="flex flex-col space-y-3">
            {navItems.map((item) => {
              const isActive =
                currentPage === item.id ||
                (item.id === 'breads' && currentPage === 'product') ||
                (item.id === 'recipes-blog' &&
                  (currentPage === 'recipes' || currentPage === 'blog'));

              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleLinkClick(item.id, e)}
                  className={`text-left text-sm uppercase tracking-[0.2em] font-medium py-2 border-b border-[#E8DEC9]/50 cursor-pointer ${
                    isActive ? 'text-[#5C6B52] font-bold' : 'text-[#2B2623]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Quick Commerce Options on Mobile */}
          <div className="pt-2 space-y-2.5">
            <p className="text-[11px] uppercase tracking-wider text-[#7D6E5C] font-semibold">
              Buy Online (10-Min Delivery):
            </p>
            <div className="grid grid-cols-2 gap-3">
              <a
                href={ZEPTO_STORE_URL}
                target="_blank"
                rel="noreferrer"
                className="py-2.5 px-3 bg-white border border-[#E6DEC9] rounded-lg flex items-center justify-center gap-1.5 shadow-2xs"
              >
                <img
                  src={ZEPTO_LOGO_URL}
                  alt="Zepto"
                  className="h-5 w-auto object-contain"
                />
                <ExternalLink className="w-3 h-3 text-[#8B2CF5] opacity-80" />
              </a>
              <a
                href={BLINKIT_STORE_URL}
                target="_blank"
                rel="noreferrer"
                className="py-2.5 px-3 bg-white border border-[#E6DEC9] rounded-lg flex items-center justify-center gap-1.5 shadow-2xs"
              >
                <img
                  src={BLINKIT_LOGO_URL}
                  alt="Blinkit"
                  className="h-5 w-auto object-contain"
                />
                <ExternalLink className="w-3 h-3 text-[#16A34A] opacity-80" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
