import { useState, useMemo } from 'react';
import {
  BookOpen,
  Clock,
  ArrowRight,
  Sparkles,
  Heart,
  Share2,
  Check,
  Search,
  MessageSquare,
  Send,
  HelpCircle,
  Eye,
  Wheat,
  Flame,
  Layers,
  ChevronRight,
  Filter,
  Volume2,
  Calendar,
  User,
  ThumbsUp,
  Bookmark,
  X,
  ArrowUpDown,
  GraduationCap,
  UtensilsCrossed
} from 'lucide-react';
import {
  BlogTrack,
  BlogTrackFilter,
  BlogSortOrder,
  sortAndFilterBlogPosts
} from '../utils/blog';

interface BlogPageProps {
  onNavigate: (page: string, extra?: string) => void;
}

interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: { title: string; detail: string }[];
}

interface BlogPost {
  id: string;
  title: string;
  subtitle: string;
  category: 'heritage' | 'clean-label' | 'generations' | 'encyclopedia' | 'diary' | 'craft' | 'packaging';
  categoryLabel: string;
  track: BlogTrack;
  trackLabel: 'Educational' | 'Gourmet';
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  date: string;
  readTime: string;
  heroImage: string;
  caption: string;
  excerpt: string;
  highlights: string[];
  content: string[];
  sections?: BlogSection[];
  closingThought?: string;
  pdfUrl?: string;
  interactiveType?:
    | 'origin-timeline'
    | 'clean-label-inspector'
    | 'generations-explorer'
    | 'bread-types'
    | 'crust-simulator'
    | 'baker-timeline'
    | 'sound-of-bread';
}

const BREAD_TYPES_DATA = [
  {
    name: 'Sourdough Bread',
    origin: 'Ancient Mediterranean / San Francisco',
    hydration: '76% - 82%',
    ferment: '24h Wild Starter (Lactobacillus & Wild Yeast)',
    crumb: 'Open, custard-like, glossy pockets',
    crust: 'Blistered, deeply caramelized, crackling ear',
    pairing: 'Salted butter, Tuscan panzanella, hearty vegetable stews',
    bakerNote: 'Natural lactic and acetic acids yield that addictive wild tang without any vinegar additions.'
  },
  {
    name: 'Whole Wheat Bread',
    origin: 'Heritage Stone Mills',
    hydration: '68% - 72%',
    ferment: '18h Cold Retardation',
    crumb: 'Dense, tender, nutty and rich',
    crust: 'Soft roasted bran dusting with golden hue',
    pairing: 'Morning nut butters, sharp cheddar toast, avocado tartines',
    bakerNote: 'Ground with germ and bran 100% intact so natural B-vitamins and wheat germ oils remain.'
  },
  {
    name: 'Ciabatta',
    origin: 'Liguria, Italy',
    hydration: '82% - 88%',
    ferment: 'Overnight Biga Preferment',
    crumb: 'Large honeycomb alveoli (open air holes)',
    crust: 'Thin, crisp, flour-dusted slippers',
    pairing: 'Extra virgin olive oil, prosciutto, roasted peppers',
    bakerNote: 'Named "slipper" in Italian for its flat shape. Handles high liquid that creates massive gas bubbles.'
  },
  {
    name: 'Focaccia',
    origin: 'Genoa, Italy',
    hydration: '78% - 84%',
    ferment: 'Cold Sheet Pan Ferment with Olive Oil Pool',
    crumb: 'Airy, soft, olive oil saturated',
    crust: 'Dimpled, golden crispy bottom, flaky sea salt',
    pairing: 'Rosemary springs, confit cherry tomatoes, antipasti boards',
    bakerNote: 'The finger dimpling traps brine and olive oil pools before hitting the 250°C oven deck.'
  },
  {
    name: 'Milk Bread (Shokupan)',
    origin: 'Hokkaido, Japan',
    hydration: 'Tangzhong Cooked Roux Method',
    ferment: 'Warm Sweet Milk & Active Yeast Ferment',
    crumb: 'Feather-light, cotton-soft, pull-apart shreds',
    crust: 'Paper-thin, light golden tender crust',
    pairing: 'Egg salad sandwiches (Tamago Sando), fruit sando, French toast',
    bakerNote: 'Pre-cooking flour and water gelatinizes starches, allowing the loaf to lock in extraordinary moisture.'
  },
  {
    name: 'Brioche',
    origin: 'Normandy, France',
    hydration: 'Enriched with Country Butter & Eggs',
    ferment: 'Slow Chilled Butter Emulsion Ferment',
    crumb: 'Rich golden crumb with tender cake-like structure',
    crust: 'Egg-washed dark bronze shine',
    pairing: 'Gourmet burgers, bread pudding, apricot jam',
    bakerNote: 'Butter is incorporated after gluten develops, creating that luxurious velvet melt-in-your-mouth bite.'
  },
  {
    name: 'Multigrain Bread',
    origin: 'Northern European Hearth',
    hydration: '74% Soaked Seed Hydration',
    ferment: 'Overnight Soaker & Sourdough Leaven',
    crumb: 'Hearty with roasted seed crunch',
    crust: 'Rolled in toasted sesame, flax, chia & pumpkin seeds',
    pairing: 'Whipped herb ricotta, radish slices, roasted tomato soup',
    bakerNote: 'Soaking whole seeds before mixing prevents them from stealing moisture from the dough.'
  },
  {
    name: 'Challah',
    origin: 'Jewish Hearth Tradition',
    hydration: 'Triple Braided Egg Dough',
    ferment: 'Warm Honey-Egg Proof',
    crumb: 'Slightly sweet, pillowy and dense',
    crust: 'Braided golden bronze with poppy or sesame seeds',
    pairing: 'Friday family dinners, sweet French toast, honey dip',
    bakerNote: 'Tradition meets engineering: braiding strands creates vertical crumb tension for supreme slicing.'
  },
  {
    name: 'Pita & Naan',
    origin: 'Middle East & Punjab, India',
    hydration: 'High Heat Flash Hearth / Tandoor',
    ferment: 'Yogurt & Wild Culture Rest',
    crumb: 'Hollow steam pocket (Pita) or charred blistered pillowy (Naan)',
    crust: 'Soft, lightly charred with smoky aroma',
    pairing: 'Hummus, garlic labneh, slow-simmered daal makhani',
    bakerNote: 'Flash-baked at 400°C: water instantly vaporizes into steam, ballooning the dough into a pocket in 90 seconds.'
  }
];

