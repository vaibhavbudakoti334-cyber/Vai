import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChefHat,
  BookOpen,
  ArrowLeft,
  ArrowRight,
  Columns2,
  MoveHorizontal,
  Sparkles,
  Flame,
} from 'lucide-react';
import { RecipesPage } from './RecipesPage';
import { BlogPage } from './BlogPage';

export type HubMode = 'split' | 'recipes' | 'blog';

interface RecipesBlogHubPageProps {
  initialMode?: HubMode;
  onNavigate: (page: string, extra?: string) => void;
}

export function RecipesBlogHubPage({
  initialMode = 'split',
  onNavigate,
}: RecipesBlogHubPageProps) {
  const [mode, setMode] = useState<HubMode>(initialMode);
  const [swipeFeedback, setSwipeFeedback] = useState<string | null>(null);

  // Sync mode if parent changes initialMode
  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  // Touch & Pointer swipe tracking
  const pointerStartX = useRef<number | null>(null);
  const pointerStartY = useRef<number | null>(null);

  const triggerModeChange = (nextMode: HubMode, feedbackText?: string) => {
    setMode(nextMode);
    if (feedbackText) {
      setSwipeFeedback(feedbackText);
      setTimeout(() => {
        setSwipeFeedback((prev) => (prev === feedbackText ? null : prev));
      }, 2200);
    }
  };

  // Keyboard Left/Right arrow support (when not typing in an input/textarea)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

      if (e.key === 'ArrowRight') {
        triggerModeChange('blog', 'Swiped Right → Showing Bakehouse Blogs');
      } else if (e.key === 'ArrowLeft') {
        triggerModeChange('recipes', 'Swiped Left ← Showing Vegetarian Recipes');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handlePointerDown = (e: React.PointerEvent) => {
    // Ignore if clicking inside an input or button
    const tag = (e.target as HTMLElement)?.tagName?.toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'button' || tag === 'a') {
      pointerStartX.current = null;
      return;
    }
    pointerStartX.current = e.clientX;
    pointerStartY.current = e.clientY;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (pointerStartX.current === null || pointerStartY.current === null) return;
    const deltaX = e.clientX - pointerStartX.current;
    const deltaY = e.clientY - pointerStartY.current;

    pointerStartX.current = null;
    pointerStartY.current = null;

    // Only trigger horizontal swipe if horizontal movement exceeds 75px and dominates vertical scroll
    if (Math.abs(deltaX) > 75 && Math.abs(deltaX) > Math.abs(deltaY) * 1.4) {
      if (deltaX > 0) {
        // Swipe Right -> Blogs
        triggerModeChange('blog', 'Swiped Right → Showing Bakehouse Blogs');
      } else {
        // Swipe Left -> Recipes
        triggerModeChange('recipes', 'Swiped Left ← Showing Vegetarian Recipes');
      }
    }
  };

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      className="bg-[#F7F3EC] min-h-screen select-none sm:select-auto overflow-x-hidden"
    >
      {/* ===================================================================== */}
      {/* SWIPE CONTROLLER & 2-SECTION SWITCHER BAR                             */}
      {/* ===================================================================== */}
      <div className="relative z-20 bg-[#FAF6F0] border-b border-[#E5DEC9] shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            {/* Left Gesture Instruction */}
            <div className="flex items-center gap-2 text-xs text-[#5C5248]">
              <MoveHorizontal className="w-4 h-4 text-[#394F3B] animate-pulse" />
              <span>
                <strong className="text-[#231F1D]">Swipe Left (←)</strong> for{' '}
                <span className="underline decoration-[#394F3B] font-semibold">
                  Recipes
                </span>{' '}
                · <strong className="text-[#231F1D]">Swipe Right (→)</strong> for{' '}
                <span className="underline decoration-[#8C743D] font-semibold">
                  Blogs
                </span>
              </span>
            </div>

            {/* Interactive 3-Way Mode Switcher (Swipe Left: Recipes | Split 2 Sections | Swipe Right: Blogs) */}
            <div className="inline-flex items-center bg-[#EFE8DA] border border-[#DDD2BE] rounded-full p-1 shadow-2xs">
              <button
                type="button"
                onClick={() =>
                  triggerModeChange('recipes', 'Swiped Left ← Showing Vegetarian Recipes')
                }
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                  mode === 'recipes'
                    ? 'bg-[#394F3B] text-white shadow-xs'
                    : 'text-[#3A322B] hover:bg-white/70'
                }`}
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <ChefHat className="w-3.5 h-3.5" />
                <span>Swipe Left: Recipes</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  triggerModeChange('split', '2-Section Divided View Active')
                }
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                  mode === 'split'
                    ? 'bg-[#3A322B] text-white shadow-xs'
                    : 'text-[#3A322B] hover:bg-white/70'
                }`}
              >
                <Columns2 className="w-3.5 h-3.5" />
                <span>2-Section Split</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  triggerModeChange('blog', 'Swiped Right → Showing Bakehouse Blogs')
                }
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                  mode === 'blog'
                    ? 'bg-[#8C743D] text-white shadow-xs'
                    : 'text-[#3A322B] hover:bg-white/70'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Swipe Right: Blogs</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Draggable / Swipeable Touch Track */}
          <div className="mt-2.5 flex items-center justify-center">
            <motion.div
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.45}
              onDragEnd={(_, info) => {
                if (info.offset.x > 40) {
                  triggerModeChange('blog', 'Swiped Right → Showing Bakehouse Blogs');
                } else if (info.offset.x < -40) {
                  triggerModeChange('recipes', 'Swiped Left ← Showing Vegetarian Recipes');
                }
              }}
              className="w-full max-w-md bg-white border border-[#DED4C1] rounded-full px-4 py-1.5 flex items-center justify-between text-[11px] text-[#6E6356] cursor-grab active:cursor-grabbing shadow-2xs"
              title="Drag left for Recipes or drag right for Blogs"
            >
              <span className="flex items-center gap-1 font-medium text-[#394F3B]">
                <ArrowLeft className="w-3 h-3" /> Drag Left: Recipes
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#F3EDE2] text-[#231F1D] font-bold tracking-wider uppercase text-[10px]">
                ⠿ Swipe Bar ⠿
              </span>
              <span className="flex items-center gap-1 font-medium text-[#8C743D]">
                Drag Right: Blogs <ArrowRight className="w-3 h-3" />
              </span>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Swipe Toast Feedback */}
      <AnimatePresence>
        {swipeFeedback && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#231F1D] text-white px-5 py-2.5 rounded-full text-xs font-semibold tracking-wide shadow-lg flex items-center gap-2 border border-white/15"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#F8CB46]" />
            <span>{swipeFeedback}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ===================================================================== */}
      {/* TOP INTERACTIVE 2-SECTION DIVIDED SHOWCASE BANNER                     */}
      {/* Always visible at the top so user sees the 2 divided sections         */}
      {/* ===================================================================== */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-2">
        <div className="grid grid-cols-1 md:grid-cols-2 rounded-[26px] overflow-hidden border-2 border-[#E2D8C5] shadow-md bg-white">
          {/* LEFT HALF: RECIPES SECTION (Swipe Left) */}
          <div
            onClick={() =>
              triggerModeChange('recipes', 'Swiped Left ← Showing Vegetarian Recipes')
            }
            className={`group relative p-6 sm:p-8 transition-all cursor-pointer flex flex-col justify-between border-b md:border-b-0 md:border-r border-[#E2D8C5] ${
              mode === 'recipes'
                ? 'bg-[#394F3B] text-white'
                : 'bg-[#FAF7F2] hover:bg-[#F1ECE1] text-[#231F1D]'
            }`}
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] uppercase tracking-[0.2em] font-bold ${
                    mode === 'recipes'
                      ? 'bg-white/15 text-white'
                      : 'bg-[#394F3B]/10 text-[#394F3B]'
                  }`}
                >
                  <ArrowLeft className="w-3 h-3" />
                  <span>Section 1 · Swipe Left</span>
                </span>
                <ChefHat
                  className={`w-6 h-6 ${
                    mode === 'recipes' ? 'text-[#F8CB46]' : 'text-[#394F3B]'
                  }`}
                />
              </div>

              <h2 className="text-2xl sm:text-3xl font-serif font-bold tracking-tight pt-1">
                100% Vegetarian Recipes
              </h2>
              <p
                className={`text-xs sm:text-sm font-light leading-relaxed ${
                  mode === 'recipes' ? 'text-white/85' : 'text-[#5C5248]'
                }`}
              >
                Hovis-inspired gourmet open toasts, bubbling Welsh rarebits, rainbow hummus sandwiches, and cinnamon French toast paired with our 24 products.
              </p>
            </div>

            <div className="pt-5 flex items-center justify-between text-xs font-semibold">
              <span className="inline-flex items-center gap-1.5 group-hover:-translate-x-1 transition-transform">
                <ArrowLeft className="w-4 h-4" />
                <span>
                  {mode === 'recipes'
                    ? 'Currently Viewing Full Recipes'
                    : 'Swipe Left or Click for Full Recipes'}
                </span>
              </span>
              <span
                className={`px-2.5 py-0.5 rounded-full text-[10px] ${
                  mode === 'recipes'
                    ? 'bg-white text-[#394F3B]'
                    : 'bg-[#394F3B] text-white'
                }`}
              >
                11 Curated Dishes
              </span>
            </div>
          </div>

          {/* RIGHT HALF: BLOGS SECTION (Swipe Right) */}
          <div
            onClick={() =>
              triggerModeChange('blog', 'Swiped Right → Showing Bakehouse Blogs')
            }
            className={`group relative p-6 sm:p-8 transition-all cursor-pointer flex flex-col justify-between ${
              mode === 'blog'
                ? 'bg-[#3A322B] text-white'
                : 'bg-[#FAF7F2] hover:bg-[#F1ECE1] text-[#231F1D]'
            }`}
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <BookOpen
                  className={`w-6 h-6 ${
                    mode === 'blog' ? 'text-[#F8CB46]' : 'text-[#8C743D]'
                  }`}
                />
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] uppercase tracking-[0.2em] font-bold ${
                    mode === 'blog'
                      ? 'bg-white/15 text-white'
                      : 'bg-[#8C743D]/15 text-[#8C743D]'
                  }`}
                >
                  <span>Section 2 · Swipe Right</span>
                  <ArrowRight className="w-3 h-3" />
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-serif font-bold tracking-tight pt-1">
                Bakehouse Blog &amp; Stories
              </h2>
              <p
                className={`text-xs sm:text-sm font-light leading-relaxed ${
                  mode === 'blog' ? 'text-white/85' : 'text-[#5C5248]'
                }`}
              >
                Explore the origin of La Americana Gourmet, the Clean Label Revolution, 3AM baker diaries, interactive crust simulators, and sourdough science.
              </p>
            </div>

            <div className="pt-5 flex items-center justify-between text-xs font-semibold">
              <span
                className={`px-2.5 py-0.5 rounded-full text-[10px] ${
                  mode === 'blog'
                    ? 'bg-white text-[#3A322B]'
                    : 'bg-[#8C743D] text-white'
                }`}
              >
                7 Interactive Stories
              </span>
              <span className="inline-flex items-center gap-1.5 group-hover:translate-x-1 transition-transform">
                <span>
                  {mode === 'blog'
                    ? 'Currently Viewing Full Blog'
                    : 'Swipe Right or Click for Full Blog'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* MAIN CONTENT VIEWPORT:                                                */}
      {/* - 'split': Page is divided into 2 side-by-side scrollable sections    */}
      {/* - 'recipes': Swiped Left -> Full Recipes View                         */}
      {/* - 'blog': Swiped Right -> Full Blogs View                             */}
      {/* ===================================================================== */}
      <AnimatePresence mode="wait">
        {mode === 'split' && (
          <motion.div
            key="split-view"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35 }}
            className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-6"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-start">
              {/* LEFT COLUMN IN SPLIT VIEW: RECIPES */}
              <div className="bg-white border-2 border-[#E2D8C5] rounded-[28px] overflow-hidden shadow-sm">
                <div className="bg-[#394F3B] text-white px-6 py-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ChefHat className="w-5 h-5 text-[#F8CB46]" />
                    <h3 className="font-serif text-lg sm:text-xl font-bold">
                      Left Section: Vegetarian Recipes
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      triggerModeChange(
                        'recipes',
                        'Swiped Left ← Expanded Full Recipes'
                      )
                    }
                    className="px-3.5 py-1.5 bg-white text-[#394F3B] rounded-full text-xs font-bold hover:bg-[#F3EDE2] transition-colors flex items-center gap-1 cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Expand Full Screen</span>
                  </button>
                </div>
                <div className="max-h-[1200px] overflow-y-auto">
                  <RecipesPage onNavigate={onNavigate} />
                </div>
              </div>

              {/* RIGHT COLUMN IN SPLIT VIEW: BLOGS */}
              <div className="bg-white border-2 border-[#E2D8C5] rounded-[28px] overflow-hidden shadow-sm">
                <div className="bg-[#3A322B] text-white px-6 py-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Flame className="w-5 h-5 text-[#F8CB46]" />
                    <h3 className="font-serif text-lg sm:text-xl font-bold">
                      Right Section: Bakehouse Blogs
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      triggerModeChange('blog', 'Swiped Right → Expanded Full Blogs')
                    }
                    className="px-3.5 py-1.5 bg-white text-[#3A322B] rounded-full text-xs font-bold hover:bg-[#F3EDE2] transition-colors flex items-center gap-1 cursor-pointer"
                  >
                    <span>Expand Full Screen</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="max-h-[1200px] overflow-y-auto">
                  <BlogPage onNavigate={onNavigate} />
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {mode === 'recipes' && (
          <motion.div
            key="recipes-view"
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 60 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <RecipesPage onNavigate={onNavigate} />
          </motion.div>
        )}

        {mode === 'blog' && (
          <motion.div
            key="blog-view"
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -60 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <BlogPage onNavigate={onNavigate} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
