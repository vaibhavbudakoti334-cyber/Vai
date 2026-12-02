export interface BreadProduct {
  id: string;
  name: string;
  category: 'sourdough' | 'wholegrain' | 'seeded' | 'specialty';
  collection:
    | 'Health & Wellness'
    | 'Better-for-You Everyday Bakery'
    | 'Functional & Performance'
    | 'Gourmet & Artisanal'
    | 'Indulgence & Premium Bakery';
  weight: string;
  eanCode: string;
  uspClaims: string[];
  tagline: string;
  badge?: string;
  image: string;
  gallery: string[];
  description: string;
  fermentationTime: string;
  flourType: string;
  crustProfile: string;
  zeptoUrl: string;
  blinkitUrl: string;
  bigbasketUrl: string;
  ingredients: string[];
  storageInstructions: string;
  nutrition: {
    calories: string;
    protein: string;
    carbs: string;
    fiber: string;
    fat: string;
  };
}

export const ZEPTO_STORE_URL = 'https://www.zeptonow.com/search?q=La+Americana';
export const BLINKIT_STORE_URL = 'https://blinkit.com/s/?q=La+Americana';
export const BIGBASKET_STORE_URL = 'https://www.bigbasket.com/ps/?q=La+Americana';

export const ZEPTO_LOGO_URL = '/assets/aistudio/zepto-logo_9ea28ce4.png';
export const BLINKIT_LOGO_URL = '/assets/aistudio/images_6537ce63.png';
export const BIGBASKET_LOGO_URL = '/assets/aistudio/la_prod_img_10.jpg';

export const STAMP_BADGES = [
  {
    id: 'jaggery',
    label: 'Sweetened w/ Jaggery',
    image: '/assets/aistudio/la_prod_img_4.jpg',
  },
  {
    id: 'fibre',
    label: 'High in Fibre',
    image: '/assets/aistudio/la_prod_img_5.jpg',
  },
  {
    id: 'emulsifier',
    label: 'No Added Emulsifier',
    image: '/assets/aistudio/la_prod_img_6.jpg',
  },
  {
    id: 'palmoil',
    label: 'No Palm Oil',
    image: '/assets/aistudio/la_prod_img_7.jpg',
  },
];