const INITIAL_BLOG_POSTS: BlogPost[] = [
  {
    id: 'origin-of-bread-generations',
    title: '1. The Origin of Bread: A Story That Connects Generations',
    subtitle: 'The Story of Bread: A Journey Through Time — From Ancient Clay Hearths to Modern Artisanal Kitchens',
    category: 'heritage',
    categoryLabel: 'History & Heritage',
    track: 'educational',
    trackLabel: 'Educational',
    author: {
      name: 'Manjit Singh',
      role: 'Founder & Chairman · Bonn Group & LA Americana',
      avatar: 'MS'
    },
    date: 'November 14, 2026',
    readTime: '6 min read',
    heroImage: '/assets/aistudio/pdf_extracted_1.jpg',
    caption: 'Across millennia: From ancient Egyptian clay ovens along the Nile to modern families shaping artisan sourdough together.',
    excerpt: 'Bread is far more than a fundamental staple of human nourishment; it stands as an enduring cultural icon that spans millennia, connecting civilizations across every continent.',
    highlights: [
      'How prehistoric flatbreads evolved into ancient Egyptian wild-yeast sourdough',
      'From communal wood-fired village ovens to the Industrial Revolution’s roller mills',
      'Why modern food lovers are returning to slow, naturally fermented craft loaves',
      'How every generation—from buttered toast nostalgia to gourmet avocado tartines—reinvents bread'
    ],
    pdfUrl: '/assets/aistudio/1111_089c9665.pdf',
    interactiveType: 'origin-timeline',
    content: [
      'Bread is far more than a fundamental staple of human nourishment; it stands as an enduring cultural icon that spans millennia, connecting civilizations across every continent. Across thousands of years, every major culture has relied on grain cultivation and baking to sustain populations, fuel economies, and forge deep community bonds. From humble prehistoric flatbreads cooked over open hearths to the exquisite sourdoughs crafted in today’s artisanal bakeries, bread remains one of the most universally cherished culinary achievements in world history.'
    ],
    sections: [
      {
        heading: 'The Story of Bread: A Journey Through Time',
        paragraphs: [
          'The origins of bread stretch deep into prehistory, long before written records began. Early agricultural communities discovered that wild grains could be harvested, ground into flour with crude stone tools, mixed with water, and baked over hot embers to yield an accessible, nutrient-dense food source.',
          'As civilizations flourished along the Fertile Crescent and in ancient Egypt, baking evolved rapidly. The ancient Egyptians revolutionized the art by mastering wild yeast sourdough fermentation—discovering that resting dough created lighter, airier, and far more digestible loaves—while building specialized stone ovens that elevated baking into an honored profession and vital economic pillar.'
        ]
      },
      {
        heading: 'From Traditional Baking to Modern Bread',
        paragraphs: [
          'For centuries, bread production was a communal, labor-intensive ritual deeply embedded in daily life. Families gathered to mill local grains, hand-knead large batches of dough, and share communal wood-fired ovens. Ingredients were strictly wholesome and minimal—flour, water, salt, and natural starters. Without modern additives or synthetic preservatives, bread was baked fresh every day or preserved through crusty baking methods. The inviting aroma of warm, freshly baked loaves served as a comforting centerpiece for family gatherings, seasonal harvests, and religious celebrations.',
          'The Industrial Revolution completely reshaped bread-making through industrial roller milling, which enabled mass production of refined white flour, alongside standardized commercial yeasts that dramatically shortened rising times. Today’s consumers enjoy an unprecedented variety of choices tailored to diverse dietary needs and culinary preferences. Whether choosing nutrient-packed whole wheat, multi-grain blends, heritage rye, or naturally fermented sourdough, the modern bread market seamlessly blends industrial convenience with a vibrant resurgence of traditional craft baking.'
        ]
      },
      {
        heading: 'Bread: A Part of Every Generation',
        paragraphs: [
          'What makes bread truly extraordinary is its remarkable ability to reinvent itself for every generation. Older generations often reminisce about thick, classic slices topped with farm-fresh butter, sweet fruit jams, or rich home-cooked stews. Meanwhile, younger food enthusiasts view bread as an open canvas for culinary exploration—creating aesthetic avocado toasts, protein-rich breakfast wraps, gourmet paninis, and inventive global fusion sandwiches that capture modern lifestyle trends while honoring comforting traditions.',
          'Despite fast-moving food trends, changing dietary philosophies, and busy daily routines, bread maintains its status as an essential daily favorite across the globe. It bridges diverse economic backgrounds and cultures, anchoring everything from rapid weekday breakfasts to grand festive gatherings.'
        ]
      },
      {
        heading: 'A Tradition That Continues',
        paragraphs: [
          'Tracing bread’s historic journey from ancient clay hearths to high-tech modern kitchens reveals a story of human ingenuity, resilience, and connection. Bread embodies essential nourishment, warm hospitality, and shared cultural heritage. While baking styles and flavor pairings will keep evolving, breaking bread together remains a fundamental symbol of human togetherness.',
          'In the end, bread is much more than basic food; it is a living, breathing tradition that seamlessly links our rich history, present experiences, and future culinary innovations.'
        ]
      }
    ],
    closingThought: 'Every slice of bread carries a timeless story, and each generation enriches it with a vibrant new chapter.'
  },
  {
    id: 'clean-label-education-bread',
    title: '2. Clean Label Education: Understanding What’s in Your Bread',
    subtitle: 'Clean Label: Know What Goes Into Your Food — A Guide to Ingredient Transparency & Nutritional Clarity',
    category: 'clean-label',
    categoryLabel: 'Clean Label Education',
    track: 'educational',
    trackLabel: 'Educational',
    author: {
      name: 'Harleen Kaur',
      role: 'Grain & Quality Assurance Lead',
      avatar: 'HK'
    },
    date: 'November 13, 2026',
    readTime: '5 min read',
    heroImage: '/assets/aistudio/pdf_extracted_2.jpg',
    caption: 'Understanding Your Bread — The Clean Label: Simple & Natural (Flour, Water, Yeast/Sourdough, Salt) vs. Synthetic Additives to Avoid.',
    excerpt: 'In an era dominated by ultra-processed foods, shoppers no longer accept vague marketing slogans at face value. Learn the 6 vital quality markers to look for when reading your daily bread label.',
    highlights: [
      'What "Clean Label" truly means: recognizable ingredients with zero synthetic fillers',
      '6 vital quality markers every shopper should check on the back-of-pack label',
      'How to spot caramel-colored refined loaves masquerading as brown bread',
      'Why avoiding calcium propionate, azodicarbonamide, and emulsifiers matters'
    ],
    pdfUrl: '/assets/aistudio/1111_089c9665.pdf',
    interactiveType: 'clean-label-inspector',
    content: [
      'In an era dominated by ultra-processed foods and complex global food supply chains, consumers are prioritizing dietary mindfulness and complete nutritional clarity. Shoppers no longer accept clever packaging or vague marketing slogans at face value; they demand to know precisely what ingredients enter their food, how it is processed, and where components are sourced. This shift toward intentional eating has placed ingredient labels under unprecedented spotlight.',
      'This heightened awareness has propelled the clean label movement to the center of the global food industry, driving a fundamental transition from simple convenience toward complete product transparency, ingredient integrity, and authentic formulation.'
    ],
    sections: [
      {
        heading: 'What Does Clean Label Mean?',
        paragraphs: [
          'At its core, "clean label" is a consumer-led movement advocating for total ingredient clarity, simplicity, and wholesome authenticity. It highlights concise, easily readable ingredient lists populated by real, recognizable food items rather than chemical additives, artificial colorings, synthetic flavorings, or complex dough conditioners.',
          'By promoting simple, unadulterated recipes, clean label foods empower individuals to make well-informed nutrition choices aligned with their personal wellness objectives, dietary values, and family health standards.',
          'Because clean label represents a general philosophy rather than a single regulated government standard, consumers must look beyond front-of-package claims. Closely reading the back-of-pack ingredient statement and nutrition facts panel remains the most reliable strategy to verify true food quality.'
        ]
      },
      {
        heading: 'Why Should You Read Your Bread Label?',
        paragraphs: [
          'As bread is eaten daily by millions worldwide, learning to read bread labels is one of the most impactful habits for long-term health. Understanding ingredient choices ensures that your daily loaf delivers genuine, wholesome nourishment rather than empty calories and synthetic fillers.',
          'When comparing bread choices on grocery shelves, pay close attention to these vital quality markers:'
        ],
        bullets: [
          {
            title: 'Ingredient Order & Quality',
            detail: 'Ingredients are listed in order of weight. Prioritize loaves listing whole, intact grains like whole wheat, oats, or rye right at the start.'
          },
          {
            title: 'Whole Grain Certification',
            detail: 'Verify genuine 100% whole grain breads to avoid refined white breads colored dark with caramel or molasses to appear deceptively healthy.'
          },
          {
            title: 'Added Sugars & Sweeteners',
            detail: 'Watch for hidden sugars, high fructose corn syrup, or artificial sweeteners added to extend shelf life or mask inferior ingredients.'
          },
          {
            title: 'Sodium Levels',
            detail: 'Check sodium quantities per slice, as packaged breads can unexpectedly contribute heavily to daily salt consumption.'
          },
          {
            title: 'Preservatives & Emulsifiers',
            detail: 'Spot synthetic additives such as calcium propionate, azodicarbonamide, or mono- and diglycerides used for artificial softness and shelf stability.'
          },
          {
            title: 'Macronutrient Profile',
            detail: 'Evaluate dietary fiber and protein content across options to select loaves that provide steady energy release and digestive benefits.'
          }
        ]
      },
      {
        heading: 'Clean Label and the Changing Consumer Mindset',
        paragraphs: [
          'The rise of clean label awareness represents a broader societal shift toward proactive health management and corporate responsibility. Today’s consumers expect manufacturers to maintain full transparency regarding ingredient sourcing, baking processes, and allergen control.',
          'Parents seek additive-free breads for their children’s growth, while busy professionals seek nutrient-dense options to support active lifestyles. This shared demand motivates food producers to elevate product quality across the industry.'
        ]
      },
      {
        heading: 'Making Informed Food Choices',
        paragraphs: [
          'Ultimately, clean label education is not about strict diet restriction or sacrificing convenience. Instead, it fosters food literacy and thoughtful awareness of the foods we consume every single day.',
          'Next time you shop for groceries, take a moment to flip the loaf over and read the label. Developing food literacy is a simple yet impactful habit for lifelong wellness.'
        ]
      }
    ],
    closingThought: 'Better health begins with a simple, mindful habit: knowing exactly what is on your plate.'
  },
  {
    id: 'bread-across-generations-genx-genz',
    title: '3. Bread Across Generations: From Gen X to Gen Z',
    subtitle: 'One Food, Diverse Generations, and Endless Possibilities — How Every Era Makes Bread Its Own',
    category: 'generations',
    categoryLabel: 'Food Culture & Generations',
    track: 'gourmet',
    trackLabel: 'Gourmet',
    author: {
      name: 'Gurpreet Singh',
      role: 'Master Baker & Culinary Chronicler',
      avatar: 'GS'
    },
    date: 'November 12, 2026',
    readTime: '5 min read',
    heroImage: '/assets/aistudio/pdf_extracted_3.jpg',
    caption: 'Three generations, one timeless staple: Gen X buttered toast & morning chai, Millennials’ quick grilled sandwiches, and Gen Z’s cafe avocado toasts & matcha.',
    excerpt: 'From the comforting toast-and-butter breakfasts cherished by Generation X to the creative, camera-ready food trends embraced by Gen Z, explore how bread connects every generation.',
    highlights: [
      'Generation X: Rich tradition, warm buttered toast, and family kitchen table comfort',
      'Millennials: Health-conscious sourdough, avocado toasts, and high-fiber multigrain loaves',
      'Generation Z: Viral garlic toast, plant-based fusion sandwiches, and visual culinary art',
      'How a single artisanal loaf bridges traditional morning routines and modern cafe culture'
    ],
    pdfUrl: '/assets/aistudio/1111_089c9665.pdf',
    interactiveType: 'generations-explorer',
    content: [
      'Food preferences, dining habits, and culinary techniques undergo constant evolution with every passing generation. Yet across changing food trends and dynamic lifestyle shifts, certain staple items maintain an unbroken presence through the decades. Bread shines as a quintessential example of such enduring culinary heritage, gracefully adapting to changing eras while anchoring daily meals.',
      'From the comforting toast-and-butter breakfasts cherished by Generation X to the creative, camera-ready food trends embraced by Gen Z, bread continually evolves to suit contemporary health values, fast-paced schedules, and culinary curiosity without losing its fundamental charm.',
      'Let us examine how distinct demographic generations embrace, reimagine, and enjoy this iconic staple food in their own unique ways, spanning traditional home meals to viral digital trends.'
    ],
    sections: [
      {
        heading: 'Generation X: Honoring Tradition and Daily Comfort',
        paragraphs: [
          'For Generation X, bread is deeply tied to comforting nostalgia, reliable homestyle meals, and cherished family dining traditions established in childhood.',
          'Classic preparations—such as thick slices of golden toast spread with rich butter, sweet fruit jams, hearty sandwiches, or warm bread dipped in hot tea—anchored daily morning routines. Gen X values unpretentious comfort, efficiency, and wholesome home cooking that brings family together around the kitchen table.',
          'For this demographic, bread remains a dependable symbol of household stability, warm familiarity, and nourishing everyday food.'
        ]
      },
      {
        heading: 'Millennials: Balancing Convenience and Culinary Creativity',
        paragraphs: [
          'As Millennials entered adulthood, demanding careers and expanding global food influences reshaped their eating habits, sparking a desire for fast yet health-conscious dining options.',
          'Millennials popularized gourmet avocado toasts, sourdough loaves, protein breakfast wraps, and high-fiber multi-grain breads. They brought enthusiasm to everyday meals, seeking out organic ingredients and supporting local craft bakeries.',
          'Balancing busy work schedules with personal wellness goals, Millennials value bread as a versatile canvas for balanced, wholesome, and delicious meals.'
        ]
      },
      {
        heading: 'Generation Z: Digital Trends, Bold Taste, and Culinary Innovation',
        paragraphs: [
          'Generation Z approaches food culture through digital connection, bold experimentation, and visually engaging presentation.',
          'Inspired by social media trends, viral short-form cooking videos, and global flavors, Gen Z turns bread into playful culinary art. From fluffy cloud bread to viral garlic toast recipes and plant-based fusion sandwiches, they celebrate novelty and creativity.',
          'Online food communities and diverse global cultures continue to inspire Gen Z to discover, modify, and share innovative bread recipes with a global audience.'
        ]
      },
      {
        heading: 'The Universal Connection Across Generations',
        paragraphs: [
          'Despite differences in preparation methods, flavor profiles, and eating habits, bread remains a powerful unifying link across generations.',
          'The true beauty of bread lies in its unmatched versatility. The exact same loaf can deliver traditional morning toast, a quick midday lunch, or an elaborate gourmet creation.'
        ],
        bullets: [
          {
            title: 'Generation X',
            detail: 'Values rich tradition, comforting simplicity, and familiar homestyle recipes.'
          },
          {
            title: 'Millennials',
            detail: 'Focus on health-conscious ingredients, convenience, and artisanal sourdough quality.'
          },
          {
            title: 'Generation Z',
            detail: 'Champions visual creativity, trend-based recipes, and exciting global fusion concepts.'
          }
        ]
      },
      {
        heading: 'Looking Toward the Future of Bread',
        paragraphs: [
          'As dietary preferences, sustainability concerns, and baking techniques continue to advance, bread will firmly remain a staple of modern nutrition.',
          'From cozy family kitchens to contemporary urban cafes, bread stands as a universal food that connects generations while offering everyone the freedom to enjoy it in their own personal way.'
        ]
      }
    ],
    closingThought: 'Different generations and distinct tastes, but one timeless favorite — bread!'
  },
  {
    id: 'types-of-bread-guide',
    title: 'The Visual Bread Compendium: 12 Breads of the World Decoded',
    subtitle: 'From 24-Hour Wild Sourdough to Japanese Shokupan, Italian Ciabatta & Naan',
    category: 'encyclopedia',
    categoryLabel: 'Bread Visual Guide',
    track: 'educational',
    trackLabel: 'Educational',
    author: {
      name: 'Harleen Kaur',
      role: 'Grain & Heritage Sourcing Director',
      avatar: 'HK'
    },
    date: 'November 10, 2026',
    readTime: '6 min read',
    heroImage: '/assets/aistudio/__cbe3e62b.jpeg',
    caption: 'The Master Baker’s Visual Taxonomy: Cross-sections, crumb density, and crust variations from hearth to tandoor.',
    excerpt: 'Ever wondered why Italian ciabatta has cavernous air pockets while Japanese Shokupan shreds like cotton candy? We break down the fermentation, hydration, and flour anatomy of the world’s most celebrated loaves.',
    highlights: [
      'Visual breakdown based on our bakery archive guide poster',
      'The science of hydration percentages from 65% to 88%',
      'Why wild sourdough starter behaves differently from yeast-enriched brioche',
      'Interactive Bread Decoder: Click through crumb textures & pairing tips'
    ],
    interactiveType: 'bread-types',
    content: [
      'Bread is the oldest human synthesis of nature and patience. At its heart, every loaf on Earth begins with identical elements: flour, water, salt, and microscopic leavening. Yet change the hydration by just 10%, alter the dough temperature by 3°C, or swap wild lactobacillus starter for cooked tangzhong roux, and you transform a sturdy German rye into a cloud-soft Japanese milk loaf.',
      'In our bakehouse library in Ludhiana, we keep this illustrated compendium pinned above the shaping benches. It reminds our apprentices that every bread style carries thousands of years of geographical adaptation.',
      'Sourdough and rustic whole wheat belong to the ancient European hearth lineage: high hydration, slow wild lactic fermentation, and blistered crusts built to last for days. Italian Ciabatta was born in 1982 in Liguria specifically to rescue bakeries from French baguette dominance—using an astonishing 85% water ratio to create huge honeycomb gas pockets.',
      'Meanwhile, enriched doughs like Brioche and Challah weave rich butter or farm eggs directly into the gluten strands, turning flour into an almost pastry-like delicacy. Explore our interactive decoder below to inspect the hydration, crumb structure, and baker’s flavor secrets for each loaf.'
    ]
  },
  {
    id: 'dawn-shift-at-hearth',
    title: '3:30 AM at the Hearth: Where Every Morning Loaf Begins',
    subtitle: 'Wicker baskets, stone-deck ovens, and the magical sound of bread "singing"',
    category: 'diary',
    categoryLabel: 'Baker’s Diary',
    track: 'gourmet',
    trackLabel: 'Gourmet',
    author: {
      name: 'Gurpreet Singh',
      role: 'Master Baker & Oven Captain',
      avatar: 'GS'
    },
    date: 'November 8, 2026',
    readTime: '5 min read',
    heroImage: '/assets/aistudio/___1__7913157c.jpeg',
    caption: 'Inside our Ludhiana oven room: Fresh French baguettes and golden sourdough batards resting in woven willow baskets before dawn.',
    excerpt: 'You can hear the bread before you smell it. When a 250°C loaf hits the cooling pine racks, hairline cracks form across the blistered crust with a soft fireplace crackle. Bakers call it "the bread singing."',
    highlights: [
      'A personal look into the pre-dawn routine of our Ludhiana hearth team',
      'Why we use woven wicker baskets instead of metal trays',
      'The physics behind why crusts crackle as they release internal steam',
      'Direct dispatch from stone deck ovens to Zepto & Blinkit dark stores by 6:30 AM'
    ],
    interactiveType: 'sound-of-bread',
    content: [
      'At 3:30 AM, Ludhiana is asleep. The fog hangs low over the Grand Trunk Road. But inside our bakehouse, the stone-deck FIMAK ovens are already glowing cherry-gold at 250°C.',
      'The doughs we bake today were mixed yesterday morning. For 24 full hours, they rested in chilled fermentation chambers where wild lactic acid bacteria slowly fed on stone-milled wheat starches, developing intricate floral and hazelnut aromatic esters.',
      'When the oven doors slide open, a cloud of trapped steam billows into the room. We score each batard with a single swift stroke of a curved razor blade—the lame. That incision directs the oven spring, allowing the loaf to bloom open and form a proud, jagged "ear."',
      'Twenty-four minutes later, the peel slides under the dark mahogany loaves. We transfer them immediately into our towering willow wicker baskets. And that is when the magic happens: as cool morning air touches the scorching crust, thousands of microscopic hairline fissures erupt across the caramelized skin. It sounds exactly like a gentle, crackling wood fire. If you ever visit our bakery at 4:30 AM, close your eyes and listen: the bread is singing.'
    ]
  },
  {
    id: 'the-wooden-cooling-wall',
    title: 'The Wooden Wall: Why We Cool Loaves on Pine & Willow, Never Metal',
    subtitle: 'The forgotten art of moisture migration in artisanal hearth baking',
    category: 'craft',
    categoryLabel: 'Craft & Methodology',
    track: 'gourmet',
    trackLabel: 'Gourmet',
    author: {
      name: 'Manjit Singh',
      role: 'Founder & Chairman',
      avatar: 'MS'
    },
    date: 'October 28, 2026',
    readTime: '4 min read',
    heroImage: '/assets/aistudio/c0895350823d3ab6744b773c618d4ef6_bdd8cbce.jpg',
    caption: 'Our multi-tier seasoned wooden shelving unit: Natural timber breathes in harmony with freshly baked sourdough boules.',
    excerpt: 'Industrial bakeries drop hot bread onto chilled stainless steel conveyor belts. The result? Trapped condensation and soggy loaf bottoms. Discover why seasoned pine racks make all the difference.',
    highlights: [
      'Why hot loaves lose 12% of their weight in evaporating moisture after baking',
      'The biological difference between metal wire racks and seasoned natural wood',
      'How willow banneton baskets leave signature spirals on our boules',
      'Interactive Loaf Anatomy: Ear, Blisters, Crumb, and Base'
    ],
    interactiveType: 'baker-timeline',
    content: [
      'Look closely at our cooling wall shown in the photograph above. You will see dozens of hand-shaped boules, sourdough batards, and seeded loaves resting on seasoned slatted timber racks and in woven wicker baskets.',
      'In the early days of industrial baking, factories replaced timber with stainless steel and wire mesh. It seemed cleaner and faster. But bread is a living thermodynamic structure. When pulled from the oven, a loaf continues to lose up to 12% of its internal moisture through the crust.',
      'On cold metal, that escaping steam condenses immediately into water droplets. It pools at the base of the loaf, turning what should have been a crisp, roasted bottom crust into a clammy, leathery sponge. Bakers call this "sweating the bread."',
      'Natural pine and willow are porous. They breathe. They absorb the initial rush of vapor while allowing ambient air to circulate evenly around every curve of the boule. That is why our crust stays audibly crisp from top ear to base.'
    ]
  },
  {
    id: 'death-of-plastic-packaging',
    title: 'The Death of Plastic: Why True Bread Demands Breathable Kraft Paper',
    subtitle: 'How artificial airtight bags ruin real crust—and our micro-perforated packaging solution',
    category: 'packaging',
    categoryLabel: 'Packaging & Sourcing',
    track: 'educational',
    trackLabel: 'Educational',
    author: {
      name: 'Harleen Kaur',
      role: 'Packaging & Sustainability Lead',
      avatar: 'HK'
    },
    date: 'October 15, 2026',
    readTime: '4 min read',
    heroImage: '/assets/aistudio/f741ef94b2e760b74b9da219db06a59b_c0ba1d35.jpg',
    caption: 'Our custom paper packaging mockup: Unbleached natural kraft paper with clear cellulose window and top cinch ribbon.',
    excerpt: 'Sealing a freshly baked sourdough loaf into airtight polyethylene is the fastest way to kill its soul. Here is the engineering behind our breathable kraft paper packaging.',
    highlights: [
      'The chemistry of starch retrogradation inside sealed plastic',
      'Why grocery store breads rely on calcium propionate to prevent mold in sweaty plastic',
      'Our unbleached kraft paper with breathable micro-pores',
      'Interactive test: 24h in Plastic vs 24h in Breathable Kraft'
    ],
    interactiveType: 'crust-simulator',
    content: [
      'Walk down any standard supermarket aisle and every single loaf of bread is suffocated inside a shiny polyethylene plastic bag. It seems harmless, but to a master baker, it is heartbreak.',
      'Hearth bread has an active cellular moisture balance. The interior crumb is moist (around 45% moisture), while the blistered crust is dry and caramelized (around 12% moisture). When you seal that loaf inside non-breathable plastic, water molecules immediately migrate from the moist center to the dry crust.',
      'Within four hours, the crust becomes soft, leathery, and humid. Because trapped humidity invites mold spores to multiply, supermarket brands are forced to add chemical anti-fungal preservatives like calcium propionate (INS 282) and synthetic conditioners.',
      'At LA Americana, we refused this compromise. As shown in our packaging prototype above, we package our loaves in unbleached, food-grade kraft paper with microscopic perforations and a natural cellulose viewing strip. The paper allows excess moisture vapor to release while shielding the bread from drying winds. No soggy crusts. No chemical mold inhibitors. Just pure, honest bread.'
    ]
  }
];

