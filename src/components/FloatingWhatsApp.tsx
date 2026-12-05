import { buildWhatsAppUrl, BUSINESS_INFO } from '../data/business';
import { WhatsAppIcon } from './WhatsAppIcon';

export function FloatingWhatsApp() {
  const whatsappUrl = buildWhatsAppUrl(BUSINESS_INFO.generalWhatsAppMessage);

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat and order with us on WhatsApp"
      title="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-full bg-[#254C3A] text-[#F8F5EE] px-4 py-3 sm:px-5 sm:py-3.5 shadow-[0_12px_28px_-8px_rgba(37,76,58,0.45)] border border-[#F8F5EE]/20 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:bg-[#557A55] active:translate-y-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#254C3A]"
    >
      <WhatsAppIcon className="w-5 h-5 shrink-0" />
      <span className="hidden sm:inline text-[11px] font-semibold uppercase tracking-[0.14em] whitespace-nowrap">
        Order on WhatsApp
      </span>
    </a>
  );
}
