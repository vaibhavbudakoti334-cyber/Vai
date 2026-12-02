import { X, BookOpen, Truck, HelpCircle } from 'lucide-react';

interface InfoModalProps {
  type: 'journal' | 'faq' | 'delivery' | null;
  onClose: () => void;
}

export function InfoModal({ type, onClose }: InfoModalProps) {
  if (!type) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
      />

      <div className="min-h-screen px-4 text-center flex items-center justify-center py-8">
        <div className="inline-block w-full max-w-2xl text-left align-middle bg-[#F7F3EC] shadow-2xl relative p-6 sm:p-10 border border-[#E8DFC9] animate-in zoom-in-95 duration-200">
          
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-[#7A7065] hover:text-[#2B2623] rounded-full hover:bg-[#EAE2D5] transition-colors"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Journal Modal */}
          {type === 'journal' && (
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#5C6B52]">
                <BookOpen className="w-4 h-4" />
                <span>The Bakehouse Journal</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-serif text-[#2B2623]">
                Dispatches from our Ludhiana ovens
              </h2>
              <div className="space-y-6 divide-y divide-[#E5DDD0] text-sm text-[#5C5348] font-light">
                <article className="pt-4 first:pt-0 space-y-2">
                  <span className="text-[10px] uppercase tracking-wider text-[#8C8275]">Baking Craft · Issue #14</span>
                  <h3 className="text-xl font-serif text-[#2B2623] font-normal">
                    The 24-Hour Loaf: Why wild fermentation cannot be hurried
                  </h3>
                  <p className="leading-relaxed">
                    Commercial bakeries use synthetic conditioners to force dough into a loaf in 90 minutes. At LA Americana, we keep our mother starter active at cellar temperatures. As lactic and acetic acid bacteria ferment over 24 hours, complex aromatics develop and gluten breaks down naturally into easily digestible amino acids.
                  </p>
                </article>

                <article className="pt-6 space-y-2">
                  <span className="text-[10px] uppercase tracking-wider text-[#8C8275]">Heritage Story · 1985 to Present</span>
                  <h3 className="text-xl font-serif text-[#2B2623] font-normal">
                    Our Oath to Honest Ingredients
                  </h3>
                  <p className="leading-relaxed">
                    When our founder Manjit Singh founded the bakery in 1985, his foundational guideline was that no bread should be sold that we wouldn’t serve to our own children. Today, we stay true to that vow by refusing palm oil, chemical bleaches, and hidden preservatives.
                  </p>
                </article>
              </div>
            </div>
          )}

          {/* Delivery Coverage Modal */}
          {type === 'delivery' && (
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#5C6B52]">
                <Truck className="w-4 h-4" />
                <span>10-Minute Delivery Coverage</span>
              </div>
              <h2 className="text-3xl font-serif text-[#2B2623]">
                Delivered in 10 minutes via Zepto & Blinkit
              </h2>
              <div className="space-y-4 text-sm text-[#5C5348] font-light leading-relaxed">
                <p>
                  To guarantee every crust remains blistered and fragrant, fresh loaves are supplied daily to <strong>Zepto</strong> and <strong>Blinkit</strong> fulfillment dark stores for rapid doorstep delivery in 10-15 minutes.
                </p>
                <div className="bg-[#EFE9DF] p-4 rounded-xs border border-[#E5DDD0] space-y-2">
                  <h4 className="text-xs uppercase tracking-wider font-semibold text-[#2B2623]">
                    Active Coverage Localities in Ludhiana:
                  </h4>
                  <p className="text-xs text-[#6F665C]">
                    Model Town, Sarabha Nagar, Civil Lines, BRS Nagar, South City, Pakhowal Road, Ferozepur Road, Dugri Phases 1 & 2, Aggar Nagar, Gurdev Nagar, and surrounding sectors.
                  </p>
                </div>
                <div className="pt-2 flex items-center gap-4">
                  <a
                    href="https://www.zeptonow.com/search?q=La+Americana"
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 bg-[#3B0764] text-white text-xs uppercase tracking-wider font-semibold hover:bg-[#581C87] transition-colors"
                  >
                    Open Zepto
                  </a>
                  <a
                    href="https://blinkit.com/s/?q=La+Americana"
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 bg-[#F8CB46] text-[#1C1917] text-xs uppercase tracking-wider font-bold hover:bg-[#EAB308] transition-colors"
                  >
                    Open Blinkit
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* FAQ Modal */}
          {type === 'faq' && (
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#5C6B52]">
                <HelpCircle className="w-4 h-4" />
                <span>Frequently Asked Questions</span>
              </div>
              <h2 className="text-3xl font-serif text-[#2B2623]">
                Honest questions, transparent answers
              </h2>
              <div className="space-y-4 divide-y divide-[#E5DDD0] text-sm text-[#5C5348] font-light">
                <div className="pt-3 first:pt-0">
                  <h4 className="font-serif font-medium text-base text-[#2B2623]">
                    How long do LA Americana loaves stay fresh?
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed">
                    Because we do not add artificial mold inhibitors, our loaves stay fresh for 4 to 5 days at room temperature in a breathable bread bag or linen towel. For longer storage, slice and freeze for up to 3 months — pop slices directly into the toaster!
                  </p>
                </div>
                <div className="pt-4">
                  <h4 className="font-serif font-medium text-base text-[#2B2623]">
                    Is your sourdough truly naturally leavened?
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed">
                    Yes. We do not use commercial baker’s dry yeast for our Classic Sourdough. It is cultured solely with our wild sourdough leaven starter nurtured over years.
                  </p>
                </div>
                <div className="pt-4">
                  <h4 className="font-serif font-medium text-base text-[#2B2623]">
                    Why do you avoid Palm Oil?
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed">
                    Palm oil is heavily refined and contains high proportions of saturated palmitic acids. We use only cold-pressed heart-healthy oils and pure butter in formulations where fat is called for.
                  </p>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
