import { useState, useMemo, useEffect } from 'react';
import {
  X,
  Printer,
  Copy,
  Check,
  Search,
  Sparkles,
  Clock,
  Utensils,
  ChefHat,
  Flame,
  Leaf,
  ExternalLink,
  Info
} from 'lucide-react';
import {
  SOURDOUGH_RECIPES,
  SourdoughRecipe,
  scaleIngredientText,
  filterRecipes,
  formatRecipeForClipboard,
} from '../utils/recipes';
import { ZEPTO_STORE_URL, BLINKIT_STORE_URL } from '../utils/cart';

interface RecipeCollectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialRecipeId?: string;
}

export function RecipeCollectionModal({
  isOpen,
  onClose,
  initialRecipeId,
}: RecipeCollectionModalProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [servingsMultiplier, setServingsMultiplier] = useState<number>(1);
  const [activeRecipeId, setActiveRecipeId] = useState<string | null>(initialRecipeId || null);
  const [copiedRecipeId, setCopiedRecipeId] = useState<string | null>(null);
  const [checkedIngredients, setCheckedIngredients] = useState<Record<string, boolean>>({});
  const [showRevivalGuide, setShowRevivalGuide] = useState(false);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (initialRecipeId) {
      setActiveRecipeId(initialRecipeId);
    }
  }, [initialRecipeId]);

  const filteredRecipes = useMemo(() => {
    return filterRecipes(SOURDOUGH_RECIPES, searchQuery, selectedCategory);
  }, [searchQuery, selectedCategory]);

  const activeRecipe = useMemo(() => {
    if (!activeRecipeId) return null;
    return SOURDOUGH_RECIPES.find((r) => r.id === activeRecipeId) || null;
  }, [activeRecipeId]);

  const handlePrint = (singleRecipeId?: string) => {
    if (singleRecipeId) {
      setActiveRecipeId(singleRecipeId);
    }
    // Small timeout to allow DOM state to update before browser print dialog
    setTimeout(() => {
      window.print();
    }, 100);
  };

  const handleCopy = (recipe: SourdoughRecipe) => {
    const text = formatRecipeForClipboard(recipe, servingsMultiplier);
    navigator.clipboard.writeText(text).then(() => {
      setCopiedRecipeId(recipe.id);
      setTimeout(() => setCopiedRecipeId(null), 2500);
    });
  };

  const toggleIngredientCheck = (key: string) => {
    setCheckedIngredients((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Dark backdrop */}
      <div
        onClick={onClose}
        className="recipe-modal-backdrop fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
        aria-hidden="true"
      />

      <div className="min-h-screen px-3 sm:px-6 py-6 sm:py-10 flex items-center justify-center">
        <div className="recipe-modal-container relative w-full max-w-5xl bg-[#FAF8F5] text-[#2B2623] shadow-2xl border border-[#E4DCce] overflow-hidden flex flex-col max-h-[92vh]">
          
          {/* ===================== Modal Header ===================== */}
          <div className="no-print bg-[#F3EDE3] border-b border-[#E4DCCE] px-6 py-5 sm:px-8 sm:py-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0">
            <div>
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.24em] font-semibold text-[#5C6B52]">
                <ChefHat className="w-4 h-4" />
                <span>Zero-Waste Kitchen Archive</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-normal text-[#2B2623] mt-1">
                Leftover Sourdough <span className="italic font-light">Recipe Collection</span>
              </h2>
              <p className="text-xs sm:text-sm text-[#73685C] font-light mt-1 max-w-2xl">
                Printable kitchen instructions for transforming day-old crusts and stale hearth loaves into hearty home-cooked meals.
              </p>
            </div>

            {/* Quick Actions (Print, Revival, Close) */}
            <div className="flex items-center gap-2 sm:gap-3 self-end md:self-center">
              <button
                type="button"
                onClick={() => setShowRevivalGuide(!showRevivalGuide)}
                className="px-3 py-1.5 text-xs font-medium text-[#5C6B52] bg-[#EAE2D5] hover:bg-[#DDD3C2] transition-colors flex items-center gap-1.5 border border-[#D8CEBC]"
                title="Tips to revive a dry loaf"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Revival Guide</span>
              </button>

              <button
                type="button"
                onClick={() => handlePrint()}
                className="px-3.5 py-1.5 text-xs font-medium text-white bg-[#2B2623] hover:bg-[#1C1816] transition-colors flex items-center gap-1.5 shadow-2xs"
                title="Print recipes in clean printer-friendly format"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Collection</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                className="p-1.5 text-[#73685C] hover:text-[#2B2623] rounded-full hover:bg-[#EAE2D5] transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* ===================== Sourdough Revival Banner ===================== */}
          {showRevivalGuide && (
            <div className="no-print bg-[#EAE3D2] border-b border-[#D8CDBC] px-6 py-4 sm:px-8 text-xs text-[#52483E] animate-in fade-in duration-200">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 font-semibold text-[#3D352D] uppercase tracking-wider text-[11px]">
                    <Sparkles className="w-4 h-4 text-[#8C743D]" />
                    <span>Baker’s 8-Minute Loaf Revival Secret</span>
                  </div>
                  <p className="leading-relaxed">
                    Have a rock-hard sourdough loaf that feels like brick? Do not toss it! Wild sourdough crumb structure has memory:
                  </p>
                  <ol className="list-decimal list-inside space-y-0.5 pt-1 pl-1 font-normal">
                    <li>Hold the uncut loaf under running cold tap water for 2–3 seconds (the crust will get wet, but inside stays dry).</li>
                    <li>Place directly on the middle rack of a preheated oven at <strong>180°C (350°F) for 6–8 minutes</strong>.</li>
                    <li>The steam reactivates the wheat starches inside, resulting in a crackling blistered crust and warm, fluffy crumb!</li>
                  </ol>
                </div>
                <button
                  type="button"
                  onClick={() => setShowRevivalGuide(false)}
                  className="text-[#73685C] hover:text-[#2B2623] p-1"
                  aria-label="Dismiss revival tip"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* ===================== Search & Filters Toolbar ===================== */}
          <div className="no-print bg-[#F7F3EC] border-b border-[#E6DDD0] px-6 py-3 sm:px-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 shrink-0">
            {/* Search Input */}
            <div className="relative flex-1 max-w-sm">
              <Search className="w-3.5 h-3.5 text-[#8C8072] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by ingredient, soup, salad, crust..."
                className="w-full pl-9 pr-3 py-1.5 bg-white border border-[#DDD3C2] text-xs text-[#2B2623] placeholder-[#A39686] focus:outline-hidden focus:border-[#5C6B52]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-[#A39686] hover:text-[#2B2623]"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>

            {/* Category Filter Pills & Servings Multiplier */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center bg-[#EBE3D5] p-0.5 border border-[#DDD4C4]">
                {[
                  { id: 'all', label: 'All (5)' },
                  { id: 'quick', label: 'Quick Bites' },
                  { id: 'dinner', label: 'Dinners' },
                  { id: 'topping', label: 'Crumbs & Croutons' },
                  { id: 'bake', label: 'Savory Bakes' },
                ].map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat.id);
                      setActiveRecipeId(null);
                    }}
                    className={`px-2.5 py-1 text-[11px] font-medium transition-all ${
                      selectedCategory === cat.id
                        ? 'bg-white text-[#2B2623] shadow-2xs font-semibold'
                        : 'text-[#6B6155] hover:text-[#2B2623]'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              {/* Servings Multiplier Toggle */}
              <div className="flex items-center gap-1.5 pl-2 border-l border-[#DDD4C4] text-xs text-[#6B6155]">
                <span className="text-[11px] font-medium hidden md:inline">Scale:</span>
                <div className="flex items-center bg-white border border-[#DDD4C4]">
                  {[1, 2].map((factor) => (
                    <button
                      key={factor}
                      type="button"
                      onClick={() => setServingsMultiplier(factor)}
                      className={`px-2 py-0.5 text-[10px] font-bold transition-all ${
                        servingsMultiplier === factor
                          ? 'bg-[#5C6B52] text-white'
                          : 'text-[#6B6155] hover:bg-[#F3EDE3]'
                      }`}
                      title={`Scale ingredients by ${factor}x`}
                    >
                      {factor}x
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ===================== Scrollable Recipes Body ===================== */}
          <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8 sm:py-8 space-y-10">
            
            {/* Header when printing: Clean Print Masthead */}
            <div className="print-only mb-6 border-b-2 border-black pb-4 text-center">
              <h1 className="text-2xl font-serif font-bold tracking-wide uppercase">
                LA Americana Gourmet Bakehouse
              </h1>
              <p className="text-xs uppercase tracking-widest text-neutral-600 mt-1">
                Zero-Waste Home Kitchen Archive · Leftover Sourdough Recipes
              </p>
              <p className="text-[10px] text-neutral-500 mt-0.5">
                Baked fresh since 1985 in Ludhiana · Available on Zepto & Blinkit in 10 minutes
              </p>
            </div>

            {filteredRecipes.length === 0 ? (
              <div className="text-center py-16 space-y-3">
                <Utensils className="w-8 h-8 text-[#A89C8C] mx-auto" />
                <h3 className="text-lg font-serif text-[#2B2623]">No recipes found</h3>
                <p className="text-xs text-[#7A7064] font-light max-w-sm mx-auto">
                  Try searching for another ingredient like “salad”, “soup”, “crumbs”, or click “All” to see every leftover recipe.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('all');
                  }}
                  className="px-4 py-1.5 text-xs bg-[#EAE2D5] hover:bg-[#DDD3C2] text-[#2B2623] font-medium"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <div className="space-y-12">
                {filteredRecipes.map((recipe, index) => {
                  const isSinglePrintView = activeRecipeId === recipe.id;
                  const isCopied = copiedRecipeId === recipe.id;
                  const scaledServings = recipe.baseServings * servingsMultiplier;

                  return (
                    <article
                      key={recipe.id}
                      id={`recipe-${recipe.id}`}
                      className={`printable-recipe-card bg-white border border-[#E4DCce] p-6 sm:p-8 relative shadow-xs transition-all ${
                        isSinglePrintView ? 'ring-2 ring-[#5C6B52]' : ''
                      }`}
                    >
                      {/* Top Card Badge & Action Buttons */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#EFE8DC]">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[10px] uppercase tracking-wider font-semibold bg-[#2B2623] text-white px-2.5 py-0.5">
                            Recipe #{index + 1}
                          </span>
                          <span className="text-[11px] font-medium text-[#5C6B52] bg-[#EAE2D5] px-2.5 py-0.5 rounded-xs flex items-center gap-1">
                            <Leaf className="w-3 h-3" />
                            {recipe.breadAge}
                          </span>
                          <span className="text-[10px] uppercase tracking-widest text-[#8C8072] font-medium">
                            {recipe.difficulty}
                          </span>
                        </div>

                        {/* Printable Card Actions */}
                        <div className="no-print flex items-center gap-2 self-start sm:self-auto">
                          <button
                            type="button"
                            onClick={() => handleCopy(recipe)}
                            className="px-2.5 py-1 text-[11px] text-[#5C5144] hover:text-[#2B2623] bg-[#F7F3EC] hover:bg-[#EAE2D5] border border-[#DDD3C2] transition-colors flex items-center gap-1"
                            title="Copy formatted recipe to clipboard"
                          >
                            {isCopied ? (
                              <>
                                <Check className="w-3 h-3 text-[#3B7A57]" />
                                <span className="text-[#3B7A57] font-semibold">Copied!</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3 h-3" />
                                <span>Copy Text</span>
                              </>
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() => handlePrint(recipe.id)}
                            className="px-2.5 py-1 text-[11px] text-[#2B2623] hover:text-white bg-[#EAE2D5] hover:bg-[#2B2623] border border-[#DDD3C2] transition-all flex items-center gap-1 font-medium"
                            title="Print just this recipe card"
                          >
                            <Printer className="w-3 h-3" />
                            <span>Print Recipe</span>
                          </button>
                        </div>
                      </div>

                      {/* Recipe Title & Subtitle */}
                      <div className="pt-5 pb-4">
                        <h3 className="text-2xl sm:text-3xl font-serif text-[#2B2623] font-normal leading-tight">
                          {recipe.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#73685C] font-light italic mt-1">
                          {recipe.subtitle}
                        </p>
                        <p className="text-xs sm:text-sm text-[#4A4138] font-light leading-relaxed mt-3">
                          {recipe.description}
                        </p>
                      </div>

                      {/* Recipe Timing & Servings Meta Bar */}
                      <div className="bg-[#FAF6F0] border-y border-[#EDE5D8] py-2.5 px-4 my-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs text-[#52483E]">
                        <div className="flex items-center gap-2">
                          <Clock className="w-3.5 h-3.5 text-[#5C6B52]" />
                          <div>
                            <span className="block text-[9px] uppercase tracking-wider text-[#8C8072]">Prep</span>
                            <span className="font-medium">{recipe.prepTime}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <Flame className="w-3.5 h-3.5 text-[#8C743D]" />
                          <div>
                            <span className="block text-[9px] uppercase tracking-wider text-[#8C8072]">Cook</span>
                            <span className="font-medium">{recipe.cookTime}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <Clock className="w-3.5 h-3.5 text-[#2B2623]" />
                          <div>
                            <span className="block text-[9px] uppercase tracking-wider text-[#8C8072]">Total</span>
                            <span className="font-medium">{recipe.totalTime}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <Utensils className="w-3.5 h-3.5 text-[#5C6B52]" />
                          <div>
                            <span className="block text-[9px] uppercase tracking-wider text-[#8C8072]">Serves</span>
                            <span className="font-medium">
                              {scaledServings} portions {servingsMultiplier > 1 && `(${servingsMultiplier}x)`}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Two Column Layout: Ingredients & Method */}
                      <div className="grid grid-cols-1 md:grid-cols-5 gap-8 pt-2">
                        
                        {/* Left: Ingredients Checklist (2 columns on md) */}
                        <div className="md:col-span-2 space-y-3">
                          <div className="flex items-center justify-between pb-1 border-b border-[#EAE1D3]">
                            <h4 className="text-xs font-serif uppercase tracking-[0.18em] font-bold text-[#2B2623]">
                              Ingredients {servingsMultiplier > 1 && `(${servingsMultiplier}x scaled)`}
                            </h4>
                            <span className="no-print text-[10px] text-[#8C8072]">
                              Tap to check
                            </span>
                          </div>

                          <ul className="space-y-2 text-xs text-[#4A4138]">
                            {recipe.ingredients.map((ing, i) => {
                              const checkKey = `${recipe.id}-${i}`;
                              const isChecked = !!checkedIngredients[checkKey];
                              const scaledText = scaleIngredientText(ing, servingsMultiplier);

                              return (
                                <li
                                  key={i}
                                  onClick={() => toggleIngredientCheck(checkKey)}
                                  className={`flex items-start gap-2.5 cursor-pointer py-1 px-1.5 -mx-1.5 rounded-xs transition-colors hover:bg-[#F7F3EC] ${
                                    isChecked ? 'text-[#8C8072] line-through' : ''
                                  }`}
                                >
                                  <div
                                    className={`w-3.5 h-3.5 mt-0.5 rounded-2xs border flex items-center justify-center shrink-0 transition-colors ${
                                      isChecked
                                        ? 'bg-[#5C6B52] border-[#5C6B52] text-white'
                                        : 'border-[#B8AB99] bg-white'
                                    }`}
                                  >
                                    {isChecked && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                                  </div>
                                  <span className="leading-snug">{scaledText}</span>
                                </li>
                              );
                            })}
                          </ul>

                          {/* Quick commerce reminder for sourdough */}
                          <div className="no-print mt-5 pt-3 border-t border-[#EAE1D3] text-[11px] text-[#73685C] space-y-2">
                            <p className="font-light">
                              Need an authentic wild hearth loaf to bake with?
                            </p>
                            <div className="grid grid-cols-2 gap-2">
                              <a
                                href={ZEPTO_STORE_URL}
                                target="_blank"
                                rel="noreferrer"
                                className="py-1.5 px-2 bg-[#3B0764] text-white text-[10px] font-semibold tracking-wider text-center flex items-center justify-center gap-1 shadow-2xs hover:bg-[#581C87]"
                              >
                                <span>Zepto</span>
                                <ExternalLink className="w-2.5 h-2.5 opacity-80" />
                              </a>
                              <a
                                href={BLINKIT_STORE_URL}
                                target="_blank"
                                rel="noreferrer"
                                className="py-1.5 px-2 bg-[#F8CB46] text-[#1C1917] text-[10px] font-bold tracking-wider text-center flex items-center justify-center gap-1 shadow-2xs hover:bg-[#EAB308]"
                              >
                                <span>Blinkit</span>
                                <ExternalLink className="w-2.5 h-2.5 opacity-80" />
                              </a>
                            </div>
                          </div>
                        </div>

                        {/* Right: Step-by-Step Method (3 columns on md) */}
                        <div className="md:col-span-3 space-y-4">
                          <div className="pb-1 border-b border-[#EAE1D3]">
                            <h4 className="text-xs font-serif uppercase tracking-[0.18em] font-bold text-[#2B2623]">
                              Method & Cooking Steps
                            </h4>
                          </div>

                          <ol className="space-y-3.5 text-xs sm:text-[13px] text-[#3D352D] leading-relaxed">
                            {recipe.instructions.map((step, sIdx) => (
                              <li key={sIdx} className="flex items-start gap-3">
                                <span className="font-serif text-sm font-semibold text-[#5C6B52] bg-[#EAE2D5] w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                                  {sIdx + 1}
                                </span>
                                <p className="flex-1 font-light">{step}</p>
                              </li>
                            ))}
                          </ol>

                          {/* Baker's Zero-Waste Tip Callout Box */}
                          <div className="mt-5 p-4 bg-[#F5EFE4] border-l-3 border-[#5C6B52] text-xs text-[#4A4036] space-y-1">
                            <div className="flex items-center gap-1.5 font-semibold text-[#5C6B52] uppercase tracking-wider text-[10px]">
                              <Info className="w-3.5 h-3.5" />
                              <span>Baker’s Zero-Waste Knowledge</span>
                            </div>
                            <p className="font-light leading-relaxed italic">
                              "{recipe.bakerTip}"
                            </p>
                          </div>

                          {recipe.pairingNote && (
                            <p className="text-[11px] text-[#8C8072] italic font-light pt-1">
                              <strong>Serving note:</strong> {recipe.pairingNote}
                            </p>
                          )}
                        </div>

                      </div>
                    </article>
                  );
                })}
              </div>
            )}

          </div>

          {/* ===================== Modal Footer ===================== */}
          <div className="no-print bg-[#F3EDE3] border-t border-[#E4DCCE] px-6 py-4 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#73685C] shrink-0">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#5C6B52]" />
              <span>5 Zero-Waste Recipes · Free to print and cook at home</span>
            </div>

            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => handlePrint()}
                className="hover:text-[#2B2623] underline font-medium flex items-center gap-1"
              >
                <Printer className="w-3 h-3" />
                <span>Print all recipes</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-1.5 bg-[#2B2623] text-white hover:bg-black transition-colors font-medium"
              >
                Done
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
