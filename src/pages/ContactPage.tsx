import { Clock, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { buildWhatsAppUrl, BUSINESS_INFO } from '../data/business';

export function ContactPage() {
  const contactWhatsAppUrl = buildWhatsAppUrl(
    'Hello, I would like to make an enquiry about your natural skincare and haircare products.'
  );

  return (
    <div>
      {/* A. CONTACT HERO */}
      <section className="bg-[#EDE4D5]/55 border-b border-[#254C3A]/10 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#80634D] font-semibold">
              Direct Enquiries
            </p>
            <h1 className="mt-3 font-display text-4xl sm:text-5xl font-bold text-[#254C3A]">
              We Would Love to Hear From You.
            </h1>
            <p className="mt-4 text-[15px] sm:text-lg text-[#254C3A]/80 max-w-2xl mx-auto leading-relaxed">
              Have questions about our products? Contact us directly and we will be happy to
              assist.
            </p>

            {/* C. PROMINENT WHATSAPP CONTACT BUTTON */}
            <div className="mt-8">
              <a
                href={contactWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-[#254C3A] px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F8F5EE] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#557A55] hover:-translate-y-[1px] active:translate-y-0"
              >
                <WhatsAppIcon className="w-5 h-5 shrink-0" />
                <span>Chat With Us on WhatsApp</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* B. CONTACT INFORMATION & D. LOCATION */}
      <section className="py-16 sm:py-24 bg-[#F8F5EE]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            {/* Contact Details */}
            <Reveal className="lg:col-span-6 space-y-8">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#80634D] font-semibold">
                  Contact Information
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#254C3A]">
                  Reach {BUSINESS_INFO.name}
                </h2>
              </div>

              <div className="divide-y divide-[#254C3A]/12 border-y border-[#254C3A]/12">
                <div className="py-5 flex items-start gap-4">
                  <WhatsAppIcon className="w-5 h-5 text-[#557A55] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.15em] text-[#80634D]">
                      WhatsApp Ordering
                    </p>
                    <a
                      href={contactWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-block text-[15px] font-medium text-[#254C3A] hover:text-[#557A55] transition-colors duration-200"
                    >
                      {BUSINESS_INFO.whatsappDisplay}
                    </a>
                  </div>
                </div>

                <div className="py-5 flex items-start gap-4">
                  <Phone className="w-5 h-5 text-[#557A55] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.15em] text-[#80634D]">
                      Phone
                    </p>
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="mt-1 inline-block text-[15px] font-medium text-[#254C3A] hover:text-[#557A55] transition-colors duration-200"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="py-5 flex items-start gap-4">
                  <Mail className="w-5 h-5 text-[#557A55] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.15em] text-[#80634D]">
                      Email
                    </p>
                    <a
                      href={`mailto:${BUSINESS_INFO.email}`}
                      className="mt-1 inline-block text-[15px] font-medium text-[#254C3A] hover:text-[#557A55] transition-colors duration-200"
                    >
                      {BUSINESS_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="py-5 flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-[#557A55] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.15em] text-[#80634D]">
                      Business Address
                    </p>
                    <p className="mt-1 text-[15px] text-[#254C3A]">{BUSINESS_INFO.address}</p>
                  </div>
                </div>

                <div className="py-5 flex items-start gap-4">
                  <Clock className="w-5 h-5 text-[#557A55] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.15em] text-[#80634D]">
                      Opening Hours
                    </p>
                    <p className="mt-1 text-[15px] text-[#254C3A]">{BUSINESS_INFO.openingHours}</p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#80634D] mb-3">
                  Social Channels
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={BUSINESS_INFO.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border border-[#254C3A]/20 bg-white px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#254C3A] hover:border-[#254C3A] hover:-translate-y-[1px] transition-all duration-250"
                  >
                    <span>Instagram</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={BUSINESS_INFO.socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border border-[#254C3A]/20 bg-white px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#254C3A] hover:border-[#254C3A] hover:-translate-y-[1px] transition-all duration-250"
                  >
                    <span>Facebook</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={BUSINESS_INFO.socials.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border border-[#254C3A]/20 bg-white px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#254C3A] hover:border-[#254C3A] hover:-translate-y-[1px] transition-all duration-250"
                  >
                    <span>TikTok</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </Reveal>

            {/* Location Card */}
            <Reveal delay={0.12} className="lg:col-span-6">
              <div className="bg-white border border-[#254C3A]/10 p-6 sm:p-8 h-full flex flex-col justify-between">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#80634D] font-semibold">
                    Location
                  </p>
                  <h2 className="mt-2 font-display text-3xl font-bold text-[#254C3A]">
                    {BUSINESS_INFO.location}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#254C3A]/75">
                    Visit our East Legon studio in Accra for local pickup or message us directly
                    on WhatsApp to arrange convenient delivery across Ghana.
                  </p>
                </div>

                <div className="mt-6 aspect-[16/10] w-full overflow-hidden border border-[#254C3A]/10 bg-[#EDE4D5]/50">
                  <iframe
                    title="East Legon, Accra, Ghana Location Map"
                    src="https://www.openstreetmap.org/export/embed.html?bbox=-0.1850%2C5.6200%2C-0.1300%2C5.6600&layer=mapnik"
                    className="w-full h-full border-0"
                    loading="lazy"
                  />
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#254C3A]/10">
                  <span className="text-sm text-[#254C3A]/80">{BUSINESS_INFO.address}</span>
                  <a
                    href={BUSINESS_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#254C3A] hover:text-[#557A55] transition-colors duration-200"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
