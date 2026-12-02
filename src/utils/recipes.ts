export interface RecipeIngredient {
  text: string;
  amount?: number;
  unit?: string;
  item: string;
}

export interface SourdoughRecipe {
  id: string;
  title: string;
  subtitle: string;
  category: 'quick' | 'dinner' | 'topping' | 'bake';
  style: 'toast' | 'sandwich' | 'melt' | 'sweet' | 'bake' | 'topping';
  dietary: string; // e.g. "100% Vegetarian"
  loafId?: string; // e.g. "classic-sourdough", "whole-wheat-brown"
  loafName?: string; // e.g. "Classic Sourdough Hearth Loaf"
  image: string;
  mealType: string[]; // e.g. ['Lunch', 'Salad', 'Light Meal']
  tags: string[]; // e.g. ['tomatoes', 'basil', 'olive oil']
  breadAge: string; // e.g. "Freshly sliced or toasted"
  prepTime: string;
  cookTime: string;
  totalTime: string;
  baseServings: number;
  difficulty: 'Easy' | 'Intermediate';
  description: string;
  ingredients: string[];
  instructions: string[];
  bakerTip: string;
  pairingNote?: string;
}

export type RecipeSortBy =
  | 'default'
  | 'style-asc'
  | 'style-desc'
  | 'bread-asc'
  | 'bread-desc'
  | 'ingredients-fewest'
  | 'ingredients-most'
  | 'ingredients-az';

export const STYLE_LABELS: Record<SourdoughRecipe['style'], string> = {
  toast: 'Gourmet Toasts',
  sandwich: 'Loaded Sandwiches',
  melt: 'Warm Melts & Rarebits',
  sweet: 'Sweet Treats',
  topping: 'Crumbs & Croutons',
  bake: 'Hearth Bakes',
};

export const POPULAR_INGREDIENT_TAGS = [
  'Avocado',
  'Mozzarella',
  'Hummus',
  'Ricotta',
  'Gruyère',
  'Garlic',
  'Mushrooms',
  'Cheddar',
  'Figs & Honey',
  'Tomatoes',
  'Basil',
  'Berries',
];

export const GOURMET_BREAD_FILTER_OPTIONS = [
  { id: 'all', label: 'All Gourmet Breads' },
  { id: 'classic-sourdough', label: 'Classic Sourdough Hearth Loaf' },
  { id: 'whole-wheat-brown', label: '100% Whole Wheat Brown' },
  { id: 'seeded-multigrain', label: 'Roasted Seeded Multigrain' },
  { id: 'rustic-ciabatta', label: 'Artisan Rustic Ciabatta' },
  { id: 'french-baguette', label: 'French Country Baguette' },
  { id: 'dark-rye', label: 'Dark Bavarian Rye' },
  { id: 'ancient-spelt', label: 'Ancient Grain Spelt Loaf' },
  { id: 'walnut-cranberry', label: 'Walnut & Cranberry Sourdough' },
];

export const MEAL_STYLE_OPTIONS = [
  { id: 'all', label: 'All Styles' },
  { id: 'toast', label: 'Gourmet Toasts' },
  { id: 'sandwich', label: 'Loaded Sandwiches' },
  { id: 'melt', label: 'Warm Melts & Rarebits' },
  { id: 'sweet', label: 'Sweet Treats' },
  { id: 'topping', label: 'Crumbs & Croutons' },
];

