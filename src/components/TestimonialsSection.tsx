import { useState } from 'react';
import { Star, Quote, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';

interface Testimonial {
  id: string;
  name: string;
  locality: string;
  breadType: string;
  quote: string;
  rating: number;
  highlight: string;
  avatarInitials: string;
  verifiedOrder: boolean;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Dr. Simran Kaur',
    locality: 'Model Town, Ludhiana',
    breadType: 'Classic Sourdough',
    highlight: 'Authentic wild fermentation',
    quote:
      'The blistered, crispy crust and gentle wild tang take me straight back to artisan bakeries in Europe. Finding true sourdough with zero commercial yeast and honest wild leaven right here in Ludhiana has completely changed our family breakfast table.',
    rating: 5,
    avatarInitials: 'SK',
    verifiedOrder: true,
  },
  {
    id: '2',
    name: 'Rajesh Malhotra',
    locality: 'Sarabha Nagar, Ludhiana',
    breadType: 'Seeded Multigrain',
    highlight: 'Toasted seed fragrance & no palm oil',
    quote:
      'When you pop a slice of Seeded Multigrain into the toaster, the fragrance of roasted flaxseed and golden sesame fills the entire kitchen. Knowing there is no palm oil or chemical conditioners gives us complete peace of mind.',
    rating: 5,
    avatarInitials: 'RM',
    verifiedOrder: true,
  },
  {
    id: '3',
    name: 'Ananya Sharma',
    locality: 'Civil Lines, Ludhiana',
    breadType: 'Whole Wheat Brown',
    highlight: 'Real stone-ground wheat, zero maida',
    quote:
      'Most grocery brown breads are just white maida colored with caramel. LA Americana Whole Wheat Brown is the real deal: dense yet tender crumb, 100% whole grain, and genuinely easy on digestion. My kids eat it every morning.',
    rating: 5,
    avatarInitials: 'AS',
    verifiedOrder: true,
  },
  {
    id: '4',
    name: 'Jasleen & Aman Sandhu',
    locality: 'South City, Ludhiana',
    breadType: 'Classic Sourdough',
    highlight: 'Morning delivery arrives warm',
    quote:
      'We subscribed to the weekly sourdough batch. The loaf arrives by 8:00 AM still smelling like toasted grain from the morning bake. The 24-hour slow fermentation makes it so gentle on the stomach.',
    rating: 5,
    avatarInitials: 'JS',
    verifiedOrder: true,
  },
];

const CATEGORIES = ['All Loaves', 'Classic Sourdough', 'Seeded Multigrain', 'Whole Wheat Brown'];

