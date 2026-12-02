import { X, Clock, Sparkles, ExternalLink } from 'lucide-react';
import { BreadProduct } from '../utils/cart';

interface ProductModalProps {
  product: BreadProduct | null;
  onClose: () => void;
  onOpenRecipes?: () => void;
}

export function ProductModal({ product, onClose, onOpenRecipes }: ProductModalProps) {
  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
      />

      <div className="min-h-screen px-4 text-center flex items-center justify-center py-8">
        <div className="inline-block w-full max-w-2xl text-left align-middle bg-[#F7F3EC] shadow-2xl relative overflow-hidden my-8 border border-[#E8DFC9] animate-in zoom-in-95 duration-200">
          
          {/* Close button */}
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 z-10 p-2 bg-[#F7F3EC]/80 hover:bg-[#F7F3EC] text-[#2B2623] rounded-full transition-colors"
            aria-label="Close product details"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2">
            
            {/* Product Image */}
            <div className="relative aspect-square md:aspect-auto md:h-full overflow-hidden bg-[#EAE2D5]">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 bg-[#1C1917]/75 backdrop-blur-xs text-[10px] tracking-[0.18em] uppercase text-white font-medium">
                  {product.tagline}
                </span>
              </div>
            </div>

            {/* Product Info */}
            <div className="p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#5C6B52] font-medium tracking-wide mb-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{product.fermentationTime}</span>
                  </div>
                  <h2 className="text-3xl font-serif text-[#2B2623]">{product.name}</h2>
                  <p className="text-sm text-[#665D53] font-medium mt-1">
                    {product.weight} · Artisanal Hearth Loaf
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-[#5C5348] font-light leading-relaxed">
                  {product.description}
                </p>

                {/* Ingredients */}
                <div className="space-y-2 pt-2 border-t border-[#E8DFC9]">
                  <p className="text-xs uppercase tracking-[0.18em] font-semibold text-[#2B2623] flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#5C6B52]" /> Ingredients
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {product.ingredients.map((ing, i) => (
                      <span
                        key={i}
                        className="text-[11px] bg-[#EDE4D5] text-[#423C36] px-2.5 py-0.5 rounded-xs font-light"
                      >
                        {ing}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Nutrition table */}
                <div className="pt-2 border-t border-[#E8DFC9] space-y-2">
                  <p className="text-xs uppercase tracking-[0.18em] font-semibold text-[#2B2623]">
                    Per 100g Nutrition
                  </p>
                  <div className="grid grid-cols-4 gap-2 text-center text-xs">
                    <div className="bg-[#EFE9DF] p-2 rounded-xs">
                      <p className="text-[10px] text-[#7A7065] uppercase">Cal</p>
                      <p className="font-semibold text-[#2B2623]">{product.nutrition.calories}</p>
                    </div>
                    <div className="bg-[#EFE9DF] p-2 rounded-xs">
                      <p className="text-[10px] text-[#7A7065] uppercase">Protein</p>
                      <p className="font-semibold text-[#2B2623]">{product.nutrition.protein}</p>
                    </div>
                    <div className="bg-[#EFE9DF] p-2 rounded-xs">
                      <p className="text-[10px] text-[#7A7065] uppercase">Carbs</p>
                      <p className="font-semibold text-[#2B2623]">{product.nutrition.carbs}</p>
                    </div>
                    <div className="bg-[#EFE9DF] p-2 rounded-xs">
                      <p className="text-[10px] text-[#7A7065] uppercase">Fiber</p>
                      <p className="font-semibold text-[#2B2623]">{product.nutrition.fiber}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick-commerce Redirect Buttons */}
              <div className="pt-4 border-t border-[#E8DFC9] space-y-2.5">
                <p className="text-[11px] uppercase tracking-wider text-[#7D6E5C] font-semibold">
                  Instant 10-Minute Delivery:
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={product.zeptoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="py-3 px-3 bg-[#3B0764] hover:bg-[#581C87] text-white text-xs uppercase tracking-[0.16em] font-semibold flex items-center justify-center gap-2 transition-all shadow-xs text-center"
                  >
                    <span>Order on Zepto</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                  </a>

                  <a
                    href={product.blinkitUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="py-3 px-3 bg-[#F8CB46] hover:bg-[#EAB308] text-[#1C1917] text-xs uppercase tracking-[0.16em] font-bold flex items-center justify-center gap-2 transition-all shadow-xs text-center"
                  >
                    <span>Order on Blinkit</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                  </a>
                </div>
                <p className="text-[10px] text-center text-[#8C8275] font-light">
                  Direct checkout & delivery fulfilled in 10-15 minutes by Zepto and Blinkit dark stores.
                </p>

                {onOpenRecipes && (
                  <div className="pt-2 border-t border-[#E8DFC9]/70 text-center">
                    <button
                      type="button"
                      onClick={onOpenRecipes}
                      className="text-xs text-[#5C6B52] hover:text-[#3E4A37] font-medium tracking-wide underline underline-offset-2 transition-colors cursor-pointer"
                    >
                      Have leftover slices? View our Zero-Waste Recipe Collection →
                    </button>
                  </div>
                )}
              </div>

            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
