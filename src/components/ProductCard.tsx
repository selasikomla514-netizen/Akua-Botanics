import { formatPriceCedis, getProductWhatsAppUrl, type Product } from '../data/products';
import { ResilientImage } from './ResilientImage';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ProductCardProps {
  product: Product;
  showIngredients?: boolean;
}

export function ProductCard({ product, showIngredients = false }: ProductCardProps) {
  const whatsappUrl = getProductWhatsAppUrl(product);
  const priceText = formatPriceCedis(product.price);
  const hasExplicitSize = Boolean(product.size);

  return (
    <article className="group flex flex-col bg-white border border-[#254C3A]/10 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_18px_36px_-16px_rgba(37,76,58,0.18)]">
      {/* Image Container: 4:3 consistent aspect ratio */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EDE4D5]/50">
        <ResilientImage
          src={product.image}
          alt={product.imageAlt}
          fallbackTitle={product.name}
          containerClassName="w-full h-full"
          className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
        />
      </div>

      {/* Content Area */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {/* Clean unboxed metadata with typographic separator */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-medium tracking-[0.1em] text-[#80634D]">
          <span className="uppercase">{product.mainCategory}</span>
          <span aria-hidden="true">·</span>
          <span>{product.subCategory}</span>
          {hasExplicitSize && (
            <>
              <span aria-hidden="true">·</span>
              <span>{product.size}</span>
            </>
          )}
        </div>

        <h3 className="mt-2 font-display text-[22px] sm:text-2xl font-bold leading-snug text-[#254C3A]">
          {product.name}
        </h3>

        <p className="mt-2 text-[13.5px] leading-relaxed text-[#254C3A]/75 line-clamp-3">
          {product.description}
        </p>

        {showIngredients && product.ingredients && (
          <p className="mt-3 pt-3 border-t border-[#254C3A]/8 text-xs leading-relaxed text-[#80634D]">
            <span className="font-semibold text-[#254C3A]">Ingredients: </span>
            {product.ingredients}
          </p>
        )}

        {/* Price + Action aligned at bottom */}
        <div className="mt-auto pt-5">
          <div className="flex items-baseline justify-between gap-3 pb-4 border-b border-[#254C3A]/10">
            <span className="text-[15px] font-semibold tracking-wide tabular-nums text-[#254C3A]">
              {priceText}
            </span>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Order ${product.name} via WhatsApp`}
            className="mt-4 inline-flex w-full items-center justify-center gap-2 bg-[#254C3A] px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F8F5EE] whitespace-nowrap transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#557A55] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#254C3A]"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>Order via WhatsApp</span>
          </a>
        </div>
      </div>
    </article>
  );
}
