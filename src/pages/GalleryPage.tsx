import { ResilientImage } from '../components/ResilientImage';
import { Reveal } from '../components/Reveal';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { buildWhatsAppUrl, BUSINESS_INFO } from '../data/business';
import { GALLERY_GROUPS } from '../data/media';

export function GalleryPage() {
  const generalWhatsAppUrl = buildWhatsAppUrl(BUSINESS_INFO.generalWhatsAppMessage);

  return (
    <div>
      {/* GALLERY HERO */}
      <section className="bg-[#EDE4D5]/55 border-b border-[#254C3A]/10 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#80634D] font-semibold">
              Visual Showcase
            </p>
            <h1 className="mt-3 font-display text-4xl sm:text-5xl font-bold text-[#254C3A]">
              Botanical Gallery
            </h1>
            <p className="mt-4 text-[15px] sm:text-lg text-[#254C3A]/80 max-w-2xl mx-auto leading-relaxed">
              A closer look at our natural skincare and haircare presentation, botanical
              ingredients, packaging, and everyday self-care moments.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ORGANIZED VISUAL GROUPS */}
      <section className="py-14 sm:py-20 bg-[#F8F5EE]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-20">
          {GALLERY_GROUPS.map((group) => (
            <div key={group.id}>
              <Reveal className="pb-6 border-b border-[#254C3A]/12 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <h2 className="font-display text-3xl font-bold text-[#254C3A]">
                    {group.title}
                  </h2>
                  <p className="mt-1.5 text-sm sm:text-[15px] text-[#254C3A]/75">
                    {group.subtitle}
                  </p>
                </div>
              </Reveal>

              <div
                className={`mt-8 grid gap-6 lg:gap-8 ${
                  group.items.length === 1
                    ? 'grid-cols-1 max-w-3xl'
                    : group.items.length === 2
                      ? 'grid-cols-1 md:grid-cols-2'
                      : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
                }`}
              >
                {group.items.map((item, idx) => (
                  <Reveal key={item.id} delay={idx * 0.09} variant="image-reveal">
                    <figure className="group bg-white border border-[#254C3A]/10 overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_18px_36px_-16px_rgba(37,76,58,0.16)]">
                      <div
                        className={`w-full overflow-hidden ${
                          item.aspect === 'portrait' ? 'aspect-[3/4] max-w-md' : 'aspect-[4/3]'
                        }`}
                      >
                        <ResilientImage
                          src={item.src}
                          alt={item.alt}
                          fallbackTitle={item.caption}
                          containerClassName="w-full h-full"
                          className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                        />
                      </div>
                      <figcaption className="px-4 py-3.5 text-xs sm:text-[13px] font-medium text-[#254C3A]/85 border-t border-[#254C3A]/8">
                        {item.caption}
                      </figcaption>
                    </figure>
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="py-16 bg-[#EDE4D5]/65 border-t border-[#254C3A]/10">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 text-center">
          <Reveal>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#254C3A]">
              Interested in Any of Our Essentials?
            </h2>
            <p className="mt-3 text-[15px] sm:text-base text-[#254C3A]/80">
              Reach out to us directly on WhatsApp for ordering assistance and delivery details.
            </p>
            <div className="mt-7">
              <a
                href={generalWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-[#254C3A] px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F8F5EE] hover:bg-[#557A55] hover:-translate-y-[1px] active:translate-y-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>Order via WhatsApp</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
