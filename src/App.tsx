/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { AnnouncementBar } from './components/AnnouncementBar';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PillarsRibbon } from './components/PillarsRibbon';
import { ProductSection } from './components/ProductSection';
import { CraftSection } from './components/CraftSection';
import { FounderSection } from './components/FounderSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { TransparencySection } from './components/TransparencySection';
import { NewsletterSection } from './components/NewsletterSection';
import { Footer } from './components/Footer';
import { BreadsPage } from './pages/BreadsPage';
import { RecipesBlogHubPage, HubMode } from './pages/RecipesBlogHubPage';
import { StoryPage } from './pages/StoryPage';
import { DeliveryFaqPage } from './pages/DeliveryFaqPage';
import { ContactPage } from './pages/ContactPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { BreadProduct, PRODUCTS } from './utils/cart';

export type PageRoute =
  | 'home'
  | 'breads'
  | 'recipes-blog'
  | 'recipes'
  | 'story'
  | 'blog'
  | 'faq'
  | 'contact'
  | 'product';

interface RouteState {
  route: PageRoute;
  productId?: string;
}

function parseHash(): RouteState {
  if (typeof window === 'undefined') return { route: 'home' };
  const raw = window.location.hash.toLowerCase().replace(/^#\/?/, '').split('?')[0];

  if (raw.startsWith('product/')) {
    const pId = raw.replace('product/', '');
    return { route: 'product', productId: pId };
  }
  if (raw === 'breads' || raw === 'products' || raw === 'shop') return { route: 'breads' };
  if (raw === 'recipes-blog' || raw === 'hub') return { route: 'recipes-blog' };
  if (raw === 'recipes' || raw === 'recipies') return { route: 'recipes' };
  if (raw === 'story') return { route: 'story' };
  if (raw === 'blog' || raw === 'journal' || raw === 'stories') return { route: 'blog' };
  if (raw === 'faq' || raw === 'delivery') return { route: 'faq' };
  if (raw === 'contact') return { route: 'contact' };
  return { route: 'home' };
}

export default function App() {
  const [routeState, setRouteState] = useState<RouteState>(parseHash);
  const [selectedProduct, setSelectedProduct] = useState<BreadProduct | null>(() => {
    const initial = parseHash();
    if (initial.productId) {
      return PRODUCTS.find((p) => p.id === initial.productId) || PRODUCTS[0];
    }
    return null;
  });

  // Synchronize route with browser hash for back/forward navigation and deep links
  useEffect(() => {
    const handleHashChange = () => {
      const parsed = parseHash();
      setRouteState(parsed);
      if (parsed.route === 'product' && parsed.productId) {
        const found = PRODUCTS.find((p) => p.id === parsed.productId);
        if (found) setSelectedProduct(found);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (page: string, extraId?: string) => {
    let targetRoute: PageRoute = 'home';
    let targetHash = '';

    if (page === 'breads' || page === 'products') {
      targetRoute = 'breads';
      targetHash = 'breads';
    } else if (page === 'recipes-blog' || page === 'hub') {
      targetRoute = 'recipes-blog';
      targetHash = 'recipes-blog';
    } else if (page === 'recipes' || page === 'recipies') {
      targetRoute = 'recipes';
      targetHash = 'recipes';
    } else if (page === 'story') {
      targetRoute = 'story';
      targetHash = 'story';
    } else if (page === 'blog' || page === 'journal' || page === 'stories') {
      targetRoute = 'blog';
      targetHash = 'blog';
    } else if (page === 'faq' || page === 'delivery') {
      targetRoute = 'faq';
      targetHash = 'faq';
    } else if (page === 'contact') {
      targetRoute = 'contact';
      targetHash = 'contact';
    } else if (page === 'product') {
      targetRoute = 'product';
      const pId = extraId || (selectedProduct ? selectedProduct.id : PRODUCTS[0].id);
      targetHash = `product/${pId}`;
    } else {
      targetRoute = 'home';
      targetHash = '';
    }

    setRouteState({ route: targetRoute, productId: extraId });

    if (targetRoute === 'home') {
      history.pushState(null, '', window.location.pathname + window.location.search);
    } else {
      window.location.hash = targetHash;
    }

    // Scroll to top of the page smoothly on navigation
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectProduct = (product: BreadProduct) => {
    setSelectedProduct(product);
    navigate('product', product.id);
  };

  const getHubInitialMode = (): HubMode => {
    if (routeState.route === 'recipes') return 'recipes';
    if (routeState.route === 'blog') return 'blog';
    return 'split';
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#F7F3EC] text-[#2B2623]">
      {/* Top Announcement Bar */}
      <AnnouncementBar />

      {/* Main Sticky Centered Navbar with Website Navigation & Quick Commerce */}
      <Navbar
        currentPage={routeState.route}
        onNavigate={navigate}
        onOpenJournal={() => navigate('recipes-blog')}
        onOpenRecipes={() => navigate('recipes-blog')}
      />

      {/* Main Multi-Page Website View */}
      <main className="flex-1">
        {routeState.route === 'home' && (
          <>
            <HeroSection onNavigate={navigate} />
            <PillarsRibbon />
            <ProductSection
              onSelectProduct={handleSelectProduct}
              onNavigate={navigate}
            />
            <CraftSection />
            <FounderSection />
            <TestimonialsSection />
            <TransparencySection onOpenRecipes={() => navigate('recipes-blog')} />
            <NewsletterSection />
          </>
        )}

        {routeState.route === 'breads' && (
          <BreadsPage
            onSelectProduct={handleSelectProduct}
            onNavigate={navigate}
          />
        )}

        {(routeState.route === 'recipes-blog' ||
          routeState.route === 'recipes' ||
          routeState.route === 'blog') && (
          <RecipesBlogHubPage
            initialMode={getHubInitialMode()}
            onNavigate={navigate}
          />
        )}

        {routeState.route === 'story' && (
          <StoryPage onNavigate={navigate} />
        )}

        {routeState.route === 'faq' && (
          <DeliveryFaqPage onNavigate={navigate} />
        )}

        {routeState.route === 'contact' && (
          <ContactPage onNavigate={navigate} />
        )}

        {routeState.route === 'product' && selectedProduct && (
          <ProductDetailPage
            product={selectedProduct}
            onNavigate={navigate}
            onSelectProduct={handleSelectProduct}
          />
        )}
      </main>

      {/* Footer with Site Directory */}
      <Footer onNavigate={navigate} />
    </div>
  );
}
