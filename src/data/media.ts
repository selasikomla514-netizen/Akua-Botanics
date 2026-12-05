import heroBotanicalCollection from '../assets/images/hero_botanical_collection_1794657098901.jpg';
import brandStorySheaRitual from '../assets/images/brand_story_shea_ritual_1794657099053.jpg';
import skincareBodyButter from '../assets/images/skincare_body_butter_1794657101040.jpg';
import skincareNaturalSoap from '../assets/images/skincare_natural_soap_1794657101177.jpg';
import skincareBodyOil from '../assets/images/skincare_body_oil_1794657100856.jpg';
import skincareBodyScrub from '../assets/images/skincare_body_scrub_1794657101795.jpg';
import haircareHairOil from '../assets/images/haircare_hair_oil_1794657101718.jpg';
import haircareHairButter from '../assets/images/haircare_hair_butter_1794657102500.jpg';
import lifestyleAfricanBeauty from '../assets/images/lifestyle_african_beauty_1794657102515.jpg';
import ingredientsBotanicalFlatlay from '../assets/images/ingredients_botanical_flatlay_1794657103035.jpg';

export const MEDIA_ASSETS = {
  heroCollection: heroBotanicalCollection,
  brandStoryRitual: brandStorySheaRitual,
  bodyButter: skincareBodyButter,
  naturalSoap: skincareNaturalSoap,
  bodyOil: skincareBodyOil,
  bodyScrub: skincareBodyScrub,
  hairOil: haircareHairOil,
  hairButter: haircareHairButter,
  lifestyleBeauty: lifestyleAfricanBeauty,
  ingredientsFlatlay: ingredientsBotanicalFlatlay,
} as const;

export interface GalleryGroup {
  id: string;
  title: string;
  subtitle: string;
  items: {
    id: string;
    src: string;
    alt: string;
    caption: string;
    aspect: 'landscape' | 'portrait' | 'square';
  }[];
}

export const GALLERY_GROUPS: GalleryGroup[] = [
  {
    id: 'skincare-products',
    title: 'Skincare Products',
    subtitle: 'Botanical jars, cold-process soaps, and daily body care essentials.',
    items: [
      {
        id: 'gal-skin-1',
        src: MEDIA_ASSETS.bodyButter,
        alt: 'Minimalist glass jar of whipped natural body butter on travertine stone',
        caption: 'Whipped Shea Body Butter — 200g',
        aspect: 'landscape',
      },
      {
        id: 'gal-skin-2',
        src: MEDIA_ASSETS.naturalSoap,
        alt: 'Handcrafted botanical cleansing bar soaps arranged on natural limestone',
        caption: 'Botanical Cleansing Soap Bars — 120g',
        aspect: 'landscape',
      },
      {
        id: 'gal-skin-3',
        src: MEDIA_ASSETS.bodyOil,
        alt: 'Amber glass nourishing body oil bottle on limestone pedestal',
        caption: 'Nourishing Botanical Body Oil — 100ml',
        aspect: 'landscape',
      },
      {
        id: 'gal-skin-4',
        src: MEDIA_ASSETS.bodyScrub,
        alt: 'Open glass jar of cane sugar and botanical oil body scrub with wooden scoop',
        caption: 'Natural Sugar & Oil Body Scrub — 250g',
        aspect: 'landscape',
      },
    ],
  },
  {
    id: 'haircare-products',
    title: 'Haircare Products',
    subtitle: 'Nourishing oils, whipped hair butters, and gentle scalp treatments.',
    items: [
      {
        id: 'gal-hair-1',
        src: MEDIA_ASSETS.hairOil,
        alt: 'Amber glass botanical hair oil dropper bottle surrounded by rosemary sprigs',
        caption: 'Botanical Scalp & Hair Oil — 100ml',
        aspect: 'landscape',
      },
      {
        id: 'gal-hair-2',
        src: MEDIA_ASSETS.hairButter,
        alt: 'Frosted and dark green apothecary jars of whipped hair butter and cream',
        caption: 'Whipped Natural Hair Butter & Daily Hair Cream',
        aspect: 'landscape',
      },
    ],
  },
  {
    id: 'natural-ingredients',
    title: 'Natural Ingredients',
    subtitle: 'Pure African botanicals selected for simple, gentle everyday care.',
    items: [
      {
        id: 'gal-ing-1',
        src: MEDIA_ASSETS.ingredientsFlatlay,
        alt: 'Overhead arrangement of raw shea butter, sliced aloe vera, coconut, and moringa leaves',
        caption: 'Raw Shea Butter, Aloe Vera, Coconut & Moringa Leaves',
        aspect: 'landscape',
      },
      {
        id: 'gal-ing-2',
        src: MEDIA_ASSETS.brandStoryRitual,
        alt: 'Unrefined shea butter beside whole shea nuts, fresh leaves, and a brass spoon',
        caption: 'Unrefined Ghanaian Shea Butter & Botanical Harvest',
        aspect: 'landscape',
      },
    ],
  },
  {
    id: 'product-packaging',
    title: 'Product Packaging',
    subtitle: 'Protective amber glass, frosted jars, and timeless apothecary presentation.',
    items: [
      {
        id: 'gal-pack-1',
        src: MEDIA_ASSETS.heroCollection,
        alt: 'Curated lineup of amber glass droppers, frosted jars, and wrapped natural bar soaps',
        caption: 'Akua Botanics Signature Apothecary Collection',
        aspect: 'landscape',
      },
    ],
  },
  {
    id: 'brand-lifestyle',
    title: 'Brand Lifestyle Photography',
    subtitle: 'Warm, unhurried self-care moments rooted in natural confidence.',
    items: [
      {
        id: 'gal-life-1',
        src: MEDIA_ASSETS.lifestyleBeauty,
        alt: 'Portrait of a radiant Ghanaian woman with glowing skin and natural hair in warm sunlight',
        caption: 'Everyday Natural Radiance & Self-Care in Accra',
        aspect: 'portrait',
      },
    ],
  },
];