export function TestimonialsSection() {
  const [selectedCategory, setSelectedCategory] = useState('All Loaves');
  const [activeSlide, setActiveSlide] = useState(0);

  const filteredTestimonials =
    selectedCategory === 'All Loaves'
      ? TESTIMONIALS
      : TESTIMONIALS.filter((t) => t.breadType === selectedCategory);

  const handleNext = () => {
    setActiveSlide((prev) => (prev + 1) % filteredTestimonials.length);
  };

  const handlePrev = () => {
    setActiveSlide((prev) => (prev - 1 + filteredTestimonials.length) % filteredTestimonials.length);
  };

  return (
    <section className="py-20 lg:py-28 bg-[#F3EDE3] border-b border-[#DFCDB7] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 lg:mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-px bg-[#8E806D]" />
              <p className="text-xs uppercase tracking-[0.22em] font-medium text-[#7D6E5C]">
                Voices from our community
              </p>
            </div>
            <h2 className="text-4xl sm:text-5xl font-serif text-[#2B2623] font-normal leading-[1.12]">
              Loved by bread purists, <br className="hidden sm:inline" />
              <span className="italic font-light">baked for everyday tables.</span>
            </h2>
          </div>

          {/* Social Proof Stats Badge */}
          <div className="flex items-center gap-6 pt-4 md:pt-0 border-t md:border-t-0 border-[#D9CABE]">
            <div className="text-left md:text-right">
              <div className="flex items-center md:justify-end gap-1 text-[#5C6B52] mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current stroke-none" />
                ))}
              </div>
              <p className="text-sm font-serif font-medium text-[#2B2623]">4.9 out of 5 stars</p>
              <p className="text-[11px] text-[#7D6E5C] font-light tracking-wide">
                From 850+ Ludhiana households
              </p>
            </div>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-10 pb-2 border-b border-[#DED3C1]">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setSelectedCategory(cat);
                setActiveSlide(0);
              }}
              className={`px-4 py-1.5 text-xs uppercase tracking-[0.18em] font-medium transition-all cursor-pointer rounded-xs ${
                selectedCategory === cat
                  ? 'bg-[#2B2623] text-white shadow-xs'
                  : 'bg-[#EAE1D3] text-[#615546] hover:bg-[#E2D6C5]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Testimonials Grid (Desktop) */}
        <div className="hidden lg:grid grid-cols-3 gap-8">
          {filteredTestimonials.slice(0, 3).map((item) => (
            <div
              key={item.id}
              className="bg-[#F7F3EC] p-8 border border-[#E5DDD0] shadow-sm flex flex-col justify-between hover:border-[#D5C7B0] hover:shadow-md transition-all duration-300 relative group"
            >
              <Quote className="w-8 h-8 text-[#5C6B52]/20 absolute top-6 right-6 group-hover:text-[#5C6B52]/30 transition-colors" />

              <div className="space-y-4">
                {/* Rating & Tag */}
                <div className="flex items-center justify-between">
                  <div className="flex text-[#5C6B52]">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current stroke-none" />
                    ))}
                  </div>
                  <span className="text-[10px] uppercase tracking-wider font-medium text-[#7D6E5C] bg-[#EDE4D6] px-2.5 py-0.5 rounded-xs">
                    {item.breadType}
                  </span>
                </div>

                <p className="text-xs uppercase tracking-wider font-semibold text-[#5C6B52]">
                  “{item.highlight}”
                </p>

                <p className="text-sm text-[#5C5348] font-light leading-relaxed italic">
                  {item.quote}
                </p>
              </div>

              {/* Author footer */}
              <div className="pt-6 mt-6 border-t border-[#E8DFC9] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#E5DDCF] text-[#423C36] font-serif font-semibold text-xs flex items-center justify-center border border-[#D5C8B4]">
                    {item.avatarInitials}
                  </div>
                  <div>
                    <p className="text-sm font-serif font-medium text-[#2B2623]">{item.name}</p>
                    <p className="text-[11px] text-[#7D6E5C] font-light">{item.locality}</p>
                  </div>
                </div>

                {item.verifiedOrder && (
                  <span className="text-[10px] text-[#5C6B52] flex items-center gap-1 font-medium tracking-wide">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Verified Patron
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Testimonials Carousel for Tablet & Mobile */}
        <div className="lg:hidden">
          {filteredTestimonials.length > 0 && (
            <div className="bg-[#F7F3EC] p-6 sm:p-8 border border-[#E5DDD0] shadow-sm relative">
              <Quote className="w-8 h-8 text-[#5C6B52]/20 absolute top-6 right-6" />

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex text-[#5C6B52]">
                    {[...Array(filteredTestimonials[activeSlide].rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current stroke-none" />
                    ))}
                  </div>
                  <span className="text-[10px] uppercase tracking-wider font-medium text-[#7D6E5C] bg-[#EDE4D6] px-2.5 py-0.5 rounded-xs">
                    {filteredTestimonials[activeSlide].breadType}
                  </span>
                </div>

                <p className="text-xs uppercase tracking-wider font-semibold text-[#5C6B52]">
                  “{filteredTestimonials[activeSlide].highlight}”
                </p>

                <p className="text-sm text-[#5C5348] font-light leading-relaxed italic">
                  {filteredTestimonials[activeSlide].quote}
                </p>

                <div className="pt-4 border-t border-[#E8DFC9] flex items-center justify-between">
                  <div>
                    <p className="text-sm font-serif font-medium text-[#2B2623]">
                      {filteredTestimonials[activeSlide].name}
                    </p>
                    <p className="text-[11px] text-[#7D6E5C] font-light">
                      {filteredTestimonials[activeSlide].locality}
                    </p>
                  </div>

                  <span className="text-[10px] text-[#5C6B52] flex items-center gap-1 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Verified
                  </span>
                </div>
              </div>

              {/* Slider Controls */}
              {filteredTestimonials.length > 1 && (
                <div className="flex items-center justify-between pt-6 mt-4 border-t border-[#E8DFC9]/70">
                  <p className="text-[11px] text-[#8C8275] font-light">
                    {activeSlide + 1} of {filteredTestimonials.length}
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePrev}
                      className="p-2 border border-[#D5C8B4] hover:bg-[#EAE1D3] text-[#2B2623] rounded-xs transition-colors"
                      aria-label="Previous quote"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      className="p-2 border border-[#D5C8B4] hover:bg-[#EAE1D3] text-[#2B2623] rounded-xs transition-colors"
                      aria-label="Next quote"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Bottom Editorial Callout */}
        <div className="mt-12 sm:mt-16 text-center border-t border-[#DED3C1] pt-8">
          <p className="text-xs uppercase tracking-[0.22em] text-[#6E6354] font-medium">
            Over 10,000 loaves delivered across Ludhiana each month · Fresh from our hearth to your doorstep
          </p>
        </div>

      </div>
    </section>
  );
}
