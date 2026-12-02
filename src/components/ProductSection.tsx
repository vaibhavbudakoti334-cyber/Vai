import { ArrowRight, ExternalLink } from 'lucide-react';
import { motion, type Variants } from 'motion/react';
import {
  PRODUCTS,
  BreadProduct,
  STAMP_BADGES,
  ZEPTO_LOGO_URL,
  BLINKIT_LOGO_URL,
  BIGBASKET_LOGO_URL,
} from '../utils/cart';

interface ProductSectionProps {
  onSelectProduct: (product: BreadProduct) => void;
  onNavigate?: (page: string) => void;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const gridContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.08,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 36 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: EASE_OUT_EXPO,
    },
  },
};

export function ProductSection({ onSelectProduct, onNavigate }: ProductSectionProps) {
  return (
    <section id="products" className="py-20 lg:py-28 bg-[#F7F3EC] scroll-mt-28">
      {/* Anchor compatibility for #shop */}
      <div id="shop" className="-mt-28 pt-28 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: EASE_OUT_EXPO }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-4"
        >
          <div>
            <div className="flex items-center gap-3 mb-3">
              <motion.span
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.15, ease: EASE_OUT_EXPO }}
                className="w-8 h-px bg-[#8C8275] origin-left"
              />
              <p className="text-xs uppercase tracking-[0.22em] font-medium text-[#7A7165]">
                LA Americana Gourmet Bakehouse · {PRODUCTS.length} Signature Products
              </p>
            </div>
            <h2 className="text-4xl sm:text-5xl font-serif text-[#2B2623] font-normal">
              The everyday <span className="italic font-light">essentials.</span>
            </h2>
          </div>

          <div className="flex items-center gap-3 text-xs font-medium text-[#5C5248]">
            <span>Available on Zepto, Blinkit &amp; BigBasket</span>
          </div>
        </motion.div>

        {/* Product Grid (Featured 6 Products with PDF-style Cards) */}
        <motion.div
          variants={gridContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {PRODUCTS.slice(0, 6).map((product) => {
            return (
              <motion.article
                key={product.id}
                variants={cardVariants}
                onClick={() => onSelectProduct(product)}
                className="group cursor-pointer flex flex-col bg-[#FAF7F2] hover:bg-white rounded-[24px] p-5 transition-all duration-300 border border-[#E5DEC9] hover:border-[#394F3B] shadow-xs hover:shadow-lg"
              >
                {/* Rounded Main Image Frame + Mini Thumbnails Strip */}
                <div className="space-y-2.5">
                  <div className="relative aspect-4/3 rounded-[18px] overflow-hidden bg-white p-1.5 border border-[#E8E0CE]">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover rounded-[13px] group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/70 via-black/25 to-transparent flex justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-b-[13px]">
                      <span className="text-[11px] text-white tracking-widest uppercase font-semibold">
                        Open Full Product Sheet →
                      </span>
                    </div>
                  </div>

                  {/* 3 Mini Thumbnails matching PDF */}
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
                            alt={`${product.name} view ${idx + 1}`}
                            className="w-full h-full object-cover rounded-lg"
                          />
                        </div>
                      ))}
                  </div>
                </div>

                {/* Card Body matching PDF hierarchy */}
                <div className="pt-4 flex flex-col justify-between flex-1 space-y-3.5">
                  <div className="space-y-3">
                    {/* Title + Mini Boat Logo */}
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-2xl font-serif font-bold text-[#1E1B18] group-hover:text-[#394F3B] transition-colors leading-tight">
                        <a
                          href={`#product/${product.id}`}
                          onClick={(e) => {
                            e.preventDefault();
                            onSelectProduct(product);
                          }}
                        >
                          {product.name}
                        </a>
                      </h3>
                      <img
                        src="/assets/aistudio/black_logo_934694a0.png"
                        alt="La Americana"
                        className="h-8 w-auto object-contain shrink-0 opacity-90"
                      />
                    </div>

                    {/* Weight Pill & EAN Code Pill */}
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-4 py-1 rounded-full bg-[#3A322B] text-white text-xs font-semibold">
                        {product.weight}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-[#F3EDE2] border border-[#D8CEBE] text-[#231F1D] text-[11px]">
                        EAN CODE: <strong className="font-mono">{product.eanCode}</strong>
                      </span>
                    </div>

                    {/* 4 Mini Green Stamp Seals */}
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

                    {/* Italic Description Box */}
                    <div className="bg-white border border-[#E8E0CE] rounded-xl p-3 text-center">
                      <p className="text-xs italic font-serif text-[#2B2623] line-clamp-2 leading-relaxed">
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

                  {/* Bottom Store Bar & Action */}
                  <div
                    className="pt-3 border-t border-[#E8DFC9] space-y-2.5"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[11px] font-serif font-semibold text-[#231F1D]">
                        Available on:
                      </span>
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="text-xs font-bold text-[#394F3B] hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        Nutrition + / Storage + <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>

                    <div className="grid grid-cols-3 gap-1.5">
                      <a
                        href={product.zeptoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="py-1.5 px-2 rounded-lg bg-white hover:bg-[#FAF5FF] border border-[#E2D8C5] flex items-center justify-center gap-1 transition-all"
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
                        className="py-1.5 px-2 rounded-lg bg-white hover:bg-[#FEFCE8] border border-[#E2D8C5] flex items-center justify-center gap-1 transition-all"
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
                        className="py-1.5 px-2 rounded-lg bg-white hover:bg-[#F0FDF4] border border-[#E2D8C5] flex items-center justify-center gap-1 transition-all"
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
              </motion.article>
            );
          })}
        </motion.div>

        {/* View All 24 Products Action */}
        {onNavigate && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, delay: 0.15, ease: EASE_OUT_EXPO }}
            className="mt-14 text-center"
          >
            <button
              type="button"
              onClick={() => onNavigate('breads')}
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#3A322B] hover:bg-black text-white rounded-full text-xs uppercase tracking-[0.2em] font-semibold transition-all shadow-sm cursor-pointer group"
            >
              <span>Explore All {PRODUCTS.length} Gourmet Bakehouse Products</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
