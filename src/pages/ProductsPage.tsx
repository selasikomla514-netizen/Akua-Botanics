import { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ProductCard } from '../components/ProductCard';
import { Reveal } from '../components/Reveal';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { buildWhatsAppUrl, BUSINESS_INFO } from '../data/business';
import { PRODUCTS, type MainCategory, type SubCategory } from '../data/products';

interface ProductsPageProps {
  initialCategory?: string;
}

type CategoryFilter = 'All' | MainCategory | SubCategory;

export function ProductsPage({ initialCategory }: ProductsPageProps) {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('All');

  useEffect(() => {
    if (initialCategory) {
      setActiveFilter(initialCategory as CategoryFilter);
    }
  }, [initialCategory]);

  const skincareSubs = useMemo(
    () =>
      Array.from(
        new Set(PRODUCTS.filter((p) => p.mainCategory === 'Skincare').map((p) => p.subCategory))
      ),
    []
  );

  const haircareSubs = useMemo(
    () =>
      Array.from(
        new Set(PRODUCTS.filter((p) => p.mainCategory === 'Haircare').map((p) => p.subCategory))
      ),
    []
  );

  const filteredProducts = useMemo(() => {
    if (activeFilter === 'All') return PRODUCTS;
    if (activeFilter === 'Skincare' || activeFilter === 'Haircare') {
      return PRODUCTS.filter((p) => p.mainCategory === activeFilter);
    }
    return PRODUCTS.filter((p) => p.subCategory === activeFilter);
  }, [activeFilter]);

  const activeGroupLabel = useMemo(() => {
    if (activeFilter === 'All') return 'All Skincare & Haircare Essentials';
    return activeFilter;
  }, [activeFilter]);

  const generalWhatsAppUrl = buildWhatsAppUrl(BUSINESS_INFO.generalWhatsAppMessage);

  return (
    <div>
      {/* A. PRODUCTS HERO */}
      <section className="bg-[#EDE4D5]/55 border-b border-[#254C3A]/10 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#80634D] font-semibold">
              Natural Product Catalogue
            </p>
            <h1 className="mt-3 font-display text-4xl sm:text-5xl font-bold text-[#254C3A]">
              Explore Our Natural Collection
            </h1>
            <p className="mt-4 text-[15px] sm:text-lg text-[#254C3A]/80 max-w-2xl mx-auto leading-relaxed">
              Discover skincare and haircare essentials inspired by nature and designed for your
              everyday self-care routine. Select any item below to enquire or order directly via
              WhatsApp.
            </p>
          </Reveal>
        </div>
      </section>

      {/* B. CATEGORY NAVIGATION & C. PRODUCT CATALOGUE GRID */}
      <section className="py-12 sm:py-16 bg-[#F8F5EE]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Primary Category Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#254C3A]/12">
            <div
              role="tablist"
              aria-label="Main product categories"
              className="flex flex-wrap items-center gap-2"
            >
              {(['All', 'Skincare', 'Haircare'] as const).map((tab) => {
                const isSelected = activeFilter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveFilter(tab)}
                    className={`px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] whitespace-nowrap transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer ${
                      isSelected
                        ? 'bg-[#254C3A] text-[#F8F5EE]'
                        : 'bg-white border border-[#254C3A]/15 text-[#254C3A] hover:border-[#254C3A]/45'
                    }`}
                  >
                    {tab === 'All' ? 'All Products' : tab}
                  </button>
                );
              })}
            </div>

            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#80634D] tabular-nums">
              Showing {filteredProducts.length}{' '}
              {filteredProducts.length === 1 ? 'Product' : 'Products'}
            </p>
          </div>

          {/* Sub-Category Navigation */}
          <div className="mt-5 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#80634D] mr-1">
                Skincare:
              </span>
              {skincareSubs.map((sub) => {
                const isSelected = activeFilter === sub;
                return (
                  <button
                    key={sub}
                    type="button"
                    onClick={() => setActiveFilter(sub)}
                    className={`px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors duration-200 cursor-pointer ${
                      isSelected
                        ? 'bg-[#557A55] text-[#F8F5EE]'
                        : 'bg-[#EDE4D5]/65 text-[#254C3A] hover:bg-[#EDE4D5]'
                    }`}
                  >
                    {sub}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#80634D] mr-1">
                Haircare:
              </span>
              {haircareSubs.map((sub) => {
                const isSelected = activeFilter === sub;
                return (
                  <button
                    key={sub}
                    type="button"
                    onClick={() => setActiveFilter(sub)}
                    className={`px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors duration-200 cursor-pointer ${
                      isSelected
                        ? 'bg-[#557A55] text-[#F8F5EE]'
                        : 'bg-[#EDE4D5]/65 text-[#254C3A] hover:bg-[#EDE4D5]'
                    }`}
                  >
                    {sub}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Category Title */}
          <div className="mt-10 mb-6 flex items-baseline justify-between gap-4">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#254C3A]">
              {activeGroupLabel}
            </h2>
            {activeFilter !== 'All' && (
              <button
                type="button"
                onClick={() => setActiveFilter('All')}
                className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#80634D] hover:text-[#254C3A] underline underline-offset-4 transition-colors cursor-pointer"
              >
                Reset Filter
              </button>
            )}
          </div>

          {/* Responsive Product Grid */}
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-7"
          >
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.55,
                  delay: Math.min(index * 0.08, 0.4),
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <ProductCard product={product} showIngredients />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* G. CLOSING WHATSAPP CTA */}
      <section className="py-16 bg-[#EDE4D5]/65 border-t border-[#254C3A]/10">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 text-center">
          <Reveal>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#80634D] font-semibold">
              Need Assistance?
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#254C3A]">
              Questions About Availability or Delivery?
            </h2>
            <p className="mt-3 text-[15px] sm:text-base text-[#254C3A]/80 leading-relaxed">
              Message us directly on WhatsApp and we will be happy to guide you through our
              collection and help with your order.
            </p>
            <div className="mt-7">
              <a
                href={generalWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-[#254C3A] px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F8F5EE] hover:bg-[#557A55] hover:-translate-y-[1px] active:translate-y-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>Chat With Us on WhatsApp</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