export const SOURDOUGH_RECIPES: SourdoughRecipe[] = [
  // 1. The Green Goddess Toast (Hovis Inspired -> Classic Sourdough)
  {
    id: 'green-goddess-toast',
    title: 'The Green Goddess Sourdough Toast',
    subtitle: 'Creamy Avocado, Cucumber Ribbons & Buffalo Mozzarella Pearls',
    category: 'quick',
    style: 'toast',
    dietary: '100% Vegetarian',
    loafId: 'classic-sourdough',
    loafName: 'Classic Sourdough Hearth Loaf',
    image: '/images/recipes/green-goddess-toast.jpg',
    mealType: ['Breakfast', 'Brunch', 'Light Lunch', 'Gourmet Toast'],
    tags: ['avocado', 'mozzarella', 'cucumber', 'dill', 'chives', 'sourdough', 'olive oil', 'fresh', 'hovis'],
    breadAge: 'Best toasted from fresh or day-old sourdough',
    prepTime: '10 mins',
    cookTime: '3 mins',
    totalTime: '13 mins',
    baseServings: 2,
    difficulty: 'Easy',
    description:
      'Inspired by the iconic British Green Goddess sandwich: a thick golden-toasted slice of wild sourdough piled with creamy crushed avocado, cool shaved cucumber ribbons, soft fresh mozzarella pearls, and fragrant dill. Finished with a drizzle of cold-pressed olive oil and flaky Maldon sea salt.',
    ingredients: [
      '2 thick (1-inch) slices of Classic Sourdough Hearth Loaf',
      '1 large ripe Hass avocado, pitted and peeled',
      '1/2 cup mini fresh buffalo mozzarella pearls (or torn bocconcini)',
      '1/2 English cucumber, shaved into thin ribbons with a vegetable peeler',
      '2 tbsp Greek yogurt (or lemon labneh)',
      '1 tbsp fresh dill fronds and finely snipped chives',
      '1 tbsp cold-pressed extra virgin olive oil',
      '1/2 lemon, freshly juiced',
      '1/2 tsp flaky sea salt and freshly cracked black pepper'
    ],
    instructions: [
      'Toast sourdough slices in a toaster or on a dry skillet until deeply golden and audibly crackly.',
      'In a small bowl, roughly mash the avocado with lemon juice, a pinch of sea salt, and a splash of olive oil, keeping it slightly chunky for texture.',
      'Spread a thin layer of Greek yogurt across the warm bread, then generously layer the smashed avocado overtop.',
      'Twirl the cucumber ribbons into loose rosettes and nestle them across the avocado alongside the mozzarella pearls.',
      'Shower with fresh dill fronds, snipped chives, cracked black pepper, a swirl of extra virgin olive oil, and flaky sea salt. Serve immediately.'
    ],
    bakerTip:
      'Wild sourdough starter has natural lactic acid that balances the rich fattiness of avocado and fresh mozzarella without requiring heavy dressings.',
    pairingNote: 'Pair with iced lemon-mint water, hot filter coffee, or a chilled green tea.'
  },

  // 2. Loaded Rainbow Hummus Sandwich (Hovis Inspired -> 100% Whole Wheat Brown)
  {
    id: 'loaded-hummus-veggie-sandwich',
    title: 'Loaded Rainbow Hummus & Crisp Garden Sandwich',
    subtitle: 'Golden Garlic Hummus, Shaved Vegetables & Pickled Red Onions',
    category: 'quick',
    style: 'sandwich',
    dietary: '100% Vegetarian',
    loafId: 'whole-wheat-brown',
    loafName: '100% Whole Wheat Brown',
    image: '/images/recipes/veggie-hummus-sandwich.jpg',
    mealType: ['Lunch', 'Picnic', 'Clean Eating', 'Loaded Sandwich'],
    tags: ['hummus', 'whole wheat', 'tomatoes', 'carrots', 'cucumbers', 'spinach', 'pickled onion', 'vegan', 'healthy'],
    breadAge: 'Freshly sliced stone-ground whole wheat',
    prepTime: '12 mins',
    cookTime: '0 mins',
    totalTime: '12 mins',
    baseServings: 2,
    difficulty: 'Easy',
    description:
      'The quintessential British wholemeal lunch made extraordinary. Thick stone-milled whole wheat bread stacked high with creamy roasted garlic hummus, sweet heirloom tomato slices, crisp cucumber, shredded carrots, baby spinach, and tangy quick-pickled purple onions.',
    ingredients: [
      '4 slices of 100% Whole Wheat Brown Bread (Zero Maida)',
      '1/2 cup smooth roasted garlic hummus',
      '2 ripe medium tomatoes, sliced 1/4-inch thick',
      '1/2 English cucumber, thinly sliced',
      '1 medium carrot, grated or cut into fine julienne',
      '1 cup fresh baby spinach leaves, washed and dried',
      '1/4 cup quick-pickled red onions (or thinly sliced shallots)',
      '1 tbsp toasted sunflower or pumpkin seeds',
      'Flaky sea salt and freshly ground black pepper to taste'
    ],
    instructions: [
      'Lay out the 4 slices of whole wheat bread on a clean wooden board.',
      'Generously slather 2 tablespoons of smooth garlic hummus across both sides of each sandwich.',
      'On the bottom slice, arrange baby spinach leaves to form a crisp barrier. Follow with tomato slices, seasoning them with a pinch of flaky salt and cracked pepper.',
      'Layer cucumber slices, shredded carrots, and a scattering of pickled red onions. Sprinkle toasted sunflower seeds over the top for nutty crunch.',
      'Close each sandwich with the top slice of bread. Press down gently with flat of your hand and slice diagonally with a sharp serrated knife.'
    ],
    bakerTip:
      'Because our Whole Wheat Brown loaf contains zero refined maida and zero added sugar, it retains the natural roasted germ flavor that complements earthy hummus perfectly.',
    pairingNote: 'Pack for school or work lunches with crisp vegetable chips and a cold sparkling apple cider.'
  },

  // 3. Whipped Lemon Ricotta & Radish Toast (Hovis Inspired -> Roasted Seeded Multigrain)
  {
    id: 'radish-ricotta-seeded-toast',
    title: 'Whipped Lemon Ricotta & Peppery Radish Toast',
    subtitle: 'Creamy Ricotta, Wafer-Thin Radishes & Sweet Cherry Tomatoes',
    category: 'quick',
    style: 'toast',
    dietary: '100% Vegetarian',
    loafId: 'seeded-multigrain',
    loafName: 'Roasted Seeded Multigrain',
    image: '/images/recipes/radish-ricotta-toast.jpg',
    mealType: ['Breakfast', 'Brunch', 'Appetizer', 'Gourmet Toast'],
    tags: ['ricotta', 'radish', 'multigrain', 'seeds', 'lemon', 'cherry tomatoes', 'microgreens', 'light'],
    breadAge: 'Toasted seeded multigrain slice',
    prepTime: '8 mins',
    cookTime: '2 mins',
    totalTime: '10 mins',
    baseServings: 2,
    difficulty: 'Easy',
    description:
      'A refined British breakfast toast combining velvety whipped whole-milk ricotta infused with lemon zest, paper-thin crisp pink radishes, sweet halved cherry tomatoes, and garden microgreens atop toasted seeded multigrain bread.',
    ingredients: [
      '2 thick slices of Roasted Seeded Multigrain Loaf',
      '3/4 cup whole-milk ricotta cheese',
      '4 crisp pink breakfast radishes, sliced paper-thin on a mandoline',
      '6 sweet cherry tomatoes, halved',
      '1/2 cup fresh pea shoots or mixed microgreens',
      '1 organic lemon, finely zested',
      '1 tbsp cold-pressed extra virgin olive oil',
      'Flaky Maldon sea salt and coarse cracked black pepper'
    ],
    instructions: [
      'In a small bowl, whip ricotta with lemon zest, 1 teaspoon olive oil, and a pinch of salt using a fork or small whisk until light, smooth, and spreadable.',
      'Toast the seeded multigrain bread until the roasted flax, sesame, and sunflower crust becomes fragrant and crunchy.',
      'Spoon a generous, billowing cloud of whipped ricotta over each warm toast slice.',
      'Artfully arrange the shaved radishes and cherry tomato halves across the ricotta, pressing them gently into the cream.',
      'Scatter fresh pea shoots, drizzle with remaining olive oil, and finish with coarse black pepper and crunchy sea salt crystals.'
    ],
    bakerTip:
      'The toasted sesame and pumpkin seeds in our multigrain crust provide the ideal nutty textural foil to creamy whipped ricotta and peppery raw radishes.',
    pairingNote: 'Serve alongside fresh orange juice, Earl Grey tea, or a crisp breakfast espresso.'
  },

  // 4. British Sourdough Welsh Rarebit (Hovis Inspired -> Classic Sourdough)
  {
    id: 'sourdough-welsh-rarebit',
    title: 'Artisan Sourdough Welsh Rarebit',
    subtitle: 'Bubbling Sharp Cheddar, English Mustard & Fresh Chives',
    category: 'dinner',
    style: 'melt',
    dietary: '100% Vegetarian',
    loafId: 'classic-sourdough',
    loafName: 'Classic Sourdough Hearth Loaf',
    image: '/images/recipes/welsh-rarebit-toast.jpg',
    mealType: ['Lunch', 'Dinner', 'Comfort Food', 'Warm Melt'],
    tags: ['cheddar', 'rarebit', 'mustard', 'sourdough', 'chives', 'broiled', 'british', 'classic', 'cheese'],
    breadAge: 'Sturdy day-old or thick-sliced sourdough',
    prepTime: '8 mins',
    cookTime: '8 mins',
    totalTime: '16 mins',
    baseServings: 2,
    difficulty: 'Easy',
    description:
      'The crown jewel of British hearth cookery: thick sourdough batard slices topped with a rich, molten cheese sauce made with aged sharp cheddar, whole grain mustard, butter, and cream, broiled until blistered, bubbling, and deeply golden.',
    ingredients: [
      '2 thick slices of Classic Sourdough Hearth Loaf',
      '1.5 cups mature sharp English cheddar, freshly grated',
      '1.5 tbsp unsalted butter',
      '1 tbsp all-purpose flour',
      '3 tbsp whole milk or dark ale (non-alcoholic cider works wonderfully)',
      '1 tsp Dijon or whole grain English mustard',
      '1/2 tsp vegetarian Worcestershire-style sauce (or dash of soy sauce + apple cider vinegar)',
      'Pinch of smoked paprika or cayenne pepper',
      '2 tbsp fresh chives, finely snipped',
      'Small side salad of peppery watercress and cherry tomatoes'
    ],
    instructions: [
      'Preheat your oven broiler to high. Toast sourdough slices lightly on a baking sheet for 2 minutes on each side so they are firm.',
      'In a small saucepan over medium-low heat, melt butter and whisk in flour for 1 minute to cook out the raw starch.',
      'Gradually pour in milk or ale while whisking until smooth and thickened into a velvety roux.',
      'Stir in the grated cheddar, mustard, Worcestershire sauce, and paprika. Stir constantly until cheese is completely melted into a thick, glossy paste. Remove from heat.',
      'Spoon the warm cheese mixture generously over the toasted sourdough, spreading all the way to the crust edges to prevent scorching.',
      'Broil 3 to 4 minutes until the cheddar is violently bubbling and flecked with deep golden toasted spots.',
      'Scatter with fresh chives and serve immediately alongside peppery watercress.'
    ],
    bakerTip:
      'Spreading the cheese sauce all the way to the edge of the bread protects the crust from burning under the intense broiler heat.',
    pairingNote: 'Pair with hot British black tea, a cold ginger beer, or a side of pickled gherkins.'
  },

  // 5. Alpine Gruyère & Caramelized Onion Melt (Dark Bavarian Rye)
  {
    id: 'rye-gruyere-onion-melt',
    title: 'Alpine Gruyère & Caramelized Onion Rye Melt',
    subtitle: 'Cast-Iron Grilled Bavarian Rye with Molten Cheese & Portobello',
    category: 'dinner',
    style: 'melt',
    dietary: '100% Vegetarian',
    loafId: 'dark-rye',
    loafName: 'Dark Bavarian Rye',
    image: '/images/recipes/rye-gruyere-melt.jpg',
    mealType: ['Dinner', 'Comfort Food', 'Warm Melt', 'Grilled Sandwich'],
    tags: ['gruyere', 'rye', 'caramelized onion', 'portobello', 'mushrooms', 'thyme', 'cast-iron', 'melt'],
    breadAge: 'Dense slices of dark rye bread',
    prepTime: '15 mins',
    cookTime: '20 mins',
    totalTime: '35 mins',
    baseServings: 2,
    difficulty: 'Intermediate',
    description:
      'A deeply savory comfort food sandwich combining dark Bavarian caraway rye bread with sweet, mahogany caramelized onions, sautéed portobello mushrooms, and molten Gruyère cheese, crisped in a cast-iron skillet with brown butter edges.',
    ingredients: [
      '4 slices of Dark Bavarian Rye Loaf',
      '2 large yellow onions, peeled and thinly sliced',
      '1 cup sliced baby bella or portobello mushrooms',
      '1.5 cups shredded Swiss Gruyère or aged fontina cheese',
      '2 tbsp unsalted butter (for cooking onions and grilling sandwich)',
      '1 tbsp extra virgin olive oil',
      '1 tsp fresh thyme leaves',
      '1 tsp balsamic glaze or aged vinegar',
      'Sea salt and freshly cracked black pepper'
    ],
    instructions: [
      'In a skillet, melt 1 tablespoon butter with olive oil over medium-low heat. Add sliced onions and a pinch of salt. Cook low and slow for 20 minutes until dark golden and sweet. Stir in balsamic glaze and fresh thyme.',
      'In a separate pan, sauté mushrooms over high heat for 4 minutes until browned and tender.',
      'Assemble sandwiches: lay rye slices flat. Top each with a layer of shredded Gruyère, sweet caramelized onions, sautéed mushrooms, and another blanket of cheese.',
      'Top with remaining rye slices. Spread softened butter on the outside of each sandwich.',
      'Heat a heavy cast-iron skillet over medium heat. Grill sandwiches for 4–5 minutes per side, pressing down with a spatula or heavy pan lid, until cheese is fully melted and rye crust is deeply toasted and crackly.',
      'Cut diagonally and serve piping hot with crispy cheese skirt bits.'
    ],
    bakerTip:
      'Dark Bavarian Rye has a deep malt and roasted caraway aroma that cuts through rich melted cheese and sweet onions effortlessly.',
    pairingNote: 'Serve alongside warm creamy tomato soup or dill pickles.'
  },

  // 6. Cinnamon Spelt French Toast (Ancient Grain Spelt)
  {
    id: 'spelt-french-toast-berries',
    title: 'Cinnamon Spelt French Toast with Wild Berries',
    subtitle: 'Golden Pan-Crisped Ancient Grain Bread with Whipped Mascarpone',
    category: 'bake',
    style: 'sweet',
    dietary: '100% Vegetarian',
    loafId: 'ancient-spelt',
    loafName: 'Ancient Grain Spelt Loaf',
    image: '/images/recipes/french-toast-berries.jpg',
    mealType: ['Breakfast', 'Weekend Brunch', 'Sweet Treat'],
    tags: ['french toast', 'spelt', 'berries', 'cinnamon', 'maple syrup', 'mascarpone', 'brunch', 'sweet', 'hovis'],
    breadAge: 'Day-old sliced Spelt or Brioche loaf',
    prepTime: '10 mins',
    cookTime: '8 mins',
    totalTime: '18 mins',
    baseServings: 2,
    difficulty: 'Easy',
    description:
      'A cozy weekend breakfast favorite inspired by classic British eggy bread: thick slices of nutty ancient spelt bread dipped in rich cinnamon vanilla custard, pan-fried in foaming country butter, and topped with fresh raspberries, blueberries, whipped mascarpone, and amber maple syrup.',
    ingredients: [
      '4 thick slices of Ancient Grain Spelt Loaf (or Classic Sourdough)',
      '3 large farm-fresh eggs',
      '1/2 cup whole milk or almond milk',
      '1 tsp pure vanilla extract',
      '1/2 tsp ground Ceylon cinnamon',
      '1 tbsp brown sugar or maple syrup',
      '2 tbsp butter for frying',
      '1 cup fresh raspberries and blueberries',
      '1/3 cup whipped mascarpone cream or thick Greek yogurt',
      'Pure maple syrup and powdered sugar for dusting'
    ],
    instructions: [
      'In a wide, shallow dish, whisk together eggs, milk, vanilla extract, cinnamon, and brown sugar until completely blended and frothy.',
      'Melt 1 tablespoon of butter in a wide non-stick skillet or cast-iron griddle over medium heat.',
      'Dip each slice of spelt bread into the egg mixture for 20 seconds on each side, letting the dense ancient grain crumb soak up the custard without falling apart.',
      'Place soaked bread into foaming hot butter. Cook 3 to 4 minutes on the first side until deep golden brown, then flip and cook 3 minutes more on the second side.',
      'Stack two slices on each warm plate. Top with a generous dollop of whipped mascarpone, scatter fresh berries, dust with powdered sugar, and drizzle with warm maple syrup.'
    ],
    bakerTip:
      'Ancient spelt flour contains a fragile water-soluble gluten structure that absorbs custard remarkably well, yielding a custard-soft center with crisp buttery edges.',
    pairingNote: 'Pair with hot espresso, cappuccino, or freshly squeezed orange juice.'
  },

  // 7. Charred Eggplant & Basil Ciabatta (Artisan Rustic Ciabatta)
  {
    id: 'ciabatta-grilled-veggie-pesto',
    title: 'Charred Mediterranean Eggplant & Basil Ciabatta',
    subtitle: 'Crusty Honeycomb Ciabatta with Grilled Zucchini, Sweet Peppers & Pesto',
    category: 'quick',
    style: 'sandwich',
    dietary: '100% Vegetarian',
    loafId: 'rustic-ciabatta',
    loafName: 'Artisan Rustic Ciabatta',
    image: '/images/recipes/ciabatta-grilled-veggie.jpg',
    mealType: ['Lunch', 'Dinner', 'Picnic', 'Italian Sandwich'],
    tags: ['ciabatta', 'eggplant', 'zucchini', 'pesto', 'roasted peppers', 'basil', 'italian', 'grilled'],
    breadAge: 'Fresh or lightly toasted ciabatta slipper',
    prepTime: '15 mins',
    cookTime: '10 mins',
    totalTime: '25 mins',
    baseServings: 2,
    difficulty: 'Easy',
    description:
      'A bakery favorite featuring our high-hydration Italian ciabatta. Its open honeycomb crumb traps fresh basil pine nut pesto, charred zucchini ribbons, smoky roasted red bell peppers, and tender grilled eggplant slices.',
    ingredients: [
      '1 loaf of Artisan Rustic Ciabatta, split horizontally and halved',
      '1 small eggplant (aubergine), sliced into 1/4-inch rounds',
      '1 medium zucchini, sliced lengthwise into ribbons',
      '1 roasted red bell pepper (from jar or fresh charred), sliced',
      '3 tbsp fresh basil pine nut pesto (vegetarian without animal rennet)',
      '1/2 cup fresh arugula (rocket) or baby basil leaves',
      '2 tbsp extra virgin olive oil',
      '1 tsp balsamic vinegar',
      'Sea salt and cracked black pepper'
    ],
    instructions: [
      'Heat a grill pan or cast-iron skillet over high heat. Brush sliced eggplant and zucchini with olive oil, sea salt, and pepper.',
      'Grill vegetable slices for 3–4 minutes per side until charred grill marks appear and vegetables turn tender.',
      'Toast the ciabatta halves cut-side down on the grill pan for 1 minute until warm and lightly charred.',
      'Spread basil pesto generously across the top and bottom interior of the ciabatta.',
      'Layer charred eggplant, zucchini ribbons, sweet roasted red peppers, and fresh arugula. Drizzle with a few drops of aged balsamic vinegar.',
      'Close the ciabatta, slice diagonally, and enjoy warm or pack for an outdoor picnic.'
    ],
    bakerTip:
      'Ciabatta has an 85% hydration ratio that creates large open air pockets. These natural caverns catch pesto and vegetable juices without making the bottom crust soggy.',
    pairingNote: 'Pair with sparkling mineral water with lemon or chilled ginger ale.'
  },

  // 8. Air-Fryer Cheesy Garlic Baguette (French Country Baguette)
  {
    id: 'air-fryer-cheesy-garlic-baguette',
    title: 'Air-Fryer Cheesy Garlic & Herb Pull-Apart Baguette',
    subtitle: 'Golden Crusty Baguette Stuffed with Garlic Butter, Molten Mozzarella & Parsley',
    category: 'quick',
    style: 'melt',
    dietary: '100% Vegetarian',
    loafId: 'french-baguette',
    loafName: 'French Country Baguette',
    image: '/images/recipes/cheesy-garlic-baguette.jpg',
    mealType: ['Snack', 'Appetizer', 'Party Food', 'Air-Fryer Toast'],
    tags: ['garlic bread', 'baguette', 'air-fryer', 'mozzarella', 'cheddar', 'parsley', 'butter', 'comfort'],
    breadAge: 'Fresh or day-old French Baguette',
    prepTime: '8 mins',
    cookTime: '6 mins',
    totalTime: '14 mins',
    baseServings: 4,
    difficulty: 'Easy',
    description:
      'The ultimate crowd-pleaser: a crisp French country baguette sliced crosswise, drenched in roasted garlic butter with fresh parsley and chili flakes, packed with shredded mozzarella and cheddar, and crisped in the air fryer in just 6 minutes.',
    ingredients: [
      '1 French Country Baguette (cut into 2 halves to fit air fryer basket)',
      '4 tbsp salted butter, softened at room temperature',
      '4 cloves garlic, finely minced or crushed into a paste',
      '1.5 cups shredded mozzarella and mild cheddar cheese blend',
      '2 tbsp fresh Italian flat-leaf parsley, finely chopped',
      '1/2 tsp red chili flakes',
      '1/4 tsp garlic powder and flaky sea salt'
    ],
    instructions: [
      'Preheat your air fryer to 180°C (350°F) for 2 minutes.',
      'Slice the baguette horizontally almost all the way through, or cut diagonal 1-inch slits along the top without cutting through the bottom crust.',
      'In a small bowl, mix softened butter with minced garlic, garlic powder, parsley, chili flakes, and a pinch of salt.',
      'Slather the garlic butter generously inside the cuts and over the top crust.',
      'Stuff generous handfuls of shredded mozzarella and cheddar into each pocket and across the top.',
      'Place in the air fryer basket (on parchment paper if desired) and air fry at 180°C for 5–6 minutes until cheese is molten, bubbling, and blistered with golden spots.',
      'Pull apart and serve piping hot while the cheese stretches!'
    ],
    bakerTip:
      'Air frying circulates intense dry heat around the cylindrical baguette, creating a shatteringly crisp exterior while melting the cheese inside rapidly.',
    pairingNote: 'Serve alongside warm marinara sauce, roasted tomato soup, or a fresh green salad.'
  },

  // 9. Honey Fig & Whipped Ricotta Toast (Walnut & Cranberry Sourdough)
  {
    id: 'fig-ricotta-walnut-toast',
    title: 'Honey-Glazed Fig & Whipped Ricotta Loaf Toast',
    subtitle: 'Toasted Walnut-Cranberry Sourdough with Fresh Figs & Thyme Honey',
    category: 'bake',
    style: 'sweet',
    dietary: '100% Vegetarian',
    loafId: 'walnut-cranberry',
    loafName: 'Walnut & Cranberry Sourdough',
    image: '/images/recipes/fig-ricotta-walnut.jpg',
    mealType: ['Breakfast', 'Brunch', 'Dessert Toast', 'Sweet Treat'],
    tags: ['figs', 'honey', 'walnuts', 'cranberry', 'ricotta', 'thyme', 'sourdough', 'gourmet', 'sweet'],
    breadAge: 'Lightly toasted walnut-cranberry bread',
    prepTime: '6 mins',
    cookTime: '2 mins',
    totalTime: '8 mins',
    baseServings: 2,
    difficulty: 'Easy',
    description:
      'An elegant dessert or brunch toast featuring our naturally sweet Walnut & Cranberry sourdough. Toasted warm, spread with fluffy whipped ricotta, and topped with sliced fresh purple figs, crushed toasted walnuts, fresh thyme, and a drizzle of golden honey.',
    ingredients: [
      '2 thick slices of Walnut & Cranberry Sourdough Loaf',
      '3/4 cup fresh whole-milk ricotta',
      '4 ripe fresh purple Turkish figs, sliced into rounds',
      '2 tbsp raw clover or orange blossom honey',
      '2 tbsp toasted walnut halves, coarsely crushed',
      '1 tsp fresh thyme leaves',
      'Flaky Maldon sea salt'
    ],
    instructions: [
      'Lightly toast the walnut-cranberry sourdough slices until warm and aromatic.',
      'Whip ricotta in a small bowl with a fork until creamy and cloud-like.',
      'Spread a thick layer of ricotta across the warm bread.',
      'Fan out sliced fresh figs over the ricotta.',
      'Scatter toasted crushed walnuts, sprinkle fresh thyme leaves, drizzle generously with golden honey, and finish with a pinch of flaky sea salt.'
    ],
    bakerTip:
      'The tartness of dried cranberries and rich crunch of walnuts embedded directly in the sourdough crumb elevate simple honey and cheese into fine patisserie elegance.',
    pairingNote: 'Serve with afternoon Darjeeling tea or a hot chai latte.'
  },

  // 10. Classic Zero-Waste Sourdough Panzanella (Classic Sourdough)
  {
    id: 'panzanella-salad',
    title: 'Tuscan Sourdough Panzanella Salad',
    subtitle: 'Rustic Sun-Ripened Tomato & Crisp Herb Bread Salad',
    category: 'quick',
    style: 'sandwich',
    dietary: '100% Vegetarian',
    loafId: 'classic-sourdough',
    loafName: 'Classic Sourdough Hearth Loaf',
    image: '/images/recipes/green-goddess-toast.jpg',
    mealType: ['Lunch', 'Salad', 'Light Dinner', 'Appetizer'],
    tags: ['tomato', 'tomatoes', 'basil', 'olive oil', 'capers', 'cucumber', 'shallots', 'garlic', 'italian', 'summer'],
    breadAge: 'Best for Day 2–4 stale loaves',
    prepTime: '15 mins',
    cookTime: '8 mins',
    totalTime: '23 mins',
    baseServings: 4,
    difficulty: 'Easy',
    description:
      'Ripped chunks of stale sourdough crisped in cold-pressed olive oil, then tossed with ripe salted heirloom tomatoes, crisp cucumber, shallots, and sweet basil. The sourdough drinks up the savory tomato juices without ever becoming soggy.',
    ingredients: [
      '4 cups stale sourdough, hand-torn into rustic 1-inch chunks',
      '4 large ripe heirloom tomatoes, cut into wedges (keep all juices)',
      '1 English cucumber, peeled and sliced into half-moons',
      '1 small red onion or shallot, thinly shaved',
      '2 tbsp drained nonpareil capers',
      '1 cup fresh sweet basil leaves, gently torn',
      '1/3 cup cold-pressed extra virgin olive oil',
      '2 tbsp aged red wine vinegar',
      '1 clove fresh garlic, minced into a fine paste',
      '1 tsp flaky sea salt and freshly cracked black pepper'
    ],
    instructions: [
      'Hand-tear the stale sourdough into 1-inch jagged chunks. Torn rough edges absorb the tomato vinaigrette significantly better than clean knife cuts.',
      'Heat 2 tablespoons of olive oil in a wide skillet over medium heat. Toast the bread chunks with a pinch of sea salt for 6–8 minutes until golden and crisp outside, with a chewy hearth interior.',
      'Cut tomatoes over a large mixing bowl to capture every drop of juice. Sprinkle with 1/2 tsp flaky sea salt and rest for 10 minutes to release their sweet, savory liquor.',
      'Whisk red wine vinegar, minced garlic, remaining olive oil, and freshly cracked black pepper directly into the bowl of salted tomato juices to form the dressing.',
      'Tip in the toasted sourdough, sliced cucumber, shaved onion, and capers. Toss thoroughly to coat.',
      'Let the salad rest at room temperature for 15 minutes before serving so the sourdough drinks the flavors. Fold in fresh torn basil right before plating.'
    ],
    bakerTip:
      'Never discard tomato juices! Sourdough’s dense crumb structure loves moisture and acid—it softens into a tender, chewy bite rather than falling apart like commercial bread.',
    pairingNote: 'Pair with chilled white wine or an iced sparkling lemon-mint spritzer.'
  },

  // 11. Brown Butter Sourdough Pangrattato
  {
    id: 'sourdough-pangrattato',
    title: 'Brown Butter Sourdough Pangrattato',
    subtitle: 'Crispy "Poor Man’s Parmesan" Herb Breadcrumbs',
    category: 'topping',
    style: 'topping',
    dietary: '100% Vegetarian',
    loafId: 'classic-sourdough',
    loafName: 'Classic Sourdough Hearth Loaf',
    image: '/images/recipes/welsh-rarebit-toast.jpg',
    mealType: ['Topping', 'Garnish', 'Pasta Crunch', 'Pantry'],
    tags: ['brown butter', 'butter', 'garlic', 'rosemary', 'thyme', 'lemon', 'chili', 'breadcrumbs', 'crunchy', 'pasta'],
    breadAge: 'Best for Day 4–7 rock-hard crusts & heels',
    prepTime: '5 mins',
    cookTime: '7 mins',
    totalTime: '12 mins',
    baseServings: 6,
    difficulty: 'Easy',
    description:
      'In traditional Italian kitchens, stale sourdough crusts were never thrown away. Coarsely pulsed into rustic crumbs and toasted in foaming brown butter with garlic, rosemary, and lemon zest, this makes an addictive crunch atop pastas, soups, and roasted greens.',
    ingredients: [
      '2 cups leftover sourdough crusts & heels, coarsely pulsed',
      '3 tbsp salted country butter (or cold-pressed olive oil)',
      '2 cloves garlic, finely grated on a microplane',
      '1 tbsp fresh rosemary or thyme leaves, finely chopped',
      '1 unwaxed lemon, freshly zested',
      '1/2 tsp crushed Kashmiri or red chili flakes',
      '1/2 tsp flaky Maldon sea salt'
    ],
    instructions: [
      'Break rock-hard sourdough heels into chunks and pulse briefly in a food processor until you get a coarse mixture of sandy crumbs and crunchy pea-sized nuggets.',
      'Melt butter in a wide cast-iron or heavy skillet over medium heat until it foams and begins turning hazelnut brown with a rich nutty aroma (about 2 minutes).',
      'Add the grated garlic, chili flakes, and chopped fresh herbs. Sizzle gently for 30 seconds until fragrant.',
      'Tip in the sourdough crumbs. Cook, stirring constantly with a wooden spoon, for 5–6 minutes until deeply golden, fragrant, and audibly crackly.',
      'Remove from heat immediately. Stir through the fresh lemon zest and flaky sea salt.',
      'Spread over parchment paper to cool completely. Store in an airtight jar in your pantry for up to 3 weeks.'
    ],
    bakerTip:
      'Keep a paper bag in your pantry dedicated solely to rock-hard sourdough ends. Once you have 3–4 dry ends, grind and brown a big batch of Pangrattato to keep right beside your stove.',
    pairingNote: 'Sprinkle generously over pasta aglio e olio, creamy risotto, roasted cauliflower, or fried eggs.'
  }
];

