import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { ProductCard } from '../components/ProductCard';
import { ResilientImage } from '../components/ResilientImage';
import { Reveal } from '../components/Reveal';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { buildWhatsAppUrl, BUSINESS_INFO } from '../data/business';
import { MEDIA_ASSETS } from '../data/media';
import {
  BOTANICAL_INGREDIENTS,
  CATEGORY_HIGHLIGHTS,
  PRODUCTS,
} from '../data/products';
import { type NavigateFn } from '../types/navigation';

interface HomePageProps {
  onNavigate: NavigateFn;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 6);
  const skincareCategories = CATEGORY_HIGHLIGHTS.filter((c) => c.mainCategory === 'Skincare');
  const haircareCategories = CATEGORY_HIGHLIGHTS.filter((c) => c.mainCategory === 'Haircare');
  const generalWhatsAppUrl = buildWhatsAppUrl(BUSINESS_INFO.generalWhatsAppMessage);

  return (
    <div>
      {/* C. HERO SECTION */}
      <section className="relative bg-[#EDE4D5]/55 border-b border-[#254C3A]/10 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-5 space-y-6">
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="text-[11px] uppercase tracking-[0.22em] text-[#80634D] font-semibold"
              >
                {BUSINESS_INFO.tagline}
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-4xl sm:text-5xl lg:text-[56px] font-bold leading-[1.08] tracking-tight text-[#254C3A]"
              >
                Nature&rsquo;s Goodness. Your Everyday Beauty.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="text-[15px] sm:text-base leading-relaxed text-[#254C3A]/80 max-w-lg"
              >
                Discover thoughtfully presented natural skincare and haircare essentials
                designed to make everyday self-care feel special.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-wrap items-center gap-4 pt-2"
              >
                <button
                  type="button"
                  onClick={() => onNavigate('/products')}
                  className="group inline-flex items-center gap-2.5 bg-[#254C3A] px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F8F5EE] whitespace-nowrap transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#557A55] hover:-translate-y-[1px] active:translate-y-0 active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#254C3A] cursor-pointer"
                >
                  <span>Explore Our Products</span>
                  <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" />
                </button>

                <a
                  href={generalWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#254C3A]/35 bg-white/70 px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#254C3A] whitespace-nowrap transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#254C3A] hover:bg-white hover:-translate-y-[1px] active:translate-y-0 active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#254C3A]"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0 text-[#557A55]" />
                  <span>Order via WhatsApp</span>
                </a>
              </motion.div>
            </div>

            {/* Hero Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.95, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <div className="aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden border border-[#254C3A]/10 shadow-[0_20px_50px_-24px_rgba(37,76,58,0.22)]">
                <ResilientImage
                  src={MEDIA_ASSETS.heroCollection}
                  alt="Curated collection of natural African skincare jars, amber oil bottles, and botanical soaps"
                  priority
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* D. BRAND INTRODUCTION SECTION */}
      <section className="py-16 sm:py-24 bg-[#F8F5EE]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
            <Reveal direction="left" variant="image-reveal" className="lg:col-span-6">
              <div className="h-full min-h-[300px] aspect-[4/3] lg:aspect-auto w-full overflow-hidden border border-[#254C3A]/10">
                <ResilientImage
                  src={MEDIA_ASSETS.brandStoryRitual}
                  alt="Raw unrefined shea butter, fresh botanical leaves, and frosted glass jar on sandstone"
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover"
                />
              </div>
            </Reveal>

            <Reveal direction="right" delay={0.1} className="lg:col-span-6 flex flex-col justify-center py-2">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#80634D] font-semibold">
                Botanical Heritage · {BUSINESS_INFO.location}
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[42px] font-bold leading-tight text-[#254C3A]">
                Natural Care, Inspired by Nature.
              </h2>
              <p className="mt-5 text-[15px] sm:text-base leading-relaxed text-[#254C3A]/80 max-w-xl">
                Explore a collection of natural skincare and haircare essentials inspired by the
                richness of nature and the beauty of simple self-care.
              </p>
              <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#254C3A]/75 max-w-xl">
                Thoughtfully presented for everyday routines, every product in our catalogue can
                be explored at your own pace and ordered directly with personal guidance on
                WhatsApp.
              </p>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => onNavigate('/about')}
                  className="group inline-flex items-center gap-2 border border-[#254C3A] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#254C3A] whitespace-nowrap transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#254C3A] hover:text-[#F8F5EE] hover:-translate-y-[1px] active:translate-y-0 cursor-pointer"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" />
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* E. SHOP BY CATEGORY */}
      <section className="py-16 sm:py-24 bg-[#EDE4D5]/45 border-y border-[#254C3A]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#254C3A]/12">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#80634D] font-semibold">
                Curated Categories
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#254C3A]">
                Shop by Category
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/products')}
              className="group inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#254C3A] hover:text-[#557A55] transition-colors duration-250 self-start md:self-auto cursor-pointer"
            >
              <span>View Full Catalogue</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" />
            </button>
          </Reveal>

          {/* Skincare Group */}
          <div className="mt-10">
            <div className="flex items-baseline justify-between mb-6">
              <h3 className="font-display text-2xl font-bold text-[#254C3A]">Skincare</h3>
              <button
                type="button"
                onClick={() => onNavigate('/products', { category: 'Skincare' })}
                className="text-[11px] font-medium uppercase tracking-[0.15em] text-[#80634D] hover:text-[#254C3A] transition-colors duration-200 cursor-pointer"
              >
                Explore All Skincare
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {skincareCategories.map((cat, idx) => (
                <Reveal key={cat.subCategory} delay={idx * 0.09}>
                  <button
                    type="button"
                    onClick={() => onNavigate('/products', { category: cat.subCategory })}
                    className="group w-full text-left bg-white border border-[#254C3A]/10 overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_18px_36px_-16px_rgba(37,76,58,0.18)] cursor-pointer"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden">
                      <ResilientImage
                        src={cat.image}
                        alt={cat.imageAlt}
                        containerClassName="w-full h-full"
                        className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                      />
                    </div>
                    <div className="p-5">
                      <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#80634D]">
                        {cat.mainCategory}
                      </span>
                      <h4 className="mt-1 font-display text-xl font-bold text-[#254C3A]">
                        {cat.subCategory}
                      </h4>
                      <p className="mt-1.5 text-[13.5px] text-[#254C3A]/75 line-clamp-2">
                        {cat.summary}
                      </p>
                    </div>
                  </button>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Haircare Group */}
          <div className="mt-12">
            <div className="flex items-baseline justify-between mb-6">
              <h3 className="font-display text-2xl font-bold text-[#254C3A]">Haircare</h3>
              <button
                type="button"
                onClick={() => onNavigate('/products', { category: 'Haircare' })}
                className="text-[11px] font-medium uppercase tracking-[0.15em] text-[#80634D] hover:text-[#254C3A] transition-colors duration-200 cursor-pointer"
              >
                Explore All Haircare
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {haircareCategories.map((cat, idx) => (
                <Reveal key={cat.subCategory} delay={idx * 0.1}>
                  <button
                    type="button"
                    onClick={() => onNavigate('/products', { category: cat.subCategory })}
                    className="group w-full text-left bg-white border border-[#254C3A]/10 overflow-hidden grid grid-cols-1 sm:grid-cols-12 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_18px_36px_-16px_rgba(37,76,58,0.18)] cursor-pointer"
                  >
                    <div className="sm:col-span-5 aspect-[4/3] sm:aspect-auto sm:h-full overflow-hidden">
                      <ResilientImage
                        src={cat.image}
                        alt={cat.imageAlt}
                        containerClassName="w-full h-full"
                        className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                      />
                    </div>
                    <div className="sm:col-span-7 p-6 flex flex-col justify-center">
                      <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#80634D]">
                        {cat.mainCategory}
                      </span>
                      <h4 className="mt-1.5 font-display text-2xl font-bold text-[#254C3A]">
                        {cat.subCategory}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-[#254C3A]/75">
                        {cat.summary}
                      </p>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#254C3A] group-hover:text-[#557A55] transition-colors">
                        <span>Browse Category</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" />
                      </span>
                    </div>
                  </button>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* F. FEATURED PRODUCTS */}
      <section className="py-16 sm:py-24 bg-[#F8F5EE]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#80634D] font-semibold">
                Selected Essentials
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#254C3A]">
                Featured Products
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/products')}
              className="group inline-flex items-center gap-2 border border-[#254C3A]/35 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#254C3A] hover:border-[#254C3A] hover:bg-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] self-start md:self-auto cursor-pointer"
            >
              <span>See All Products</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" />
            </button>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {featuredProducts.map((product, index) => (
              <Reveal key={product.id} delay={index * 0.09}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* G. NATURAL INGREDIENTS / BRAND VALUES SECTION */}
      <section className="py-16 sm:py-24 bg-white border-y border-[#254C3A]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#80634D] font-semibold">
              Botanical Ingredients
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#254C3A]">
              Inspired by Nature. Made for Everyday Care.
            </h2>
            <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#254C3A]/75">
              Our featured collection draws inspiration from time-honoured natural ingredients.
              Individual formulations vary by product—reach out on WhatsApp for full ingredient
              details on any item.
            </p>
          </Reveal>

          <Reveal delay={0.1} variant="image-reveal" className="mt-10">
            <div className="aspect-[16/7] w-full overflow-hidden border border-[#254C3A]/10">
              <ResilientImage
                src={MEDIA_ASSETS.ingredientsFlatlay}
                alt="Fresh aloe vera, raw ivory shea butter, coconut, and moringa leaves arranged on linen"
                containerClassName="w-full h-full"
                className="w-full h-full object-cover"
              />
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8 pt-6">
            {BOTANICAL_INGREDIENTS.map((item, idx) => (
              <Reveal key={item.name} delay={idx * 0.08} className="border-t border-[#254C3A]/12 pt-5">
                <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#80634D]">
                  {item.originNote}
                </span>
                <h3 className="mt-1.5 font-display text-2xl font-bold text-[#254C3A]">
                  {item.name}
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#254C3A]/75">
                  {item.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* H. BRAND STORY PREVIEW */}
      <section className="py-16 sm:py-24 bg-[#F8F5EE]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <Reveal direction="left" className="lg:col-span-7 order-2 lg:order-1">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#80634D] font-semibold">
                Our Story
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold leading-tight text-[#254C3A]">
                Rooted in Simplicity, Quality, and Everyday Confidence.
              </h2>
              <p className="mt-5 text-[15px] sm:text-base leading-relaxed text-[#254C3A]/80 max-w-xl">
                Based in {BUSINESS_INFO.location}, {BUSINESS_INFO.name} brings together natural
                skincare and haircare essentials designed for people who value honest, botanical
                self-care without unnecessary complication.
              </p>
              <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#254C3A]/75 max-w-xl">
                We believe choosing your daily beauty routine should feel calm, transparent, and
                personal—from discovering products online to speaking directly with us on WhatsApp.
              </p>
              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => onNavigate('/about')}
                  className="group inline-flex items-center gap-2 bg-[#254C3A] px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F8F5EE] hover:bg-[#557A55] hover:-translate-y-[1px] active:translate-y-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer"
                >
                  <span>Read Our Story</span>
                  <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" />
                </button>
              </div>
            </Reveal>

            <Reveal direction="right" variant="image-reveal" className="lg:col-span-5 order-1 lg:order-2">
              <div className="aspect-[3/4] w-full max-w-md mx-auto overflow-hidden border border-[#254C3A]/10">
                <ResilientImage
                  src={MEDIA_ASSETS.lifestyleBeauty}
                  alt="Radiant Ghanaian woman with natural glowing skin and healthy coiled hair"
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* I. FINAL WHATSAPP CTA */}
      <section className="py-16 sm:py-24 bg-[#EDE4D5]/65 border-t border-[#254C3A]/10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center">
          <Reveal>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#80634D] font-semibold">
              Direct Ordering
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold text-[#254C3A]">
              Your Natural Beauty Routine Starts Here.
            </h2>
            <p className="mt-4 text-[15px] sm:text-lg text-[#254C3A]/80 max-w-xl mx-auto leading-relaxed">
              Explore our collection and connect with us directly to place your order.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href={generalWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-[#254C3A] px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F8F5EE] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#557A55] hover:-translate-y-[1px] active:translate-y-0"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>Order via WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => onNavigate('/products')}
                className="inline-flex items-center gap-2 border border-[#254C3A]/35 bg-white/80 px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#254C3A] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#254C3A] hover:bg-white hover:-translate-y-[1px] active:translate-y-0 cursor-pointer"
              >
                <span>Browse Catalogue</span>
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
