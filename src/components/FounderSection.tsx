export function FounderSection() {
  return (
    <section id="story" className="py-20 lg:py-28 bg-[#EDE5D8] border-y border-[#DFCDB7] overflow-hidden scroll-mt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Portrait */}
          <div className="lg:col-span-5">
            <div className="relative aspect-square max-w-sm mx-auto lg:max-w-none overflow-hidden shadow-xl bg-[#E2D6C5]">
              <img
                src="/images/manjit-singh.webp"
                alt="Manjit Singh, Chairman and Managing Director"
                className="w-full h-full object-cover object-top filter grayscale contrast-105"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-black/10 pointer-events-none" />
            </div>
          </div>

          {/* Right Column: Founder Quote & Commitment */}
          <div className="lg:col-span-7 space-y-8">
            <div className="flex items-center gap-3">
              <span className="w-8 h-px bg-[#8E806D]" />
              <p className="text-xs uppercase tracking-[0.22em] font-medium text-[#7D6E5C]">
                A promise from our founder
              </p>
            </div>

            {/* Pull Quote */}
            <blockquote className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#2B2623] leading-snug font-normal">
              “Food is trust. Every loaf we bake must be one we would proudly serve to our own family.”
            </blockquote>

            <p className="text-base text-[#615546] font-light leading-relaxed max-w-2xl">
              Since 1985, we have grown by staying true to one simple principle: make good food,
              honestly. At LA Americana, that means choosing thoughtful ingredients, respecting
              the craft of baking, and being transparent about what goes into every pack.
            </p>

            {/* Founder Signoff & Seal */}
            <div className="pt-6 border-t border-[#D9CABE] flex items-center justify-between">
              <div>
                <p className="text-xl font-serif font-medium text-[#2B2623]">Manjit Singh</p>
                <p className="text-xs uppercase tracking-widest text-[#7D6E5C] mt-0.5">
                  Chairman & Managing Director
                </p>
              </div>

              {/* Circular Wax Seal Badge */}
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border border-[#9A8B77] flex flex-col items-center justify-center text-center p-2 text-[#7D6E5C] select-none">
                <span className="text-[8px] uppercase tracking-widest">Our</span>
                <span className="text-[10px] font-serif uppercase tracking-widest font-semibold text-[#2B2623]">
                  Promise
                </span>
                <span className="text-[7px] tracking-wider text-[#9A8B77]">EST. 1985</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