const PRODUCT_TO_RECIPE_LOAF_MAP: Record<string, string[]> = {
  'brown-bread': ['whole-wheat-brown', 'classic-sourdough'],
  'bran-bread': ['whole-wheat-brown', 'seeded-multigrain'],
  'whole-wheat-bread': ['whole-wheat-brown', 'classic-sourdough'],
  'multigrain-bread': ['seeded-multigrain', 'whole-wheat-brown'],
  'ragi-millet-bread': ['ancient-spelt', 'seeded-multigrain'],
  'bran-pav-bread': ['whole-wheat-brown', 'rustic-ciabatta'],
  'whole-wheat-sourdough-burger-bun': ['classic-sourdough', 'rustic-ciabatta'],
  'pizza-sourdough-whole-wheat': ['rustic-ciabatta', 'classic-sourdough'],
  'kulcha-ww': ['whole-wheat-brown', 'rustic-ciabatta'],
  'hotdog-ww': ['french-baguette', 'whole-wheat-brown'],
  'burger-bun': ['whole-wheat-brown', 'rustic-ciabatta'],
  'protein-bread': ['seeded-multigrain', 'dark-rye'],
  'multiseed-sourdough': ['seeded-multigrain', 'classic-sourdough'],
  'garlic-oregano-bread': ['french-baguette', 'rustic-ciabatta'],
  'garlic-footlong': ['french-baguette', 'rustic-ciabatta'],
  'focaccia-sourdough': ['rustic-ciabatta', 'classic-sourdough'],
  'bagel-sd-ab': ['seeded-multigrain', 'classic-sourdough'],
  'country-loaf-sd-ab': ['classic-sourdough', 'dark-rye'],
  'cheese-jalapeno-sd': ['classic-sourdough', 'dark-rye'],
  'brioche-milk-bread': ['ancient-spelt', 'walnut-cranberry'],
  'brioche-burger-bun': ['ancient-spelt', 'rustic-ciabatta'],
  'pull-apart-cheese-sundried-tomato': ['french-baguette', 'rustic-ciabatta'],
  'croissant-butter': ['ancient-spelt', 'walnut-cranberry'],
  'croissant-pain-au-chocolate': ['walnut-cranberry', 'ancient-spelt'],
};

