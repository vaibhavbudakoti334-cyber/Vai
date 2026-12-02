import { Truck, HelpCircle, Clock, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import {
  ZEPTO_STORE_URL,
  BLINKIT_STORE_URL,
  ZEPTO_LOGO_URL,
  BLINKIT_LOGO_URL,
} from '../utils/cart';

interface DeliveryFaqPageProps {
  onNavigate: (page: string) => void;
}

const FAQS = [
  {
    q: 'How does 10-minute delivery work for fresh artisanal bread?',
    a: 'We bake our hearth loaves fresh every night in Ludhiana. Before daybreak, freshly cooled loaves are dispatched in temperature-regulated delivery directly to local Zepto and Blinkit dark stores. When you place an order on their app or website, riders dispatch from the nearest dark store in your neighborhood, reaching your doorstep in 10-15 minutes.'
  },
  {
    q: 'Why are there no preservatives in your bread? How long does it last?',
    a: 'We rely on patient 24-hour slow wild sourdough fermentation. Natural lactic and acetic acids created by living wild starter act as organic, safe preservatives. Uncut loaves remain fresh on your counter for 4 to 5 days. For longer storage, slice and freeze in an airtight container for up to 3 months.'
  },
  {
    q: 'Are your breads 100% vegetarian?',
    a: 'Yes, 100% vegetarian and certified with the green vegetarian mark. We never use animal-derived dough conditioners (like L-cysteine), beef tallow, or gelatins.'
  },
  {
    q: 'What is the best way to reheat or revive day-old sourdough?',
    a: 'Run the crust under cold tap water for 2 seconds (the inside stays dry), then bake in a preheated 180°C oven for 6 to 8 minutes. The crust crisps up like crackling glass and the crumb turns warm and tender.'
  },
  {
    q: 'Can I purchase directly from your bakehouse in Ludhiana?',
    a: 'Our main distribution is fulfilled via Zepto and Blinkit for instant 10-minute delivery across residential zones. For bulk institutional orders, trade partnerships, or customer support, contact Bonn Group of Industries at bonn@bonn.in, customercare@bonn.in, or call +91-161-6617700 / Toll Free 1800 2701 125.'
  }
];

export function DeliveryFaqPage({ onNavigate }: DeliveryFaqPageProps) {
  return (
    <div className="bg-[#FAF8F5] py-12 sm:py-16 text-[#2B2623]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
        
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#8C8072]">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
            }}
            className="hover:text-[#2B2623] transition-colors"
          >
            Bakehouse Home
          </a>
          <span>/</span>
          <span className="text-[#2B2623] font-medium">Delivery & FAQs</span>
        </nav>

        {/* Masthead Header */}
        <div className="border-b border-[#E7DEC9] pb-8">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.24em] font-semibold text-[#5C6B52] mb-3">
            <Truck className="w-4 h-4 text-[#5C6B52]" />
            <span>Instant Doorstep Fulfillment</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-serif text-[#2B2623] font-normal leading-[1.08]">
            Delivery & Frequently Asked Questions
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#6E6356] font-light leading-relaxed">
            Freshly baked daily in Ludhiana and stocked across Zepto and Blinkit dark stores for rapid 10-minute delivery to your doorstep.
          </p>
        </div>

        {/* 10-Minute Quick Commerce Ordering Hub */}
        <div className="bg-[#EFE7D8] border border-[#DFD3BF] p-8 sm:p-10 space-y-5">
          <div className="flex items-center gap-3">
            <Clock className="w-5 h-5 text-[#8C743D]" />
            <h2 className="text-2xl font-serif text-[#2B2623]">
              How to Order in 10 Minutes
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#54493E] font-light leading-relaxed">
            To guarantee absolute morning freshness, we have eliminated centralized postal shipping. Every loaf is fulfilled through dark stores in your immediate neighborhood.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="bg-white p-5 border border-[#DDD0BC] rounded-xl space-y-3">
              <img
                src={ZEPTO_LOGO_URL}
                alt="Zepto"
                className="h-6 w-auto object-contain"
              />
              <p className="text-xs text-[#6B6155] leading-relaxed">
                Search "La Americana" on Zepto for 10-minute doorstep drop-off of Whole Wheat, Sourdough, and Multigrain loaves.
              </p>
              <a
                href={ZEPTO_STORE_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-[#3B0764] hover:text-[#581C87] font-semibold underline"
              >
                <span>Launch Zepto Catalog</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <div className="bg-white p-5 border border-[#DDD0BC] rounded-xl space-y-3">
              <img
                src={BLINKIT_LOGO_URL}
                alt="Blinkit"
                className="h-6 w-auto object-contain"
              />
              <p className="text-xs text-[#6B6155] leading-relaxed">
                Order directly on Blinkit for rapid 10-15 minute fulfillment straight from the closest dark store rack to your toaster.
              </p>
              <a
                href={BLINKIT_STORE_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-[#16A34A] hover:text-[#15803D] font-bold underline"
              >
                <span>Launch Blinkit Catalog</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>

        {/* FAQs Accordion/List */}
        <div className="space-y-6">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#5C6B52]">
            <HelpCircle className="w-4 h-4" />
            <span>Common Questions</span>
          </div>

          <div className="divide-y divide-[#EADFCB] border-t border-b border-[#EADFCB]">
            {FAQS.map((faq, i) => (
              <div key={i} className="py-6 space-y-2">
                <h3 className="text-lg sm:text-xl font-serif text-[#2B2623] font-medium">
                  {faq.q}
                </h3>
                <p className="text-xs sm:text-sm text-[#54493E] font-light leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bakehouse Contact Box */}
        <div className="bg-white border border-[#E4DCCE] p-6 sm:p-8 space-y-3 text-xs text-[#6B6155]">
          <h3 className="font-serif text-lg text-[#2B2623]">Bonn Group of Industries · LA Americana Gourmet Bakehouse</h3>
          <p className="flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5 text-[#5C6B52] shrink-0" />
            <span>Bonn Nutrients Pvt. Ltd., 204/K-1, Jhabewal, Chandigarh Road, NH-95, Bholapur, Ludhiana, Punjab 141123</span>
          </p>
          <p className="flex items-center gap-2">
            <Phone className="w-3.5 h-3.5 text-[#5C6B52] shrink-0" />
            <span>Helpline: +91-161-6617700 · Toll Free: 1800 2701 125</span>
          </p>
          <p className="flex items-center gap-2">
            <Mail className="w-3.5 h-3.5 text-[#5C6B52] shrink-0" />
            <span>Inquiries: bonn@bonn.in · Customer Care: customercare@bonn.in · FSSAI License: 10012063000078</span>
          </p>
        </div>

      </div>
    </div>
  );
}
