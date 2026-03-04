import React, { useState, useEffect } from 'react';
import { StoreProvider } from './context/StoreContext';
import Header from './components/Header';
import CartDrawer from './components/CartDrawer';
import QuickView from './components/QuickView';
import NewsletterModal from './components/NewsletterModal';
import HomePage from './components/HomePage';
import ShopPage from './components/ShopPage';
import ProductDetail from './components/ProductDetail';
import { Product, products, collections } from './data/store';
import { cn } from './utils/cn';

// Collections Page Component
const CollectionsPage: React.FC<{ setCurrentView: (view: string) => void }> = ({ setCurrentView }) => {
  return (
    <div className="min-h-screen pt-32 pb-24 px-6">
      <div className="max-w-[1800px] mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extralight tracking-wide mb-4">Collections</h1>
          <p className="text-grey-cool font-light tracking-wide">Curated worlds of quiet luxury</p>
        </div>

        <div className="space-y-24">
          {collections.map((collection, index) => (
            <div 
              key={collection.name}
              className={cn(
                'grid md:grid-cols-2 gap-12 items-center',
                index % 2 === 1 ? 'md:flex-row-reverse' : ''
              )}
            >
              <div className={cn(
                'relative aspect-[4/5] rounded-3xl overflow-hidden',
                index % 2 === 1 ? 'md:order-2' : ''
              )}>
                <img 
                  src={collection.image}
                  alt={collection.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className={cn(
                'space-y-6',
                index % 2 === 1 ? 'md:order-1' : ''
              )}>
                <p className="text-sm font-light tracking-[0.2em] uppercase text-grey-cool">
                  {collection.tagline}
                </p>
                <h2 className="text-4xl md:text-5xl font-extralight tracking-wide">
                  {collection.name}
                </h2>
                <p className="text-grey-cool font-light leading-relaxed">
                  {collection.description}
                </p>
                <button 
                  onClick={() => setCurrentView('shop')}
                  className="group inline-flex items-center gap-3 px-8 py-4 bg-charcoal text-white rounded-full text-sm font-light tracking-[0.2em] uppercase magnetic-btn hover:bg-charcoal-soft transition-colors"
                >
                  Shop collection
                  <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// About/Philosophy Page Component
const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen pt-32 pb-24">
      {/* Hero */}
      <div className="max-w-4xl mx-auto px-6 text-center mb-24">
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-extralight tracking-wide mb-8">
          Philosophy
        </h1>
        <p className="text-xl font-light text-grey-cool leading-relaxed">
          We create garments for those who understand that true influence needs no introduction.
        </p>
      </div>

      {/* Values */}
      <div className="max-w-[1400px] mx-auto px-6 mb-32">
        <div className="grid md:grid-cols-3 gap-16">
          {[
            {
              title: 'Invisible but powerful',
              description: 'True presence doesn\'t announce itself. Our garments amplify who you are without revealing anything you don\'t choose to share.'
            },
            {
              title: 'Quiet confidence',
              description: 'In a world of noise, silence is the ultimate luxury. Each piece is designed to speak through understatement.'
            },
            {
              title: 'Future-forward identity',
              description: 'We design for the person you\'re becoming, not just who you are today. Timeless investment pieces that evolve with you.'
            }
          ].map((value, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-px bg-grey-muted mx-auto mb-8" />
              <h3 className="text-xl font-light tracking-wide mb-4">{value.title}</h3>
              <p className="text-grey-cool font-light leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Story Image */}
      <div className="relative aspect-[21/9] mb-32">
        <img 
          src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1920&q=80"
          alt="Atelier"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/50 to-transparent" />
        <div className="absolute bottom-12 left-12 right-12 text-white">
          <p className="text-2xl md:text-3xl font-extralight tracking-wide max-w-2xl">
            "Move unseen. Mean more."
          </p>
        </div>
      </div>

      {/* Craftsmanship */}
      <div className="max-w-4xl mx-auto px-6 text-center mb-32">
        <h2 className="text-3xl md:text-4xl font-extralight tracking-wide mb-8">
          Craftsmanship
        </h2>
        <p className="text-grey-cool font-light leading-relaxed mb-8">
          Every .incognito piece is crafted in small batches by master artisans across Europe and Japan. 
          We source only the finest materials—Italian wools, Japanese cottons, Portuguese linens—
          and construct each garment with invisible precision.
        </p>
        <p className="text-grey-cool font-light leading-relaxed">
          No logos. No obvious branding. Just exceptional quality that speaks for itself.
        </p>
      </div>

      {/* Sustainability */}
      <div className="bg-sand-light py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-extralight tracking-wide mb-8">
            Considered Impact
          </h2>
          <p className="text-grey-cool font-light leading-relaxed mb-12">
            Sustainability isn't a marketing term for us—it's a philosophy of restraint. 
            We produce less, demand more quality, and design pieces meant to last decades, not seasons.
          </p>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { number: '100%', label: 'Organic & recycled materials' },
              { number: '0', label: 'Plastic in packaging' },
              { number: '5-10', label: 'Year garment lifespan' },
              { number: 'Carbon', label: 'Neutral shipping' }
            ].map((stat, index) => (
              <div key={index}>
                <p className="text-2xl font-extralight tracking-wide mb-2">{stat.number}</p>
                <p className="text-sm text-grey-cool font-light">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// Journal Page Component
const JournalPage: React.FC = () => {
  const articles = [
    {
      title: 'The Art of Invisible Dressing',
      excerpt: 'How to command attention through restraint and strategic simplicity.',
      image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80',
      date: 'Dec 15, 2024',
      category: 'Style'
    },
    {
      title: 'Inside the Void Collection',
      excerpt: 'A behind-the-scenes look at our most ambitious collection yet.',
      image: 'https://images.unsplash.com/photo-1558171813-4c088753af8f?w=800&q=80',
      date: 'Dec 10, 2024',
      category: 'Collections'
    },
    {
      title: 'The Future of Quiet Luxury',
      excerpt: 'Why the next decade belongs to understated excellence.',
      image: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=800&q=80',
      date: 'Dec 5, 2024',
      category: 'Culture'
    },
    {
      title: 'Material Matters',
      excerpt: 'How we source the world\'s finest fabrics without compromise.',
      image: 'https://images.unsplash.com/photo-1467043237213-65f2da53396f?w=800&q=80',
      date: 'Nov 28, 2024',
      category: 'Craft'
    }
  ];

  return (
    <div className="min-h-screen pt-32 pb-24 px-6">
      <div className="max-w-[1800px] mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extralight tracking-wide mb-4">Journal</h1>
          <p className="text-grey-cool font-light tracking-wide">Stories, insights, and quiet observations</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {articles.map((article, index) => (
            <article 
              key={index}
              className="group cursor-pointer"
            >
              <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-6">
                <img 
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex items-center gap-4 mb-3">
                <span className="text-xs font-light tracking-[0.15em] uppercase text-grey-cool">{article.category}</span>
                <span className="text-xs text-grey-light">•</span>
                <span className="text-xs font-light text-grey-light">{article.date}</span>
              </div>
              <h2 className="text-2xl font-light tracking-wide mb-3 group-hover:text-grey-cool transition-colors">
                {article.title}
              </h2>
              <p className="text-grey-cool font-light">{article.excerpt}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

// Wishlist Page Component  
const WishlistPage: React.FC<{ onSelectProduct: (product: Product) => void }> = ({ onSelectProduct }) => {
  const [wishlistItems, setWishlistItems] = useState<Product[]>([]);

  // In a real app, this would come from the store context
  useEffect(() => {
    // Mock wishlist - in real implementation, use useStore()
    setWishlistItems(products.slice(0, 2));
  }, []);

  return (
    <div className="min-h-screen pt-32 pb-24 px-6">
      <div className="max-w-[1400px] mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extralight tracking-wide mb-4">Wishlist</h1>
          <p className="text-grey-cool font-light tracking-wide">Pieces you're considering</p>
        </div>

        {wishlistItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {wishlistItems.map((product, index) => (
              <div 
                key={product.id}
                className="group cursor-pointer animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
                onClick={() => onSelectProduct(product)}
              >
                <div className="aspect-[3/4] bg-sand-light rounded-2xl overflow-hidden mb-4">
                  <img 
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <h3 className="font-light tracking-wide">{product.name}</h3>
                <p className="text-grey-cool font-light">${product.price}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-24">
            <svg className="w-16 h-16 text-grey-muted mx-auto mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            <p className="text-grey-cool font-light mb-2">Your wishlist is empty</p>
            <p className="text-grey-light text-sm font-light">Save pieces you're considering</p>
          </div>
        )}
      </div>
    </div>
  );
};

// Cookie Consent Component
const CookieConsent: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 p-6 glass border-t border-grey-muted/30 z-40 animate-slide-in-up">
      <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm font-light text-grey-cool text-center md:text-left">
          We use cookies to enhance your experience. By continuing, you agree to our Privacy Policy.
        </p>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsVisible(false)}
            className="px-6 py-2 border border-grey-muted/50 rounded-full text-sm font-light tracking-wide hover:border-charcoal transition-colors"
          >
            Decline
          </button>
          <button 
            onClick={() => setIsVisible(false)}
            className="px-6 py-2 bg-charcoal text-white rounded-full text-sm font-light tracking-wide hover:bg-charcoal-soft transition-colors"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
};

// Main App Component
const AppContent: React.FC = () => {
  const [currentView, setCurrentView] = useState<string>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [previousView, setPreviousView] = useState<string>('home');

  const handleSelectProduct = (product: Product) => {
    setPreviousView(currentView);
    setSelectedProduct(product);
    setCurrentView('product');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => {
    setCurrentView(previousView);
    setSelectedProduct(null);
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentView]);

  return (
    <div className="bg-cream min-h-screen">
      <Header currentView={currentView} setCurrentView={setCurrentView} />
      <CartDrawer />
      <QuickView />

      {currentView === 'home' && (
        <HomePage onSelectProduct={handleSelectProduct} setCurrentView={setCurrentView} />
      )}
      
      {currentView === 'shop' && (
        <ShopPage onSelectProduct={handleSelectProduct} />
      )}
      
      {currentView === 'collections' && (
        <CollectionsPage setCurrentView={setCurrentView} />
      )}
      
      {currentView === 'about' && (
        <AboutPage />
      )}
      
      {currentView === 'journal' && (
        <JournalPage />
      )}
      
      {currentView === 'wishlist' && (
        <WishlistPage onSelectProduct={handleSelectProduct} />
      )}
      
      {currentView === 'product' && selectedProduct && (
        <ProductDetail 
          product={selectedProduct} 
          onBack={handleBack}
          onSelectProduct={handleSelectProduct}
        />
      )}

      <CookieConsent />
      <NewsletterModal />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <StoreProvider>
      <AppContent />
    </StoreProvider>
  );
};

export default App;