export function BlogPage({ onNavigate }: BlogPageProps) {
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [trackFilter, setTrackFilter] = useState<BlogTrackFilter>('all');
  const [sortOrder, setSortOrder] = useState<BlogSortOrder>('default');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Interactive reaction counters
  const [reactions, setReactions] = useState<Record<string, { love: number; grain: number; fire: number; userReacted?: string }>>({
    'origin-of-bread-generations': { love: 264, grain: 148, fire: 112 },
    'clean-label-education-bread': { love: 312, grain: 195, fire: 144 },
    'bread-across-generations-genx-genz': { love: 289, grain: 134, fire: 176 },
    'types-of-bread-guide': { love: 142, grain: 98, fire: 67 },
    'dawn-shift-at-hearth': { love: 218, grain: 84, fire: 132 },
    'the-wooden-cooling-wall': { love: 115, grain: 136, fire: 54 },
    'death-of-plastic-packaging': { love: 184, grain: 72, fire: 89 },
  });

  // Interactive states for the 3 PDF articles
  const [activeEraIndex, setActiveEraIndex] = useState(0);
  const [activeLabelMarkerIndex, setActiveLabelMarkerIndex] = useState(0);
  const [activeGenIndex, setActiveGenIndex] = useState(0);

  // Interactive Bread Types Decoder active item
  const [activeBreadIndex, setActiveBreadIndex] = useState(0);

  // Interactive Plastic vs Kraft simulator state
  const [packagingFilterMode, setPackagingFilterMode] = useState<'kraft' | 'plastic'>('kraft');

  // Interactive audio-like bread singing toggle
  const [isSingingPlaying, setIsSingingPlaying] = useState(false);

  // Community questions & reflections
  const [communityNotes, setCommunityNotes] = useState([
    {
      id: 1,
      author: 'Priya Sharma (Chandigarh)',
      date: '2 hours ago',
      comment: 'I tried cooling my homemade sourdough on a wooden board after reading your note on pine racks—the bottom stayed crackly for 3 whole days! Question for Baker Gurpreet: do you keep your starter at room temp or fridge?',
      reply: 'Baker Gurpreet says: "Namaste Priya! In our bakery we feed our mother starter twice daily at 22°C. At home, if baking weekly, keep her in the fridge and give two warm feeds 24 hours before your dough mix!"'
    },
    {
      id: 2,
      author: 'Arjun Mehta (Delhi)',
      date: 'Yesterday',
      comment: 'That infographic of bread types is brilliant. The Shokupan tangzhong method blew my mind—never knew milk bread had cooked flour paste!',
      reply: 'Harleen says: "So glad you enjoyed it Arjun! The tangzhong technique locks in water without creating heavy gluten, which is why it shreds so softly."'
    }
  ]);
  const [newNoteAuthor, setNewNoteAuthor] = useState('');
  const [newNoteCity, setNewNoteCity] = useState('');
  const [newNoteText, setNewNoteText] = useState('');
  const [noteSubmitted, setNoteSubmitted] = useState(false);

  const [copiedShare, setCopiedShare] = useState(false);

  const activePost = useMemo(() => {
    return INITIAL_BLOG_POSTS.find((p) => p.id === selectedPostId) || null;
  }, [selectedPostId]);

  const filteredPosts = useMemo(() => {
    return sortAndFilterBlogPosts(INITIAL_BLOG_POSTS, {
      trackFilter,
      sortOrder,
      selectedCategory,
      searchQuery
    });
  }, [trackFilter, sortOrder, selectedCategory, searchQuery]);

  const educationalCount = useMemo(
    () => INITIAL_BLOG_POSTS.filter((p) => p.track === 'educational').length,
    []
  );
  const gourmetCount = useMemo(
    () => INITIAL_BLOG_POSTS.filter((p) => p.track === 'gourmet').length,
    []
  );

  const handleReaction = (postId: string, type: 'love' | 'grain' | 'fire') => {
    setReactions((prev) => {
      const current = prev[postId] || { love: 0, grain: 0, fire: 0 };
      const wasReacted = current.userReacted === type;
      return {
        ...prev,
        [postId]: {
          ...current,
          [type]: wasReacted ? current[type] - 1 : current[type] + 1,
          userReacted: wasReacted ? undefined : type
        }
      };
    });
  };

  const handleAddCommunityNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteAuthor.trim() || !newNoteText.trim()) return;

    const newEntry = {
      id: Date.now(),
      author: `${newNoteAuthor.trim()} ${newNoteCity ? `(${newNoteCity.trim()})` : ''}`,
      date: 'Just now',
      comment: newNoteText.trim(),
      reply: 'Bakehouse Desk: "Thank you for sharing your reflection! Baker Gurpreet and our hearth team read every message before the 3:30 AM bake."'
    };

    setCommunityNotes([newEntry, ...communityNotes]);
    setNewNoteAuthor('');
    setNewNoteCity('');
    setNewNoteText('');
    setNoteSubmitted(true);
    setTimeout(() => setNoteSubmitted(false), 5000);
  };

  return (
    <div className="bg-[#FAF8F5] py-10 sm:py-16 text-[#2B2623]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
        
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex items-center justify-between text-xs text-[#8C8072]">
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
            <span className="text-[#2B2623] font-medium">Bakehouse Blog & Field Stories</span>
            {activePost && (
              <>
                <span>/</span>
                <span className="text-[#5C6B52] font-semibold truncate max-w-xs">{activePost.title}</span>
              </>
            )}
          </div>

          {activePost && (
            <button
              type="button"
              onClick={() => setSelectedPostId(null)}
              className="flex items-center gap-1.5 text-xs text-[#5C6B52] hover:text-[#2B2623] font-medium cursor-pointer"
            >
              <ArrowRight className="w-3.5 h-3.5 rotate-180" />
              <span>Back to all blog stories</span>
            </button>
          )}
        </nav>

        {/* Masthead Header */}
        <div className="border-b border-[#E7DEC9] pb-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.24em] font-semibold text-[#5C6B52] mb-3">
                <BookOpen className="w-4 h-4 text-[#5C6B52]" />
                <span>The LA Americana Bakehouse Blog · Stories from the Hearth</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-[#2B2623] font-normal leading-[1.08]">
                Flour on our aprons, <br />
                <span className="italic font-light">stories from the oven.</span>
              </h1>
              <p className="mt-4 text-sm sm:text-base text-[#6E6356] font-light leading-relaxed">
                Step inside our Ludhiana bakery. Explore the origin of bread across civilizations, our Clean Label education guide, how Gen X, Millennials, and Gen Z enjoy their daily loaf, and dispatches from our 3:30 AM hearth shift.
              </p>

              {/* Quick Above-the-Fold Educational & Gourmet Blog Sorter */}
              <div className="mt-6 pt-5 border-t border-[#E7DEC9] flex flex-wrap items-center gap-3">
                <span className="text-[11px] uppercase tracking-[0.18em] font-bold text-[#394F3B] flex items-center gap-1.5">
                  <ArrowUpDown className="w-3.5 h-3.5" />
                  <span>Sort Blogs:</span>
                </span>
                <div className="inline-flex rounded-full bg-[#EFE7D8] p-1 border border-[#DFD3BF]">
                  <button
                    type="button"
                    onClick={() => {
                      setTrackFilter('all');
                      setSelectedPostId(null);
                    }}
                    className={`px-3.5 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                      trackFilter === 'all'
                        ? 'bg-[#2B2623] text-white shadow-2xs'
                        : 'text-[#574C40] hover:text-[#2B2623]'
                    }`}
                  >
                    All ({INITIAL_BLOG_POSTS.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setTrackFilter('educational');
                      setSelectedPostId(null);
                    }}
                    className={`px-3.5 py-1 rounded-full text-xs font-semibold flex items-center gap-1 transition-all cursor-pointer ${
                      trackFilter === 'educational'
                        ? 'bg-[#394F3B] text-white shadow-2xs'
                        : 'text-[#394F3B] hover:bg-[#394F3B]/10'
                    }`}
                  >
                    <GraduationCap className="w-3.5 h-3.5" />
                    <span>Educational ({educationalCount})</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setTrackFilter('gourmet');
                      setSelectedPostId(null);
                    }}
                    className={`px-3.5 py-1 rounded-full text-xs font-semibold flex items-center gap-1 transition-all cursor-pointer ${
                      trackFilter === 'gourmet'
                        ? 'bg-[#8C743D] text-white shadow-2xs'
                        : 'text-[#8C743D] hover:bg-[#8C743D]/10'
                    }`}
                  >
                    <UtensilsCrossed className="w-3.5 h-3.5" />
                    <span>Gourmet ({gourmetCount})</span>
                  </button>
                </div>

                <select
                  aria-label="Quick sort blog order by Educational or Gourmet"
                  value={sortOrder}
                  onChange={(e) => {
                    setSortOrder(e.target.value as BlogSortOrder);
                    setSelectedPostId(null);
                  }}
                  className="bg-white border border-[#DFD3BF] rounded-full px-3.5 py-1.5 text-xs font-semibold text-[#2B2623] focus:outline-hidden cursor-pointer shadow-2xs"
                >
                  <option value="default">Order: Featured Default</option>
                  <option value="educational-first">Order: Educational First</option>
                  <option value="gourmet-first">Order: Gourmet First</option>
                </select>
              </div>
            </div>

            {/* Quick Sourdough Factoid & PDF Archive Box */}
            <div className="bg-[#EFE7D8] p-4 sm:p-5 border border-[#DFD3BF] max-w-sm shrink-0 space-y-2.5">
              <span className="text-[10px] uppercase tracking-wider font-semibold text-[#8C743D] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Featured 3-Part Editorial Series</span>
              </span>
              <p className="text-xs text-[#574C40] leading-relaxed">
                Read our latest 3-chapter chronicle on the Origin of Bread, Clean Label Education, and Bread Across Generations.
              </p>
              <a
                href="/assets/aistudio/1111_089c9665.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider font-semibold text-[#5C6B52] hover:text-[#2B2623] underline"
              >
                <span>Open Original PDF Compendium</span>
                <ArrowRight className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* VIEW 1: FULL EXPANDED ARTICLE VIEW (When user clicks on a post)          */}
        {/* ========================================================================= */}
        {activePost ? (
          <article className="space-y-10 animate-in fade-in duration-300">
            {/* Post Header */}
            <div className="space-y-4 max-w-4xl">
              <div className="flex flex-wrap items-center gap-3 text-xs text-[#8C8072]">
                <span
                  className={`px-2.5 py-0.5 text-white uppercase tracking-wider font-semibold text-[10px] flex items-center gap-1 ${
                    activePost.track === 'educational' ? 'bg-[#394F3B]' : 'bg-[#8C743D]'
                  }`}
                >
                  {activePost.track === 'educational' ? (
                    <GraduationCap className="w-3 h-3" />
                  ) : (
                    <UtensilsCrossed className="w-3 h-3" />
                  )}
                  {activePost.trackLabel}
                </span>
                <span className="px-2.5 py-0.5 bg-[#2B2623] text-white uppercase tracking-wider font-semibold text-[10px]">
                  {activePost.categoryLabel}
                </span>
                <span>·</span>
                <span className="flex items-center gap-1 text-[#5C6B52] font-medium">
                  <Calendar className="w-3.5 h-3.5" />
                  {activePost.date}
                </span>
                <span>·</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {activePost.readTime}
                </span>
                {activePost.pdfUrl && (
                  <>
                    <span>·</span>
                    <a
                      href={activePost.pdfUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#5C6B52] hover:underline font-medium"
                    >
                      View Source PDF ↗
                    </a>
                  </>
                )}
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#2B2623] leading-tight">
                {activePost.title}
              </h1>

              <p className="text-base sm:text-lg text-[#6E6356] font-light italic leading-relaxed">
                {activePost.subtitle}
              </p>

              {/* Author Byline */}
              <div className="flex items-center gap-3 pt-3 border-t border-[#EAE0D0]">
                <div className="w-9 h-9 rounded-full bg-[#5C6B52] text-white flex items-center justify-center text-xs font-semibold">
                  {activePost.author.avatar}
                </div>
                <div className="text-xs">
                  <p className="font-semibold text-[#2B2623]">{activePost.author.name}</p>
                  <p className="text-[#8C8072] font-light">{activePost.author.role}</p>
                </div>
              </div>
            </div>

            {/* Featured Hero Photo (Authentic from user uploads / PDF) */}
            <div className="space-y-2">
              <div className="relative overflow-hidden bg-[#E6DCCB] border border-[#DDD0BC] shadow-md max-h-[580px] flex items-center justify-center">
                <img
                  src={activePost.heroImage}
                  alt={activePost.title}
                  className="w-full h-auto max-h-[580px] object-contain object-center"
                />
              </div>
              <p className="text-xs text-[#7A6E5F] italic text-center font-light">
                {activePost.caption}
              </p>
            </div>

            {/* Key Article Takeaways Callout */}
            <div className="bg-[#F3EDE2] border-l-4 border-[#5C6B52] p-5 sm:p-6 space-y-2">
              <h3 className="text-xs uppercase tracking-wider font-semibold text-[#5C6B52] flex items-center gap-1.5">
                <Wheat className="w-3.5 h-3.5" />
                <span>Baker’s Core Takeaways</span>
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-[13px] text-[#4A4035]">
                {activePost.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-[#5C6B52] font-bold">✓</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Main Long-Form Article Body & Structured Sections */}
            <div className="max-w-4xl space-y-8 text-sm sm:text-base text-[#383129] font-light leading-relaxed">
              <div className="space-y-5">
                {activePost.content.map((paragraph, pIdx) => (
                  <p key={pIdx}>{paragraph}</p>
                ))}
              </div>

              {activePost.sections &&
                activePost.sections.map((section, sIdx) => (
                  <section key={sIdx} className="space-y-4 pt-4 border-t border-[#ECE2D0]">
                    <h2 className="text-2xl sm:text-3xl font-serif text-[#2B2623] font-normal">
                      {section.heading}
                    </h2>
                    <div className="space-y-4">
                      {section.paragraphs.map((p, idx) => (
                        <p key={idx}>{p}</p>
                      ))}
                    </div>

                    {section.bullets && (
                      <ul className="grid grid-cols-1 gap-3 pt-2">
                        {section.bullets.map((b, bIdx) => (
                          <li
                            key={bIdx}
                            className="bg-[#FAF6EE] border border-[#E4D9C4] p-4 text-xs sm:text-sm"
                          >
                            <strong className="font-semibold text-[#2B2623] block sm:inline">
                              • {b.title}:{' '}
                            </strong>
                            <span className="text-[#54483C]">{b.detail}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}

              {activePost.closingThought && (
                <div className="p-6 bg-[#2B2623] text-[#FAF8F5] border-l-4 border-[#8C743D] space-y-1.5">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#D6CBB8] font-semibold block">
                    Closing Thought
                  </span>
                  <p className="text-base sm:text-lg font-serif italic text-white leading-relaxed">
                    “{activePost.closingThought}”
                  </p>
                </div>
              )}
            </div>

            {/* ============================================================= */}
            {/* DYNAMIC INTERACTIVE COMPONENT MATCHING THIS SPECIFIC POST    */}
            {/* ============================================================= */}

            {/* INTERACTIVE A: ORIGIN OF BREAD TIMELINE (For PDF Post 1) */}
            {activePost.interactiveType === 'origin-timeline' && (
              <div className="my-10 bg-white border border-[#DFD4BF] p-6 sm:p-8 space-y-6 shadow-sm">
                <div>
                  <span className="text-[10px] uppercase tracking-wider font-semibold text-[#8C743D]">
                    Interactive Historical Journey
                  </span>
                  <h3 className="text-xl sm:text-2xl font-serif text-[#2B2623]">
                    Explore the 5 Eras of Human Bread-Making
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {[
                    {
                      era: '10,000 BCE · Prehistory',
                      title: 'Stone Tools & Hot Embers',
                      summary:
                        'Early agricultural communities harvested wild grains, ground them on saddle querns, mixed with water, and baked unleavened flatbreads directly over hot hearth embers.'
                    },
                    {
                      era: '3,000 BCE · Ancient Egypt',
                      title: 'Birth of Wild Sourdough & Clay Ovens',
                      summary:
                        'Along the Fertile Crescent and Nile, Egyptian bakers mastered wild yeast fermentation—discovering that resting dough created airy, digestible loaves baked inside beehive clay ovens.'
                    },
                    {
                      era: 'Pre-Industrial · Village Hearths',
                      title: 'Communal Wood-Fired Ovens',
                      summary:
                        'Families gathered to mill local grains, hand-knead dough with four honest ingredients (flour, water, salt, natural starter), and share neighborhood wood-fired stone ovens.'
                    },
                    {
                      era: '19th–20th Century · Industrial Era',
                      title: 'Roller Milling & Fast Yeasts',
                      summary:
                        'Steel roller mills and standardized commercial yeasts enabled rapid mass production of refined white loaves—trading slow fermentation for speed and shelf convenience.'
                    },
                    {
                      era: 'Today · The Artisanal Renaissance',
                      title: 'Craft Sourdough Meets Daily Convenience',
                      summary:
                        'Modern eaters blend heritage craft with everyday life—choosing 24-hour wild sourdough, stone-milled whole wheat, and multigrain loaves free of synthetic preservatives.'
                    }
                  ].map((item, idx, arr) => (
                    <button
                      key={item.era}
                      type="button"
                      onClick={() => setActiveEraIndex(idx)}
                      className={`px-3.5 py-2 text-xs transition-all cursor-pointer ${
                        activeEraIndex === idx
                          ? 'bg-[#2B2623] text-white font-semibold'
                          : 'bg-[#F4ECE0] hover:bg-[#EAE0CF] text-[#4F4438] border border-[#D5C9B4]'
                      }`}
                    >
                      {item.era}
                    </button>
                  ))}
                </div>

                {(() => {
                  const eras = [
                    {
                      era: '10,000 BCE · Prehistory',
                      title: 'Stone Tools & Hot Embers',
                      summary:
                        'Early agricultural communities harvested wild grains, ground them on saddle querns, mixed with water, and baked unleavened flatbreads directly over hot hearth embers.'
                    },
                    {
                      era: '3,000 BCE · Ancient Egypt',
                      title: 'Birth of Wild Sourdough & Clay Ovens',
                      summary:
                        'Along the Fertile Crescent and Nile, Egyptian bakers mastered wild yeast fermentation—discovering that resting dough created airy, digestible loaves baked inside beehive clay ovens.'
                    },
                    {
                      era: 'Pre-Industrial · Village Hearths',
                      title: 'Communal Wood-Fired Ovens',
                      summary:
                        'Families gathered to mill local grains, hand-knead dough with four honest ingredients (flour, water, salt, natural starter), and share neighborhood wood-fired stone ovens.'
                    },
                    {
                      era: '19th–20th Century · Industrial Era',
                      title: 'Roller Milling & Fast Yeasts',
                      summary:
                        'Steel roller mills and standardized commercial yeasts enabled rapid mass production of refined white loaves—trading slow fermentation for speed and shelf convenience.'
                    },
                    {
                      era: 'Today · The Artisanal Renaissance',
                      title: 'Craft Sourdough Meets Daily Convenience',
                      summary:
                        'Modern eaters blend heritage craft with everyday life—choosing 24-hour wild sourdough, stone-milled whole wheat, and multigrain loaves free of synthetic preservatives.'
                    }
                  ];
                  const activeEra = eras[activeEraIndex] || eras[0];
                  return (
                    <div className="p-5 bg-[#FAF6EE] border border-[#E4D9C4] space-y-2">
                      <span className="text-[10px] uppercase tracking-widest font-mono font-bold text-[#5C6B52]">
                        {activeEra.era}
                      </span>
                      <h4 className="text-xl font-serif text-[#2B2623]">{activeEra.title}</h4>
                      <p className="text-xs sm:text-sm text-[#54483C] leading-relaxed">
                        {activeEra.summary}
                      </p>
                    </div>
                  );
                })()}
              </div>
            )}

            {/* INTERACTIVE B: CLEAN LABEL INSPECTOR (For PDF Post 2) */}
            {activePost.interactiveType === 'clean-label-inspector' && (
              <div className="my-10 bg-white border border-[#DFD4BF] p-6 sm:p-8 space-y-6 shadow-sm">
                <div>
                  <span className="text-[10px] uppercase tracking-wider font-semibold text-[#8C743D]">
                    Interactive Label Literacy Tool
                  </span>
                  <h3 className="text-xl sm:text-2xl font-serif text-[#2B2623]">
                    Flip the Loaf Over: Inspect the 6 Clean Label Quality Markers
                  </h3>
                </div>

                {(() => {
                  const markers = [
                    {
                      name: '1. Ingredient Order & Quality',
                      clean: 'Starts with 100% Stone-Ground Whole Wheat, Ancient Spelt, or Unbleached Flour as the #1 ingredient by weight.',
                      avoid: 'Starts with refined bleached maida and synthetic gluten improvers.'
                    },
                    {
                      name: '2. Whole Grain Certification',
                      clean: 'Genuine intact whole grain with bran and wheat germ preserved for naturalgolden-brown crumb.',
                      avoid: 'Refined white bread dyed dark with Caramel Color (INS 150) or molasses to look like brown bread.'
                    },
                    {
                      name: '3. Added Sugars & Sweeteners',
                      clean: 'Zero High-Fructose Corn Syrup or artificial sweeteners; natural grain sweetness from slow enzymatic fermentation.',
                      avoid: 'Hidden liquid glucose, invert sugar syrups, or synthetic sucralose.'
                    },
                    {
                      name: '4. Sodium Levels',
                      clean: 'Balanced mineral sea salt (approx. 1.8% baker’s ratio) solely for gluten structure and flavor depth.',
                      avoid: 'Excessive hidden sodium salts used alongside chemical flavor enhancers.'
                    },
                    {
                      name: '5. Preservatives & Emulsifiers',
                      clean: 'Preserved naturally through organic lactic and acetic acids from 24-hour wild sourdough fermentation.',
                      avoid: 'Calcium Propionate (INS 282), Azodicarbonamide, and synthetic mono- and diglycerides.'
                    },
                    {
                      name: '6. Macronutrient Profile',
                      clean: 'High natural dietary fiber (6g–8.5g per 100g) and plant protein for steady glycemic energy.',
                      avoid: 'Low-fiber empty carbohydrates that trigger rapid blood sugar spikes.'
                    }
                  ];
                  const current = markers[activeLabelMarkerIndex] || markers[0];
                  return (
                    <>
                      <div className="flex flex-wrap gap-2">
                        {markers.map((m, idx) => (
                          <button
                            key={m.name}
                            type="button"
                            onClick={() => setActiveLabelMarkerIndex(idx)}
                            className={`px-3 py-1.5 text-xs transition-all cursor-pointer ${
                              activeLabelMarkerIndex === idx
                                ? 'bg-[#5C6B52] text-white font-semibold'
                                : 'bg-[#F4ECE0] hover:bg-[#EAE0CF] text-[#4F4438] border border-[#D5C9B4]'
                            }`}
                          >
                            {m.name}
                          </button>
                        ))}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="p-5 bg-[#FAF6EE] border border-[#5C6B52]/40 space-y-2">
                          <span className="text-xs font-bold uppercase tracking-wider text-[#5C6B52] block">
                            ✓ Clean Label Standard
                          </span>
                          <p className="text-xs sm:text-sm text-[#383129] leading-relaxed">
                            {current.clean}
                          </p>
                        </div>
                        <div className="p-5 bg-[#FDF2F2] border border-[#8C3A3A]/40 space-y-2">
                          <span className="text-xs font-bold uppercase tracking-wider text-[#8C3A3A] block">
                            ✕ Ultra-Processed Warning Sign
                          </span>
                          <p className="text-xs sm:text-sm text-[#5C2E2E] leading-relaxed">
                            {current.avoid}
                          </p>
                        </div>
                      </div>
                    </>
                  );
                })()}
              </div>
            )}

            {/* INTERACTIVE C: GENERATIONS EXPLORER (For PDF Post 3) */}
            {activePost.interactiveType === 'generations-explorer' && (
              <div className="my-10 bg-white border border-[#DFD4BF] p-6 sm:p-8 space-y-6 shadow-sm">
                <div>
                  <span className="text-[10px] uppercase tracking-wider font-semibold text-[#8C743D]">
                    Interactive Cultural Matrix
                  </span>
                  <h3 className="text-xl sm:text-2xl font-serif text-[#2B2623]">
                    How Gen X, Millennials & Gen Z Break Bread
                  </h3>
                </div>

                {(() => {
                  const gens = [
                    {
                      label: 'Generation X',
                      Philosophy: 'Honoring Tradition & Daily Comfort',
                      signatureDish: 'Thick Golden Buttered Toast with Morning Chai or Fruit Jam',
                      favoriteLoaf: '100% Whole Wheat Sourdough & Classic Hearth Loaf',
                      note: 'Values unpretentious comfort, household stability, and wholesome home cooking that brings the family around the table.'
                    },
                    {
                      label: 'Millennials',
                      Philosophy: 'Balancing Convenience & Culinary Creativity',
                      signatureDish: 'Green Goddess Avocado Toast, Grilled Panini & Protein Breakfast Wraps',
                      favoriteLoaf: 'Seeded Multigrain & Classic Wild Sourdough',
                      note: 'Seek organic, clean-label ingredients and high-fiber artisan breads that fit active schedules and wellness goals.'
                    },
                    {
                      label: 'Generation Z',
                      Philosophy: 'Digital Trends, Bold Taste & Culinary Innovation',
                      signatureDish: 'Air-Fryer Cheesy Garlic Baguette Boats, Whipped Ricotta Tartines & Cafe Matcha Pairings',
                      favoriteLoaf: 'Rustic Ciabatta, French Baguette & Cranberry Walnut',
                      note: 'Turns bread into camera-ready culinary art inspired by global flavors and viral plant-based fusion recipes.'
                    }
                  ];
                  const activeGen = gens[activeGenIndex] || gens[0];
                  return (
                    <>
                      <div className="grid grid-cols-3 gap-2">
                        {gens.map((g, idx) => (
                          <button
                            key={g.label}
                            type="button"
                            onClick={() => setActiveGenIndex(idx)}
                            className={`py-2.5 px-3 text-xs uppercase tracking-wider font-semibold transition-all cursor-pointer ${
                              activeGenIndex === idx
                                ? 'bg-[#2B2623] text-white'
                                : 'bg-[#F4ECE0] text-[#4F4438] hover:bg-[#EAE0CF] border border-[#D5C9B4]'
                            }`}
                          >
                            {g.label}
                          </button>
                        ))}
                      </div>

                      <div className="p-6 bg-[#FAF6EE] border border-[#E4D9C4] space-y-3">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E8DEC9] pb-3">
                          <h4 className="text-2xl font-serif text-[#2B2623]">{activeGen.label}</h4>
                          <span className="text-xs uppercase tracking-wider font-semibold text-[#5C6B52]">
                            {activeGen.Philosophy}
                          </span>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                          <div>
                            <strong className="text-[#2B2623] block mb-1">Signature Preparation:</strong>
                            <p className="text-[#54483C]">{activeGen.signatureDish}</p>
                          </div>
                          <div>
                            <strong className="text-[#2B2623] block mb-1">Go-To Bakehouse Loaf:</strong>
                            <p className="text-[#54483C]">{activeGen.favoriteLoaf}</p>
                          </div>
                        </div>
                        <p className="text-xs text-[#615548] italic pt-2 border-t border-[#ECE2D0]">
                          {activeGen.note}
                        </p>
                      </div>
                    </>
                  );
                })()}
              </div>
            )}

            {/* INTERACTIVE 1: BREAD TYPES DECODER (For Visual Compendium Post) */}
            {activePost.interactiveType === 'bread-types' && (
              <div className="my-10 bg-white border border-[#DFD4BF] p-6 sm:p-8 space-y-6 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#EFE7D8]">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider font-semibold text-[#8C743D]">
                      Interactive Decoder
                    </span>
                    <h3 className="text-xl sm:text-2xl font-serif text-[#2B2623]">
                      Click Any Bread to Inspect Its Crumb, Hydration & Sourcing
                    </h3>
                  </div>
                  <span className="text-xs text-[#5C6B52] font-medium bg-[#EFE8DA] px-3 py-1 rounded-xs self-start sm:self-auto">
                    {BREAD_TYPES_DATA.length} Hearth Styles
                  </span>
                </div>

                {/* Bread Type Selector Pills */}
                <div className="flex flex-wrap gap-2">
                  {BREAD_TYPES_DATA.map((bread, bIdx) => (
                    <button
                      key={bread.name}
                      type="button"
                      onClick={() => setActiveBreadIndex(bIdx)}
                      className={`px-3 py-1.5 text-xs transition-all cursor-pointer ${
                        activeBreadIndex === bIdx
                          ? 'bg-[#2B2623] text-white font-semibold shadow-2xs'
                          : 'bg-[#F4ECE0] hover:bg-[#EAE0CF] text-[#4F4438] border border-[#D5C9B4]'
                      }`}
                    >
                      {bread.name}
                    </button>
                  ))}
                </div>

                {/* Active Bread Profile Card */}
                {BREAD_TYPES_DATA[activeBreadIndex] && (
                  <div className="bg-[#FAF6EE] border border-[#E4D9C4] p-6 space-y-4 animate-in fade-in duration-200">
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-[#E8DEC9] pb-3">
                      <div>
                        <h4 className="text-2xl font-serif text-[#2B2623]">
                          {BREAD_TYPES_DATA[activeBreadIndex].name}
                        </h4>
                        <p className="text-xs text-[#7A6E5F] italic">
                          Origin: {BREAD_TYPES_DATA[activeBreadIndex].origin}
                        </p>
                      </div>
                      <span className="text-xs uppercase font-mono font-bold text-[#5C6B52]">
                        Hydration: {BREAD_TYPES_DATA[activeBreadIndex].hydration}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                      <div className="space-y-1">
                        <strong className="block text-[#2B2623] font-medium">Fermentation & Leaven:</strong>
                        <p className="text-[#615548] leading-relaxed">{BREAD_TYPES_DATA[activeBreadIndex].ferment}</p>
                      </div>

                      <div className="space-y-1">
                        <strong className="block text-[#2B2623] font-medium">Crust & Crumb Texture:</strong>
                        <p className="text-[#615548] leading-relaxed">
                          Crust: {BREAD_TYPES_DATA[activeBreadIndex].crust} <br />
                          Crumb: {BREAD_TYPES_DATA[activeBreadIndex].crumb}
                        </p>
                      </div>

                      <div className="space-y-1 sm:col-span-2">
                        <strong className="block text-[#2B2623] font-medium">Recommended Kitchen Pairing:</strong>
                        <p className="text-[#615548] leading-relaxed">{BREAD_TYPES_DATA[activeBreadIndex].pairing}</p>
                      </div>

                      <div className="p-3 bg-[#EFE8DA] border-l-2 border-[#5C6B52] sm:col-span-2 text-xs text-[#453C32] italic">
                        "{BREAD_TYPES_DATA[activeBreadIndex].bakerNote}"
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* INTERACTIVE 2: PACKAGING SIMULATOR (For Plastic vs Kraft Post) */}
            {activePost.interactiveType === 'crust-simulator' && (
              <div className="my-10 bg-white border border-[#DFD4BF] p-6 sm:p-8 space-y-6 shadow-sm">
                <div>
                  <span className="text-[10px] uppercase tracking-wider font-semibold text-[#8C743D]">
                    Laboratory Demonstration
                  </span>
                  <h3 className="text-xl sm:text-2xl font-serif text-[#2B2623]">
                    What Happens to a Loaf After 24 Hours?
                  </h3>
                  <p className="text-xs text-[#7A6E5F] mt-1">
                    Toggle between standard supermarket plastic wrap and our breathable craft paper bag:
                  </p>
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setPackagingFilterMode('kraft')}
                    className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                      packagingFilterMode === 'kraft'
                        ? 'bg-[#5C6B52] text-white shadow-xs'
                        : 'bg-[#F2ECE1] text-[#695D4F] hover:bg-[#EAE0D0]'
                    }`}
                  >
                    LA Americana Breathable Kraft Paper
                  </button>
                  <button
                    type="button"
                    onClick={() => setPackagingFilterMode('plastic')}
                    className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                      packagingFilterMode === 'plastic'
                        ? 'bg-[#8C3A3A] text-white shadow-xs'
                        : 'bg-[#F2ECE1] text-[#695D4F] hover:bg-[#EAE0D0]'
                    }`}
                  >
                    Supermarket Plastic Bag
                  </button>
                </div>

                {packagingFilterMode === 'kraft' ? (
                  <div className="p-5 bg-[#FAF6EE] border border-[#5C6B52]/40 space-y-3">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#5C6B52] uppercase tracking-wider">
                      <span>✓ Result: Crisp Hearth Exterior Preserved</span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#473E34] leading-relaxed">
                      Micro-perforated unbleached wood fibers allow hot internal water vapor to escape into the room without condensing. The blistered crust retains its brittle snap, while the dense crumb remains tender and protected from dry air. No synthetic chemical mold preservatives needed.
                    </p>
                  </div>
                ) : (
                  <div className="p-5 bg-[#FDF2F2] border border-[#8C3A3A]/40 space-y-3">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#8C3A3A] uppercase tracking-wider">
                      <span>✕ Result: Rubbery, Steamed Crust</span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#5C2E2E] leading-relaxed">
                      Impermeable polyethylene traps 100% of the moisture vapor. Within 3 hours, water pools against the inner plastic walls, turning the crackling crust soft and damp. To prevent premature mold formation in this damp environment, commercial bakeries are forced to inject chemical additives like Calcium Propionate (INS 282).
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* INTERACTIVE 3: BREAD SINGING SOUNDBOARD (For 3:30 AM Shift Post) */}
            {activePost.interactiveType === 'sound-of-bread' && (
              <div className="my-10 bg-[#2B2623] text-white p-6 sm:p-8 space-y-5 shadow-md">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-[#8C743D] font-mono font-semibold">
                      Sensory Bakehouse Experience
                    </span>
                    <h3 className="text-2xl font-serif">
                      The Sound of Bread Singing
                    </h3>
                    <p className="text-xs text-[#C8BDAE] font-light mt-1 max-w-xl leading-relaxed">
                      When a 250°C loaf hits the cooling willow baskets, thermal shock forms microscopic fissures across the crust. Click below to experience the sensory log:
                    </p>
                  </div>
                  <Volume2 className="w-8 h-8 text-[#8C743D] shrink-0" />
                </div>

                <div className="p-4 bg-white/5 border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="space-y-1 text-xs">
                    <span className="text-[#8C743D] font-mono">Bakehouse Audio Simulation:</span>
                    <p className="text-[#E5DAC8] font-light">
                      {isSingingPlaying
                        ? '♪ [Crackling, popping hairline crust contractions echoing through the 4:00 AM bakehouse] ♪'
                        : 'Simulates the gentle crackle of cooling hearth batards.'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsSingingPlaying(!isSingingPlaying)}
                    className="px-4 py-2 bg-[#FAF8F5] text-[#2B2623] hover:bg-white text-xs font-semibold uppercase tracking-wider shrink-0 transition-colors cursor-pointer"
                  >
                    {isSingingPlaying ? 'Pause Singing Audio' : 'Play Singing Sound'}
                  </button>
                </div>
              </div>
            )}

            {/* Interactive Reader Reactions Bar */}
            <div className="py-6 border-y border-[#EAE0D0] flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-[#4A4035] mr-2">React to this story:</span>
                
                <button
                  type="button"
                  onClick={() => handleReaction(activePost.id, 'love')}
                  className={`px-3 py-1.5 text-xs rounded-2xs border flex items-center gap-1.5 transition-all cursor-pointer ${
                    reactions[activePost.id]?.userReacted === 'love'
                      ? 'bg-[#5C6B52] border-[#5C6B52] text-white'
                      : 'bg-white border-[#DDD0BC] text-[#4A4035] hover:bg-[#F2ECE1]'
                  }`}
                >
                  <span>🍞</span>
                  <span>Loved it</span>
                  <span className="font-mono text-[10px] ml-1 font-bold">
                    {reactions[activePost.id]?.love || 0}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handleReaction(activePost.id, 'grain')}
                  className={`px-3 py-1.5 text-xs rounded-2xs border flex items-center gap-1.5 transition-all cursor-pointer ${
                    reactions[activePost.id]?.userReacted === 'grain'
                      ? 'bg-[#8C743D] border-[#8C743D] text-white'
                      : 'bg-white border-[#DDD0BC] text-[#4A4035] hover:bg-[#F2ECE1]'
                  }`}
                >
                  <span>🌾</span>
                  <span>Grain Nerd</span>
                  <span className="font-mono text-[10px] ml-1 font-bold">
                    {reactions[activePost.id]?.grain || 0}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handleReaction(activePost.id, 'fire')}
                  className={`px-3 py-1.5 text-xs rounded-2xs border flex items-center gap-1.5 transition-all cursor-pointer ${
                    reactions[activePost.id]?.userReacted === 'fire'
                      ? 'bg-[#2B2623] border-[#2B2623] text-white'
                      : 'bg-white border-[#DDD0BC] text-[#4A4035] hover:bg-[#F2ECE1]'
                  }`}
                >
                  <span>🔥</span>
                  <span>Baked today</span>
                  <span className="font-mono text-[10px] ml-1 font-bold">
                    {reactions[activePost.id]?.fire || 0}
                  </span>
                </button>
              </div>

              <div className="flex items-center gap-3 text-xs text-[#6B5E4F]">
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(window.location.href);
                    setCopiedShare(true);
                    setTimeout(() => setCopiedShare(false), 2500);
                  }}
                  className="flex items-center gap-1 hover:text-[#2B2623] cursor-pointer"
                >
                  {copiedShare ? <Check className="w-3.5 h-3.5 text-[#5C6B52]" /> : <Share2 className="w-3.5 h-3.5" />}
                  <span>{copiedShare ? 'Link Copied' : 'Share Story'}</span>
                </button>
              </div>
            </div>

            {/* Next / Previous Story Links */}
            <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => setSelectedPostId(null)}
                className="text-xs uppercase tracking-widest text-[#5C6B52] font-semibold hover:underline cursor-pointer"
              >
                ← Return to All Blog Stories
              </button>
              <button
                type="button"
                onClick={() => onNavigate('breads')}
                className="text-xs uppercase tracking-widest text-[#2B2623] font-semibold hover:underline cursor-pointer"
              >
                Explore Our 24 Hearth Breads →
              </button>
            </div>
          </article>
        ) : (
          /* ========================================================================= */
          /* VIEW 2: BLOG STORIES GRID & INTERACTIVE COMMUNITY FEED                   */
          /* ========================================================================= */
          <div className="space-y-12">
            
            {/* Educational & Gourmet Blog Sorter + Search & Category Filter Toolbar */}
            <div className="bg-[#F2ECE0] border border-[#DFD3BE] p-4 sm:p-6 space-y-5">
              {/* Primary Sorter Row: Educational vs. Gourmet */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-[#E2D6C1]">
                <div className="space-y-1">
                  <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#394F3B] flex items-center gap-1.5">
                    <ArrowUpDown className="w-3.5 h-3.5" />
                    <span>Blog Sorter · Educational & Gourmet</span>
                  </span>
                  <p className="text-xs text-[#665B4E]">
                    Sort or filter our bakehouse stories by <strong className="text-[#2B2623]">Educational</strong> (clean-label literacy, grain history, bread science) or <strong className="text-[#2B2623]">Gourmet</strong> (artisanal pairings, food culture, hearth craft).
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                  {/* Track Filter Buttons: All / Educational / Gourmet */}
                  <div className="inline-flex rounded-lg bg-white p-1 border border-[#D5C8B2] shadow-2xs" role="group" aria-label="Filter blogs by Educational or Gourmet">
                    <button
                      type="button"
                      onClick={() => setTrackFilter('all')}
                      className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all cursor-pointer ${
                        trackFilter === 'all'
                          ? 'bg-[#2B2623] text-white shadow-2xs'
                          : 'text-[#5F5448] hover:text-[#2B2623]'
                      }`}
                    >
                      All ({INITIAL_BLOG_POSTS.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => setTrackFilter('educational')}
                      className={`px-3 py-1.5 rounded-md text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                        trackFilter === 'educational'
                          ? 'bg-[#394F3B] text-white shadow-2xs'
                          : 'text-[#394F3B] hover:bg-[#394F3B]/10'
                      }`}
                    >
                      <GraduationCap className="w-3.5 h-3.5" />
                      <span>Educational ({educationalCount})</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setTrackFilter('gourmet')}
                      className={`px-3 py-1.5 rounded-md text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                        trackFilter === 'gourmet'
                          ? 'bg-[#8C743D] text-white shadow-2xs'
                          : 'text-[#8C743D] hover:bg-[#8C743D]/10'
                      }`}
                    >
                      <UtensilsCrossed className="w-3.5 h-3.5" />
                      <span>Gourmet ({gourmetCount})</span>
                    </button>
                  </div>

                  {/* Sort Order Selector: Default / Educational First / Gourmet First */}
                  <div className="flex items-center gap-2 bg-white border border-[#D5C8B2] rounded-lg px-3 py-1.5">
                    <label htmlFor="blog-track-sorter" className="text-[11px] uppercase tracking-wider font-bold text-[#6E6356] whitespace-nowrap">
                      Sort By:
                    </label>
                    <select
                      id="blog-track-sorter"
                      aria-label="Sort blog stories by Educational or Gourmet"
                      value={sortOrder}
                      onChange={(e) => setSortOrder(e.target.value as BlogSortOrder)}
                      className="bg-transparent text-xs font-semibold text-[#2B2623] focus:outline-hidden cursor-pointer pr-1"
                    >
                      <option value="default">Featured Order</option>
                      <option value="educational-first">Educational First (Educational → Gourmet)</option>
                      <option value="gourmet-first">Gourmet First (Gourmet → Educational)</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                
                {/* Search Input */}
                <div className="relative flex-1 max-w-sm">
                  <Search className="w-3.5 h-3.5 text-[#8C8072] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search educational, gourmet, clean label, sourdough..."
                    className="w-full pl-9 pr-3 py-2 bg-white border border-[#D5C8B2] text-xs text-[#2B2623] placeholder-[#A39686] focus:outline-hidden focus:border-[#5C6B52]"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-[#A39686] hover:text-[#2B2623]"
                    >
                      Clear
                    </button>
                  )}
                </div>

                {/* Topic Sub-Category Filters */}
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                  {[
                    { id: 'all', label: `All Topics (${filteredPosts.length})` },
                    { id: 'heritage', label: 'Origin of Bread' },
                    { id: 'clean-label', label: 'Clean Label Guide' },
                    { id: 'generations', label: 'Gen X to Gen Z' },
                    { id: 'encyclopedia', label: 'Bread Types' },
                    { id: 'diary', label: 'Baker’s Diary' },
                    { id: 'craft', label: 'Craft' },
                    { id: 'packaging', label: 'Packaging' },
                  ].map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`px-3 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                        selectedCategory === cat.id
                          ? 'bg-[#2B2623] text-white shadow-2xs font-semibold'
                          : 'bg-white text-[#5F5448] hover:bg-[#EBE2D3] border border-[#DDD0BC]'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>

              </div>
            </div>

            {/* Featured Post Hero Banner */}
            {filteredPosts.length > 0 && selectedCategory === 'all' && !searchQuery && (
              <div
                onClick={() => setSelectedPostId(filteredPosts[0].id)}
                className="group cursor-pointer bg-white border border-[#E3D7C1] hover:border-[#C4B396] shadow-xs hover:shadow-md transition-all overflow-hidden grid grid-cols-1 lg:grid-cols-12"
              >
                <div className="lg:col-span-6 aspect-4/3 lg:aspect-auto overflow-hidden bg-[#E8DFC9] relative">
                  <img
                    src={filteredPosts[0].heroImage}
                    alt={filteredPosts[0].title}
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="bg-[#2B2623] text-white text-[10px] uppercase tracking-widest font-semibold px-2.5 py-1">
                      Featured Cover Story
                    </span>
                    <span
                      className={`text-white text-[10px] uppercase tracking-widest font-semibold px-2.5 py-1 flex items-center gap-1 ${
                        filteredPosts[0].track === 'educational' ? 'bg-[#394F3B]' : 'bg-[#8C743D]'
                      }`}
                    >
                      {filteredPosts[0].track === 'educational' ? (
                        <GraduationCap className="w-3 h-3" />
                      ) : (
                        <UtensilsCrossed className="w-3 h-3" />
                      )}
                      {filteredPosts[0].trackLabel}
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-xs text-[#8C8072]">
                      <span
                        className={`font-bold uppercase tracking-wider text-[10px] px-2 py-0.5 rounded-xs text-white ${
                          filteredPosts[0].track === 'educational' ? 'bg-[#394F3B]' : 'bg-[#8C743D]'
                        }`}
                      >
                        {filteredPosts[0].trackLabel}
                      </span>
                      <span>·</span>
                      <span className="text-[#5C6B52] font-semibold uppercase tracking-wider text-[10px]">
                        {filteredPosts[0].categoryLabel}
                      </span>
                      <span>·</span>
                      <span>{filteredPosts[0].readTime}</span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif text-[#2B2623] group-hover:text-[#5C6B52] transition-colors leading-snug">
                      {filteredPosts[0].title}
                    </h2>

                    <p className="text-xs sm:text-sm text-[#665B4E] font-light leading-relaxed line-clamp-3">
                      {filteredPosts[0].excerpt}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#EFE7D8] flex items-center justify-between text-xs">
                    <span className="text-[#5C6B52] font-semibold group-hover:translate-x-1 transition-transform flex items-center gap-1.5">
                      Read Full Story & Interactive Guide <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                    <span className="text-[#8C8072] text-[11px] font-mono">
                      {reactions[filteredPosts[0].id]?.love || 264} readers loved this
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Grid of Editorial Posts */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post) => (
                <article
                  key={post.id}
                  onClick={() => setSelectedPostId(post.id)}
                  className="group cursor-pointer bg-white border border-[#E3D7C1] hover:border-[#C4B396] hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    {/* Post Card Image */}
                    <div className="relative aspect-4/3 overflow-hidden bg-[#E8DEC9]">
                      <img
                        src={post.heroImage}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute top-3 left-3 flex items-center gap-1.5">
                        <span
                          className={`text-white text-[9px] uppercase tracking-wider font-bold px-2 py-0.5 flex items-center gap-1 shadow-2xs ${
                            post.track === 'educational' ? 'bg-[#394F3B]' : 'bg-[#8C743D]'
                          }`}
                        >
                          {post.track === 'educational' ? (
                            <GraduationCap className="w-2.5 h-2.5" />
                          ) : (
                            <UtensilsCrossed className="w-2.5 h-2.5" />
                          )}
                          {post.trackLabel}
                        </span>
                        <span className="bg-[#1C1816]/80 backdrop-blur-xs text-white text-[9px] uppercase tracking-wider px-2 py-0.5">
                          {post.categoryLabel}
                        </span>
                      </div>
                    </div>

                    {/* Post Card Text */}
                    <div className="p-6 space-y-3">
                      <div className="flex items-center gap-2 text-[11px] text-[#8C8072]">
                        <span>{post.date}</span>
                        <span>·</span>
                        <span>{post.readTime}</span>
                      </div>

                      <h3 className="font-serif text-xl text-[#2B2623] group-hover:text-[#5C6B52] transition-colors leading-snug line-clamp-2">
                        {post.title}
                      </h3>

                      <p className="text-xs text-[#695D4F] font-light leading-relaxed line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  {/* Card Bottom Meta */}
                  <div className="p-6 pt-0 border-t border-[#EFE7D8] mt-4 flex items-center justify-between text-xs text-[#5C6B52] font-medium">
                    <span className="group-hover:translate-x-1 transition-transform flex items-center gap-1">
                      Read Story <ArrowRight className="w-3 h-3" />
                    </span>
                    <span className="text-[11px] text-[#8C8072]">
                      By {post.author.name}
                    </span>
                  </div>
                </article>
              ))}
            </div>

            {/* ========================================================================= */}
            {/* INTERACTIVE COMMUNITY SECTION: ASK A MASTER BAKER & COMMUNITY NOTES       */}
            {/* ========================================================================= */}
            <div className="pt-10 border-t border-[#E5DAC6] space-y-8">
              <div className="max-w-2xl">
                <span className="text-xs uppercase tracking-[0.22em] font-medium text-[#7D7060]">
                  Human Connections
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif text-[#2B2623]">
                  Conversations from the Hearth
                </h2>
                <p className="text-xs sm:text-sm text-[#665B4E] font-light mt-1 leading-relaxed">
                  Have a question about your home sourdough starter, stone-milled grains, or flour ratios? Leave a note for Baker Gurpreet and our Ludhiana baking team.
                </p>
              </div>

              {/* Note Submission Form */}
              <form onSubmit={handleAddCommunityNote} className="bg-white border border-[#DFD4BF] p-6 sm:p-8 space-y-4 shadow-2xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-[#4A4035]">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={newNoteAuthor}
                      onChange={(e) => setNewNoteAuthor(e.target.value)}
                      placeholder="e.g. Amrita Gill"
                      className="w-full px-3 py-2 bg-[#FAF8F5] border border-[#D5C9B4] text-xs text-[#2B2623] focus:outline-hidden focus:border-[#5C6B52]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-[#4A4035]">City / Town (Optional)</label>
                    <input
                      type="text"
                      value={newNoteCity}
                      onChange={(e) => setNewNoteCity(e.target.value)}
                      placeholder="e.g. Ludhiana, Punjab"
                      className="w-full px-3 py-2 bg-[#FAF8F5] border border-[#D5C9B4] text-xs text-[#2B2623] focus:outline-hidden focus:border-[#5C6B52]"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#4A4035]">Your Note or Question for the Bakers *</label>
                  <textarea
                    rows={3}
                    required
                    value={newNoteText}
                    onChange={(e) => setNewNoteText(e.target.value)}
                    placeholder="Ask about starter feeding, crumb hydration, crust reviving, or share your breakfast experience..."
                    className="w-full px-3 py-2 bg-[#FAF8F5] border border-[#D5C9B4] text-xs text-[#2B2623] focus:outline-hidden focus:border-[#5C6B52]"
                  />
                </div>

                <div className="flex items-center justify-between pt-1">
                  <p className="text-[11px] text-[#8C8072] italic">
                    {noteSubmitted ? '✓ Note received! Baker Gurpreet will see it.' : 'Our bakers read community notes every morning at 3:30 AM.'}
                  </p>
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-[#2B2623] hover:bg-black text-white text-xs uppercase tracking-wider font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <span>Send Note to Bakers</span>
                    <Send className="w-3 h-3" />
                  </button>
                </div>
              </form>

              {/* Community Notes Stream */}
              <div className="space-y-4">
                {communityNotes.map((note) => (
                  <div key={note.id} className="bg-[#FAF6EE] border border-[#E4D9C4] p-5 space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <strong className="text-[#2B2623] font-medium">{note.author}</strong>
                      <span className="text-[#8C8072] text-[11px]">{note.date}</span>
                    </div>
                    <p className="text-xs sm:text-[13px] text-[#4A4035] leading-relaxed">
                      "{note.comment}"
                    </p>
                    <div className="pt-2 border-t border-[#E8DEC9] text-xs text-[#5C6B52] font-light flex items-start gap-2">
                      <MessageSquare className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                      <span>{note.reply}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