/**
 * Returns all recipes paired with a specific loaf ID.
 */
export function getRecipesForLoaf(loafId: string): SourdoughRecipe[] {
  const directMatches = SOURDOUGH_RECIPES.filter((r) => r.loafId === loafId);
  if (directMatches.length > 0) {
    return directMatches;
  }
  const mappedIds = PRODUCT_TO_RECIPE_LOAF_MAP[loafId];
  if (mappedIds) {
    return SOURDOUGH_RECIPES.filter((r) => r.loafId && mappedIds.includes(r.loafId)).slice(0, 2);
  }
  return SOURDOUGH_RECIPES.slice(0, 2);
}

/**
 * Scales an ingredient string when servings are multiplied (e.g. 1x -> 2x).
 */
export function scaleIngredientText(ingredient: string, factor: number): string {
  if (factor === 1) return ingredient;

  const fractionMap: Record<string, number> = {
    '1/2': 0.5,
    '1/3': 0.333,
    '1/4': 0.25,
    '2/3': 0.667,
    '3/4': 0.75,
  };

  const fracMatch = ingredient.match(/^(\d\/\d)\s+(.*)$/);
  if (fracMatch) {
    const fraction = fracMatch[1];
    const rest = fracMatch[2];
    const val = (fractionMap[fraction] || 0.5) * factor;
    const formatted = formatNumber(val);
    return `${formatted} ${rest}`;
  }

  const numMatch = ingredient.match(/^([\d.]+)\s+(.*)$/);
  if (numMatch) {
    const num = parseFloat(numMatch[1]);
    const rest = numMatch[2];
    if (!isNaN(num)) {
      const val = num * factor;
      const formatted = formatNumber(val);
      return `${formatted} ${rest}`;
    }
  }

  return ingredient;
}

