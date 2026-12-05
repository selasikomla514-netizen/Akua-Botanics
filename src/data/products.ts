import { buildWhatsAppUrl, BUSINESS_INFO } from './business';
import { MEDIA_ASSETS } from './media';

export type MainCategory = 'Skincare' | 'Haircare';

export type SubCategory =
  | 'Body Butters & Creams'
  | 'Natural Soaps & Cleansers'
  | 'Body Oils'
  | 'Face Care'
  | 'Body Scrubs'
  | 'Hair Oils'
  | 'Hair Butters'
  | 'Hair Creams'
  | 'Hair Treatments'
  | 'Natural Haircare Essentials';

export interface Product {
  id: string;
  name: string;
  mainCategory: MainCategory;
  subCategory: SubCategory;
  description: string;
  ingredients?: string;
  size?: string;
  price?: number;
  image: string;
  imageAlt: string;
  featured?: boolean;
  whatsappNumber?: string;
  customWhatsAppMessage?: string;
}

export interface CategoryMeta {
  mainCategory: MainCategory;
  subCategory: SubCategory;
  summary: string;
  image: string;
  imageAlt: string;
}

export const CATEGORY_HIGHLIGHTS: CategoryMeta[] = [
  {
    mainCategory: 'Skincare',
    subCategory: 'Body Butters & Creams',
    summary: 'Rich, comforting moisture for soft, supple everyday skin.',
    image: MEDIA_ASSETS.bodyButter,
    imageAlt: 'Whipped natural body butter jar on travertine stone',
  },
  {
    mainCategory: 'Skincare',
    subCategory: 'Natural Soaps & Cleansers',
    summary: 'Gentle botanical cleansing bars crafted for daily refreshment.',
    image: MEDIA_ASSETS.naturalSoap,
    imageAlt: 'Artisanal natural bar soaps on limestone tray',
  },
  {
    mainCategory: 'Skincare',
    subCategory: 'Body Oils',
    summary: 'Lightweight plant-based oils for a soft, natural glow.',
    image: MEDIA_ASSETS.bodyOil,
    imageAlt: 'Amber glass nourishing botanical body oil bottle',
  },
  {
    mainCategory: 'Skincare',
    subCategory: 'Body Scrubs',
    summary: 'Natural exfoliating blends to leave skin feeling smooth.',
    image: MEDIA_ASSETS.bodyScrub,
    imageAlt: 'Natural brown sugar and botanical oil body scrub jar',
  },
  {
    mainCategory: 'Haircare',
    subCategory: 'Hair Oils',
    summary: 'Nourishing oil blends designed for scalp and strand care.',
    image: MEDIA_ASSETS.hairOil,
    imageAlt: 'Amber glass botanical hair oil dropper bottle',
  },
  {
    mainCategory: 'Haircare',
    subCategory: 'Hair Butters',
    summary: 'Creamy moisture-sealing butters for natural curls and coils.',
    image: MEDIA_ASSETS.hairButter,
    imageAlt: 'Whipped natural hair butter and nourishing hair cream jars',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'whipped-shea-body-butter',
    name: 'Whipped Shea Body Butter',
    mainCategory: 'Skincare',
    subCategory: 'Body Butters & Creams',
    description:
      'A rich, airy whipped shea butter crafted to soften dry skin and lock in comforting everyday moisture.',
    ingredients: 'Unrefined Shea Butter, Virgin Coconut Oil, Sweet Almond Oil, Essential Oils',
    size: '200g',
    price: 95,
    image: MEDIA_ASSETS.bodyButter,
    imageAlt: 'Minimalist frosted glass jar of whipped natural body butter',
    featured: true,
  },
  {
    id: 'botanical-cleansing-bar',
    name: 'Botanical Cleansing Soap Bar',
    mainCategory: 'Skincare',
    subCategory: 'Natural Soaps & Cleansers',
    description:
      'A gentle everyday cleansing bar inspired by traditional Ghanaian black soap and herbal infusions.',
    ingredients: 'Raw African Black Soap Base, Shea Butter, Neem Leaf Powder, Coconut Oil',
    size: '120g',
    price: 45,
    image: MEDIA_ASSETS.naturalSoap,
    imageAlt: 'Handcrafted natural botanical bar soaps on stone tray',
    featured: true,
  },
  {
    id: 'golden-nourishing-body-oil',
    name: 'Nourishing Botanical Body Oil',
    mainCategory: 'Skincare',
    subCategory: 'Body Oils',
    description:
      'A silky, fast-absorbing botanical body oil designed to leave skin feeling smooth, supple, and radiant.',
    ingredients: 'Cold-Pressed Baobab Oil, Moringa Seed Oil, Jojoba Oil, Essential Oils',
    size: '100ml',
    price: 110,
    image: MEDIA_ASSETS.bodyOil,
    imageAlt: 'Amber glass botanical body oil bottle on travertine block',
    featured: true,
  },
  {
    id: 'botanical-face-elixir',
    name: 'Botanical Face Care Elixir',
    mainCategory: 'Skincare',
    subCategory: 'Face Care',
    description:
      'A lightweight facial oil blend curated for simple morning and evening skincare rituals.',
    ingredients: 'Cold-Pressed Baobab Oil, Moringa Oil, Rosehip Seed Oil, Vitamin E',
    size: '30ml',
    price: 125,
    image: MEDIA_ASSETS.heroCollection,
    imageAlt: 'Amber dropper bottles of natural facial elixir',
    featured: false,
  },
  {
    id: 'cane-sugar-body-scrub',
    name: 'Natural Sugar & Oil Body Scrub',
    mainCategory: 'Skincare',
    subCategory: 'Body Scrubs',
    description:
      'A gentle exfoliating scrub formulated with fine cane sugar and botanical oils to leave skin soft and smooth.',
    ingredients: 'Raw Cane Sugar, Unrefined Shea Butter, Coconut Oil, Botanical Infusions',
    size: '250g',
    price: 85,
    image: MEDIA_ASSETS.bodyScrub,
    imageAlt: 'Glass jar of natural sugar and oil body scrub with wooden scoop',
    featured: true,
  },
  {
    id: 'rosemary-botanical-hair-oil',
    name: 'Botanical Scalp & Hair Oil',
    mainCategory: 'Haircare',
    subCategory: 'Hair Oils',
    description:
      'A nourishing hair oil blend designed to condition the scalp and add natural shine to strands.',
    ingredients: 'Black Castor Oil, Moringa Oil, Rosemary Leaf Infusion, Essential Oils',
    size: '100ml',
    price: 90,
    image: MEDIA_ASSETS.hairOil,
    imageAlt: 'Amber glass hair oil dropper bottle surrounded by rosemary sprigs',
    featured: true,
  },
  {
    id: 'whipped-natural-hair-butter',
    name: 'Whipped Natural Hair Butter',
    mainCategory: 'Haircare',
    subCategory: 'Hair Butters',
    description:
      'A creamy hair butter made to support softness and lasting moisture retention in natural curls and coils.',
    ingredients: 'Unrefined Shea Butter, Virgin Coconut Oil, Black Castor Oil, Aloe Extract',
    size: '200g',
    price: 95,
    image: MEDIA_ASSETS.hairButter,
    imageAlt: 'Dark green glass jar of whipped natural hair butter',
    featured: true,
  },
  {
    id: 'nourishing-leave-in-hair-cream',
    name: 'Nourishing Daily Hair Cream',
    mainCategory: 'Haircare',
    subCategory: 'Hair Creams',
    description:
      'A soft daily leave-in hair cream ideal for effortless detangling and everyday styling moisture.',
    ingredients: 'Aloe Vera Juice, Unrefined Shea Butter, Coconut Oil, Baobab Oil',
    size: '250ml',
    price: 80,
    image: MEDIA_ASSETS.brandStoryRitual,
    imageAlt: 'Frosted cream jar beside raw botanical ingredients and brass spoon',
    featured: false,
  },
  {
    id: 'botanical-hair-treatment-mask',
    name: 'Deep Moisture Hair Treatment',
    mainCategory: 'Haircare',
    subCategory: 'Hair Treatments',
    description:
      'An intensive botanical conditioning treatment created to leave dry hair feeling soft and manageable.',
    ingredients: 'Raw Shea Butter, Aloe Vera Gel, Moringa Leaf Extract, Castor Oil',
    size: '250g',
    price: 105,
    image: MEDIA_ASSETS.hairButter,
    imageAlt: 'Natural hair treatment cream jar on travertine stone',
    featured: false,
  },
  {
    id: 'everyday-haircare-essentials-set',
    name: 'Natural Haircare Essentials Set',
    mainCategory: 'Haircare',
    subCategory: 'Natural Haircare Essentials',
    description:
      'A curated haircare pairing bringing together our Botanical Scalp Oil and Whipped Hair Butter for weekly routines.',
    ingredients: 'Unrefined Shea Butter, Castor Oil, Moringa Oil, Rosemary Botanical Blend',
    size: '100ml Oil + 200g Butter',
    price: 175,
    image: MEDIA_ASSETS.heroCollection,
    imageAlt: 'Curated set of natural skincare and haircare bottles and jars',
    featured: false,
  },
];

