import { ArrowRight, ChevronDown } from 'lucide-react';
import { motion, type Variants } from 'motion/react';

interface HeroSectionProps {
  onNavigate?: (page: string) => void;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.16,
      delayChildren: 0.15,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.85,
      ease: EASE_OUT_EXPO,
    },
  },
};

export function HeroSection({ onNavigate }: HeroSectionProps) {
  return (
    <section className="relative min-h-[85vh] lg:min-h-[90vh] flex items-center overflow-hidden bg-[#241F1C]">
      {/* Background Image with warm editorial vignette & subtle Ken Burns entrance */}
      <div className="absolute inset-0 z-0">
        <motion.img
          src="/images/hero-bread.jpg"
          alt="Fresh artisan loaves on a wooden bakery table"
          initial={{ scale: 1.08, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.8, ease: EASE_OUT_EXPO }}
          className="w-full h-full object-cover object-right lg:object-center filter brightness-[0.85] contrast-[1.05]"
        />
        {/* Deep rich gradient on the left half to completely cover the pre-baked background text */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#181513] from-40% via-[#181513]/85 via-55% to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 w-full">
        <motion.div
          className="max-w-2xl text-white space-y-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Eyebrow */}
          <motion.div variants={itemVariants} className="flex items-center gap-3">
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.25, ease: EASE_OUT_EXPO }}
              className="w-8 h-px bg-[#D6CBB8] origin-left"
            />
            <p className="text-xs sm:text-sm font-medium tracking-[0.25em] uppercase text-[#EADFCB]">
              Honestly baked since 1985
            </p>
          </motion.div>

          {/* Title */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl sm:text-6xl md:text-7xl font-serif font-normal tracking-tight text-white leading-[1.05]"
          >
            Bread, made <br />
            <span className="italic font-light text-[#F7F3EC]">as it should be.</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg text-[#E0D7C6] font-light leading-relaxed max-w-xl"
          >
            Thoughtful ingredients, patient fermentation and no shortcuts. Just honest,
            nourishing bread for every table.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={itemVariants} className="pt-4 flex flex-wrap items-center gap-4">
            <a
              href="#breads"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate('breads');
                }
              }}
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#F7F3EC] text-[#2B2623] hover:bg-white text-xs sm:text-sm font-medium uppercase tracking-[0.2em] transition-all duration-200 shadow-md hover:shadow-xl hover:translate-x-0.5 group cursor-pointer"
            >
              <span>Discover our breads</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
            {onNavigate && (
              <a
                href="#recipes"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('recipes');
                }}
                className="inline-flex items-center gap-2 px-6 py-4 border border-white/40 hover:border-white text-white hover:bg-white/10 text-xs sm:text-sm font-medium uppercase tracking-[0.18em] transition-all cursor-pointer"
              >
                <span>Leftover Sourdough Recipes</span>
              </a>
            )}
          </motion.div>
        </motion.div>
      </div>

      {/* Subtle Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 1.0, ease: EASE_OUT_EXPO }}
        className="absolute bottom-6 right-6 sm:bottom-8 sm:right-12 z-10 flex items-center gap-2 text-white/70 text-[11px] uppercase tracking-[0.2em] font-medium pointer-events-none"
      >
        <span>Scroll to discover</span>
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </motion.div>
    </section>
  );
}