function formatNumber(n: number): string {
  if (Math.abs(n - Math.round(n)) < 0.05) {
    return Math.round(n).toString();
  }
  if (Math.abs(n - 0.5) < 0.05) return '1/2';
  if (Math.abs(n - 1.5) < 0.05) return '1 1/2';
  if (Math.abs(n - 2.5) < 0.05) return '2 1/2';
  if (Math.abs(n - 0.25) < 0.05) return '1/4';
  if (Math.abs(n - 0.75) < 0.05) return '3/4';
  if (Math.abs(n - 0.67) < 0.05) return '2/3';
  return (Math.round(n * 10) / 10).toString();
}

/**
 * Checks whether a recipe matches a given ingredient filter label (e.g. "Avocado", "Figs & Honey", "Gruyère").
 */
export function recipeMatchesIngredient(recipe: SourdoughRecipe, ingredientFilter: string): boolean {
  if (!ingredientFilter || ingredientFilter === 'all') return true;
  const normalized = ingredientFilter
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();

  // Split compound labels such as "Figs & Honey" into tokens ["figs", "honey"]
  const keywords = normalized
    .split(/[\s&,]+/)
    .map((k) => k.trim())
    .filter((k) => k.length > 2);

  const normalizeStr = (s: string) =>
    s
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');

  const searchablePool = [
    ...recipe.ingredients.map(normalizeStr),
    ...recipe.tags.map(normalizeStr),
    normalizeStr(recipe.title),
    normalizeStr(recipe.subtitle),
  ];

  if (keywords.length === 0) {
    return searchablePool.some((text) => text.includes(normalized));
  }

  return keywords.some((kw) => {
    const singular = kw.endsWith('es') ? kw.slice(0, -2) : kw.endsWith('s') ? kw.slice(0, -1) : kw;
    return searchablePool.some((text) => text.includes(kw) || (singular.length >= 3 && text.includes(singular)));
  });
}

