import { useState, useMemo } from 'react';
import {
  Search,
  Clock,
  ArrowRight,
  ExternalLink,
  Leaf,
  Flame,
} from 'lucide-react';
import {
  PRODUCTS,
  BreadProduct,
  STAMP_BADGES,
  ZEPTO_STORE_URL,
  BLINKIT_STORE_URL,
  BIGBASKET_STORE_URL,
  ZEPTO_LOGO_URL,
  BLINKIT_LOGO_URL,
  BIGBASKET_LOGO_URL,
} from '../utils/cart';

interface BreadsPageProps {
  onSelectProduct: (product: BreadProduct) => void;
  onNavigate: (page: string) => void;
}

export function BreadsPage({ onSelectProduct, onNavigate }: BreadsPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCollection, setSelectedCollection] = useState<string>('all');
  const [selectedClaim, setSelectedClaim] = useState<string>('all');

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchesCollection =
        selectedCollection === 'all' || product.collection === selectedCollection;
      if (!matchesCollection) return false;

      if (selectedClaim !== 'all') {
        const matchesClaim = product.uspClaims.some((c) =>
          c.toLowerCase().includes(selectedClaim.toLowerCase())
        );
        if (!matchesClaim) return false;
      }

      if (!searchQuery.trim()) return true;

      const q = searchQuery.toLowerCase().trim();
      return (
        product.name.toLowerCase().includes(q) ||
        product.collection.toLowerCase().includes(q) ||
        product.eanCode.toLowerCase().includes(q) ||
        product.weight.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q) ||
        product.uspClaims.some((claim) => claim.toLowerCase().includes(q)) ||
        product.ingredients.some((ing) => ing.toLowerCase().includes(q))
      );
    });
  }, [searchQuery, selectedCollection, selectedClaim]);

  return (
    <div className="bg-[#F6F1E7] py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex items-center gap-2 text-xs text-[#8C8072]"
        >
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
          <span className="text-[#2B2623] font-medium">
            All {PRODUCTS.length} Gourmet Bakehouse Products
          </span>
        </nav>

        {/* Masthead Header */}
        <div className="border-b border-[#E5DEC9] pb-8 mb-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.24em] font-semibold text-[#394F3B] mb-3">
                <Flame className="w-4 h-4 text-[#8C743D]" />
                <span>Official LA Americana Gourmet Bakehouse Catalog · {PRODUCTS.length} Products</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-[#1E1B18] font-normal leading-[1.08]">
                Every loaf &amp; bun, <br />
                <span className="italic font-light">patiently crafted.</span>
              </h1>
              <p className="mt-4 text-sm sm:text-base text-[#5C5248] font-light leading-relaxed">
                Explore our complete {PRODUCTS.length}-product gourmet collection across Health &amp; Wellness, Better-for-You Everyday Bakery, Functional &amp; Performance, Gourmet &amp; Artisanal, and Indulgence &amp; Premium Bakery.
              </p>
            </div>

            {/* Quick Commerce Store Box */}
            <div className="bg-white p-5 rounded-2xl border border-[#E5DEC9] max-w-md shrink-0 space-y-3 shadow-2xs">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1E1B18]">
                <Clock className="w-4 h-4 text-[#394F3B]" />
                <span>Available At Stores Near You &amp; On:</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <a
                  href={ZEPTO_STORE_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="py-2 px-3 rounded-xl bg-[#FAF7F2] hover:bg-[#FAF5FF] border border-[#E8E0CE] flex items-center justify-center gap-1 transition-all"
                  title="Order on Zepto"
                >
                  <img
                    src={ZEPTO_LOGO_URL}
                    alt="Zepto"
                    className="h-5 w-auto object-contain"
                  />
                  <ExternalLink className="w-2.5 h-2.5 text-[#8B2CF5] opacity-70 shrink-0" />
                </a>
                <a
                  href={BLINKIT_STORE_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="py-2 px-3 rounded-xl bg-[#FAF7F2] hover:bg-[#FEFCE8] border border-[#E8E0CE] flex items-center justify-center gap-1 transition-all"
                  title="Order on Blinkit"
                >
                  <img
                    src={BLINKIT_LOGO_URL}
                    alt="Blinkit"
                    className="h-5 w-auto object-contain"
                  />
                  <ExternalLink className="w-2.5 h-2.5 text-[#16A34A] opacity-70 shrink-0" />
                </a>
                <a
                  href={BIGBASKET_STORE_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="py-2 px-3 rounded-xl bg-[#FAF7F2] hover:bg-[#F0FDF4] border border-[#E8E0CE] flex items-center justify-center gap-1 transition-all"
                  title="Order on BigBasket"
                >
                  <img
                    src={BIGBASKET_LOGO_URL}
                    alt="BigBasket"
                    className="h-6 w-auto object-contain"
                  />
                  <ExternalLink className="w-2.5 h-2.5 text-[#4D7C0F] opacity-70 shrink-0" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Filter and Search Bar */}
        <div className="bg-[#FAF7F2] border border-[#E5DEC9] rounded-2xl p-4 sm:p-6 mb-10 space-y-4 shadow-2xs">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#8C8072] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by product name, collection, EAN code, sourdough..."
                className="w-full pl-10 pr-14 py-2.5 bg-white border border-[#D8CEBE] rounded-xl text-xs sm:text-sm text-[#2B2623] placeholder-[#A39686] focus:outline-hidden focus:border-[#394F3B]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#8C8072] hover:text-[#2B2623] cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Collection Filter Tabs */}
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              {[
                { id: 'all', label: `All Products (${PRODUCTS.length})` },
                { id: 'Health & Wellness', label: 'Health & Wellness' },
                { id: 'Better-for-You Everyday Bakery', label: 'Better-for-You Everyday Bakery' },
                { id: 'Functional & Performance', label: 'Functional & Performance' },
                { id: 'Gourmet & Artisanal', label: 'Gourmet & Artisanal' },
                { id: 'Indulgence & Premium Bakery', label: 'Indulgence & Premium Bakery' },
              ].map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCollection(cat.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                    selectedCollection === cat.id
                      ? 'bg-[#3A322B] text-white shadow-2xs font-semibold'
                      : 'bg-white text-[#5F5448] hover:bg-[#EFE7D8] border border-[#DDD0BC]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Sub-Filters: USP & Clean Label Claims */}
          <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[#EAE1D0] text-xs text-[#73685C]">
            <span className="font-bold text-[#1E1B18]">Filter by USP Claim:</span>
            {[
              'all',
              'High Fibre',
              'No Added Maida',
              'No Palm Oil',
              'Slow Fermented',
              'Clean Label',
              'Real Butter',
            ].map((claim) => (
              <button
                key={claim}
                type="button"
                onClick={() => setSelectedClaim(claim)}
                className={`px-3 py-1 rounded-full transition-colors cursor-pointer ${
                  selectedClaim === claim
                    ? 'bg-[#394F3B] text-white font-semibold'
                    : 'bg-[#F3EDE2] text-[#52483E] hover:bg-[#E5DEC9]'
                }`}
              >
                {claim === 'all' ? 'All Claims' : claim}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 bg-[#FAF7F2] border border-[#E5DEC9] rounded-2xl p-8 space-y-4">
            <h3 className="text-2xl font-serif text-[#2B2623]">
              No products match your search
            </h3>
            <p className="text-sm text-[#73685C] font-light max-w-md mx-auto">
              Try searching for another product name or reset your filters to view all {PRODUCTS.length} products.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCollection('all');
                setSelectedClaim('all');
              }}
              className="px-6 py-2.5 bg-[#3A322B] text-white rounded-full text-xs font-semibold uppercase tracking-wider cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                onClick={() => onSelectProduct(product)}
                className="group cursor-pointer flex flex-col bg-[#FAF7F2] hover:bg-white rounded-[24px] p-5 transition-all duration-300 border border-[#E5DEC9] hover:border-[#394F3B] shadow-xs hover:shadow-lg"
              >
                {/* Main Image + 3 Rounded Thumbnails matching PDF */}
                <div className="space-y-2.5">
                  <div className="relative aspect-4/3 rounded-[18px] overflow-hidden bg-white p-1.5 border border-[#E8E0CE]">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover rounded-[13px] group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="inline-block px-3 py-1 rounded-full bg-[#394F3B]/90 backdrop-blur-xs text-[10px] uppercase tracking-wider font-semibold text-white shadow-2xs">
                        {product.collection}
                      </span>
                    </div>
                    <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/75 via-black/30 to-transparent flex justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-b-[13px]">
                      <span className="text-[11px] text-white tracking-widest uppercase font-semibold">
                        Open Separate Product Site →
                      </span>
                    </div>
                  </div>

                  {/* 3 Thumbnail Frames Underneath */}
                  <div className="grid grid-cols-3 gap-2">
                    {(product.gallery || [product.image, product.image, product.image])
                      .slice(0, 3)
                      .map((thumb, idx) => (
                        <div
                          key={idx}
                          className="aspect-4/3 rounded-xl overflow-hidden bg-white p-0.5 border border-[#E8E0CE]"
                        >
                          <img
                            src={thumb}
                            alt={`${product.name} thumbnail ${idx + 1}`}
                            className="w-full h-full object-cover rounded-lg"
                          />
                        </div>
                      ))}
                  </div>
                </div>

                {/* Product Card Details matching PDF */}
                <div className="pt-4 flex flex-col justify-between flex-1 space-y-3.5">
                  <div className="space-y-3">
                    {/* Header: Name + La Americana Boat Logo */}
                    <div className="flex items-start justify-between gap-2">
                      <h2 className="text-2xl font-serif font-bold text-[#1E1B18] group-hover:text-[#394F3B] transition-colors leading-tight">
                        <a
                          href={`#product/${product.id}`}
                          onClick={(e) => {
                            e.preventDefault();
                            onSelectProduct(product);
                          }}
                        >
                          {product.name}
                        </a>
                      </h2>
                      <img
                        src="/assets/aistudio/black_logo_934694a0.png"
                        alt="La Americana Gourmet Bakehouse"
                        className="h-8 w-auto object-contain shrink-0 opacity-90"
                      />
                    </div>

                    {/* Weight Pill + EAN Code Pill */}
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-4 py-1 rounded-full bg-[#3A322B] text-white text-xs font-semibold">
                        {product.weight}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-[#F3EDE2] border border-[#D8CEBE] text-[#231F1D] text-[11px]">
                        EAN CODE: <strong className="font-mono">{product.eanCode}</strong>
                      </span>
                    </div>

                    {/* 4 Green Stamp Badges */}
                    <div className="grid grid-cols-4 gap-2 pt-0.5">
                      {STAMP_BADGES.map((stamp) => (
                        <div
                          key={stamp.id}
                          className="bg-[#394F3B] rounded-lg p-1 aspect-square flex items-center justify-center"
                          title={stamp.label}
                        >
                          <img
                            src={stamp.image}
                            alt={stamp.label}
                            className="w-full h-full object-contain rounded-sm"
                          />
                        </div>
                      ))}
                    </div>

                    {/* Centered Italic Product Description Box */}
                    <div className="bg-white border border-[#E8E0CE] rounded-xl p-3 text-center">
                      <p className="text-xs italic font-serif text-[#2B2623] line-clamp-3 leading-relaxed">
                        {product.description}
                      </p>
                    </div>

                    {/* USP & Key Claims Box */}
                    <div className="bg-[#F3EDE2] border border-[#E2D8C5] rounded-xl p-2.5 text-center">
                      <span className="text-[11px] font-bold text-[#1E1B18] block mb-1">
                        USP &amp; Key Claims:
                      </span>
                      <div className="flex flex-wrap justify-center gap-x-2.5 gap-y-1 text-[11px] text-[#2B2623] font-medium">
                        {product.uspClaims.map((claim, i) => (
                          <span key={i}>
                            <strong>{i + 1}.</strong> {claim}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Footer: Nutrition+ / Storage+ & Store Links */}
                  <div
                    className="pt-3 border-t border-[#E8DFC9] space-y-2.5"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="py-1.5 px-3 bg-white hover:bg-[#F3EDE2] border border-[#DFD5C4] rounded-lg text-xs font-bold text-[#1E1B18] flex items-center justify-center gap-1 cursor-pointer transition-colors"
                      >
                        <span>Nutrition +</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="py-1.5 px-3 bg-white hover:bg-[#F3EDE2] border border-[#DFD5C4] rounded-lg text-xs font-bold text-[#1E1B18] flex items-center justify-center gap-1 cursor-pointer transition-colors"
                      >
                        <span>Storage +</span>
                      </button>
                    </div>

                    <div className="bg-white border border-[#E8E0CE] rounded-xl p-2.5 space-y-2">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-serif font-semibold text-[#1E1B18]">
                          Available At Stores &amp; On:
                        </span>
                        <button
                          type="button"
                          onClick={() => onSelectProduct(product)}
                          className="text-[#394F3B] font-bold hover:underline flex items-center gap-0.5 cursor-pointer"
                        >
                          Open Sheet <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="grid grid-cols-3 gap-1.5">
                        <a
                          href={product.zeptoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="py-1.5 px-2 rounded-lg bg-[#FAF7F2] hover:bg-[#FAF5FF] border border-[#E2D8C5] flex items-center justify-center gap-1 transition-all"
                          title={`Order ${product.name} on Zepto`}
                        >
                          <img
                            src={ZEPTO_LOGO_URL}
                            alt="Zepto"
                            className="h-4 sm:h-5 w-auto object-contain"
                          />
                          <ExternalLink className="w-2.5 h-2.5 text-[#8B2CF5] opacity-60 shrink-0" />
                        </a>

                        <a
                          href={product.blinkitUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="py-1.5 px-2 rounded-lg bg-[#FAF7F2] hover:bg-[#FEFCE8] border border-[#E2D8C5] flex items-center justify-center gap-1 transition-all"
                          title={`Order ${product.name} on Blinkit`}
                        >
                          <img
                            src={BLINKIT_LOGO_URL}
                            alt="Blinkit"
                            className="h-4 sm:h-5 w-auto object-contain"
                          />
                          <ExternalLink className="w-2.5 h-2.5 text-[#16A34A] opacity-60 shrink-0" />
                        </a>

                        <a
                          href={product.bigbasketUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="py-1.5 px-2 rounded-lg bg-[#FAF7F2] hover:bg-[#F0FDF4] border border-[#E2D8C5] flex items-center justify-center gap-1 transition-all"
                          title={`Order ${product.name} on BigBasket`}
                        >
                          <img
                            src={BIGBASKET_LOGO_URL}
                            alt="BigBasket"
                            className="h-5 sm:h-6 w-auto object-contain"
                          />
                          <ExternalLink className="w-2.5 h-2.5 text-[#4D7C0F] opacity-60 shrink-0" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Footer Zero-Waste Callout */}
        <div className="mt-16 bg-[#EDE3D0] border border-[#DCCEB5] rounded-2xl p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-[#394F3B]">
              <Leaf className="w-4 h-4" />
              <span>100% Vegetarian Kitchen Archive</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-serif text-[#2B2623]">
              Looking for gourmet recipes with our breads?
            </h3>
            <p className="text-xs sm:text-sm text-[#665B4E] font-light leading-relaxed">
              From Green Goddess avocado sourdough toast and Welsh rarebit to rainbow hummus whole wheat sandwiches and cinnamon French toast.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('recipes')}
            className="px-6 py-3 bg-[#3A322B] hover:bg-black text-white rounded-full text-xs uppercase tracking-[0.18em] font-semibold transition-colors shrink-0 shadow-xs cursor-pointer"
          >
            Explore Recipe Collection →
          </button>
        </div>
      </div>
    </div>
  );
}
