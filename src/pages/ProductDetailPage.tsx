import { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Flame,
  Sparkles,
  Utensils,
  Share2,
  Check,
  ChefHat,
  Copy,
  Plus,
  Minus,
} from 'lucide-react';
import {
  BreadProduct,
  PRODUCTS,
  STAMP_BADGES,
  ZEPTO_LOGO_URL,
  BLINKIT_LOGO_URL,
  BIGBASKET_LOGO_URL,
} from '../utils/cart';
import { getRecipesForLoaf, SourdoughRecipe, formatRecipeForClipboard } from '../utils/recipes';

interface ProductDetailPageProps {
  product: BreadProduct;
  onNavigate: (page: string) => void;
  onSelectProduct: (product: BreadProduct) => void;
}

export function ProductDetailPage({
  product,
  onNavigate,
  onSelectProduct,
}: ProductDetailPageProps) {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [openPanel, setOpenPanel] = useState<'nutrition' | 'storage' | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  const pairedRecipes = getRecipesForLoaf(product.id);
  const [copiedRecipeId, setCopiedRecipeId] = useState<string | null>(null);
  const [expandedRecipeId, setExpandedRecipeId] = useState<string | null>(
    pairedRecipes[0]?.id || null
  );

  // Reset gallery index when switching products
  useEffect(() => {
    setSelectedImageIndex(0);
    setOpenPanel(null);
    setExpandedRecipeId(getRecipesForLoaf(product.id)[0]?.id || null);
  }, [product.id]);

  const currentProductIndex = PRODUCTS.findIndex((p) => p.id === product.id);
  const prevProduct =
    PRODUCTS[(currentProductIndex - 1 + PRODUCTS.length) % PRODUCTS.length];
  const nextProduct = PRODUCTS[(currentProductIndex + 1) % PRODUCTS.length];

  const galleryImages =
    product.gallery && product.gallery.length >= 3
      ? product.gallery
      : [product.image, product.image, product.image];

  const handleCopyRecipe = (recipe: SourdoughRecipe) => {
    const text = formatRecipeForClipboard(recipe, 1);
    navigator.clipboard.writeText(text).then(() => {
      setCopiedRecipeId(recipe.id);
      setTimeout(() => setCopiedRecipeId(null), 2500);
    });
  };

  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  return (
    <div className="bg-[#F6F1E7] py-8 sm:py-12 text-[#231F1D] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Navigation & Product Catalog Switcher */}
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[#7D7163]"
        >
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onNavigate('breads')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-[#DFD5C3] rounded-full text-[#231F1D] hover:bg-[#EFE8DA] transition-colors font-medium cursor-pointer shadow-2xs"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to All 24 Products</span>
            </button>
            <span className="hidden sm:inline text-[#BFB3A2]">|</span>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="hidden sm:inline hover:text-[#231F1D] transition-colors"
            >
              Home
            </a>
            <span className="hidden sm:inline">/</span>
            <span className="hidden sm:inline text-[#231F1D] font-semibold">
              {product.name}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            {/* Prev / Next Product Flipper */}
            <div className="inline-flex items-center bg-white border border-[#DFD5C3] rounded-full p-0.5 shadow-2xs">
              <button
                type="button"
                onClick={() => onSelectProduct(prevProduct)}
                className="p-1.5 hover:bg-[#F3EDE1] rounded-full text-[#3A322B] transition-colors cursor-pointer"
                title={`Previous: ${prevProduct.name}`}
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="px-2.5 text-[11px] font-semibold text-[#5C5248] font-mono">
                {currentProductIndex + 1} / {PRODUCTS.length}
              </span>
              <button
                type="button"
                onClick={() => onSelectProduct(nextProduct)}
                className="p-1.5 hover:bg-[#F3EDE1] rounded-full text-[#3A322B] transition-colors cursor-pointer"
                title={`Next: ${nextProduct.name}`}
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-white border border-[#DFD5C3] rounded-full text-xs text-[#5C5248] hover:text-[#231F1D] cursor-pointer shadow-2xs"
              title="Copy product page link"
            >
              {copiedLink ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#394F3B]" />
                  <span className="text-[#394F3B] font-semibold">Copied!</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Share</span>
                </>
              )}
            </button>
          </div>
        </nav>

        {/* ===================================================================== */}
        {/* MAIN PDF-STYLE PRODUCT SHOWCASE CARD                                  */}
        {/* Matches LA_Americana_ADDED_11a01b52.pdf layout                        */}
        {/* ===================================================================== */}
        <div className="bg-[#FAF7F2] border border-[#E6DEC8] rounded-[28px] p-5 sm:p-8 lg:p-11 shadow-md">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-11 items-start">
            {/* LEFT COLUMN: Main Product Image + 3 Rounded Thumbnails Below */}
            <div className="lg:col-span-5 space-y-4">
              {/* Main Rounded Photo Frame */}
              <div className="relative aspect-4/3 rounded-[22px] overflow-hidden bg-white p-1.5 border-2 border-[#E8E0CE] shadow-sm">
                <img
                  src={galleryImages[selectedImageIndex] || product.image}
                  alt={product.name}
                  className="w-full h-full object-cover rounded-[16px] transition-all duration-500"
                />
              </div>

              {/* 3 Thumbnail Frames Below */}
              <div className="grid grid-cols-3 gap-3.5">
                {galleryImages.slice(0, 3).map((imgUrl, idx) => {
                  const isSelected = selectedImageIndex === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedImageIndex(idx)}
                      className={`relative aspect-4/3 rounded-[16px] overflow-hidden bg-white p-1 border-2 transition-all cursor-pointer ${
                        isSelected
                          ? 'border-[#394F3B] shadow-sm scale-[1.02]'
                          : 'border-[#E8E0CE] opacity-85 hover:opacity-100 hover:border-[#C7B99E]'
                      }`}
                      title={`View ${product.name} photo ${idx + 1}`}
                    >
                      <img
                        src={imgUrl}
                        alt={`${product.name} thumbnail ${idx + 1}`}
                        className="w-full h-full object-cover rounded-[11px]"
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* RIGHT COLUMN: Product Title, Boat Logo, Weight/EAN Pills, 4 Green Stamps, Description, USP Claims, Nutrition+/Storage+ */}
            <div className="lg:col-span-7 space-y-5">
              {/* Header Row: Product Name + La Americana Boat Logo */}
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <span className="inline-block px-3 py-0.5 rounded-full bg-[#394F3B]/15 text-[#394F3B] text-[11px] uppercase tracking-[0.18em] font-bold">
                    {product.collection}
                  </span>
                  <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-serif font-bold text-[#1E1B18] leading-[1.12] tracking-tight">
                    {product.name}
                  </h1>
                </div>

                <img
                  src="/assets/aistudio/black_logo_934694a0.png"
                  alt="La Americana Gourmet Bakehouse"
                  className="h-12 sm:h-16 w-auto object-contain shrink-0"
                />
              </div>

              {/* Weight Pill + EAN Code Pill Row */}
              <div className="flex flex-wrap items-center gap-3.5">
                <span className="inline-flex items-center justify-center px-7 py-2 rounded-full bg-[#3A322B] text-white text-sm sm:text-base font-semibold tracking-wide shadow-2xs">
                  {product.weight}
                </span>

                <span className="inline-flex items-center justify-center px-6 py-2 rounded-full bg-[#F5F0E6] border border-[#D8CEBE] text-[#231F1D] text-xs sm:text-[15px] tracking-wide">
                  <span className="font-normal mr-1.5">EAN CODE:</span>
                  <strong className="font-bold font-mono">{product.eanCode}</strong>
                </span>
              </div>

              {/* 4 Green Stamp Badges (Exact Extracted Seals from PDF) */}
              <div className="grid grid-cols-4 gap-3 sm:gap-5 pt-1 max-w-xl">
                {STAMP_BADGES.map((stamp) => (
                  <div
                    key={stamp.id}
                    className="bg-[#394F3B] rounded-xl p-1.5 aspect-square flex items-center justify-center shadow-xs hover:scale-103 transition-transform"
                    title={stamp.label}
                  >
                    <img
                      src={stamp.image}
                      alt={stamp.label}
                      className="w-full h-full object-contain rounded-lg"
                    />
                  </div>
                ))}
              </div>

              {/* Centered Italic Product Description Box */}
              <div className="bg-white border border-[#E5DEC9] rounded-2xl px-6 py-5 shadow-2xs text-center">
                <p className="text-sm sm:text-[15px] italic text-[#231F1D] leading-relaxed font-serif">
                  {product.description}
                </p>
              </div>

              {/* USP & Key Claims Box */}
              <div className="bg-[#F3EDE2] border border-[#E2D8C5] rounded-2xl px-6 py-4 shadow-2xs">
                <h2 className="text-sm sm:text-base font-bold text-[#1E1B18] text-center mb-2.5">
                  USP &amp; Key Claims:
                </h2>
                <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm font-medium text-[#2B2623]">
                  {product.uspClaims.map((claim, idx) => (
                    <span key={idx} className="inline-flex items-center gap-1.5">
                      <strong className="text-[#394F3B]">{idx + 1}.</strong>
                      <span>{claim}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Nutrition + and Storage + Interactive Buttons */}
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenPanel(openPanel === 'nutrition' ? null : 'nutrition')
                    }
                    className={`rounded-xl py-3.5 px-5 text-sm sm:text-base font-bold border transition-all flex items-center justify-center gap-2 cursor-pointer shadow-2xs ${
                      openPanel === 'nutrition'
                        ? 'bg-[#3A322B] text-white border-[#3A322B]'
                        : 'bg-white hover:bg-[#F5EFE4] text-[#1E1B18] border-[#DFD5C4]'
                    }`}
                  >
                    <span>Nutrition</span>
                    {openPanel === 'nutrition' ? (
                      <Minus className="w-4 h-4" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setOpenPanel(openPanel === 'storage' ? null : 'storage')
                    }
                    className={`rounded-xl py-3.5 px-5 text-sm sm:text-base font-bold border transition-all flex items-center justify-center gap-2 cursor-pointer shadow-2xs ${
                      openPanel === 'storage'
                        ? 'bg-[#3A322B] text-white border-[#3A322B]'
                        : 'bg-white hover:bg-[#F5EFE4] text-[#1E1B18] border-[#DFD5C4]'
                    }`}
                  >
                    <span>Storage</span>
                    {openPanel === 'storage' ? (
                      <Minus className="w-4 h-4" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {/* Expandable Panel for Nutrition + */}
                {openPanel === 'nutrition' && (
                  <div className="bg-white border border-[#DFD5C4] rounded-2xl p-5 sm:p-6 shadow-xs space-y-4 animate-fadeIn">
                    <div className="flex items-center justify-between border-b border-[#EFE7D8] pb-2.5">
                      <h3 className="text-xs sm:text-sm uppercase tracking-wider font-bold text-[#231F1D]">
                        Nutritional Information (Approx. Per 100g)
                      </h3>
                      <span className="text-[11px] text-[#394F3B] font-semibold">
                        Clean Label · Zero Trans Fat
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-center">
                      <div className="bg-[#FAF7F2] border border-[#EAE1D0] rounded-xl p-3">
                        <span className="block text-[10px] uppercase tracking-wider text-[#7D7163]">
                          Energy
                        </span>
                        <span className="text-sm font-bold text-[#231F1D] mt-0.5 block">
                          {product.nutrition.calories}
                        </span>
                      </div>
                      <div className="bg-[#FAF7F2] border border-[#EAE1D0] rounded-xl p-3">
                        <span className="block text-[10px] uppercase tracking-wider text-[#7D7163]">
                          Protein
                        </span>
                        <span className="text-sm font-bold text-[#231F1D] mt-0.5 block">
                          {product.nutrition.protein}
                        </span>
                      </div>
                      <div className="bg-[#FAF7F2] border border-[#EAE1D0] rounded-xl p-3">
                        <span className="block text-[10px] uppercase tracking-wider text-[#7D7163]">
                          Carbs
                        </span>
                        <span className="text-sm font-bold text-[#231F1D] mt-0.5 block">
                          {product.nutrition.carbs}
                        </span>
                      </div>
                      <div className="bg-[#FAF7F2] border border-[#EAE1D0] rounded-xl p-3">
                        <span className="block text-[10px] uppercase tracking-wider text-[#7D7163]">
                          Dietary Fibre
                        </span>
                        <span className="text-sm font-bold text-[#394F3B] mt-0.5 block">
                          {product.nutrition.fiber}
                        </span>
                      </div>
                      <div className="bg-[#FAF7F2] border border-[#EAE1D0] rounded-xl p-3 col-span-2 sm:col-span-1">
                        <span className="block text-[10px] uppercase tracking-wider text-[#7D7163]">
                          Total Fat
                        </span>
                        <span className="text-sm font-bold text-[#231F1D] mt-0.5 block">
                          {product.nutrition.fat}
                        </span>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-[#EFE7D8]">
                      <span className="text-xs font-bold text-[#231F1D] block mb-1.5">
                        Key Ingredients:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {product.ingredients.map((ing, i) => (
                          <span
                            key={i}
                            className="px-2.5 py-1 bg-[#F3EDE2] border border-[#E2D8C5] rounded-full text-xs text-[#3A322B]"
                          >
                            {ing}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Expandable Panel for Storage + */}
                {openPanel === 'storage' && (
                  <div className="bg-white border border-[#DFD5C4] rounded-2xl p-5 sm:p-6 shadow-xs space-y-3 animate-fadeIn">
                    <h3 className="text-xs sm:text-sm uppercase tracking-wider font-bold text-[#231F1D] border-b border-[#EFE7D8] pb-2">
                      Storage &amp; Freshness Care
                    </h3>
                    <p className="text-xs sm:text-sm text-[#4A4138] leading-relaxed">
                      {product.storageInstructions}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs">
                      <div className="p-3 bg-[#FAF7F2] border border-[#EAE1D0] rounded-xl">
                        <strong className="text-[#231F1D] block mb-0.5">
                          Flour &amp; Craft Profile:
                        </strong>
                        <span className="text-[#5C5248]">{product.flourType}</span>
                      </div>
                      <div className="p-3 bg-[#FAF7F2] border border-[#EAE1D0] rounded-xl">
                        <strong className="text-[#231F1D] block mb-0.5">
                          Crust &amp; Crumb Note:
                        </strong>
                        <span className="text-[#5C5248]">{product.crustProfile}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* ================================================================= */}
          {/* BOTTOM FULL-WIDTH STORE BAR (Zepto, Blinkit, BigBasket)           */}
          {/* Matches the bottom bar of every page in LA_Americana_ADDED PDF    */}
          {/* ================================================================= */}
          <div className="mt-8 bg-white border border-[#E5DEC9] rounded-2xl px-6 sm:px-10 py-4 sm:py-5 flex flex-col md:flex-row items-center justify-between gap-5 shadow-2xs">
            <p className="text-base sm:text-xl font-serif font-semibold text-[#1E1B18] text-center md:text-left">
              Available At Stores Near You and on:
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-7">
              {/* Zepto Official Logo Link */}
              <a
                href={product.zeptoUrl}
                target="_blank"
                rel="noreferrer"
                className="group px-5 py-2.5 rounded-xl bg-white hover:bg-[#FAF5FF] border border-[#E8E0CE] hover:border-[#A855F7] transition-all flex items-center gap-2 shadow-2xs"
                title={`Order ${product.name} on Zepto`}
              >
                <img
                  src={ZEPTO_LOGO_URL}
                  alt="Zepto"
                  className="h-7 sm:h-8 w-auto object-contain"
                />
                <ExternalLink className="w-3.5 h-3.5 text-[#8B2CF5] opacity-60 group-hover:opacity-100" />
              </a>

              {/* Blinkit Official Logo Link */}
              <a
                href={product.blinkitUrl}
                target="_blank"
                rel="noreferrer"
                className="group px-5 py-2.5 rounded-xl bg-white hover:bg-[#FEFCE8] border border-[#E8E0CE] hover:border-[#EAB308] transition-all flex items-center gap-2 shadow-2xs"
                title={`Order ${product.name} on Blinkit`}
              >
                <img
                  src={BLINKIT_LOGO_URL}
                  alt="Blinkit"
                  className="h-7 sm:h-8 w-auto object-contain"
                />
                <ExternalLink className="w-3.5 h-3.5 text-[#16A34A] opacity-60 group-hover:opacity-100" />
              </a>

              {/* BigBasket Official Logo Link (Extracted from PDF) */}
              <a
                href={product.bigbasketUrl}
                target="_blank"
                rel="noreferrer"
                className="group px-4 py-1.5 rounded-xl bg-white hover:bg-[#F0FDF4] border border-[#E8E0CE] hover:border-[#65A30D] transition-all flex items-center gap-2 shadow-2xs"
                title={`Order ${product.name} on BigBasket`}
              >
                <img
                  src={BIGBASKET_LOGO_URL}
                  alt="bigbasket - A TATA Enterprise"
                  className="h-9 sm:h-11 w-auto object-contain"
                />
                <ExternalLink className="w-3.5 h-3.5 text-[#4D7C0F] opacity-60 group-hover:opacity-100" />
              </a>
            </div>
          </div>
        </div>

        {/* ===================================================================== */}
        {/* PAIRED VEGETARIAN KITCHEN RECIPES FOR THIS PRODUCT                    */}
        {/* ===================================================================== */}
        <section
          id="loaf-recipes-section"
          className="py-14 mt-6 border-b border-[#E5DEC9] space-y-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] font-semibold text-[#394F3B]">
                <ChefHat className="w-4 h-4 text-[#8C743D]" />
                <span>100% Vegetarian Kitchen Pairings</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif text-[#231F1D] font-normal mt-1">
                Gourmet Recipes with {product.name}
              </h2>
              <p className="text-xs sm:text-sm text-[#6E6356] font-light mt-1 max-w-2xl">
                Turn your {product.name} into café-style open toasts, warm melts, and wholesome sandwiches.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('recipes')}
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] font-semibold text-[#394F3B] hover:text-[#231F1D] transition-colors cursor-pointer self-start sm:self-auto"
            >
              <span>Explore All 11 Vegetarian Recipes</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {pairedRecipes.map((recipe) => {
              const isExpanded = expandedRecipeId === recipe.id;
              return (
                <article
                  key={recipe.id}
                  className="bg-white border border-[#E4DAC6] rounded-2xl overflow-hidden hover:border-[#C7B698] flex flex-col justify-between transition-all shadow-xs"
                >
                  <div className="relative aspect-16/10 overflow-hidden bg-[#E7DEC9]">
                    <img
                      src={recipe.image}
                      alt={recipe.title}
                      className="w-full h-full object-cover hover:scale-103 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                      <span className="px-2.5 py-1 bg-[#394F3B] text-white text-[10px] font-semibold uppercase tracking-wider rounded-full shadow-xs">
                        {recipe.dietary}
                      </span>
                      <span className="px-2.5 py-1 bg-[#231F1D]/80 backdrop-blur-xs text-white text-[10px] font-medium tracking-wider rounded-full">
                        {Array.isArray(recipe.mealType)
                          ? recipe.mealType.slice(0, 2).join(' · ')
                          : recipe.mealType}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 space-y-4 grow">
                    <div className="space-y-1">
                      <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#8C743D]">
                        Paired with {product.name}
                      </span>
                      <h3 className="font-serif text-xl sm:text-2xl text-[#231F1D]">
                        {recipe.title}
                      </h3>
                      <p className="text-xs text-[#7A6E5F] italic">{recipe.subtitle}</p>
                    </div>

                    <div className="grid grid-cols-3 gap-2 py-2.5 px-3 bg-[#FAF7F2] border border-[#ECE2D0] rounded-xl text-center text-xs">
                      <div>
                        <span className="block text-[9px] uppercase tracking-wider text-[#8C8072]">
                          Prep
                        </span>
                        <span className="font-medium text-[#231F1D]">
                          {recipe.prepTime}
                        </span>
                      </div>
                      <div className="border-x border-[#E3D7C3]">
                        <span className="block text-[9px] uppercase tracking-wider text-[#8C8072]">
                          Cook
                        </span>
                        <span className="font-medium text-[#231F1D]">
                          {recipe.cookTime}
                        </span>
                      </div>
                      <div>
                        <span className="block text-[9px] uppercase tracking-wider text-[#8C8072]">
                          Yield
                        </span>
                        <span className="font-medium text-[#231F1D]">
                          {recipe.baseServings} Servings
                        </span>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-[#594F44] font-light leading-relaxed">
                      {recipe.description}
                    </p>

                    <div className="p-3 bg-[#F4EFE6] border-l-2 border-[#8C743D] rounded-r-xl text-xs text-[#4F4439] space-y-1">
                      <div className="flex items-center gap-1.5 font-semibold text-[11px] text-[#231F1D]">
                        <Sparkles className="w-3.5 h-3.5 text-[#8C743D]" />
                        <span>Bakehouse Tip</span>
                      </div>
                      <p className="text-[11px] font-light text-[#5F5346] leading-relaxed">
                        {recipe.bakerTip}
                      </p>
                    </div>

                    {isExpanded && (
                      <div className="space-y-4 pt-2 border-t border-[#EFE7D8]">
                        <div>
                          <h4 className="text-xs uppercase tracking-wider font-semibold text-[#231F1D] mb-2 flex items-center gap-1.5">
                            <Utensils className="w-3.5 h-3.5 text-[#394F3B]" />
                            <span>Ingredients</span>
                          </h4>
                          <ul className="grid grid-cols-1 gap-1 text-xs text-[#4A4036]">
                            {recipe.ingredients.map((ing, idx) => (
                              <li key={idx} className="flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#8C743D] shrink-0" />
                                <span>{ing}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h4 className="text-xs uppercase tracking-wider font-semibold text-[#231F1D] mb-2 flex items-center gap-1.5">
                            <Flame className="w-3.5 h-3.5 text-[#8C743D]" />
                            <span>Method</span>
                          </h4>
                          <ol className="space-y-2 text-xs text-[#4A4036]">
                            {recipe.instructions.map((step, stepIdx) => (
                              <li key={stepIdx} className="flex items-start gap-2.5">
                                <span className="flex items-center justify-center w-4 h-4 rounded-full bg-[#231F1D] text-white text-[9px] font-bold shrink-0 mt-0.5">
                                  {stepIdx + 1}
                                </span>
                                <span className="leading-relaxed font-light">
                                  {step}
                                </span>
                              </li>
                            ))}
                          </ol>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="p-4 bg-[#FAF7F2] border-t border-[#EFE7D8] flex items-center justify-between gap-3 text-xs">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedRecipeId(isExpanded ? null : recipe.id)
                      }
                      className="text-[#394F3B] hover:text-[#231F1D] font-semibold text-xs tracking-wider uppercase cursor-pointer"
                    >
                      {isExpanded
                        ? 'Hide Method ▲'
                        : 'Show Ingredients & Method ▼'}
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleCopyRecipe(recipe)}
                        className="p-1.5 border border-[#DFD4BF] rounded-lg hover:bg-white text-[#394F3B] transition-colors cursor-pointer"
                        title="Copy recipe text"
                      >
                        {copiedRecipeId === recipe.id ? (
                          <Check className="w-3.5 h-3.5 text-green-700" />
                        ) : (
                          <Copy className="w-3.5 h-3.5 text-[#394F3B]" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => onNavigate('recipes')}
                        className="px-3 py-1.5 bg-[#231F1D] hover:bg-black text-white rounded-lg text-[10px] font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                      >
                        All Recipes →
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* ===================================================================== */}
        {/* EXPLORE MORE PRODUCTS FROM THE 24-PRODUCT CATALOG                     */}
        {/* ===================================================================== */}
        <div className="pt-14 space-y-8">
          <div className="flex items-end justify-between">
            <div>
              <span className="text-xs uppercase tracking-[0.22em] font-medium text-[#7D7060]">
                LA Americana Gourmet Catalog
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif text-[#231F1D] font-normal">
                More from our bakehouse
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('breads')}
              className="text-xs uppercase tracking-[0.18em] font-semibold text-[#394F3B] hover:underline cursor-pointer flex items-center gap-1"
            >
              <span>View All {PRODUCTS.length} Products</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((relProduct) => (
              <article
                key={relProduct.id}
                onClick={() => onSelectProduct(relProduct)}
                className="group cursor-pointer bg-[#FAF7F2] border border-[#E4DAC6] hover:border-[#394F3B] rounded-2xl p-4 flex flex-col justify-between transition-all hover:shadow-md"
              >
                <div className="space-y-3.5">
                  <div className="aspect-4/3 rounded-xl overflow-hidden bg-white p-1 border border-[#E8E0CE]">
                    <img
                      src={relProduct.image}
                      alt={relProduct.name}
                      className="w-full h-full object-cover rounded-lg group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#3A322B] text-white text-[10px] font-semibold">
                        {relProduct.weight}
                      </span>
                      <span className="text-[10px] font-mono text-[#7D7163]">
                        EAN: {relProduct.eanCode}
                      </span>
                    </div>
                    <h3 className="font-serif text-lg font-bold text-[#231F1D] group-hover:text-[#394F3B] transition-colors">
                      {relProduct.name}
                    </h3>
                    <p className="text-xs text-[#594F44] font-light mt-1 line-clamp-2 italic">
                      {relProduct.description}
                    </p>
                  </div>
                </div>

                <div className="pt-3 mt-3 border-t border-[#EAE1D0] flex items-center justify-between text-xs">
                  <span className="text-[#394F3B] font-semibold group-hover:underline flex items-center gap-1">
                    Open Product Sheet <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