/**
 * Filters sourdough & gourmet bread recipes based on search text, style/category, gourmet bread loaf, and ingredient filter.
 */
export function filterRecipes(
  recipes: SourdoughRecipe[],
  searchQuery: string,
  category: string,
  loafIdFilter?: string,
  ingredientFilter?: string
): SourdoughRecipe[] {
  return recipes.filter((recipe) => {
    // 1. Loaf filter check
    if (loafIdFilter && loafIdFilter !== 'all') {
      const mapped = PRODUCT_TO_RECIPE_LOAF_MAP[loafIdFilter];
      const matchesDirect = recipe.loafId === loafIdFilter;
      const matchesMapped = mapped && recipe.loafId ? mapped.includes(recipe.loafId) : false;
      if (!matchesDirect && !matchesMapped) return false;
    }

    // 2. Style / Category filter check
    if (category && category !== 'all') {
      const catLower = category.toLowerCase();
      const matchesCategory =
        recipe.category === catLower ||
        recipe.style === catLower ||
        recipe.mealType.some((m) => m.toLowerCase().includes(catLower));
      if (!matchesCategory) return false;
    }

    // 3. Dedicated Ingredient filter check
    if (ingredientFilter && ingredientFilter !== 'all') {
      if (!recipeMatchesIngredient(recipe, ingredientFilter)) return false;
    }

    // 4. Search query check
    if (!searchQuery.trim()) return true;

    const q = searchQuery.toLowerCase().trim();

    if (recipeMatchesIngredient(recipe, q)) return true;

    // Check titles and overview
    if (recipe.title.toLowerCase().includes(q)) return true;
    if (recipe.subtitle.toLowerCase().includes(q)) return true;
    if (recipe.description.toLowerCase().includes(q)) return true;
    if (recipe.loafName && recipe.loafName.toLowerCase().includes(q)) return true;

    // Check meal types (e.g. 'breakfast', 'dinner', 'soup', 'salad', 'lunch', 'toast', 'sandwich')
    if (recipe.mealType.some((m) => m.toLowerCase().includes(q))) return true;

    // Check ingredients (e.g. 'avocado', 'mozzarella', 'ricotta', 'hummus', 'cheddar', 'figs')
    if (recipe.ingredients.some((ing) => ing.toLowerCase().includes(q))) return true;

    // Check tags and bread age
    if (recipe.tags.some((tag) => tag.toLowerCase().includes(q))) return true;
    if (recipe.breadAge.toLowerCase().includes(q)) return true;
    if (recipe.bakerTip.toLowerCase().includes(q)) return true;

    return false;
  });
}

