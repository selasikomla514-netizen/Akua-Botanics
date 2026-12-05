export interface BusinessInfo {
  name: string;
  tagline: string;
  supportingTagline: string;
  announcement: string;
  category: string;
  location: string;
  /** International format without '+', spaces, or brackets */
  whatsappNumber: string;
  whatsappDisplay: string;
  phoneDisplay: string;
  phoneHref: string;
  email: string;
  address: string;
  openingHours: string;
  googleMapsUrl: string;
  socials: {
    instagram: string;
    facebook: string;
    tiktok: string;
  };
  generalWhatsAppMessage: string;
  copyrightYear: number;
}

export const BUSINESS_INFO: BusinessInfo = {
  name: 'Akua Botanics',
  tagline: 'PURE NATURE. BEAUTIFUL SKIN. HEALTHY HAIR.',
  supportingTagline:
    'Discover the beauty of nature through thoughtfully selected skincare and haircare essentials.',
  announcement: 'Discover Natural Beauty. Shop Your Everyday Essentials.',
  category: 'Natural Skincare & Haircare Products',
  location: 'Accra, Ghana',
  whatsappNumber: '233245891420',
  whatsappDisplay: '+233 24 589 1420',
  phoneDisplay: '+233 24 589 1420',
  phoneHref: 'tel:+233245891420',
  email: 'hello@akuabotanics.com',
  address: '14 Botanical Lane, East Legon, Accra, Ghana',
  openingHours: 'Monday – Saturday · 9:00 AM – 6:00 PM',
  googleMapsUrl: 'https://maps.google.com/?q=East+Legon,+Accra,+Ghana',
  socials: {
    instagram: 'https://instagram.com/akuabotanicsgh',
    facebook: 'https://facebook.com/akuabotanicsgh',
    tiktok: 'https://tiktok.com/@akuabotanicsgh',
  },
  generalWhatsAppMessage:
    'Hello! I visited the Akua Botanics website and would like to enquire about your natural skincare and haircare products.',
  copyrightYear: 2026,
};

export function buildWhatsAppUrl(message: string, customNumber?: string): string {
  const sanitizedNumber = (customNumber || BUSINESS_INFO.whatsappNumber).replace(/[^\d]/g, '');
  return `https://wa.me/${sanitizedNumber}?text=${encodeURIComponent(message)}`;
}
