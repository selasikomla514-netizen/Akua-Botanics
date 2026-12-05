import { ArrowRight } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { Reveal } from '../components/Reveal';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { buildWhatsAppUrl, BUSINESS_INFO } from '../data/business';
import { MEDIA_ASSETS } from '../data/media';
import { BOTANICAL_INGREDIENTS } from '../data/products';
import { type NavigateFn } from '../types/navigation';

interface AboutPageProps {
  onNavigate: NavigateFn;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const generalWhatsAppUrl = buildWhatsAppUrl(BUSINESS_INFO.generalWhatsAppMessage);

  return (
    <div>
      {/* A. ABOUT HERO */}
      <section className="bg-[#EDE4D5]/55 border-b border-[#254C3A]/10 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <Reveal className="lg:col-span-6 space-y-5">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#80634D] font-semibold">
                About {BUSINESS_INFO.name}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-bold leading-[1.08] text-[#254C3A]">
                Our Story. Our Passion for Natural Care.
              </h1>
              <p className="text-[15px] sm:text-lg leading-relaxed text-[#254C3A]/80 max-w-xl">
                {BUSINESS_INFO.supportingTagline}
              </p>
            </Reveal>

            <Reveal delay={0.1} variant="image-reveal" className="lg:col-span-6">
              <div className="aspect-[4/3] w-full overflow-hidden border border-[#254C3A]/10">
                <ResilientImage
                  src={MEDIA_ASSETS.brandStoryRitual}
                  alt="Raw unrefined shea butter, green botanical leaves, and minimalist skincare jar"
                  priority
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* B. WHO WE ARE */}
      <section className="py-16 sm:py-24 bg-[#F8F5EE]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <Reveal className="lg:col-span-4">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#80634D] font-semibold">
                01. Who We Are
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#254C3A]">
                A Ghanaian Natural Beauty Destination
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-8 space-y-5 text-[15px] sm:text-base leading-relaxed text-[#254C3A]/80 max-w-2xl">
              <p>
                {BUSINESS_INFO.name} is a natural skincare and haircare house rooted in{' '}
                {BUSINESS_INFO.location}, dedicated to crafting and curating everyday essentials
                that honour pure African botanicals and unhurried self-care.
              </p>
              <p>
                Born from an appreciation for time-honoured Ghanaian staples—from unrefined
                shea butter and authentic black soap to cold-pressed moringa and baobab oils—our
                collection brings together gentle, thoughtfully packaged formulas designed to fit
                seamlessly into daily skin and haircare rituals.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* C. OUR PHILOSOPHY */}
      <section className="py-16 sm:py-24 bg-white border-y border-[#254C3A]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal direction="left" variant="image-reveal" className="lg:col-span-5">
              <div className="aspect-[3/4] w-full max-w-md mx-auto overflow-hidden border border-[#254C3A]/10">
                <ResilientImage
                  src={MEDIA_ASSETS.lifestyleBeauty}
                  alt="Authentic Ghanaian natural beauty portrait in warm natural light"
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover"
                />
              </div>
            </Reveal>

            <Reveal direction="right" delay={0.1} className="lg:col-span-7 space-y-8">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#80634D] font-semibold">
                  02. Our Philosophy
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#254C3A]">
                  Quiet Luxury. Honest Everyday Rituals.
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-2">
                <div className="border-t border-[#254C3A]/12 pt-5">
                  <h3 className="font-display text-2xl font-bold text-[#254C3A]">
                    Botanical Simplicity
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#254C3A]/75">
                    We embrace straightforward, nature-inspired routines that fit comfortably
                    into daily life without overwhelming steps.
                  </p>
                </div>

                <div className="border-t border-[#254C3A]/12 pt-5">
                  <h3 className="font-display text-2xl font-bold text-[#254C3A]">
                    Thoughtful Presentation
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#254C3A]/75">
                    Every jar, bottle, and soap bar is presented with clarity so you know what
                    you are exploring before you order.
                  </p>
                </div>

                <div className="border-t border-[#254C3A]/12 pt-5">
                  <h3 className="font-display text-2xl font-bold text-[#254C3A]">
                    Personal Guidance
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#254C3A]/75">
                    Instead of impersonal checkout forms, we connect with customers directly via
                    WhatsApp to answer questions and arrange orders.
                  </p>
                </div>

                <div className="border-t border-[#254C3A]/12 pt-5">
                  <h3 className="font-display text-2xl font-bold text-[#254C3A]">
                    African Heritage
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#254C3A]/75">
                    Grounded in the rich botanical traditions of Ghana and West Africa, crafted
                    for modern everyday confidence.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* D. OUR INGREDIENTS */}
      <section className="py-16 sm:py-24 bg-[#F8F5EE]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#80634D] font-semibold">
              03. Our Ingredients
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#254C3A]">
              Botanicals Valued Across Generations
            </h2>
            <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#254C3A]/75">
              Below are natural ingredients featured across our botanical skincare and haircare
              collection. Specific ingredients vary per product and are listed on each item in
              our catalogue.
            </p>
          </Reveal>

          <Reveal delay={0.1} variant="image-reveal" className="mt-10">
            <div className="aspect-[16/7] w-full overflow-hidden border border-[#254C3A]/10">
              <ResilientImage
                src={MEDIA_ASSETS.ingredientsFlatlay}
                alt="Overhead arrangement of raw shea butter, aloe vera, coconut, and moringa leaves"
                containerClassName="w-full h-full"
                className="w-full h-full object-cover"
              />
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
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

      {/* E. OUR COMMITMENT */}
      <section className="py-16 sm:py-24 bg-[#EDE4D5]/55 border-t border-[#254C3A]/10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center">
          <Reveal>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#80634D] font-semibold">
              04. Our Commitment
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-[#254C3A]">
              Accessible, Honest Natural Self-Care
            </h2>
            <p className="mt-5 text-[15px] sm:text-lg leading-relaxed text-[#254C3A]/80">
              We are committed to presenting our skincare and haircare products clearly, helping
              you explore options suited to your everyday routine, and making ordering effortless
              through direct conversation on WhatsApp.
            </p>
          </Reveal>

          {/* F. CLOSING CTA */}
          <Reveal delay={0.1} className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('/products')}
              className="group inline-flex items-center gap-2 bg-[#254C3A] px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F8F5EE] hover:bg-[#557A55] hover:-translate-y-[1px] active:translate-y-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer"
            >
              <span>Explore Our Products</span>
              <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" />
            </button>

            <a
              href={generalWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#254C3A]/35 bg-white/80 px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#254C3A] hover:border-[#254C3A] hover:bg-white hover:-translate-y-[1px] active:translate-y-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0 text-[#557A55]" />
              <span>Order via WhatsApp</span>
            </a>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
