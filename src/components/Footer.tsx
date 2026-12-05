import { buildWhatsAppUrl, BUSINESS_INFO } from '../data/business';
import { type NavigateFn } from '../types/navigation';
import { Reveal } from './Reveal';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FooterProps {
  onNavigate: NavigateFn;
}

export function Footer({ onNavigate }: FooterProps) {
  const whatsappUrl = buildWhatsAppUrl(BUSINESS_INFO.generalWhatsAppMessage);

  const handleNav = (e: React.MouseEvent, route: Parameters<NavigateFn>[0], category?: string) => {
    e.preventDefault();
    onNavigate(route, category ? { category } : undefined);
  };

  return (
    <footer className="bg-[#254C3A] text-[#F8F5EE]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <Reveal delay={0}>
            <a
              href="/"
              onClick={(e) => handleNav(e, '/')}
              className="font-display text-2xl sm:text-[28px] font-bold tracking-tight text-[#F8F5EE] transition-opacity duration-200 hover:opacity-85"
            >
              {BUSINESS_INFO.name}
            </a>
            <p className="mt-4 text-sm leading-relaxed text-[#F8F5EE]/80 max-w-xs">
              {BUSINESS_INFO.supportingTagline}
            </p>
            <p className="mt-4 text-[11px] font-medium tracking-[0.16em] uppercase text-[#EDE4D5]/80">
              {BUSINESS_INFO.location}
            </p>
          </Reveal>

          {/* Quick Links */}
          <Reveal delay={0.09}>
            <h2 className="font-display text-xl font-bold text-[#F8F5EE] tracking-wide">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F8F5EE]/80">
              <li>
                <a
                  href="/"
                  onClick={(e) => handleNav(e, '/')}
                  className="hover:text-white transition-colors duration-200"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  onClick={(e) => handleNav(e, '/about')}
                  className="hover:text-white transition-colors duration-200"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/products"
                  onClick={(e) => handleNav(e, '/products')}
                  className="hover:text-white transition-colors duration-200"
                >
                  Products
                </a>
              </li>
              <li>
                <a
                  href="/gallery"
                  onClick={(e) => handleNav(e, '/gallery')}
                  className="hover:text-white transition-colors duration-200"
                >
                  Gallery
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => handleNav(e, '/contact')}
                  className="hover:text-white transition-colors duration-200"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </Reveal>

          {/* Product Categories */}
          <Reveal delay={0.18}>
            <h2 className="font-display text-xl font-bold text-[#F8F5EE] tracking-wide">
              Categories
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F8F5EE]/80">
              <li>
                <a
                  href="/products?category=Skincare"
                  onClick={(e) => handleNav(e, '/products', 'Skincare')}
                  className="hover:text-white transition-colors duration-200"
                >
                  Skincare Collection
                </a>
              </li>
              <li>
                <a
                  href="/products?category=Body+Butters+%26+Creams"
                  onClick={(e) => handleNav(e, '/products', 'Body Butters & Creams')}
                  className="hover:text-white transition-colors duration-200"
                >
                  Body Butters &amp; Creams
                </a>
              </li>
              <li>
                <a
                  href="/products?category=Natural+Soaps+%26+Cleansers"
                  onClick={(e) => handleNav(e, '/products', 'Natural Soaps & Cleansers')}
                  className="hover:text-white transition-colors duration-200"
                >
                  Natural Soaps &amp; Cleansers
                </a>
              </li>
              <li>
                <a
                  href="/products?category=Haircare"
                  onClick={(e) => handleNav(e, '/products', 'Haircare')}
                  className="hover:text-white transition-colors duration-200"
                >
                  Haircare Collection
                </a>
              </li>
              <li>
                <a
                  href="/products?category=Hair+Oils"
                  onClick={(e) => handleNav(e, '/products', 'Hair Oils')}
                  className="hover:text-white transition-colors duration-200"
                >
                  Hair Oils &amp; Treatments
                </a>
              </li>
            </ul>
          </Reveal>

          {/* Contact & Social */}
          <Reveal delay={0.27}>
            <h2 className="font-display text-xl font-bold text-[#F8F5EE] tracking-wide">
              Connect &amp; Order
            </h2>
            <div className="mt-4 space-y-2.5 text-sm text-[#F8F5EE]/80">
              <p>
                <span className="text-[#EDE4D5]/70">WhatsApp: </span>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white underline-offset-4 hover:underline transition-colors duration-200"
                >
                  {BUSINESS_INFO.whatsappDisplay}
                </a>
              </p>
              <p>
                <span className="text-[#EDE4D5]/70">Phone: </span>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="hover:text-white transition-colors duration-200"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </p>
              <p>
                <span className="text-[#EDE4D5]/70">Email: </span>
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="hover:text-white transition-colors duration-200"
                >
                  {BUSINESS_INFO.email}
                </a>
              </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-4 text-[11px] font-medium uppercase tracking-[0.14em] text-[#EDE4D5]">
              <a
                href={BUSINESS_INFO.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors duration-200"
              >
                Instagram
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={BUSINESS_INFO.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors duration-200"
              >
                Facebook
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={BUSINESS_INFO.socials.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors duration-200"
              >
                TikTok
              </a>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 border border-[#F8F5EE]/35 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F8F5EE] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#F8F5EE] hover:text-[#254C3A] hover:-translate-y-[1px]"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>Order via WhatsApp</span>
            </a>
          </Reveal>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-12 pt-8 border-t border-[#F8F5EE]/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F8F5EE]/70">
          <p>
            &copy; {BUSINESS_INFO.copyrightYear} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <p className="tracking-[0.12em] uppercase text-[11px]">{BUSINESS_INFO.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
