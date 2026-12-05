import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { buildWhatsAppUrl, BUSINESS_INFO } from '../data/business';
import { type NavigateFn, type PageRoute } from '../types/navigation';
import { WhatsAppIcon } from './WhatsAppIcon';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: NavigateFn;
}

const NAV_LINKS: { label: string; route: PageRoute }[] = [
  { label: 'Home', route: '/' },
  { label: 'About Us', route: '/about' },
  { label: 'Products', route: '/products' },
  { label: 'Gallery', route: '/gallery' },
  { label: 'Contact', route: '/contact' },
];

export function Navbar({ currentRoute, onNavigate }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 28);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [currentRoute]);

  const generalWhatsAppUrl = buildWhatsAppUrl(BUSINESS_INFO.generalWhatsAppMessage);

  const handleLinkClick = (e: React.MouseEvent, route: PageRoute) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  return (
    <>
      {/* Slim Announcement Bar */}
      <div className="bg-[#254C3A] text-[#F8F5EE] text-center px-4 py-2 text-[11px] font-medium uppercase tracking-[0.16em]">
        <p className="truncate">{BUSINESS_INFO.announcement}</p>
      </div>

      {/* Sticky 3-Zone Navigation Header */}
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] border-b ${
          isScrolled
            ? 'bg-[#F8F5EE]/95 backdrop-blur-md border-[#254C3A]/12 shadow-[0_6px_24px_-12px_rgba(37,76,58,0.14)] py-3'
            : 'bg-[#F8F5EE] border-[#254C3A]/8 py-4 sm:py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="font-display text-2xl sm:text-[28px] font-bold tracking-tight text-[#254C3A] whitespace-nowrap shrink-0 transition-opacity duration-200 hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#254C3A]"
          >
            {BUSINESS_INFO.name}
          </a>

          {/* Zone 2: 5 Concise Single-Line Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7 lg:gap-9"
          >
            {NAV_LINKS.map((item) => {
              const isActive = currentRoute === item.route;
              return (
                <a
                  key={item.route}
                  href={item.route}
                  onClick={(e) => handleLinkClick(e, item.route)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`group relative py-1 text-[13px] font-medium uppercase tracking-[0.12em] whitespace-nowrap shrink-0 transition-colors duration-250 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#254C3A] ${
                    isActive
                      ? 'text-[#254C3A]'
                      : 'text-[#254C3A]/70 hover:text-[#254C3A]'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#254C3A] origin-left transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action + Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={generalWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 bg-[#254C3A] px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F8F5EE] whitespace-nowrap shrink-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#557A55] hover:-translate-y-[1px] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#254C3A]"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
              <span>WhatsApp Order</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex md:hidden items-center justify-center w-11 h-11 text-[#254C3A] hover:bg-[#EDE4D5]/70 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#254C3A]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="md:hidden border-t border-[#254C3A]/10 bg-[#F8F5EE] px-4 pt-3 pb-6"
            >
              <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
                {NAV_LINKS.map((item, idx) => {
                  const isActive = currentRoute === item.route;
                  return (
                    <motion.a
                      key={item.route}
                      href={item.route}
                      onClick={(e) => handleLinkClick(e, item.route)}
                      aria-current={isActive ? 'page' : undefined}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.25,
                        delay: idx * 0.04,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={`flex items-center justify-between py-3 px-2 text-sm uppercase tracking-[0.12em] font-medium border-b border-[#254C3A]/8 transition-colors ${
                        isActive
                          ? 'text-[#254C3A] font-semibold'
                          : 'text-[#254C3A]/75 hover:text-[#254C3A]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="text-[11px] uppercase tracking-[0.14em] text-[#557A55]">
                          Current
                        </span>
                      )}
                    </motion.a>
                  );
                })}
              </nav>

              <a
                href={generalWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 bg-[#254C3A] px-5 py-3.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F8F5EE] transition-colors duration-250 hover:bg-[#557A55]"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>Order via WhatsApp</span>
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
