import { ArrowRight, Leaf, ShieldCheck, Heart, Sparkles, Award } from 'lucide-react';

interface StoryPageProps {
  onNavigate: (page: string) => void;
}

export function StoryPage({ onNavigate }: StoryPageProps) {
  return (
    <div className="bg-[#F7F3EC] py-12 sm:py-16 text-[#2B2623]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-24">
        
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
          <span className="text-[#2B2623] font-medium">Our Story & Heritage</span>
        </nav>

        {/* Masthead Header */}
        <div className="border-b border-[#E7DEC9] pb-10">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.24em] font-semibold text-[#5C6B52] mb-3">
            <Award className="w-4 h-4 text-[#8C743D]" />
            <span>Est. 1985 · Ludhiana, Punjab</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-[#2B2623] font-normal leading-[1.08]">
            Forty years of baking, <br />
            <span className="italic font-light">without shortcuts.</span>
          </h1>
          <p className="mt-5 text-base sm:text-lg text-[#6E6356] font-light leading-relaxed max-w-3xl">
            In 1985, our founder Manjit Singh began with a quiet conviction: food is trust. If an ingredient does not nourish the family eating it, it does not belong in the mixing bowl.
          </p>
        </div>

        {/* Founder Letter Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-[#F3EDE2] border border-[#E4DCCE] p-8 sm:p-12">
          <div className="lg:col-span-5 relative aspect-3/4 overflow-hidden bg-[#E2D6C0] shadow-md">
            <img
              src="/images/manjit-singh.webp"
              alt="Manjit Singh, Chairman and Managing Director"
              className="w-full h-full object-cover object-center filter contrast-105"
            />
            <div className="absolute bottom-4 left-4 right-4 bg-[#1C1816]/85 backdrop-blur-xs p-3 text-white text-xs">
              <p className="font-serif text-sm">Manjit Singh</p>
              <p className="text-[10px] uppercase tracking-wider text-[#CFC2B0] font-light">
                Chairman & Managing Director · Bonn Group & LA Americana
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <blockquote className="text-xl sm:text-2xl font-serif text-[#2B2623] leading-snug italic font-normal">
              “Every single loaf we bake must be one we would proudly serve to our own children at our breakfast table.”
            </blockquote>
            <p className="text-xs sm:text-sm text-[#61564A] font-light leading-relaxed">
              When industrial bakeries turned to chemical dough conditioners, chemical bleaching agents, and palm oil to cut fermentation down to 45 minutes, LA Americana took the opposite path.
            </p>
            <p className="text-xs sm:text-sm text-[#61564A] font-light leading-relaxed">
              We returned to stone-milled whole grains, clean spring water, and patient 24-hour wild fermentation. Time breaks down complex phytic acids, releases deep aromatic hazelnut tones, and creates wholesome bread that is genuinely easy on digestion.
            </p>
            <div className="pt-2 flex items-center gap-4 text-xs font-mono text-[#8C8072]">
              <span>ISO 22000 Certified</span>
              <span>·</span>
              <span>FSSAI Licensed</span>
              <span>·</span>
              <span>Non-GMO Grains</span>
            </div>
          </div>
        </div>

        {/* Our Three Unbreakable Pillars */}
        <div className="space-y-8">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-xs uppercase tracking-[0.22em] font-medium text-[#7A7165]">
              Guiding Principles
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif text-[#2B2623]">
              What we stand for
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white border border-[#E6DCCB] p-8 space-y-3 shadow-2xs">
              <span className="text-xs font-mono font-bold text-[#5C6B52]">01</span>
              <h3 className="text-xl font-serif text-[#2B2623]">100% Whole Grains First</h3>
              <p className="text-xs text-[#665D53] font-light leading-relaxed">
                We grind whole wheat with both the germ and bran intact. Natural dietary fibers, iron, and B-vitamins remain in every slice. Zero artificial caramel coloring.
              </p>
            </div>

            <div className="bg-white border border-[#E6DCCB] p-8 space-y-3 shadow-2xs">
              <span className="text-xs font-mono font-bold text-[#5C6B52]">02</span>
              <h3 className="text-xl font-serif text-[#2B2623]">Zero Chemical Preservatives</h3>
              <p className="text-xs text-[#665D53] font-light leading-relaxed">
                No calcium propionate, potassium bromate, or hidden chemical conditioners. Our sourdough stays naturally fresh thanks to natural organic acids developed during wild fermentation.
              </p>
            </div>

            <div className="bg-white border border-[#E6DCCB] p-8 space-y-3 shadow-2xs">
              <span className="text-xs font-mono font-bold text-[#5C6B52]">03</span>
              <h3 className="text-xl font-serif text-[#2B2623]">No Palm Oil, Ever</h3>
              <p className="text-xs text-[#665D53] font-light leading-relaxed">
                Only cold-pressed vegetable oils, country butter, or pure extra virgin olive oil. We reject cheap hydrogenated palm fats entirely to safeguard your family’s cardiovascular health.
              </p>
            </div>
          </div>
        </div>

        {/* Action Callout */}
        <div className="bg-[#2B2623] text-white p-10 sm:p-14 text-center space-y-5">
          <h2 className="text-3xl sm:text-4xl font-serif font-normal">
            Taste the difference of patient baking.
          </h2>
          <p className="text-xs sm:text-sm text-[#C8BEB2] font-light max-w-lg mx-auto leading-relaxed">
            All 9 artisanal varieties are baked fresh daily and available for 10-minute doorstep delivery on Zepto and Blinkit.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('breads')}
              className="px-6 py-3 bg-[#FAF8F5] text-[#2B2623] hover:bg-[#EAE2D5] text-xs uppercase tracking-[0.16em] font-semibold transition-colors cursor-pointer"
            >
              Browse All Breads →
            </button>
            <button
              type="button"
              onClick={() => onNavigate('recipes')}
              className="px-6 py-3 border border-[#C8BEB2] text-white hover:bg-white/10 text-xs uppercase tracking-[0.16em] font-medium transition-colors cursor-pointer"
            >
              View Leftover Recipes
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