const STYLE_SORT_ORDER: Record<SourdoughRecipe['style'], number> = {
  toast: 1,
  sandwich: 2,
  melt: 3,
  sweet: 4,
  topping: 5,
  bake: 6,
};

/**
 * Sorts recipes by Style, Gourmet Bread, or Ingredients.
 */
export function sortRecipes(recipes: SourdoughRecipe[], sortBy: RecipeSortBy): SourdoughRecipe[] {
  if (sortBy === 'default') return recipes;

  return [...recipes].sort((a, b) => {
    switch (sortBy) {
      case 'style-asc': {
        const diff = (STYLE_SORT_ORDER[a.style] || 99) - (STYLE_SORT_ORDER[b.style] || 99);
        return diff !== 0 ? diff : a.title.localeCompare(b.title);
      }
      case 'style-desc': {
        const diff = (STYLE_SORT_ORDER[b.style] || 99) - (STYLE_SORT_ORDER[a.style] || 99);
        return diff !== 0 ? diff : a.title.localeCompare(b.title);
      }
      case 'bread-asc': {
        const breadA = a.loafName || '';
        const breadB = b.loafName || '';
        const diff = breadA.localeCompare(breadB);
        return diff !== 0 ? diff : a.title.localeCompare(b.title);
      }
      case 'bread-desc': {
        const breadA = a.loafName || '';
        const breadB = b.loafName || '';
        const diff = breadB.localeCompare(breadA);
        return diff !== 0 ? diff : a.title.localeCompare(b.title);
      }
      case 'ingredients-fewest': {
        const diff = a.ingredients.length - b.ingredients.length;
        return diff !== 0 ? diff : a.title.localeCompare(b.title);
      }
      case 'ingredients-most': {
        const diff = b.ingredients.length - a.ingredients.length;
        return diff !== 0 ? diff : a.title.localeCompare(b.title);
      }
      case 'ingredients-az': {
        const ingA = a.tags[0] || a.ingredients[0] || '';
        const ingB = b.tags[0] || b.ingredients[0] || '';
        const diff = ingA.localeCompare(ingB);
        return diff !== 0 ? diff : a.title.localeCompare(b.title);
      }
      default:
        return 0;
    }
  });
}

