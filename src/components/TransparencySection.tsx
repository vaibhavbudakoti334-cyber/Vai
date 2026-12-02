import { useState } from 'react';
import { Sparkles, ChevronRight, X } from 'lucide-react';

const PRINCIPLES = [
  {
    num: '01',
    title: 'Whole grains first',
    description: 'We use whole wheat and nourishing grains as the foundation of our breads.',
    detail: 'Our grain is sourced directly from certified heritage mills that preserve both the germ and bran. This ensures the complete nutritional profile — natural B-vitamins, iron, and rich dietary fiber — remains intact in every slice.',
  },
  {
    num: '02',
    title: 'Labels you can read',
    description: 'Simple names, clear quantities, and no fine print games.',
    detail: 'We disclose 100% of our ingredient ratios. You will never find chemical bleaching agents, azodicarbonamide, artificial dough conditioners, or hidden emulsifiers in any LA Americana loaf.',
  },
  {
    num: '03',
    title: 'Quality without compromise',
    description: 'Every batch is checked for freshness, texture and honest flavour.',
    detail: 'Each morning before daybreak, our master bakers test the crust elasticity, crumb openness, and gentle acidity balance. Breads that do not meet our exacting hearth standards are never packaged.',
  },
];

interface TransparencySectionProps {
  onOpenRecipes?: () => void;
}

export function TransparencySection({ onOpenRecipes }: TransparencySectionProps) {
  const [selectedPrinciple, setSelectedPrinciple] = useState<number | null>(null);

  return (
    <section id="ingredients" className="py-20 lg:py-28 bg-[#F7F3EC] scroll-mt-28 relative">
      <div id="recipes" className="absolute -top-28 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Heading */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-px bg-[#8C8275]" />
              <p className="text-xs uppercase tracking-[0.22em] font-medium text-[#7A7165]">
                Clear by choice
              </p>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-[#2B2623] font-normal leading-[1.08]">
              Nothing to <br />
              <span className="italic font-light">hide.</span>
            </h2>
            <p className="mt-6 text-sm text-[#706659] font-light leading-relaxed max-w-sm">
              We list every single ingredient on the front of our packs because we take pride in
              what feeds you and your children.
            </p>
          </div>

          {/* Right Column: Values & Breakdown */}
          <div className="lg:col-span-7 space-y-8">
            <p className="text-xl sm:text-2xl font-serif text-[#2B2623] font-normal leading-snug">
              If an ingredient does not make the bread better, it does not belong in it.
            </p>

            <div className="divide-y divide-[#E5DDD0] border-t border-b border-[#E5DDD0]">
              {PRINCIPLES.map((item, index) => {
                const isOpen = selectedPrinciple === index;
                return (
                  <div
                    key={item.num}
                    className="py-6 group transition-colors cursor-pointer hover:bg-[#F2ECE1]/60 px-2 sm:px-4"
                    onClick={() => setSelectedPrinciple(isOpen ? null : index)}
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-baseline">
                      <span className="sm:col-span-2 text-xs font-mono font-medium tracking-widest text-[#8C8275]">
                        {item.num}
                      </span>
                      <h3 className="sm:col-span-4 text-lg font-serif font-medium text-[#2B2623] group-hover:text-[#5C6B52] transition-colors flex items-center justify-between">
                        <span>{item.title}</span>
                        <ChevronRight
                          className={`w-4 h-4 text-[#8C8275] transition-transform sm:hidden ${
                            isOpen ? 'rotate-90' : ''
                          }`}
                        />
                      </h3>
                      <p className="sm:col-span-6 text-sm text-[#665D53] font-light leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    {/* Expandable detail explanation */}
                    {isOpen && (
                      <div className="mt-4 pt-4 border-t border-[#E5DDD0]/50 sm:ml-[16.666%] pl-2 sm:pl-0 text-xs sm:text-sm text-[#5C6B52] bg-[#EFE9DF]/50 p-4 rounded-xs animate-in fade-in duration-200">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-start gap-2">
                            <Sparkles className="w-4 h-4 text-[#5C6B52] shrink-0 mt-0.5" />
                            <p className="leading-relaxed font-light text-[#423C36]">{item.detail}</p>
                          </div>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedPrinciple(null);
                            }}
                            className="text-[#8C8275] hover:text-[#2B2623]"
                            aria-label="Close details"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Zero-Waste Sourdough Recipe Teaser Banner */}
            {onOpenRecipes && (
              <div className="mt-8 p-6 bg-[#EDE5D6]/70 border border-[#DED4C1] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] font-semibold text-[#5C6B52]">
                    <span>Leftover Bread Guide</span>
                  </div>
                  <h4 className="text-lg font-serif text-[#2B2623]">
                    What to do with day-old sourdough?
                  </h4>
                  <p className="text-xs text-[#6B6155] font-light max-w-md">
                    Never waste a crumb. Explore 5 home-cooked, printable recipes for panzanella, brown butter pangrattato, French onion soup, and savory bakes.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onOpenRecipes}
                  className="px-4 py-2 bg-[#2B2623] hover:bg-[#1A1614] text-white text-xs font-medium tracking-wider uppercase transition-colors shrink-0 shadow-2xs cursor-pointer"
                >
                  View Recipes →
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
