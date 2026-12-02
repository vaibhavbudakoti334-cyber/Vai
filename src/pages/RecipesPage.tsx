import { useState, useMemo } from 'react';
import {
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
  Info,
  ArrowLeft,
  X,
  Tag,
  Filter,
  Wheat,
  Share2,
  ArrowUpDown,
} from 'lucide-react';
import {
  SOURDOUGH_RECIPES,
  SourdoughRecipe,
  RecipeSortBy,
  STYLE_LABELS,
  GOURMET_BREAD_FILTER_OPTIONS,
  scaleIngredientText,
  sortAndFilterRecipes,
  formatRecipeForClipboard,
  POPULAR_INGREDIENT_TAGS,
  MEAL_STYLE_OPTIONS,
} from '../utils/recipes';
import {
  PRODUCTS,
  ZEPTO_STORE_URL,
  BLINKIT_STORE_URL,
  ZEPTO_LOGO_URL,
  BLINKIT_LOGO_URL,
} from '../utils/cart';

interface RecipesPageProps {
  onNavigate: (page: string, extra?: string) => void;
}

export function RecipesPage({ onNavigate }: RecipesPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStyle, setSelectedStyle] = useState<string>('all');
  const [selectedLoafId, setSelectedLoafId] = useState<string>('all');
  const [selectedIngredient, setSelectedIngredient] = useState<string>('all');
  const [sortBy, setSortBy] = useState<RecipeSortBy>('default');
  const [servingsMultiplier, setServingsMultiplier] = useState<number>(1);
  const [copiedRecipeId, setCopiedRecipeId] = useState<string | null>(null);
  const [checkedIngredients, setCheckedIngredients] = useState<Record<string, boolean>>({});
  const [showRevivalGuide] = useState(true);

  // Filter and sort recipes across Style, Gourmet Bread, and Ingredients
  const filteredRecipes = useMemo(() => {
    return sortAndFilterRecipes(SOURDOUGH_RECIPES, {
      searchQuery,
      style: selectedStyle,
      loafId: selectedLoafId,
      ingredient: selectedIngredient,
      sortBy,
    });
  }, [searchQuery, selectedStyle, selectedLoafId, selectedIngredient, sortBy]);

  const handlePrint = () => {
    window.print();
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

  const handleIngredientChipClick = (ingredient: string) => {
    if (selectedIngredient === ingredient) {
      setSelectedIngredient('all');
    } else {
      setSelectedIngredient(ingredient);
    }
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedStyle('all');
    setSelectedLoafId('all');
    setSelectedIngredient('all');
    setSortBy('default');
  };

  const hasActiveFilters =
    Boolean(searchQuery.trim()) ||
    selectedStyle !== 'all' ||
    selectedLoafId !== 'all' ||
    selectedIngredient !== 'all' ||
    sortBy !== 'default';

  return (
    <div className="bg-[#FAF8F5] py-10 sm:py-16 text-[#2B2623]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="no-print mb-6 flex items-center justify-between text-xs text-[#8C8072]">
          <div className="flex items-center gap-2">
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
            <span className="text-[#2B2623] font-medium">Vegetarian Kitchen Recipes</span>
          </div>

          <button
            type="button"
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-3.5 py-1.5 bg-[#2B2623] hover:bg-black text-white text-xs font-medium shadow-2xs transition-colors cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Recipe Archive</span>
          </button>
        </nav>

        {/* Masthead Header */}
        <div className="border-b border-[#E7DEC9] pb-8 mb-8">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.24em] font-semibold text-[#5C6B52] mb-3">
            <ChefHat className="w-4 h-4 text-[#5C6B52]" />
            <span>100% Vegetarian Bread Kitchen · Inspired by British Bakehouse Classics</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-[#2B2623] font-normal leading-[1.08]">
            Vegetarian Recipes for <br />
            <span className="italic font-light">every gourmet loaf.</span>
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#6E6356] font-light leading-relaxed max-w-3xl">
            Drawing inspiration from celebrated British bread traditions (Hovis UK), we have created signature, plant-forward culinary recipes paired across our {PRODUCTS.length} gourmet bakehouse products. Sort and filter recipes below by <strong>Style</strong>, <strong>Gourmet Bread</strong>, and <strong>Ingredients</strong>.
          </p>
        </div>

        {/* Sourdough Revival Banner */}
        {showRevivalGuide && (
          <div className="no-print mb-10 bg-[#EDE4D3] border border-[#DCCE7] p-6 sm:p-7 relative shadow-2xs">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 font-semibold text-[#3D352D] uppercase tracking-wider text-xs">
                  <Sparkles className="w-4 h-4 text-[#8C743D]" />
                  <span>Baker’s 8-Minute Loaf Revival Secret</span>
                </div>
                <p className="text-xs sm:text-sm text-[#54493E] font-light leading-relaxed">
                  Have a whole loaf that feels firm? Never discard real hearth bread! Wild wheat starch has incredible cellular memory:
                </p>
                <ol className="list-decimal list-inside space-y-1 pt-1 text-xs sm:text-[13px] text-[#4A4035] leading-relaxed">
                  <li>Hold the uncut loaf under running cold tap water for 2–3 seconds (the crust gets moist, while the interior remains protected).</li>
                  <li>Place directly on the middle rack of a preheated oven at <strong>180°C (350°F) for 6–8 minutes</strong>.</li>
                  <li>The moisture turns to steam, reactivating the gluten network. You pull out a loaf with an audible crackling crust and warm, fluffy crumb just like morning bake!</li>
                </ol>
              </div>
            </div>
          </div>
        )}

        {/* ===================================================================== */}
        {/* 3-SECTION RECIPE SORT & FILTER HUB (STYLE · GOURMET BREAD · INGREDIENTS) */}
        {/* ===================================================================== */}
        <div className="no-print bg-[#F3EDE1] border border-[#DFD3BE] p-5 sm:p-7 mb-10 space-y-6 shadow-2xs">
          
          {/* Top Bar: Search + Master Sort Selector + Servings Scale */}
          <div className="space-y-3">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <div>
                <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#394F3B] flex items-center gap-1.5">
                  <ArrowUpDown className="w-3.5 h-3.5" />
                  <span>Recipe Sorter & Filter Studio · 3 Sections</span>
                </span>
                <p className="text-xs text-[#695D4F] mt-0.5">
                  Sort and filter recipes across <strong className="text-[#2B2623]">1. Style</strong>, <strong className="text-[#2B2623]">2. Gourmet Bread</strong>, and <strong className="text-[#2B2623]">3. Ingredients</strong>.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {/* Master Sort Dropdown covering Style, Gourmet Bread, and Ingredients */}
                <div className="flex items-center gap-2 bg-white border border-[#D5C8B2] px-3 py-1.5 shadow-2xs">
                  <label htmlFor="recipe-master-sort" className="text-[11px] uppercase tracking-wider font-bold text-[#5C6B52] whitespace-nowrap">
                    Sort By:
                  </label>
                  <select
                    id="recipe-master-sort"
                    aria-label="Sort recipes by Style, Gourmet Bread, or Ingredients"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as RecipeSortBy)}
                    className="bg-transparent text-xs font-semibold text-[#2B2623] focus:outline-hidden cursor-pointer"
                  >
                    <option value="default">Featured Bakehouse Order</option>
                    <option value="style-asc">Style: Toasts → Sandwiches → Melts → Sweet</option>
                    <option value="style-desc">Style: Toppings → Sweet → Melts → Toasts</option>
                    <option value="bread-asc">Gourmet Bread: A → Z</option>
                    <option value="bread-desc">Gourmet Bread: Z → A</option>
                    <option value="ingredients-fewest">Ingredients: Fewest First (Quick & Simple)</option>
                    <option value="ingredients-most">Ingredients: Most First (Fully Loaded)</option>
                    <option value="ingredients-az">Ingredients: Star Ingredient (A → Z)</option>
                  </select>
                </div>

                {/* Servings Multiplier Toggle */}
                <div className="flex items-center gap-1.5 text-xs text-[#6B6155] bg-white border border-[#D5C8B2] px-2.5 py-1">
                  <span className="text-[11px] font-medium">Servings:</span>
                  <div className="flex items-center gap-1">
                    {[1, 2].map((factor) => (
                      <button
                        key={factor}
                        type="button"
                        onClick={() => setServingsMultiplier(factor)}
                        className={`px-2 py-0.5 text-xs font-bold transition-all cursor-pointer ${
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

                <span className="text-xs text-[#2B2623] font-mono font-semibold bg-white/80 border border-[#D5C8B2] px-2.5 py-1.5">
                  Showing {filteredRecipes.length} of {SOURDOUGH_RECIPES.length}
                </span>
              </div>
            </div>

            {/* Search Input */}
            <div className="relative flex items-center">
              <div className="absolute left-3.5 text-[#8C8072] pointer-events-none">
                <Search className="w-4 h-4" />
              </div>
              
              <input
                id="recipe-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search recipes by style (toast, melt), gourmet bread (sourdough, ciabatta, rye), or ingredient (avocado, ricotta)..."
                className="w-full pl-10 pr-24 py-2.5 bg-white border border-[#D5C8B2] text-xs sm:text-sm text-[#2B2623] placeholder-[#9E9080] focus:outline-hidden focus:border-[#5C6B52] shadow-2xs transition-all"
              />

              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 px-2 py-1 text-xs text-[#7A6E5F] hover:text-[#2B2623] hover:bg-[#EFE7D8] transition-colors flex items-center gap-1 cursor-pointer"
                  title="Clear search text"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Clear</span>
                </button>
              )}
            </div>
          </div>

          {/* ================================================================= */}
          {/* SECTION 1: STYLE — SORT & FILTER                                  */}
          {/* ================================================================= */}
          <div className="bg-white/85 border border-[#DFD3BE] p-4 sm:p-5 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2.5 border-b border-[#ECE3D3]">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 bg-[#2B2623] text-white text-[10px] font-bold uppercase tracking-wider">
                  Section 1 · Style
                </span>
                <span className="text-xs font-semibold text-[#2B2623] flex items-center gap-1.5">
                  <Filter className="w-3.5 h-3.5 text-[#5C6B52]" />
                  <span>Filter & Sort by Recipe Style</span>
                </span>
              </div>

              {/* Section 1 Sorter Buttons */}
              <div className="flex items-center gap-1.5 text-xs">
                <span className="text-[11px] text-[#7A6E5F] font-medium flex items-center gap-1">
                  <ArrowUpDown className="w-3 h-3 text-[#5C6B52]" />
                  Sort Style:
                </span>
                <button
                  type="button"
                  onClick={() => setSortBy(sortBy === 'style-asc' ? 'default' : 'style-asc')}
                  className={`px-2.5 py-1 text-[11px] font-semibold border transition-all cursor-pointer ${
                    sortBy === 'style-asc'
                      ? 'bg-[#2B2623] text-white border-[#2B2623]'
                      : 'bg-[#FAF8F5] text-[#4A4035] border-[#D5C8B2] hover:bg-[#EFE7D8]'
                  }`}
                >
                  Toasts → Toppings
                </button>
                <button
                  type="button"
                  onClick={() => setSortBy(sortBy === 'style-desc' ? 'default' : 'style-desc')}
                  className={`px-2.5 py-1 text-[11px] font-semibold border transition-all cursor-pointer ${
                    sortBy === 'style-desc'
                      ? 'bg-[#2B2623] text-white border-[#2B2623]'
                      : 'bg-[#FAF8F5] text-[#4A4035] border-[#D5C8B2] hover:bg-[#EFE7D8]'
                  }`}
                >
                  Toppings → Toasts
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2" role="group" aria-label="Filter recipes by Style">
              {MEAL_STYLE_OPTIONS.map((cat) => {
                const isActive = selectedStyle === cat.id;
                const count =
                  cat.id === 'all'
                    ? SOURDOUGH_RECIPES.length
                    : SOURDOUGH_RECIPES.filter((r) => r.style === cat.id).length;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedStyle(cat.id)}
                    className={`px-3 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#2B2623] text-white font-semibold shadow-2xs'
                        : 'bg-[#FAF8F5] text-[#5F5448] hover:bg-[#EBE2D3] border border-[#DDD0BC]'
                    }`}
                  >
                    {cat.label} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          {/* ================================================================= */}
          {/* SECTION 2: GOURMET BREAD — SORT & FILTER                          */}
          {/* ================================================================= */}
          <div className="bg-white/85 border border-[#DFD3BE] p-4 sm:p-5 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2.5 border-b border-[#ECE3D3]">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 bg-[#394F3B] text-white text-[10px] font-bold uppercase tracking-wider">
                  Section 2 · Gourmet Bread
                </span>
                <span className="text-xs font-semibold text-[#2B2623] flex items-center gap-1.5">
                  <Wheat className="w-3.5 h-3.5 text-[#394F3B]" />
                  <span>Filter & Sort by Gourmet Bread Pairing</span>
                </span>
              </div>

              {/* Section 2 Sorter Buttons + Full 24-Product Selector */}
              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                <span className="text-[11px] text-[#7A6E5F] font-medium flex items-center gap-1">
                  <ArrowUpDown className="w-3 h-3 text-[#394F3B]" />
                  Sort Bread:
                </span>
                <button
                  type="button"
                  onClick={() => setSortBy(sortBy === 'bread-asc' ? 'default' : 'bread-asc')}
                  className={`px-2.5 py-1 text-[11px] font-semibold border transition-all cursor-pointer ${
                    sortBy === 'bread-asc'
                      ? 'bg-[#394F3B] text-white border-[#394F3B]'
                      : 'bg-[#FAF8F5] text-[#4A4035] border-[#D5C8B2] hover:bg-[#EFE7D8]'
                  }`}
                >
                  Bread Name (A → Z)
                </button>
                <button
                  type="button"
                  onClick={() => setSortBy(sortBy === 'bread-desc' ? 'default' : 'bread-desc')}
                  className={`px-2.5 py-1 text-[11px] font-semibold border transition-all cursor-pointer ${
                    sortBy === 'bread-desc'
                      ? 'bg-[#394F3B] text-white border-[#394F3B]'
                      : 'bg-[#FAF8F5] text-[#4A4035] border-[#D5C8B2] hover:bg-[#EFE7D8]'
                  }`}
                >
                  Bread Name (Z → A)
                </button>

                <select
                  aria-label="Filter recipes by any of the 24 LA Americana gourmet breads"
                  value={selectedLoafId}
                  onChange={(e) => setSelectedLoafId(e.target.value)}
                  className="bg-[#FAF8F5] border border-[#D5C8B2] px-2.5 py-1 text-[11px] font-semibold text-[#2B2623] focus:outline-hidden cursor-pointer"
                >
                  <option value="all">All Gourmet Breads ({PRODUCTS.length} Catalog Loaves)</option>
                  <optgroup label="Signature Recipe Loaves">
                    {GOURMET_BREAD_FILTER_OPTIONS.filter((b) => b.id !== 'all').map((bread) => (
                      <option key={bread.id} value={bread.id}>
                        {bread.label}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="All 24 Bakehouse Products">
                    {PRODUCTS.map((prod) => (
                      <option key={prod.id} value={prod.id}>
                        {prod.name}
                      </option>
                    ))}
                  </optgroup>
                </select>
              </div>
            </div>

            {/* Quick Gourmet Bread Pills */}
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter recipes by Gourmet Bread">
              {GOURMET_BREAD_FILTER_OPTIONS.map((bread) => {
                const isSelected = selectedLoafId === bread.id;
                return (
                  <button
                    key={bread.id}
                    type="button"
                    onClick={() => setSelectedLoafId(bread.id)}
                    className={`px-2.5 py-1.5 text-xs transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#394F3B] text-white font-semibold shadow-2xs'
                        : 'bg-[#FAF8F5] hover:bg-[#EBE2D3] text-[#52483E] border border-[#D5C9B4]'
                    }`}
                  >
                    {bread.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* ================================================================= */}
          {/* SECTION 3: INGREDIENTS — SORT & FILTER                            */}
          {/* ================================================================= */}
          <div className="bg-white/85 border border-[#DFD3BE] p-4 sm:p-5 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2.5 border-b border-[#ECE3D3]">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 bg-[#8C743D] text-white text-[10px] font-bold uppercase tracking-wider">
                  Section 3 · Ingredients
                </span>
                <span className="text-xs font-semibold text-[#2B2623] flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5 text-[#8C743D]" />
                  <span>Filter & Sort by Key Ingredients</span>
                </span>
              </div>

              {/* Section 3 Sorter Buttons */}
              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                <span className="text-[11px] text-[#7A6E5F] font-medium flex items-center gap-1">
                  <ArrowUpDown className="w-3 h-3 text-[#8C743D]" />
                  Sort Ingredients:
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setSortBy(sortBy === 'ingredients-fewest' ? 'default' : 'ingredients-fewest')
                  }
                  className={`px-2.5 py-1 text-[11px] font-semibold border transition-all cursor-pointer ${
                    sortBy === 'ingredients-fewest'
                      ? 'bg-[#8C743D] text-white border-[#8C743D]'
                      : 'bg-[#FAF8F5] text-[#4A4035] border-[#D5C8B2] hover:bg-[#EFE7D8]'
                  }`}
                >
                  Fewest Ingredients First
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSortBy(sortBy === 'ingredients-most' ? 'default' : 'ingredients-most')
                  }
                  className={`px-2.5 py-1 text-[11px] font-semibold border transition-all cursor-pointer ${
                    sortBy === 'ingredients-most'
                      ? 'bg-[#8C743D] text-white border-[#8C743D]'
                      : 'bg-[#FAF8F5] text-[#4A4035] border-[#D5C8B2] hover:bg-[#EFE7D8]'
                  }`}
                >
                  Most Ingredients First
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSortBy(sortBy === 'ingredients-az' ? 'default' : 'ingredients-az')
                  }
                  className={`px-2.5 py-1 text-[11px] font-semibold border transition-all cursor-pointer ${
                    sortBy === 'ingredients-az'
                      ? 'bg-[#8C743D] text-white border-[#8C743D]'
                      : 'bg-[#FAF8F5] text-[#4A4035] border-[#D5C8B2] hover:bg-[#EFE7D8]'
                  }`}
                >
                  Star Ingredient (A → Z)
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter recipes by Ingredients">
              <button
                type="button"
                onClick={() => setSelectedIngredient('all')}
                className={`px-2.5 py-1.5 text-xs transition-all cursor-pointer ${
                  selectedIngredient === 'all'
                    ? 'bg-[#8C743D] text-white font-semibold shadow-2xs'
                    : 'bg-[#FAF8F5] hover:bg-[#EBE2D3] text-[#52483E] border border-[#D5C9B4]'
                }`}
              >
                All Ingredients
              </button>

              {POPULAR_INGREDIENT_TAGS.map((ing) => {
                const isSelected = selectedIngredient === ing;
                return (
                  <button
                    key={ing}
                    type="button"
                    onClick={() => handleIngredientChipClick(ing)}
                    className={`px-2.5 py-1.5 text-xs transition-all cursor-pointer flex items-center gap-1.5 ${
                      isSelected
                        ? 'bg-[#8C743D] text-white font-semibold shadow-2xs'
                        : 'bg-[#FAF8F5] hover:bg-[#EBE2D3] text-[#52483E] border border-[#D5C9B4]'
                    }`}
                  >
                    <span>{ing}</span>
                    {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                  </button>
                );
              })}

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="px-3 py-1.5 text-xs text-[#8C3A3A] hover:text-black bg-[#FDF2F2] border border-[#8C3A3A]/30 font-semibold cursor-pointer ml-auto"
                >
                  Reset All Sorts & Filters
                </button>
              )}
            </div>
          </div>

        </div>

        {/* Header when printing: Clean Print Masthead */}
        <div className="print-only mb-6 border-b-2 border-black pb-4 text-center">
          <h1 className="text-2xl font-serif font-bold tracking-wide uppercase">
            LA Americana Gourmet Bakehouse
          </h1>
          <p className="text-xs uppercase tracking-widest text-neutral-600 mt-1">
            Vegetarian Bread Kitchen Archive · Hovis-Inspired Recipes
          </p>
          <p className="text-[10px] text-neutral-500 mt-0.5">
            Baked fresh since 1985 in Ludhiana · Available on Zepto & Blinkit in 10 minutes
          </p>
        </div>

        {/* Recipe Cards List */}
        {filteredRecipes.length === 0 ? (
          <div className="text-center py-16 sm:py-20 bg-[#F4EDE2] border border-[#E4D9C4] p-8 space-y-5">
            <h3 className="text-2xl sm:text-3xl font-serif text-[#2B2623]">
              No vegetarian recipes match your active filters
            </h3>
            <p className="text-sm text-[#73685C] font-light max-w-md mx-auto leading-relaxed">
              We couldn't find any recipes matching your current combination of Style, Gourmet Bread, and Ingredient filters. Try selecting another option or resetting your filters.
            </p>

            <div className="pt-2 flex flex-wrap justify-center gap-2">
              <span className="text-xs text-[#73685C] self-center mr-1">Quick Ingredient Filters:</span>
              {['Avocado', 'Hummus', 'Ricotta', 'Cheddar', 'Figs & Honey'].map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => {
                    setSelectedStyle('all');
                    setSelectedLoafId('all');
                    setSearchQuery('');
                    setSelectedIngredient(term);
                  }}
                  className="px-3 py-1 bg-white border border-[#D5C8B2] text-xs text-[#4A4138] hover:bg-[#EFE7D8] cursor-pointer"
                >
                  Filter by "{term}"
                </button>
              ))}
            </div>

            <div className="pt-4">
              <button
                type="button"
                onClick={handleResetFilters}
                className="px-6 py-2.5 bg-[#2B2623] hover:bg-black text-white text-xs font-medium uppercase tracking-wider cursor-pointer shadow-xs"
              >
                Reset All Filters
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-16">
            {filteredRecipes.map((recipe, index) => {
              const isCopied = copiedRecipeId === recipe.id;
              const scaledServings = recipe.baseServings * servingsMultiplier;

              return (
                <article
                  key={recipe.id}
                  id={`recipe-${recipe.id}`}
                  className="printable-recipe-card bg-white border border-[#E4DCCE] shadow-sm overflow-hidden"
                >
                  {/* Top: Pinterest-Style Culinary Photograph Showcase */}
                  <div className="relative aspect-16/9 sm:aspect-21/9 overflow-hidden bg-[#EAE2D5] border-b border-[#E7DEC9] group">
                    <img
                      src={recipe.image}
                      alt={recipe.title}
                      className="w-full h-full object-cover object-center group-hover:scale-102 transition-transform duration-700 ease-out"
                    />

                    {/* Overlay Badges for Style, Gourmet Bread, and Ingredients */}
                    <div className="absolute top-4 left-4 flex flex-wrap gap-2 items-center">
                      <span className="px-2.5 py-1 bg-[#1C1917]/85 backdrop-blur-xs text-white text-[10px] uppercase tracking-wider font-semibold">
                        Recipe #{index + 1} · {STYLE_LABELS[recipe.style] || recipe.style}
                      </span>
                      <span className="px-2.5 py-1 bg-[#3B7A57] text-white text-[10px] uppercase tracking-wider font-bold">
                        {recipe.dietary}
                      </span>
                      <span className="px-2.5 py-1 bg-[#8C743D] text-white text-[10px] uppercase tracking-wider font-bold">
                        {recipe.ingredients.length} Ingredients
                      </span>
                      {recipe.loafName && (
                        <button
                          type="button"
                          onClick={() => {
                            if (recipe.loafId) onNavigate('product', recipe.loafId);
                          }}
                          className="no-print px-2.5 py-1 bg-[#F7F3EC]/95 backdrop-blur-xs text-[#2B2623] hover:bg-white text-[10px] uppercase tracking-wider font-semibold border border-[#D5C9B4] flex items-center gap-1 cursor-pointer"
                        >
                          <Wheat className="w-3 h-3 text-[#5C6B52]" />
                          <span>Gourmet Bread: {recipe.loafName}</span>
                        </button>
                      )}
                    </div>

                    {/* Print Only Indicator */}
                    <div className="print-only absolute bottom-2 right-2 text-[10px] text-white bg-black/70 px-2 py-0.5">
                      LA Americana Gourmet Bakehouse
                    </div>
                  </div>

                  {/* Card Content Body */}
                  <div className="p-6 sm:p-10 space-y-6">
                    
                    {/* Top Action Bar */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#EFE8DC]">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[10px] uppercase tracking-wider font-bold text-white bg-[#2B2623] px-2.5 py-0.5">
                          Style: {STYLE_LABELS[recipe.style] || recipe.style}
                        </span>
                        {recipe.mealType.slice(0, 3).map((m) => (
                          <span
                            key={m}
                            className="text-[10px] uppercase tracking-wider font-semibold text-[#5C6B52] bg-[#EAE2D5] px-2.5 py-0.5"
                          >
                            {m}
                          </span>
                        ))}
                        <span className="text-[11px] text-[#7A6E5F] italic">
                          ({recipe.breadAge})
                        </span>
                      </div>

                      {/* Card Action Buttons */}
                      <div className="no-print flex items-center gap-2 self-start sm:self-auto">
                        <button
                          type="button"
                          onClick={() => handleCopy(recipe)}
                          className="px-3 py-1.5 text-xs text-[#5C5144] hover:text-[#2B2623] bg-[#F7F3EC] hover:bg-[#EAE2D5] border border-[#DDD3C2] transition-colors flex items-center gap-1.5 cursor-pointer"
                          title="Copy formatted recipe card to clipboard"
                        >
                          {isCopied ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#3B7A57]" />
                              <span className="text-[#3B7A57] font-semibold">Copied!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>Copy Card</span>
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={handlePrint}
                          className="px-3 py-1.5 text-xs text-[#2B2623] hover:text-white bg-[#EAE2D5] hover:bg-[#2B2623] border border-[#DDD3C2] transition-all flex items-center gap-1.5 font-medium cursor-pointer"
                          title="Print recipe in clean page format"
                        >
                          <Printer className="w-3.5 h-3.5" />
                          <span>Print</span>
                        </button>
                      </div>
                    </div>

                    {/* Title & Description */}
                    <div>
                      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif text-[#2B2623] font-normal leading-tight">
                        {recipe.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-[#73685C] font-light italic mt-1">
                        {recipe.subtitle}
                      </p>
                      <p className="text-xs sm:text-sm text-[#4A4138] font-light leading-relaxed mt-3 max-w-4xl">
                        {recipe.description}
                      </p>
                    </div>

                    {/* Timing & Servings Meta Bar */}
                    <div className="bg-[#FAF6F0] border-y border-[#EDE5D8] py-3 px-5 my-5 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs text-[#52483E]">
                      <div className="flex items-center gap-2.5">
                        <Clock className="w-4 h-4 text-[#5C6B52]" />
                        <div>
                          <span className="block text-[9px] uppercase tracking-wider text-[#8C8072]">Prep</span>
                          <span className="font-medium">{recipe.prepTime}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5">
                        <Flame className="w-4 h-4 text-[#8C743D]" />
                        <div>
                          <span className="block text-[9px] uppercase tracking-wider text-[#8C8072]">Cook</span>
                          <span className="font-medium">{recipe.cookTime}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5">
                        <Clock className="w-4 h-4 text-[#2B2623]" />
                        <div>
                          <span className="block text-[9px] uppercase tracking-wider text-[#8C8072]">Total</span>
                          <span className="font-medium">{recipe.totalTime}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5">
                        <Utensils className="w-4 h-4 text-[#5C6B52]" />
                        <div>
                          <span className="block text-[9px] uppercase tracking-wider text-[#8C8072]">Yield</span>
                          <span className="font-medium">
                            {scaledServings} servings {servingsMultiplier > 1 && `(${servingsMultiplier}x scaled)`}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Two Column Layout: Ingredients & Method */}
                    <div className="grid grid-cols-1 md:grid-cols-5 gap-8 lg:gap-10 pt-2">
                      
                      {/* Left: Ingredients Checklist (2 columns on md) */}
                      <div className="md:col-span-2 space-y-4">
                        <div className="flex items-center justify-between pb-1.5 border-b border-[#EAE1D3]">
                          <h3 className="text-xs font-serif uppercase tracking-[0.18em] font-bold text-[#2B2623]">
                            Ingredients {servingsMultiplier > 1 && `(${servingsMultiplier}x scaled)`}
                          </h3>
                          <span className="no-print text-[10px] text-[#8C8072]">
                            Tap to check
                          </span>
                        </div>

                        <ul className="space-y-2.5 text-xs text-[#4A4138]">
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

                        {/* Loaf Purchase Reminder */}
                        {recipe.loafName && (
                          <div className="no-print mt-6 p-4 bg-[#F5EFE4] border border-[#E3D7C1] text-xs text-[#52483E] space-y-2.5">
                            <span className="text-[10px] uppercase font-bold text-[#5C6B52] tracking-wider block">
                              Paired Gourmet Loaf:
                            </span>
                            <p className="font-serif text-sm text-[#2B2623] font-medium">
                              {recipe.loafName}
                            </p>
                            <div className="grid grid-cols-2 gap-2 pt-1">
                              <a
                                href={ZEPTO_STORE_URL}
                                target="_blank"
                                rel="noreferrer"
                                className="py-2 px-2.5 bg-white hover:bg-[#FAF5FF] border border-[#E3D7C1] rounded-lg flex items-center justify-center gap-1.5 shadow-2xs transition-colors"
                              >
                                <img
                                  src={ZEPTO_LOGO_URL}
                                  alt="Zepto"
                                  className="h-4 w-auto object-contain"
                                />
                                <ExternalLink className="w-2.5 h-2.5 text-[#8B2CF5] opacity-80" />
                              </a>
                              <a
                                href={BLINKIT_STORE_URL}
                                target="_blank"
                                rel="noreferrer"
                                className="py-2 px-2.5 bg-white hover:bg-[#FEFCE8] border border-[#E3D7C1] rounded-lg flex items-center justify-center gap-1.5 shadow-2xs transition-colors"
                              >
                                <img
                                  src={BLINKIT_LOGO_URL}
                                  alt="Blinkit"
                                  className="h-4 w-auto object-contain"
                                />
                                <ExternalLink className="w-2.5 h-2.5 text-[#16A34A] opacity-80" />
                              </a>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Right: Step-by-Step Method (3 columns on md) */}
                      <div className="md:col-span-3 space-y-4">
                        <div className="pb-1.5 border-b border-[#EAE1D3]">
                          <h3 className="text-xs font-serif uppercase tracking-[0.18em] font-bold text-[#2B2623]">
                            Step-by-Step Method
                          </h3>
                        </div>

                        <ol className="space-y-4 text-xs sm:text-sm text-[#3D352D] leading-relaxed">
                          {recipe.instructions.map((step, sIdx) => (
                            <li key={sIdx} className="flex items-start gap-3.5">
                              <span className="font-serif text-sm font-semibold text-[#5C6B52] bg-[#EAE2D5] w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                                {sIdx + 1}
                              </span>
                              <p className="flex-1 font-light">{step}</p>
                            </li>
                          ))}
                        </ol>

                        {/* Baker's Tip Callout Box */}
                        <div className="mt-6 p-4 sm:p-5 bg-[#F5EFE4] border-l-3 border-[#5C6B52] text-xs text-[#4A4036] space-y-1.5">
                          <div className="flex items-center gap-1.5 font-semibold text-[#5C6B52] uppercase tracking-wider text-[10px]">
                            <Info className="w-3.5 h-3.5" />
                            <span>Baker’s Kitchen Wisdom</span>
                          </div>
                          <p className="font-light leading-relaxed italic">
                            "{recipe.bakerTip}"
                          </p>
                        </div>

                        {recipe.pairingNote && (
                          <p className="text-xs text-[#8C8072] italic font-light pt-2">
                            <strong className="font-medium text-[#4D443B]">Serving note:</strong> {recipe.pairingNote}
                          </p>
                        )}
                      </div>

                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Back to Catalog Link */}
        <div className="no-print mt-16 text-center">
          <button
            type="button"
            onClick={() => onNavigate('breads')}
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#2B2623] hover:bg-black text-white text-xs uppercase tracking-[0.18em] font-medium transition-colors shadow-xs cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Browse All {PRODUCTS.length} Bakehouse Products</span>
          </button>
        </div>

      </div>
    </div>
  );
}