export const PRODUCTS: BreadProduct[] = [
  // =========================================================================
  // 1. Health & Wellness
  // =========================================================================
  {
    id: 'brown-bread',
    name: 'Brown Bread',
    category: 'wholegrain',
    collection: 'Health & Wellness',
    weight: '400 g',
    eanCode: '8904474000189',
    uspClaims: ['No Preservative', 'No Added Maida', 'High Fibre', 'No Emulsifier'],
    tagline: 'Health & Wellness · High Fibre',
    badge: 'Health & Wellness',
    image: '/assets/aistudio/la_prod_img_3.jpg',
    gallery: [
      '/assets/aistudio/la_prod_img_3.jpg',
      '/assets/aistudio/la_prod_img_12.jpg',
      '/assets/aistudio/la_prod_img_11.jpg',
    ],
    description:
      'Soft, everyday brown bread with no added maida, no preservatives and no emulsifiers, and naturally high in fibre. A simple, wholesome loaf for toasts and sandwiches.',
    fermentationTime: 'Slow Cold Fermented',
    flourType: '100% Whole Wheat Flour (Atta)',
    crustProfile: 'Soft golden oat-dusted crust with tender wholesome crumb',
    zeptoUrl: 'https://www.zeptonow.com/search?q=La+Americana+Brown+Bread',
    blinkitUrl: 'https://blinkit.com/s/?q=La+Americana+Brown+Bread',
    bigbasketUrl: 'https://www.bigbasket.com/ps/?q=La+Americana+Brown+Bread',
    ingredients: [
      'Whole Wheat Flour (Atta)',
      'Purified Water',
      'Natural Jaggery',
      'Cold-Pressed Sunflower Oil',
      'Baker’s Yeast',
      'Wheat Bran',
      'Iodised Sea Salt',
    ],
    storageInstructions:
      'Store in a cool, dry & hygienic place away from direct sunlight. Once opened, keep sealed in an airtight container and consume within 3–4 days, or refrigerate to extend freshness.',
    nutrition: {
      calories: '238 kcal',
      protein: '8.9g',
      carbs: '44.5g',
      fiber: '6.4g',
      fat: '2.1g',
    },
  },
  {
    id: 'bran-bread',
    name: 'Bran Bread',
    category: 'wholegrain',
    collection: 'Health & Wellness',
    weight: '400 g',
    eanCode: '8904474000165',
    uspClaims: ['No Preservative', 'No Added Maida', 'High Fibre', 'No Emulsifier'],
    tagline: 'Health & Wellness · High Fibre',
    badge: 'Health & Wellness',
    image: '/assets/aistudio/la_prod_img_11.jpg',
    gallery: [
      '/assets/aistudio/la_prod_img_11.jpg',
      '/assets/aistudio/la_prod_img_3.jpg',
      '/assets/aistudio/la_prod_img_12.jpg',
    ],
    description:
      'A fibre-rich bran loaf made with no added maida, no preservatives and no emulsifiers. Hearty in texture and made for mindful everyday eating.',
    fermentationTime: 'Slow Hearth Fermented',
    flourType: 'Whole Wheat Flour & Coarse Wheat Bran',
    crustProfile: 'Rustic bran-crusted exterior with hearty fibrous crumb',
    zeptoUrl: 'https://www.zeptonow.com/search?q=La+Americana+Bran+Bread',
    blinkitUrl: 'https://blinkit.com/s/?q=La+Americana+Bran+Bread',
    bigbasketUrl: 'https://www.bigbasket.com/ps/?q=La+Americana+Bran+Bread',
    ingredients: [
      'Whole Wheat Flour',
      'Coarse Toasted Wheat Bran (18%)',
      'Purified Water',
      'Natural Jaggery',
      'Sunflower Oil',
      'Active Yeast',
      'Sea Salt',
    ],
    storageInstructions:
      'Keep in a cool and dry place away from direct heat. Reseal the clip tightly after every slice to retain natural moisture and softness.',
    nutrition: {
      calories: '224 kcal',
      protein: '9.4g',
      carbs: '41.0g',
      fiber: '8.2g',
      fat: '2.0g',
    },
  },
  {
    id: 'whole-wheat-bread',
    name: 'Whole Wheat Bread',
    category: 'wholegrain',
    collection: 'Health & Wellness',
    weight: '250 g',
    eanCode: '8904474003135',
    uspClaims: ['No Preservative', 'No Added Colour', 'High Fibre', 'No Emulsifier', 'No Palm Oil'],
    tagline: 'Health & Wellness · No Palm Oil',
    badge: 'Health & Wellness',
    image: '/assets/aistudio/la_prod_img_12.jpg',
    gallery: [
      '/assets/aistudio/la_prod_img_12.jpg',
      '/assets/aistudio/la_prod_img_3.jpg',
      '/assets/aistudio/la_prod_img_13.jpg',
    ],
    description:
      'A clean, honest wholewheat staple with no added colour, preservatives, emulsifiers or palm oil. High in fibre and made for the whole family.',
    fermentationTime: '16 hrs Slow Sponge Ferment',
    flourType: '100% Stone-Ground Whole Wheat',
    crustProfile: 'Golden-baked seeded top with soft wholegrain interior',
    zeptoUrl: 'https://www.zeptonow.com/search?q=La+Americana+Whole+Wheat+Bread',
    blinkitUrl: 'https://blinkit.com/s/?q=La+Americana+Whole+Wheat+Bread',
    bigbasketUrl: 'https://www.bigbasket.com/ps/?q=La+Americana+Whole+Wheat+Bread',
    ingredients: [
      '100% Stone-Ground Whole Wheat Flour',
      'Purified Water',
      'Unrefined Jaggery',
      'Cold-Pressed Sunflower Oil',
      'Yeast',
      'Sea Salt',
    ],
    storageInstructions:
      'Store at room temperature in a cool, dry place. Ideal for morning toasts and wholesome family sandwiches.',
    nutrition: {
      calories: '230 kcal',
      protein: '9.1g',
      carbs: '43.2g',
      fiber: '6.8g',
      fat: '1.9g',
    },
  },
  {
    id: 'multigrain-bread',
    name: 'Multigrain Bread',
    category: 'seeded',
    collection: 'Health & Wellness',
    weight: '350 g',
    eanCode: '8904474000172',
    uspClaims: ['Clean Label', 'No Added Colour', 'High Fibre', 'No Palm Oil'],
    tagline: 'Health & Wellness · Roasted Grains',
    badge: 'Health & Wellness',
    image: '/assets/aistudio/la_prod_img_13.jpg',
    gallery: [
      '/assets/aistudio/la_prod_img_13.jpg',
      '/assets/aistudio/la_prod_img_12.jpg',
      '/assets/aistudio/la_prod_img_3.jpg',
    ],
    description:
      'A clean-label multigrain loaf that is high in fibre, with no added colour and no palm oil. Wholesome grains in every slice.',
    fermentationTime: '18 hrs Soaked Grain Ferment',
    flourType: 'Whole Wheat, Rolled Oats, Ragi & Roasted Seeds',
    crustProfile: 'Generously coated in flax, sunflower, pumpkin, and sesame seeds',
    zeptoUrl: 'https://www.zeptonow.com/search?q=La+Americana+Multigrain+Bread',
    blinkitUrl: 'https://blinkit.com/s/?q=La+Americana+Multigrain+Bread',
    bigbasketUrl: 'https://www.bigbasket.com/ps/?q=La+Americana+Multigrain+Bread',
    ingredients: [
      'Whole Wheat Flour',
      'Roasted Flaxseeds',
      'Sunflower Seeds',
      'Pumpkin Seeds',
      'Rolled Oats',
      'White Sesame',
      'Natural Jaggery',
      'Sunflower Oil',
      'Sea Salt',
    ],
    storageInstructions:
      'Store in a cool, dry place away from sunlight. Toast lightly to awaken the nutty aroma of the roasted seeds.',
    nutrition: {
      calories: '252 kcal',
      protein: '10.6g',
      carbs: '39.8g',
      fiber: '7.9g',
      fat: '4.6g',
    },
  },
  {
    id: 'ragi-millet-bread',
    name: 'Ragi Millet Bread',
    category: 'wholegrain',
    collection: 'Health & Wellness',
    weight: '350 g',
    eanCode: '8904474002220',
    uspClaims: ['No Added Maida', 'Low Sugar', 'High Fibre', 'No Palm Oil'],
    tagline: 'Health & Wellness · Ancient Millet',
    badge: 'Health & Wellness',
    image: '/assets/aistudio/la_prod_img_14.jpg',
    gallery: [
      '/assets/aistudio/la_prod_img_14.jpg',
      '/assets/aistudio/la_prod_img_3.jpg',
      '/assets/aistudio/la_prod_img_11.jpg',
    ],
    description:
      'A traditional grain reimagined as an everyday loaf, with no added maida, low sugar, high fibre and no palm oil.',
    fermentationTime: 'Slow Fermented Millet Sponge',
    flourType: 'Sprouted Ragi (Finger Millet) & Whole Wheat Blend',
    crustProfile: 'Warm golden-brown crust with pillowy soft millet crumb',
    zeptoUrl: 'https://www.zeptonow.com/search?q=La+Americana+Ragi+Millet+Bread',
    blinkitUrl: 'https://blinkit.com/s/?q=La+Americana+Ragi+Millet+Bread',
    bigbasketUrl: 'https://www.bigbasket.com/ps/?q=La+Americana+Ragi+Millet+Bread',
    ingredients: [
      'Whole Wheat Flour',
      'Ragi (Finger Millet) Flour (25%)',
      'Purified Water',
      'Natural Jaggery',
      'Sunflower Oil',
      'Flax & Melon Seeds',
      'Yeast',
      'Sea Salt',
    ],
    storageInstructions:
      'Store in a cool, dry place. Reseal pouch after opening and consume within 3 days for best texture.',
    nutrition: {
      calories: '234 kcal',
      protein: '9.2g',
      carbs: '42.4g',
      fiber: '7.1g',
      fat: '2.4g',
    },
  },

  // =========================================================================
  // 2. Better-for-You Everyday Bakery
  // =========================================================================
  {
    id: 'bran-pav-bread',
    name: 'Bran Pav Bread',
    category: 'wholegrain',
    collection: 'Better-for-You Everyday Bakery',
    weight: '140 g (4 pcs)',
    eanCode: '8904474000158',
    uspClaims: ['Clean Label', 'No Added Colour', 'High Fibre', 'No Palm Oil'],
    tagline: 'Better-for-You Everyday Bakery',
    badge: 'Everyday Bakery',
    image: '/assets/aistudio/la_prod_img_3.jpg',
    gallery: [
      '/assets/aistudio/la_prod_img_3.jpg',
      '/assets/aistudio/la_prod_img_11.jpg',
      '/assets/aistudio/la_prod_img_14.jpg',
    ],
    description:
      'Soft, high-fibre pav with a clean label, no added colour and no palm oil. Perfect for pav bhaji, vada pav and more.',
    fermentationTime: 'Slow Proofed Pull-Apart Rolls',
    flourType: 'Whole Wheat Flour & Toasted Wheat Bran',
    crustProfile: 'Feather-soft golden top with airy pull-apart crumb',
    zeptoUrl: 'https://www.zeptonow.com/search?q=La+Americana+Bran+Pav',
    blinkitUrl: 'https://blinkit.com/s/?q=La+Americana+Bran+Pav',
    bigbasketUrl: 'https://www.bigbasket.com/ps/?q=La+Americana+Bran+Pav',
    ingredients: [
      'Whole Wheat Flour',
      'Toasted Wheat Bran',
      'Purified Water',
      'Jaggery',
      'Sunflower Oil',
      'Yeast',
      'Salt',
    ],
    storageInstructions:
      'Store in a cool, dry place. Pan-toast lightly with butter before serving.',
    nutrition: {
      calories: '228 kcal',
      protein: '8.8g',
      carbs: '43.0g',
      fiber: '6.5g',
      fat: '2.2g',
    },
  },
  {
    id: 'whole-wheat-sourdough-burger-bun',
    name: 'Whole Wheat Sourdough Burger Bun',
    category: 'sourdough',
    collection: 'Better-for-You Everyday Bakery',
    weight: '300 g (4 pcs)',
    eanCode: '8904474003159',
    uspClaims: ['Clean Label', 'No Added Colour', 'High Fibre', 'Slow Fermented'],
    tagline: 'Better-for-You Everyday Bakery',
    badge: 'Everyday Bakery',
    image: '/assets/aistudio/la_prod_img_3.jpg',
    gallery: [
      '/assets/aistudio/la_prod_img_3.jpg',
      '/assets/aistudio/la_prod_img_12.jpg',
      '/assets/aistudio/la_prod_img_14.jpg',
    ],
    description:
      'A slow-fermented wholewheat sourdough bun, high in fibre with a clean label and no added colour. Burgers, made better.',
    fermentationTime: '20 hrs Sourdough Ferment',
    flourType: 'Whole Wheat Flour & Wild Sourdough Starter',
    crustProfile: 'Golden dome crust with toasted white & black sesame seeds',
    zeptoUrl: 'https://www.zeptonow.com/search?q=La+Americana+Sourdough+Burger+Bun',
    blinkitUrl: 'https://blinkit.com/s/?q=La+Americana+Sourdough+Burger+Bun',
    bigbasketUrl: 'https://www.bigbasket.com/ps/?q=La+Americana+Sourdough+Burger+Bun',
    ingredients: [
      'Whole Wheat Flour',
      'Active Sourdough Culture',
      'Purified Water',
      'Natural Jaggery',
      'Cold-Pressed Sunflower Oil',
      'Sesame Seeds',
      'Sea Salt',
    ],
    storageInstructions:
      'Store in a cool, dry place. Slice horizontally and toast cut-side down on a hot skillet for 60 seconds before building your burger.',
    nutrition: {
      calories: '240 kcal',
      protein: '9.3g',
      carbs: '44.0g',
      fiber: '6.1g',
      fat: '2.8g',
    },
  },
  {
    id: 'pizza-sourdough-whole-wheat',
    name: 'Pizza Sourdough Whole Wheat',
    category: 'sourdough',
    collection: 'Better-for-You Everyday Bakery',
    weight: '200 g (2 pcs)',
    eanCode: '8904474000134',
    uspClaims: ['Clean Label', 'No Added Colour', 'High Fibre', 'Slow Fermented'],
    tagline: 'Better-for-You Everyday Bakery',
    badge: 'Everyday Bakery',
    image: '/assets/aistudio/la_prod_img_11.jpg',
    gallery: [
      '/assets/aistudio/la_prod_img_11.jpg',
      '/assets/aistudio/la_prod_img_3.jpg',
      '/assets/aistudio/la_prod_img_12.jpg',
    ],
    description:
      'Slow-fermented wholewheat sourdough pizza bases with a clean label, high fibre and no added colour. A better base for homemade pizza nights.',
    fermentationTime: '24 hrs Cold Sourdough Ferment',
    flourType: 'Whole Wheat Flour & Italian-Style Sourdough Levain',
    crustProfile: 'Crisp stone-baked base with airy blistered rim',
    zeptoUrl: 'https://www.zeptonow.com/search?q=La+Americana+Pizza+Sourdough',
    blinkitUrl: 'https://blinkit.com/s/?q=La+Americana+Pizza+Sourdough',
    bigbasketUrl: 'https://www.bigbasket.com/ps/?q=La+Americana+Pizza+Sourdough',
    ingredients: [
      'Whole Wheat Flour',
      'Natural Sourdough Starter',
      'Purified Water',
      'Extra Virgin Olive Oil',
      'Jaggery',
      'Sea Salt',
    ],
    storageInstructions:
      'Store in a cool, dry place. Top with marinara, fresh mozzarella, and basil, then bake at 220°C for 7–9 minutes until cheese bubbles.',
    nutrition: {
      calories: '232 kcal',
      protein: '9.0g',
      carbs: '45.1g',
      fiber: '6.2g',
      fat: '2.1g',
    },
  },
  {
    id: 'kulcha-ww',
    name: 'Kulcha WW',
    category: 'wholegrain',
    collection: 'Better-for-You Everyday Bakery',
    weight: '200 g (4 pcs)',
    eanCode: '8904474000141',
    uspClaims: ['Clean Label', 'No Added Colour', 'High Fibre', 'No Palm Oil'],
    tagline: 'Better-for-You Everyday Bakery',
    badge: 'Everyday Bakery',
    image: '/assets/aistudio/la_prod_img_12.jpg',
    gallery: [
      '/assets/aistudio/la_prod_img_12.jpg',
      '/assets/aistudio/la_prod_img_3.jpg',
      '/assets/aistudio/la_prod_img_14.jpg',
    ],
    description:
      'Soft wholewheat kulchas that are high in fibre, with a clean label, no added colour and no palm oil. A better-for-you way to enjoy a classic favourite.',
    fermentationTime: 'Slow Yoghurt & Yeast Ferment',
    flourType: '100% Whole Wheat Flour (Atta)',
    crustProfile: 'Pillow-soft flatbread speckled with kalonji seeds & herbs',
    zeptoUrl: 'https://www.zeptonow.com/search?q=La+Americana+Whole+Wheat+Kulcha',
    blinkitUrl: 'https://blinkit.com/s/?q=La+Americana+Whole+Wheat+Kulcha',
    bigbasketUrl: 'https://www.bigbasket.com/ps/?q=La+Americana+Whole+Wheat+Kulcha',
    ingredients: [
      'Whole Wheat Flour',
      'Purified Water',
      'Natural Jaggery',
      'Sunflower Oil',
      'Kalonji (Nigella Seeds)',
      'Coriander Leaves',
      'Yeast',
      'Salt',
    ],
    storageInstructions:
      'Keep in a cool, dry place. Warm on a hot tawa with a brush of ghee or butter for 45 seconds per side.',
    nutrition: {
      calories: '236 kcal',
      protein: '8.7g',
      carbs: '44.8g',
      fiber: '6.0g',
      fat: '2.3g',
    },
  },
  {
    id: 'hotdog-ww',
    name: 'Hotdog WW',
    category: 'wholegrain',
    collection: 'Better-for-You Everyday Bakery',
    weight: '200 g (4 pcs)',
    eanCode: '8904474003180',
    uspClaims: ['Clean Label', 'No Added Colour', 'High Fibre', 'No Palm Oil'],
    tagline: 'Better-for-You Everyday Bakery',
    badge: 'Everyday Bakery',
    image: '/assets/aistudio/la_prod_img_3.jpg',
    gallery: [
      '/assets/aistudio/la_prod_img_3.jpg',
      '/assets/aistudio/la_prod_img_12.jpg',
      '/assets/aistudio/la_prod_img_11.jpg',
    ],
    description:
      'Soft wholewheat hotdog buns, high in fibre, with a clean label, no added colour and no palm oil.',
    fermentationTime: 'Slow Proofed Soft Roll',
    flourType: 'Whole Wheat Flour',
    crustProfile: 'Smooth golden-brown roll with tender resilient crumb',
    zeptoUrl: 'https://www.zeptonow.com/search?q=La+Americana+Whole+Wheat+Hotdog',
    blinkitUrl: 'https://blinkit.com/s/?q=La+Americana+Whole+Wheat+Hotdog',
    bigbasketUrl: 'https://www.bigbasket.com/ps/?q=La+Americana+Whole+Wheat+Hotdog',
    ingredients: [
      'Whole Wheat Flour',
      'Purified Water',
      'Natural Jaggery',
      'Cold-Pressed Sunflower Oil',
      'Yeast',
      'Sea Salt',
    ],
    storageInstructions:
      'Store in a cool, dry place away from direct sunlight. Steam or lightly toast inside before filling.',
    nutrition: {
      calories: '234 kcal',
      protein: '8.8g',
      carbs: '44.2g',
      fiber: '5.9g',
      fat: '2.2g',
    },
  },
  {
    id: 'burger-bun',
    name: 'Burger',
    category: 'wholegrain',
    collection: 'Better-for-You Everyday Bakery',
    weight: '150 g (2 pcs)',
    eanCode: '8904474000127',
    uspClaims: ['Clean Label', 'No Added Colour', 'High Fibre', 'No Palm Oil'],
    tagline: 'Better-for-You Everyday Bakery',
    badge: 'Everyday Bakery',
    image: '/assets/aistudio/la_prod_img_14.jpg',
    gallery: [
      '/assets/aistudio/la_prod_img_14.jpg',
      '/assets/aistudio/la_prod_img_3.jpg',
      '/assets/aistudio/la_prod_img_12.jpg',
    ],
    description:
      'Classic burger buns with a clean label, high fibre, no added colour and no palm oil. Everyday comfort, made cleaner.',
    fermentationTime: 'Slow Sponge Proofed',
    flourType: 'Whole Wheat & Unbleached Artisan Flour',
    crustProfile: 'Soft sesame-kissed golden crown',
    zeptoUrl: 'https://www.zeptonow.com/search?q=La+Americana+Burger+Bun',
    blinkitUrl: 'https://blinkit.com/s/?q=La+Americana+Burger+Bun',
    bigbasketUrl: 'https://www.bigbasket.com/ps/?q=La+Americana+Burger+Bun',
    ingredients: [
      'Whole Wheat Flour',
      'Purified Water',
      'Natural Jaggery',
      'Sunflower Oil',
      'White Sesame Seeds',
      'Yeast',
      'Sea Salt',
    ],
    storageInstructions:
      'Store in a cool, dry place. Halve and toast lightly with butter on a skillet before serving.',
    nutrition: {
      calories: '238 kcal',
      protein: '8.5g',
      carbs: '45.0g',
      fiber: '5.6g',
      fat: '2.4g',
    },
  },

  // =========================================================================
  // 3. Functional & Performance
  // =========================================================================
  {
    id: 'protein-bread',
    name: 'Protein Bread',
    category: 'seeded',
    collection: 'Functional & Performance',
    weight: '250 g',
    eanCode: '8904474002169',
    uspClaims: ['Clean Label', 'High Protein', 'High Fibre', 'No Added Maida'],
    tagline: 'Functional & Performance · High Protein',
    badge: 'Performance',
    image: '/assets/aistudio/la_prod_img_13.jpg',
    gallery: [
      '/assets/aistudio/la_prod_img_13.jpg',
      '/assets/aistudio/la_prod_img_3.jpg',
      '/assets/aistudio/la_prod_img_11.jpg',
    ],
    description:
      'A high-protein, high-fibre loaf with a clean label and no added maida. Made to fuel busy mornings and active days.',
    fermentationTime: '18 hrs High-Protein Sponge Ferment',
    flourType: 'Whole Wheat, Soy/Pea Plant Protein & Roasted Seed Blend',
    crustProfile: 'Hearty seed-studded crust with dense, satisfying crumb',
    zeptoUrl: 'https://www.zeptonow.com/search?q=La+Americana+Protein+Bread',
    blinkitUrl: 'https://blinkit.com/s/?q=La+Americana+Protein+Bread',
    bigbasketUrl: 'https://www.bigbasket.com/ps/?q=La+Americana+Protein+Bread',
    ingredients: [
      'Whole Wheat Flour',
      'Vital Wheat & Plant Protein Isolate',
      'Flaxseeds',
      'Sunflower & Pumpkin Seeds',
      'Natural Jaggery',
      'Sunflower Oil',
      'Yeast',
      'Sea Salt',
    ],
    storageInstructions:
      'Store in a cool, dry place. Refrigerate after opening to preserve the natural seed oils and protein structure.',
    nutrition: {
      calories: '264 kcal',
      protein: '15.8g',
      carbs: '34.2g',
      fiber: '8.4g',
      fat: '5.2g',
    },
  },
  {
    id: 'multiseed-sourdough',
    name: 'Multiseed Sourdough',
    category: 'sourdough',
    collection: 'Functional & Performance',
    weight: '400 g',
    eanCode: '8904474003227',
    uspClaims: ['Clean Label', 'No Added Colour', 'High Fibre', 'Slow Fermented'],
    tagline: 'Functional & Performance · 5 Seeds',
    badge: 'Performance',
    image: '/assets/aistudio/la_prod_img_13.jpg',
    gallery: [
      '/assets/aistudio/la_prod_img_13.jpg',
      '/assets/aistudio/la_prod_img_11.jpg',
      '/assets/aistudio/la_prod_img_12.jpg',
    ],
    description:
      'A slow-fermented sourdough loaded with seeds, high in fibre, with a clean label and no added colour. Rustic, nourishing and full of texture.',
    fermentationTime: '24 hrs Wild Sourdough Fermentation',
    flourType: 'Stone-Milled Wheat, Rye Levain & 5-Seed Blend',
    crustProfile: 'Crackling blistered crust encrusted with toasted seeds',
    zeptoUrl: 'https://www.zeptonow.com/search?q=La+Americana+Multiseed+Sourdough',
    blinkitUrl: 'https://blinkit.com/s/?q=La+Americana+Multiseed+Sourdough',
    bigbasketUrl: 'https://www.bigbasket.com/ps/?q=La+Americana+Multiseed+Sourdough',
    ingredients: [
      'Artisan Stone-Milled Wheat',
      'Wild Sourdough Starter',
      'Roasted Pumpkin Seeds',
      'Sunflower Kernels',
      'Brown & Golden Flaxseeds',
      'Sesame Seeds',
      'Pink Himalayan Salt',
    ],
    storageInstructions:
      'Store cut-side down on a wooden board or in a bread box for 3 days. Slice and freeze for up to 30 days.',
    nutrition: {
      calories: '255 kcal',
      protein: '10.8g',
      carbs: '40.1g',
      fiber: '7.8g',
      fat: '4.9g',
    },
  },

  // =========================================================================
  // 4. Gourmet & Artisanal
  // =========================================================================
  {
    id: 'garlic-oregano-bread',
    name: 'Garlic Oregano Bread',
    category: 'specialty',
    collection: 'Gourmet & Artisanal',
    weight: '250 g',
    eanCode: '8904474000202',
    uspClaims: ['No Added Colour', 'No Added Maida', 'No Palm Oil', 'No Preservative'],
    tagline: 'Gourmet & Artisanal · Savory Herb',
    badge: 'Gourmet & Artisanal',
    image: '/assets/aistudio/la_prod_img_3.jpg',
    gallery: [
      '/assets/aistudio/la_prod_img_3.jpg',
      '/assets/aistudio/la_prod_img_14.jpg',
      '/assets/aistudio/la_prod_img_11.jpg',
    ],
    description:
      'Fragrant garlic and oregano in a loaf with no added colour, no added maida, no palm oil and no preservatives. A table-ready favourite.',
    fermentationTime: '16 hrs Herb-Infused Ferment',
    flourType: 'Whole Wheat Flour with Roasted Garlic & Oregano',
    crustProfile: 'Golden herb-flecked crust with aromatic soft interior',
    zeptoUrl: 'https://www.zeptonow.com/search?q=La+Americana+Garlic+Oregano+Bread',
    blinkitUrl: 'https://blinkit.com/s/?q=La+Americana+Garlic+Oregano+Bread',
    bigbasketUrl: 'https://www.bigbasket.com/ps/?q=La+Americana+Garlic+Oregano+Bread',
    ingredients: [
      'Whole Wheat Flour',
      'Roasted Garlic Cloves & Paste',
      'Dried Mediterranean Oregano',
      'Natural Jaggery',
      'Cold-Pressed Sunflower Oil',
      'Yeast',
      'Sea Salt',
    ],
    storageInstructions:
      'Store in a cool, dry place. Toast with salted butter or olive oil for an instant gourmet garlic toast.',
    nutrition: {
      calories: '242 kcal',
      protein: '8.9g',
      carbs: '44.0g',
      fiber: '5.8g',
      fat: '2.6g',
    },
  },
  {
    id: 'garlic-footlong',
    name: 'Garlic Footlong',
    category: 'specialty',
    collection: 'Gourmet & Artisanal',
    weight: '200 g (1 pcs)',
    eanCode: '8904474000219',
    uspClaims: ['No Added Colour', 'No Added Maida', 'No Palm Oil', 'No Preservative'],
    tagline: 'Gourmet & Artisanal · Sub Loaf',
    badge: 'Gourmet & Artisanal',
    image: '/assets/aistudio/la_prod_img_12.jpg',
    gallery: [
      '/assets/aistudio/la_prod_img_12.jpg',
      '/assets/aistudio/la_prod_img_3.jpg',
      '/assets/aistudio/la_prod_img_14.jpg',
    ],
    description:
      'A footlong garlic bread with no added colour, no added maida, no palm oil and no preservatives. Made for sharing, or not.',
    fermentationTime: 'Slow Proofed Sub Baton',
    flourType: 'Whole Wheat & Unbleached Artisan Flour',
    crustProfile: 'Lightly crisp golden baton crust with pillowy interior',
    zeptoUrl: 'https://www.zeptonow.com/search?q=La+Americana+Garlic+Footlong',
    blinkitUrl: 'https://blinkit.com/s/?q=La+Americana+Garlic+Footlong',
    bigbasketUrl: 'https://www.bigbasket.com/ps/?q=La+Americana+Garlic+Footlong',
    ingredients: [
      'Whole Wheat Flour',
      'Roasted Garlic',
      'Mixed Italian Herbs',
      'Natural Jaggery',
      'Sunflower Oil',
      'Yeast',
      'Sea Salt',
    ],
    storageInstructions:
      'Store in a cool, dry place. Score diagonally, stuff with garlic herb butter and mozzarella, and bake for 6 minutes.',
    nutrition: {
      calories: '239 kcal',
      protein: '8.7g',
      carbs: '44.6g',
      fiber: '5.7g',
      fat: '2.5g',
    },
  },
  {
    id: 'focaccia-sourdough',
    name: 'Focaccia Sourdough',
    category: 'sourdough',
    collection: 'Gourmet & Artisanal',
    weight: '200 g (1 pcs)',
    eanCode: '8904474001742',
    uspClaims: ['Clean Label', 'No Added Colour', 'High Fibre', 'Slow Fermented'],
    tagline: 'Gourmet & Artisanal · Sourdough',
    badge: 'Gourmet & Artisanal',
    image: '/assets/aistudio/la_prod_img_11.jpg',
    gallery: [
      '/assets/aistudio/la_prod_img_11.jpg',
      '/assets/aistudio/la_prod_img_14.jpg',
      '/assets/aistudio/la_prod_img_3.jpg',
    ],
    description:
      'A slow-fermented sourdough focaccia with a clean label, high fibre and no added colour. A classic bake with a soft, airy bite.',
    fermentationTime: '24 hrs High-Hydration Sourdough Ferment',
    flourType: 'Artisan Stone-Milled Wheat & Sourdough Levain',
    crustProfile: 'Olive-oil dimpled golden crust with rosemary & sea salt',
    zeptoUrl: 'https://www.zeptonow.com/search?q=La+Americana+Focaccia+Sourdough',
    blinkitUrl: 'https://blinkit.com/s/?q=La+Americana+Focaccia+Sourdough',
    bigbasketUrl: 'https://www.bigbasket.com/ps/?q=La+Americana+Focaccia+Sourdough',
    ingredients: [
      'Stone-Milled Artisan Wheat',
      'Natural Sourdough Starter',
      'Extra Virgin Olive Oil',
      'Fresh Rosemary & Thyme',
      'Sundried Tomato & Olives',
      'Flaky Sea Salt',
    ],
    storageInstructions:
      'Warm in a preheated oven at 180°C for 4 minutes before slicing horizontally for paninis or serving with olive oil & balsamic.',
    nutrition: {
      calories: '258 kcal',
      protein: '8.4g',
      carbs: '42.8g',
      fiber: '4.9g',
      fat: '5.4g',
    },
  },
  {
    id: 'bagel-sd-ab',
    name: 'Bagel SD - AB',
    category: 'sourdough',
    collection: 'Gourmet & Artisanal',
    weight: '180 g (2 pcs)',
    eanCode: '8904474003173',
    uspClaims: ['Clean Label', 'Artisan Crafted', 'Real Butter', 'Zero Trans Fat'],
    tagline: 'Gourmet & Artisanal · Sourdough Bagels',
    badge: 'Gourmet & Artisanal',
    image: '/assets/aistudio/la_prod_img_3.jpg',
    gallery: [
      '/assets/aistudio/la_prod_img_3.jpg',
      '/assets/aistudio/la_prod_img_11.jpg',
      '/assets/aistudio/la_prod_img_12.jpg',
    ],
    description:
      'Slow-fermented sourdough bagels with a clean label, high fibre and no added colour. Ready for cream cheese and your favourite toppings.',
    fermentationTime: '24 hrs Cold-Retarded Sourdough Boil & Bake',
    flourType: 'High-Protein Artisan Wheat & Wild Sourdough Starter',
    crustProfile: 'Glossy kettle-boiled crust with classic New York chew',
    zeptoUrl: 'https://www.zeptonow.com/search?q=La+Americana+Sourdough+Bagel',
    blinkitUrl: 'https://blinkit.com/s/?q=La+Americana+Sourdough+Bagel',
    bigbasketUrl: 'https://www.bigbasket.com/ps/?q=La+Americana+Sourdough+Bagel',
    ingredients: [
      'Artisan Wheat Flour',
      'Wild Sourdough Culture',
      'Pure Creamery Butter',
      'Natural Jaggery Malt',
      'Sesame & Poppy Seeds',
      'Sea Salt',
    ],
    storageInstructions:
      'Slice in half horizontally and toast for 2 minutes until crisp on the edges and chewy in the center.',
    nutrition: {
      calories: '248 kcal',
      protein: '9.8g',
      carbs: '46.2g',
      fiber: '4.6g',
      fat: '2.5g',
    },
  },
  {
    id: 'country-loaf-sd-ab',
    name: 'Country Loaf SD - AB',
    category: 'sourdough',
    collection: 'Gourmet & Artisanal',
    weight: '400 g',
    eanCode: '8904474003234',
    uspClaims: ['Clean Label', 'No Added Colour', 'High Fibre', 'Slow Fermented'],
    tagline: 'Gourmet & Artisanal · Country Sourdough',
    badge: 'Gourmet & Artisanal',
    image: '/assets/aistudio/la_prod_img_11.jpg',
    gallery: [
      '/assets/aistudio/la_prod_img_11.jpg',
      '/assets/aistudio/la_prod_img_12.jpg',
      '/assets/aistudio/la_prod_img_3.jpg',
    ],
    description:
      'A rustic, slow-fermented country loaf with a clean label, high fibre and no added colour. The artisan staple, done properly.',
    fermentationTime: '24 hrs Slow Wild Fermentation',
    flourType: 'Stone-Milled Heritage Wheat & Whole Rye Levain',
    crustProfile: 'Deep blistered caramelised hearth crust with open ear',
    zeptoUrl: 'https://www.zeptonow.com/search?q=La+Americana+Country+Loaf+Sourdough',
    blinkitUrl: 'https://blinkit.com/s/?q=La+Americana+Country+Loaf+Sourdough',
    bigbasketUrl: 'https://www.bigbasket.com/ps/?q=La+Americana+Country+Loaf+Sourdough',
    ingredients: [
      'Unbleached Heritage Wheat Flour',
      'Whole Grain Rye Sourdough Starter',
      'Filtered Spring Water',
      'Pink Himalayan Salt',
    ],
    storageInstructions:
      'Store cut-side down on a wooden chopping board. Sprinkle crust with water and bake at 180°C for 6 minutes to revive oven-fresh crackle.',
    nutrition: {
      calories: '230 kcal',
      protein: '8.8g',
      carbs: '45.4g',
      fiber: '4.8g',
      fat: '1.1g',
    },
  },
  {
    id: 'cheese-jalapeno-sd',
    name: 'Cheese & Jalapeno SD',
    category: 'sourdough',
    collection: 'Gourmet & Artisanal',
    weight: '400 g',
    eanCode: '8904474003241',
    uspClaims: ['Clean Label', 'No Added Colour', 'High Fibre', 'Slow Fermented'],
    tagline: 'Gourmet & Artisanal · Spiced Sourdough',
    badge: 'Gourmet & Artisanal',
    image: '/assets/aistudio/la_prod_img_3.jpg',
    gallery: [
      '/assets/aistudio/la_prod_img_3.jpg',
      '/assets/aistudio/la_prod_img_11.jpg',
      '/assets/aistudio/la_prod_img_14.jpg',
    ],
    description:
      'A bold, slow-fermented sourdough with cheese and jalapeño, a clean label, high fibre and no added colour.',
    fermentationTime: '24 hrs Wild Sourdough Fermentation',
    flourType: 'Artisan Stone-Milled Wheat & Wild Starter',
    crustProfile: 'Blistered cheddar-laced crust with green jalapeño pockets',
    zeptoUrl: 'https://www.zeptonow.com/search?q=La+Americana+Cheese+Jalapeno+Sourdough',
    blinkitUrl: 'https://blinkit.com/s/?q=La+Americana+Cheese+Jalapeno+Sourdough',
    bigbasketUrl: 'https://www.bigbasket.com/ps/?q=La+Americana+Cheese+Jalapeno+Sourdough',
    ingredients: [
      'Stone-Milled Wheat Flour',
      'Aged Cheddar Cheese Cubes',
      'Sliced Green Jalapeño Peppers',
      'Wild Sourdough Levain',
      'Purified Water',
      'Sea Salt',
    ],
    storageInstructions:
      'Store in a cool, dry place and refrigerate in warm weather. Toast slices in a skillet or air fryer until the cheddar pockets melt.',
    nutrition: {
      calories: '265 kcal',
      protein: '10.9g',
      carbs: '41.0g',
      fiber: '4.4g',
      fat: '6.2g',
    },
  },

  // =========================================================================
  // 5. Indulgence & Premium Bakery
  // =========================================================================
  {
    id: 'brioche-milk-bread',
    name: 'Brioche Milk Bread',
    category: 'specialty',
    collection: 'Indulgence & Premium Bakery',
    weight: '350 g',
    eanCode: '8904474003142',
    uspClaims: ['No Added Colour', 'High Fibre', 'Low Sugar', 'High Protein'],
    tagline: 'Indulgence & Premium Bakery',
    badge: 'Premium Bakery',
    image: '/assets/aistudio/la_prod_img_14.jpg',
    gallery: [
      '/assets/aistudio/la_prod_img_14.jpg',
      '/assets/aistudio/la_prod_img_3.jpg',
      '/assets/aistudio/la_prod_img_12.jpg',
    ],
    description:
      'A soft, rich milk bread with low sugar and no added colour. Gentle indulgence for breakfast tables and French toast.',
    fermentationTime: '18 hrs Cold Butter Sponge Ferment',
    flourType: 'Enriched Artisan Wheat, Whole Milk & Real Butter',
    crustProfile: 'Glossy golden-brown crust with feathery custard-soft crumb',
    zeptoUrl: 'https://www.zeptonow.com/search?q=La+Americana+Brioche+Milk+Bread',
    blinkitUrl: 'https://blinkit.com/s/?q=La+Americana+Brioche+Milk+Bread',
    bigbasketUrl: 'https://www.bigbasket.com/ps/?q=La+Americana+Brioche+Milk+Bread',
    ingredients: [
      'Unbleached Artisan Wheat Flour',
      'Fresh Whole Dairy Milk',
      'Pure Creamery Butter',
      'Natural Jaggery & Cane Sugar',
      'Milk Solids',
      'Active Yeast',
      'Sea Salt',
    ],
    storageInstructions:
      'Store in a cool, dry place sealed tightly. Makes extraordinary Cinnamon French Toast and gourmet grilled cheese.',
    nutrition: {
      calories: '278 kcal',
      protein: '9.4g',
      carbs: '43.5g',
      fiber: '4.5g',
      fat: '7.2g',
    },
  },
  {
    id: 'brioche-burger-bun',
    name: 'Brioche Burger Bun',
    category: 'specialty',
    collection: 'Indulgence & Premium Bakery',
    weight: '300 g (4 pcs)',
    eanCode: '8904474003166',
    uspClaims: ['No Added Colour', 'No Added Maida', 'No Palm Oil', 'No Preservative'],
    tagline: 'Indulgence & Premium Bakery',
    badge: 'Premium Bakery',
    image: '/assets/aistudio/la_prod_img_14.jpg',
    gallery: [
      '/assets/aistudio/la_prod_img_14.jpg',
      '/assets/aistudio/la_prod_img_3.jpg',
      '/assets/aistudio/la_prod_img_11.jpg',
    ],
    description:
      'A premium brioche bun with no added colour, no added maida, no palm oil and no preservatives. Takes any burger up a level.',
    fermentationTime: 'Slow Enriched Dough Proof',
    flourType: 'Wholegrain & Enriched Brioche Flour Blend',
    crustProfile: 'Shiny golden dome with buttery melt-in-mouth crumb',
    zeptoUrl: 'https://www.zeptonow.com/search?q=La+Americana+Brioche+Burger+Bun',
    blinkitUrl: 'https://blinkit.com/s/?q=La+Americana+Brioche+Burger+Bun',
    bigbasketUrl: 'https://www.bigbasket.com/ps/?q=La+Americana+Brioche+Burger+Bun',
    ingredients: [
      'Wholegrain Artisan Flour',
      'Fresh Dairy Milk',
      'Real Creamery Butter',
      'Natural Jaggery',
      'Yeast',
      'Sea Salt',
    ],
    storageInstructions:
      'Store in a cool, dry place. Toast cut-side down on a hot pan for 30 seconds until caramelized and golden.',
    nutrition: {
      calories: '272 kcal',
      protein: '9.1g',
      carbs: '44.0g',
      fiber: '4.6g',
      fat: '6.8g',
    },
  },
  {
    id: 'pull-apart-cheese-sundried-tomato',
    name: 'Pull Apart - Cheese & Sundried Tomato',
    category: 'specialty',
    collection: 'Indulgence & Premium Bakery',
    weight: '100 g (1 pcs)',
    eanCode: '8904474003197',
    uspClaims: ['Clean Label', 'Artisan Crafted', 'Real Butter', 'Zero Trans Fat'],
    tagline: 'Indulgence & Premium Bakery',
    badge: 'Premium Bakery',
    image: '/assets/aistudio/la_prod_img_3.jpg',
    gallery: [
      '/assets/aistudio/la_prod_img_3.jpg',
      '/assets/aistudio/la_prod_img_14.jpg',
      '/assets/aistudio/la_prod_img_11.jpg',
    ],
    description:
      'A slow-fermented, tear-and-share bake with cheese and sundried tomato, a clean label and no added colour.',
    fermentationTime: 'Slow Proofed Laminated Pull-Apart',
    flourType: 'Artisan Wheat Flour, Real Butter & Cheese Filling',
    crustProfile: 'Golden pull-apart ridges filled with molten cheese & herbs',
    zeptoUrl: 'https://www.zeptonow.com/search?q=La+Americana+Pull+Apart+Cheese',
    blinkitUrl: 'https://blinkit.com/s/?q=La+Americana+Pull+Apart+Cheese',
    bigbasketUrl: 'https://www.bigbasket.com/ps/?q=La+Americana+Pull+Apart+Cheese',
    ingredients: [
      'Artisan Wheat Flour',
      'Mozzarella & Cheddar Cheese',
      'Tangy Sundried Tomatoes',
      'Pure Creamery Butter',
      'Garlic & Italian Herbs',
      'Sea Salt',
    ],
    storageInstructions:
      'Warm in an oven or air fryer at 170°C for 3–4 minutes until the cheese between the layers is gooey and warm.',
    nutrition: {
      calories: '286 kcal',
      protein: '10.4g',
      carbs: '39.5g',
      fiber: '3.9g',
      fat: '9.2g',
    },
  },
  {
    id: 'croissant-butter',
    name: 'Croissant - Butter',
    category: 'specialty',
    collection: 'Indulgence & Premium Bakery',
    weight: '140 g (2 pcs)',
    eanCode: '8904474003203',
    uspClaims: ['Clean Label', 'Artisan Crafted', 'Real Butter', 'Zero Trans Fat'],
    tagline: 'Indulgence & Premium Bakery',
    badge: 'Premium Bakery',
    image: '/assets/aistudio/la_prod_img_14.jpg',
    gallery: [
      '/assets/aistudio/la_prod_img_14.jpg',
      '/assets/aistudio/la_prod_img_3.jpg',
      '/assets/aistudio/la_prod_img_12.jpg',
    ],
    description:
      'A classic butter croissant with a clean label and no added colour. Flaky, golden and made for coffee time.',
    fermentationTime: '36 hrs Cold Lamination & Proof',
    flourType: 'French Patisserie Wheat & Pure Cultured Butter',
    crustProfile: 'Shatteringly crisp flaky golden layers with honeycomb crumb',
    zeptoUrl: 'https://www.zeptonow.com/search?q=La+Americana+Butter+Croissant',
    blinkitUrl: 'https://blinkit.com/s/?q=La+Americana+Butter+Croissant',
    bigbasketUrl: 'https://www.bigbasket.com/ps/?q=La+Americana+Butter+Croissant',
    ingredients: [
      'Unbleached Patisserie Wheat Flour',
      'Pure Cultured Creamery Butter (28%)',
      'Whole Dairy Milk',
      'Natural Cane Sugar & Jaggery',
      'Active Yeast',
      'Sea Salt',
    ],
    storageInstructions:
      'Warm in a 175°C oven or air fryer for 3 minutes before serving to crisp up the laminated butter layers.',
    nutrition: {
      calories: '340 kcal',
      protein: '7.8g',
      carbs: '41.2g',
      fiber: '3.1g',
      fat: '16.4g',
    },
  },
  {
    id: 'croissant-pain-au-chocolate',
    name: 'Croissant - Pain AU Chocolate',
    category: 'specialty',
    collection: 'Indulgence & Premium Bakery',
    weight: '140 g (2 pcs)',
    eanCode: '8904474003210',
    uspClaims: ['Clean Label', 'Artisan Crafted', 'Real Butter', 'Zero Trans Fat'],
    tagline: 'Indulgence & Premium Bakery',
    badge: 'Premium Bakery',
    image: '/assets/aistudio/la_prod_img_14.jpg',
    gallery: [
      '/assets/aistudio/la_prod_img_14.jpg',
      '/assets/aistudio/la_prod_img_13.jpg',
      '/assets/aistudio/la_prod_img_3.jpg',
    ],
    description:
      'A flaky, chocolate-filled pastry with a clean label and no added colour. An everyday treat with a premium finish.',
    fermentationTime: '36 hrs Cold Butter Lamination',
    flourType: 'French Patisserie Flour, Pure Butter & Dark Chocolate',
    crustProfile: 'Crisp caramelized pastry shells with molten dark chocolate core',
    zeptoUrl: 'https://www.zeptonow.com/search?q=La+Americana+Pain+Au+Chocolat',
    blinkitUrl: 'https://blinkit.com/s/?q=La+Americana+Pain+Au+Chocolat',
    bigbasketUrl: 'https://www.bigbasket.com/ps/?q=La+Americana+Pain+Au+Chocolat',
    ingredients: [
      'Unbleached Patisserie Flour',
      'Pure Creamery Butter',
      'Dark Couverture Chocolate Batons',
      'Fresh Milk',
      'Natural Sugar',
      'Yeast',
      'Sea Salt',
    ],
    storageInstructions:
      'Warm in an oven at 170°C for 3 minutes so the pastry flakes and the dark chocolate batons soften.',
    nutrition: {
      calories: '365 kcal',
      protein: '8.1g',
      carbs: '44.5g',
      fiber: '3.8g',
      fat: '17.8g',
    },
  },
];

export function getQuickCommerceUrl(
  platform: 'zepto' | 'blinkit' | 'bigbasket',
  product?: BreadProduct
): string {
  if (product) {
    if (platform === 'zepto') return product.zeptoUrl;
    if (platform === 'blinkit') return product.blinkitUrl;
    return product.bigbasketUrl;
  }
  if (platform === 'zepto') return ZEPTO_STORE_URL;
  if (platform === 'blinkit') return BLINKIT_STORE_URL;
  return BIGBASKET_STORE_URL;
}
