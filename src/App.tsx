import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { BUSINESS_INFO } from './data/business';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { type NavigateOptions, type PageRoute } from './types/navigation';

const VALID_ROUTES: PageRoute[] = ['/', '/about', '/products', '/gallery', '/contact'];

const PAGE_SEO: Record<PageRoute, { title: string; description: string }> = {
  '/': {
    title: `${BUSINESS_INFO.name} | Natural Skincare & Haircare Collection — Ghana`,
    description:
      'Discover thoughtfully crafted 100% natural skincare and haircare essentials from Akua Botanics in Accra, Ghana. Order directly via WhatsApp.',
  },
  '/about': {
    title: `About Us | ${BUSINESS_INFO.name}`,
    description:
      'Learn about Akua Botanics—our Ghanaian heritage, philosophy, and natural botanical ingredients for everyday skincare and haircare.',
  },
  '/products': {
    title: `Products | ${BUSINESS_INFO.name}`,
    description:
      'Browse our natural skincare and haircare product catalogue with Ghana Cedis pricing and place orders directly via WhatsApp.',
  },
  '/gallery': {
    title: `Gallery | ${BUSINESS_INFO.name}`,
    description:
      'Explore visual photography of Akua Botanics skincare products, haircare essentials, botanical ingredients, and packaging.',
  },
  '/contact': {
    title: `Contact Us | ${BUSINESS_INFO.name}`,
    description:
      'Get in touch with Akua Botanics directly on WhatsApp, phone, or email for product enquiries and ordering across Ghana.',
  },
};

function parseRouteFromLocation(): { route: PageRoute; category?: string } {
  const pathname = window.location.pathname as PageRoute;
  const route = VALID_ROUTES.includes(pathname) ? pathname : '/';
  const params = new URLSearchParams(window.location.search);
  const category = params.get('category') || undefined;
  return { route, category };
}

export default function App() {
  const [{ route, category }, setRouteState] = useState(parseRouteFromLocation);

  useEffect(() => {
    const onPopState = () => {
      setRouteState(parseRouteFromLocation());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const seo = PAGE_SEO[route];
    document.title = seo.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', seo.description);
    }
  }, [route]);

  const navigate = useCallback((nextRoute: PageRoute, options?: NavigateOptions) => {
    const url =
      nextRoute === '/products' && options?.category
        ? `${nextRoute}?category=${encodeURIComponent(options.category)}`
        : nextRoute;

    window.history.pushState({}, '', url);
    setRouteState({ route: nextRoute, category: options?.category });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F8F5EE] text-[#254C3A]">
        <Navbar currentRoute={route} onNavigate={navigate} />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${route}-${category || 'all'}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              {route === '/' && <HomePage onNavigate={navigate} />}
              {route === '/about' && <AboutPage onNavigate={navigate} />}
              {route === '/products' && <ProductsPage initialCategory={category} />}
              {route === '/gallery' && <GalleryPage />}
              {route === '/contact' && <ContactPage />}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer onNavigate={navigate} />
        <FloatingWhatsApp />
      </div>
    </MotionConfig>
  );
}
