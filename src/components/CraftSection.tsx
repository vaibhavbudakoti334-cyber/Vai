import { motion, type Variants } from 'motion/react';

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const storyContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.16,
      delayChildren: 0.1,
    },
  },
};

const storyItemVariants: Variants = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: EASE_OUT_EXPO,
    },
  },
};

const stepsContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.25,
    },
  },
};

const stepItemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: EASE_OUT_EXPO,
    },
  },
};

export function CraftSection() {
  return (
    <section id="story" className="py-20 lg:py-28 bg-[#5C6B52] text-[#F7F3EC] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Image with floating badge */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
            className="lg:col-span-6 relative"
          >
            <div className="relative aspect-3/4 max-w-md mx-auto lg:max-w-none overflow-hidden shadow-2xl">
              <motion.img
                src="/images/craft-bread.jpg"
                alt="A baker presenting a freshly baked loaf"
                initial={{ scale: 1.08 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 1.35, ease: EASE_OUT_EXPO }}
                className="w-full h-full object-cover object-center filter contrast-[1.05]"
              />
              
              {/* Floating 24 hrs badge */}
              <motion.div
                initial={{ opacity: 0, y: 24, scale: 0.94 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.75, delay: 0.35, ease: EASE_OUT_EXPO }}
                className="absolute bottom-6 right-6 bg-[#F7F3EC] text-[#2B2623] p-5 shadow-xl border border-black/10"
              >
                <p className="text-3xl font-serif font-light leading-none">24 hrs</p>
                <p className="text-[10px] tracking-[0.22em] uppercase font-semibold text-[#665D53] mt-1.5">
                  Slow Fermentation
                </p>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Column: Editorial Craft Story */}
          <motion.div
            variants={storyContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="lg:col-span-6 space-y-8"
          >
            <motion.div variants={storyItemVariants} className="space-y-4">
              <div className="flex items-center gap-3">
                <motion.span
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.75, delay: 0.2, ease: EASE_OUT_EXPO }}
                  className="w-8 h-px bg-[#A7B89E] origin-left"
                />
                <p className="text-xs uppercase tracking-[0.22em] font-medium text-[#C8D6C0]">
                  Our craft
                </p>
              </div>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-normal leading-[1.08] text-white">
                Time is our most <br />
                <span className="italic font-light text-[#E4ECE0]">important ingredient.</span>
              </h2>
            </motion.div>

            <motion.p
              variants={storyItemVariants}
              className="text-base sm:text-lg text-[#E0E8DC] font-light leading-relaxed"
            >
              We believe good bread cannot be rushed. Our loaves are mixed in small batches,
              given time to develop naturally, and baked until the crust tells us they are ready.
            </motion.p>

            {/* 3 Step Process */}
            <motion.div
              variants={stepsContainerVariants}
              className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[#76856C]"
            >
              <motion.div variants={stepItemVariants} className="space-y-2">
                <span className="text-xs font-mono font-medium tracking-widest text-[#B5C5AD]">01</span>
                <h3 className="text-xl font-serif text-white">Mix</h3>
                <p className="text-xs text-[#D1DDCB] font-light leading-relaxed">
                  Simple, honest ingredients
                </p>
              </motion.div>

              <motion.div variants={stepItemVariants} className="space-y-2">
                <span className="text-xs font-mono font-medium tracking-widest text-[#B5C5AD]">02</span>
                <h3 className="text-xl font-serif text-white">Rest</h3>
                <p className="text-xs text-[#D1DDCB] font-light leading-relaxed">
                  Time builds flavour
                </p>
              </motion.div>

              <motion.div variants={stepItemVariants} className="space-y-2">
                <span className="text-xs font-mono font-medium tracking-widest text-[#B5C5AD]">03</span>
                <h3 className="text-xl font-serif text-white">Bake</h3>
                <p className="text-xs text-[#D1DDCB] font-light leading-relaxed">
                  Fresh every morning
                </p>
              </motion.div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