export interface SortAndFilterRecipesOptions {
  searchQuery?: string;
  style?: string;
  loafId?: string;
  ingredient?: string;
  sortBy?: RecipeSortBy;
}

/**
 * Combined helper to filter and sort recipes across Style, Gourmet Bread, and Ingredients.
 */
export function sortAndFilterRecipes(
  recipes: SourdoughRecipe[],
  options: SortAndFilterRecipesOptions
): SourdoughRecipe[] {
  const {
    searchQuery = '',
    style = 'all',
    loafId = 'all',
    ingredient = 'all',
    sortBy = 'default',
  } = options;

  const filtered = filterRecipes(recipes, searchQuery, style, loafId, ingredient);
  return sortRecipes(filtered, sortBy);
}

/**
 * Formats a recipe into a clean plain-text printable recipe card for clipboard copying.
 */
export function formatRecipeForClipboard(recipe: SourdoughRecipe, factor = 1): string {
  const scaledServings = recipe.baseServings * factor;
  return `LA AMERICANA GOURMET — VEGETARIAN BREAD KITCHEN RECIPES
===========================================================
${recipe.title.toUpperCase()}
${recipe.subtitle}
Recommended Loaf: ${recipe.loafName || 'Artisanal Hearth Loaf'} (${recipe.breadAge})
Dietary: ${recipe.dietary}
Prep: ${recipe.prepTime} | Cook: ${recipe.cookTime} | Total: ${recipe.totalTime}
Yield: ${scaledServings} servings (${factor}x scale)

INGREDIENTS:
${recipe.ingredients.map((ing) => `[ ] ${scaleIngredientText(ing, factor)}`).join('\n')}

INSTRUCTIONS:
${recipe.instructions.map((step, idx) => `${idx + 1}. ${step}`).join('\n\n')}

BAKER'S CHEF TIP:
${recipe.bakerTip}

Baked with love by LA Americana Gourmet Bakehouse, Ludhiana (Est. 1985)
All loaves available for instant 10-minute doorstep delivery on Zepto & Blinkit.
`;
}
