import { ExternalLink, MapPin, Mail, Phone } from 'lucide-react';
import {
  ZEPTO_STORE_URL,
  BLINKIT_STORE_URL,
  ZEPTO_LOGO_URL,
  BLINKIT_LOGO_URL,
} from '../utils/cart';

interface FooterProps {
  onNavigate: (page: string) => void;
  onOpenJournal?: () => void;
  onOpenFAQ?: () => void;
  onOpenDelivery?: () => void;
  onOpenRecipes?: () => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleLinkClick = (page: string, e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(page);
  };

  return (
    <footer className="bg-[#F7F3EC] border-t border-[#E5DDD0] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-[#E8DFC9]">
          
          {/* Brand Info & Bakehouse Origin */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="#"
              onClick={(e) => handleLinkClick('home', e)}
              className="inline-block text-left cursor-pointer"
            >
              <img
                src="/assets/aistudio/black_logo_934694a0.png"
                alt="LA Americana Gourmet Bakehouse"
                className="h-14 sm:h-16 w-auto object-contain filter contrast-125 hover:opacity-90 transition-opacity"
              />
            </a>
            <p className="text-sm text-[#665D53] font-light leading-relaxed max-w-sm">
              Honest bread, thoughtfully made for everyday life. Baked fresh every morning in Ludhiana with slow wild fermentation, zero chemical preservatives, and stone-milled whole grains.
            </p>
            <div className="pt-2 text-xs text-[#7A6E5F] space-y-1.5">
              <p className="flex items-start gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#5C6B52] shrink-0 mt-0.5" />
                <span>Bonn Group of Industries, 204/K-1, Jhabewal, Chandigarh Road, NH-95, Bholapur, Ludhiana, Punjab 141123</span>
              </p>
              <p className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-[#5C6B52] shrink-0" />
                <span>
                  <a href="tel:+911616617700" className="hover:underline">+91-161-6617700</a>
                  {' · '}
                  <a href="tel:18002701125" className="hover:underline font-medium text-[#2B2623]">1800 2701 125 (Toll Free)</a>
                </span>
              </p>
              <p className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-[#5C6B52] shrink-0" />
                <span>
                  <a href="mailto:bonn@bonn.in" className="hover:underline">bonn@bonn.in</a>
                  {' · '}
                  <a href="mailto:customercare@bonn.in" className="hover:underline">customercare@bonn.in</a>
                </span>
              </p>
            </div>
          </div>

          {/* Nav Links Columns */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            
            {/* Explore Website */}
            <div className="space-y-3">
              <h3 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#2B2623]">
                Website Directory
              </h3>
              <ul className="space-y-2 text-xs font-light tracking-wide text-[#665D53]">
                <li>
                  <a
                    href="#"
                    onClick={(e) => handleLinkClick('home', e)}
                    className="hover:text-[#5C6B52] transition-colors"
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="#breads"
                    onClick={(e) => handleLinkClick('breads', e)}
                    className="hover:text-[#5C6B52] transition-colors"
                  >
                    All 24 Bakehouse Products
                  </a>
                </li>
                <li>
                  <a
                    href="#story"
                    onClick={(e) => handleLinkClick('story', e)}
                    className="hover:text-[#5C6B52] transition-colors"
                  >
                    Our story & Heritage
                  </a>
                </li>
                <li>
                  <a
                    href="#recipes-blog"
                    onClick={(e) => handleLinkClick('recipes-blog', e)}
                    className="hover:text-[#5C6B52] transition-colors font-medium text-[#2B2623]"
                  >
                    Recipes & Blog (Split Hub)
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    onClick={(e) => handleLinkClick('contact', e)}
                    className="hover:text-[#5C6B52] transition-colors"
                  >
                    Contact & Bakehouse
                  </a>
                </li>
              </ul>
            </div>

            {/* Buy Online (10-Min Delivery) */}
            <div className="space-y-3">
              <h3 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#2B2623]">
                10-Min Delivery
              </h3>
              <ul className="space-y-2 text-xs font-light tracking-wide text-[#665D53]">
                <li>
                  <a
                    href={ZEPTO_STORE_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-1.5 bg-white border border-[#E5DEC9] rounded-lg hover:border-[#8B2CF5] transition-colors"
                  >
                    <img
                      src={ZEPTO_LOGO_URL}
                      alt="Zepto"
                      className="h-4 w-auto object-contain"
                    />
                    <ExternalLink className="w-2.5 h-2.5 text-[#8B2CF5] opacity-60" />
                  </a>
                </li>
                <li>
                  <a
                    href={BLINKIT_STORE_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-1.5 bg-white border border-[#E5DEC9] rounded-lg hover:border-[#EAB308] transition-colors"
                  >
                    <img
                      src={BLINKIT_LOGO_URL}
                      alt="Blinkit"
                      className="h-4 w-auto object-contain"
                    />
                    <ExternalLink className="w-2.5 h-2.5 text-[#16A34A] opacity-60" />
                  </a>
                </li>
                <li>
                  <a
                    href="#faq"
                    onClick={(e) => handleLinkClick('faq', e)}
                    className="hover:text-[#5C6B52] transition-colors"
                  >
                    Delivery & FAQs
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    onClick={(e) => handleLinkClick('contact', e)}
                    className="hover:text-[#5C6B52] transition-colors"
                  >
                    Cafe Wholesale Supply
                  </a>
                </li>
              </ul>
            </div>

            {/* Social & Heritage */}
            <div className="space-y-3">
              <h3 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#2B2623]">
                Connect
              </h3>
              <ul className="space-y-2 text-xs font-light tracking-wide text-[#665D53]">
                <li>
                  <a
                    href="https://www.instagram.com/bonn_foods/"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#5C6B52] transition-colors"
                  >
                    Instagram (@bonn_foods)
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.facebook.com/Bonnfoods/"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#5C6B52] transition-colors"
                  >
                    Facebook
                  </a>
                </li>
                <li>
                  <a
                    href="https://x.com/Bonnfoods"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#5C6B52] transition-colors"
                  >
                    X (Twitter)
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/company/bonnnutrientspvtltd/"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#5C6B52] transition-colors"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:bonn@bonn.in"
                    className="hover:text-[#5C6B52] transition-colors"
                  >
                    bonn@bonn.in
                  </a>
                </li>
                <li>
                  <a
                    href="tel:18002701125"
                    className="hover:text-[#5C6B52] transition-colors"
                  >
                    Toll Free: 1800 2701 125
                  </a>
                </li>
              </ul>
            </div>

          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#8C8275] gap-4 font-light">
          <p>© 2026 Bonn Group of Industries · LA Americana Gourmet Bakehouse. All rights reserved.</p>

          <div className="flex items-center gap-6">
            <a
              href="#faq"
              onClick={(e) => handleLinkClick('faq', e)}
              className="hover:text-[#2B2623] transition-colors"
            >
              Dark Store Delivery Info
            </a>
            <span>·</span>
            <a
              href="#contact"
              onClick={(e) => handleLinkClick('contact', e)}
              className="hover:text-[#2B2623] transition-colors"
            >
              Wholesale & Inquiries
            </a>
            <span>·</span>
            <span className="text-[#5C6B52] font-medium tracking-wide">
              FSSAI Lic. 10012063000078
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