export interface BotanicalIngredient {
  name: string;
  originNote: string;
  description: string;
}

export const BOTANICAL_INGREDIENTS: BotanicalIngredient[] = [
  {
    name: 'Shea Butter',
    originNote: 'Northern Ghana Staple',
    description:
      'Valued for its rich, creamy texture that helps cushion and soften dry skin and hair.',
  },
  {
    name: 'Coconut Oil',
    originNote: 'Cold-Pressed Botanical Lipid',
    description:
      'Known for its comforting slip and natural sheen across everyday body and hair routines.',
  },
  {
    name: 'Moringa',
    originNote: 'Nutrient-Dense Leaf Botanical',
    description:
      'A cherished botanical traditionally appreciated in gentle skin and scalp care blends.',
  },
  {
    name: 'Aloe Vera',
    originNote: 'Cooling Plant Extract',
    description:
      'Appreciated for lightweight, refreshing hydration in gentle daily skincare and hair mists.',
  },
  {
    name: 'Baobab Oil',
    originNote: 'Golden Seed Oil',
    description:
      'A smooth, fast-absorbing botanical oil treasured for keeping skin and strands supple.',
  },
  {
    name: 'Castor Oil',
    originNote: 'Rich Sealing Oil',
    description:
      'A dense, conditioning oil commonly used to lock moisture into natural hair and edges.',
  },
  {
    name: 'Neem',
    originNote: 'Clarifying Leaf Botanical',
    description:
      'Traditionally used in natural soapmaking and scalp-focused botanical preparations.',
  },
  {
    name: 'Essential Oils',
    originNote: 'Aromatic Plant Essences',
    description:
      'Selected botanical distillations that bring subtle, calming natural aroma to daily rituals.',
  },
];

export function formatPriceCedis(price?: number): string {
  if (typeof price === 'number' && !Number.isNaN(price)) {
    return `GH₵ ${price.toFixed(2)}`;
  }
  return 'Price on Enquiry';
}

export function getProductWhatsAppUrl(product: Product): string {
  if (product.customWhatsAppMessage) {
    return buildWhatsAppUrl(product.customWhatsAppMessage, product.whatsappNumber);
  }

  const lines: string[] = [
    'Hello! I would like to enquire about the following product:',
    '',
    `Product: ${product.name}`,
    `Category: ${product.mainCategory} — ${product.subCategory}`,
  ];

  if (typeof product.price === 'number' && !Number.isNaN(product.price)) {
    lines.push(`Price: ${formatPriceCedis(product.price)}`);
  }

  if (product.size) {
    lines.push(`Size: ${product.size}`);
  }

  lines.push(
    '',
    'Please let me know if it is available and how I can place my order. Thank you.'
  );

  return buildWhatsAppUrl(lines.join('\n'), product.whatsappNumber || BUSINESS_INFO.whatsappNumber);
}
