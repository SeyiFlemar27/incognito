import React, { useState, useEffect, useRef } from 'react';
import { products, collections, testimonials, Product } from '../data/store';
import ProductCard from './ProductCard';
import { cn } from '../utils/cn';
import CinematicBackground from './CinematicBackground';
import FounderSection from './FounderSection';

interface HomePageProps {
  onSelectProduct: (product: Product) => void;
  setCurrentView: (view: string) => void;
}

const HomePage: React.FC<HomePageProps> = ({ onSelectProduct, setCurrentView }) => {
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setVisibleSections(prev => new Set(prev).add(entry.target.id));
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    document.querySelectorAll('[data-animate]').forEach(el => {
      observerRef.current?.observe(el);
    });

    return () => observerRef.current?.disconnect();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial(prev => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const featuredProducts = products.filter(p => p.isNew || p.isBestseller).slice(0, 4);
  const heroProduct = products.find(p => p.id === 'shadow-coat-01') || products[0];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Cinematic Animated Background */}
        <CinematicBackground />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-charcoal/20 pointer-events-none" />

        {/* Content */}
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <h1 
            className="text-5xl md:text-7xl lg:text-8xl font-extralight tracking-[0.1em] mb-6 animate-fade-in-up text-white"
            style={{ animationDelay: '0.2s', textShadow: '0 2px 40px rgba(0,0,0,0.3)' }}
          >
            Disappear Loudly.
          </h1>
          <p 
            className="text-lg md:text-xl font-light text-grey-light tracking-wide mb-12 animate-fade-in-up"
            style={{ animationDelay: '0.4s' }}
          >
            For the ones who move in silence.
          </p>
          <button 
            onClick={() => setCurrentView('shop')}
            className="group inline-flex items-center gap-3 px-8 py-4 border border-white/40 text-white rounded-full text-sm font-light tracking-[0.2em] uppercase hover:bg-white hover:text-charcoal transition-all duration-500 animate-fade-in-up magnetic-btn backdrop-blur-sm"
            style={{ animationDelay: '0.6s' }}
          >
            Enter quietly
            <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-fade-in" style={{ animationDelay: '1s' }}>
          <div className="w-6 h-10 border border-white/30 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-white/50 rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section 
        id="philosophy"
        data-animate
        className="py-32 md:py-48 px-6"
      >
        <div className={cn(
          'max-w-4xl mx-auto text-center transition-all duration-1000',
          visibleSections.has('philosophy') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        )}>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extralight tracking-wide mb-8">
            Presence without permission.
          </h2>
          <p className="text-lg md:text-xl font-light text-grey-cool leading-relaxed max-w-2xl mx-auto mb-12">
            We create garments for those who understand that true influence needs no introduction. 
            Every piece is crafted to amplify your presence while protecting your anonymity.
          </p>
          <div className="w-24 h-px bg-grey-muted mx-auto" />
        </div>
      </section>

      {/* Featured Collection */}
      <section 
        id="featured"
        data-animate
        className="py-24 md:py-32 px-6 bg-sand-light/50"
      >
        <div className={cn(
          'max-w-[1800px] mx-auto transition-all duration-1000',
          visibleSections.has('featured') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        )}>
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-sm font-light tracking-[0.2em] uppercase text-grey-cool mb-2">New Arrivals</p>
              <h2 className="text-3xl md:text-4xl font-extralight tracking-wide">Featured pieces</h2>
            </div>
            <button 
              onClick={() => setCurrentView('shop')}
              className="hidden md:flex items-center gap-2 text-sm font-light tracking-[0.15em] uppercase text-grey-cool hover:text-charcoal transition-colors group"
            >
              View all
              <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {featuredProducts.map((product, index) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onSelect={onSelectProduct}
                index={index}
              />
            ))}
          </div>

          <button 
            onClick={() => setCurrentView('shop')}
            className="md:hidden w-full mt-8 py-4 border border-charcoal/30 rounded-full text-sm font-light tracking-[0.15em] uppercase hover:bg-charcoal hover:text-white transition-all duration-300"
          >
            View all products
          </button>
        </div>
      </section>

      {/* Lifestyle Story Section */}
      <section 
        id="lifestyle"
        data-animate
        className="relative py-32 md:py-48"
      >
        <div className={cn(
          'transition-all duration-1000',
          visibleSections.has('lifestyle') ? 'opacity-100' : 'opacity-0'
        )}>
          <div className="grid md:grid-cols-2 min-h-[80vh]">
            <div className="relative aspect-[4/5] md:aspect-auto">
              <img 
                src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1200&q=80"
                alt="Lifestyle"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-charcoal/20 to-transparent" />
            </div>
            <div className="flex items-center justify-center p-12 md:p-20 bg-charcoal text-white">
              <div className="max-w-md">
                <p className="text-sm font-light tracking-[0.2em] uppercase text-grey-light mb-4">The Void Collection</p>
                <h2 className="text-3xl md:text-4xl font-extralight tracking-wide mb-6">
                  Silence is presence.
                </h2>
                <p className="font-light text-grey-light leading-relaxed mb-8">
                  Where others shout, we whisper. Where others reveal, we conceal. 
                  The Void Collection represents the pinnacle of understated luxury.
                </p>
                <button 
                  onClick={() => setCurrentView('collections')}
                  className="group inline-flex items-center gap-3 px-6 py-3 border border-white/30 rounded-full text-sm font-light tracking-[0.15em] uppercase hover:bg-white hover:text-charcoal transition-all duration-300"
                >
                  Explore collection
                  <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder / About Section - Seamless Integration */}
      <FounderSection />

      {/* Product Highlight Section */}
      <section 
        id="highlight"
        data-animate
        className="py-24 md:py-32 px-6"
      >
        <div className={cn(
          'max-w-[1600px] mx-auto transition-all duration-1000',
          visibleSections.has('highlight') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        )}>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div 
              className="relative aspect-[4/5] bg-sand-light rounded-3xl overflow-hidden cursor-pointer group"
              onClick={() => onSelectProduct(heroProduct)}
            >
              <img 
                src={heroProduct.images[0]}
                alt={heroProduct.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute top-6 left-6">
                <span className="px-4 py-2 bg-white/90 backdrop-blur-sm text-xs font-light tracking-[0.15em] uppercase rounded-full">
                  Hero Piece
                </span>
              </div>
            </div>
            <div className="lg:pl-12">
              <p className="text-sm font-light tracking-[0.2em] uppercase text-grey-cool mb-4">Featured</p>
              <h2 className="text-4xl md:text-5xl font-extralight tracking-wide mb-4">{heroProduct.name}</h2>
              <p className="text-xl font-light text-grey-cool mb-6">{heroProduct.tagline}</p>
              <p className="font-light text-grey-cool leading-relaxed mb-8">{heroProduct.description}</p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-4">
                  <span className="text-sm font-light tracking-wide text-grey-light w-20">Fabric</span>
                  <span className="font-light">{heroProduct.fabric}</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm font-light tracking-wide text-grey-light w-20">Fit</span>
                  <span className="font-light">{heroProduct.fit}</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm font-light tracking-wide text-grey-light w-20">Colors</span>
                  <div className="flex gap-2">
                    {heroProduct.colors.map(color => (
                      <div
                        key={color.name}
                        className="w-6 h-6 rounded-full border border-grey-muted/50"
                        style={{ backgroundColor: color.hex }}
                        title={color.name}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <p className="text-2xl font-light tracking-wide mb-8">
                ${heroProduct.price.toLocaleString()}
              </p>

              <button 
                onClick={() => onSelectProduct(heroProduct)}
                className="group inline-flex items-center gap-3 px-8 py-4 bg-charcoal text-white rounded-full text-sm font-light tracking-[0.2em] uppercase magnetic-btn hover:bg-charcoal-soft transition-colors"
              >
                View product
                <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Collections Grid */}
      <section 
        id="collections-grid"
        data-animate
        className="py-24 md:py-32 px-6 bg-charcoal"
      >
        <div className={cn(
          'max-w-[1800px] mx-auto transition-all duration-1000',
          visibleSections.has('collections-grid') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        )}>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extralight tracking-wide text-white mb-4">Collections</h2>
            <p className="font-light text-grey-light">Curated for the unannounced</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {collections.map((collection) => (
              <div 
                key={collection.name}
                className="group relative aspect-[3/4] rounded-2xl overflow-hidden cursor-pointer"
                onClick={() => setCurrentView('collections')}
              >
                <img 
                  src={collection.image}
                  alt={collection.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent" />
                <div className="absolute bottom-8 left-8 right-8">
                  <p className="text-sm font-light tracking-[0.15em] uppercase text-grey-light mb-2">{collection.tagline}</p>
                  <h3 className="text-2xl font-extralight text-white tracking-wide">{collection.name}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof / Testimonials */}
      <section 
        id="testimonials"
        data-animate
        className="py-32 md:py-48 px-6"
      >
        <div className={cn(
          'max-w-4xl mx-auto text-center transition-all duration-1000',
          visibleSections.has('testimonials') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        )}>
          <p className="text-sm font-light tracking-[0.2em] uppercase text-grey-cool mb-12">Quiet Praise</p>
          
          <div className="relative h-48 overflow-hidden">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className={cn(
                  'absolute inset-0 transition-all duration-700',
                  currentTestimonial === index 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-8'
                )}
              >
                <blockquote className="text-2xl md:text-3xl font-extralight tracking-wide leading-relaxed mb-8">
                  "{testimonial.quote}"
                </blockquote>
                <p className="text-grey-cool font-light">
                  {testimonial.author} — {testimonial.location}
                </p>
              </div>
            ))}
          </div>

          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={cn(
                  'w-2 h-2 rounded-full transition-all duration-300',
                  currentTestimonial === index ? 'bg-charcoal w-8' : 'bg-grey-muted'
                )}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Instagram / UGC Section */}
      <section 
        id="instagram"
        data-animate
        className="py-24 px-6 bg-sand-light/50"
      >
        <div className={cn(
          'max-w-[1800px] mx-auto transition-all duration-1000',
          visibleSections.has('instagram') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        )}>
          <div className="text-center mb-12">
            <p className="text-sm font-light tracking-[0.2em] uppercase text-grey-cool mb-2">@incognito.official</p>
            <h2 className="text-3xl font-extralight tracking-wide">Move with us</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-2">
            {[
              'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400&q=80',
              'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&q=80',
              'https://images.unsplash.com/photo-1558171813-4c088753af8f?w=400&q=80',
              'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&q=80',
              'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&q=80',
              'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=400&q=80'
            ].map((img, index) => (
              <div 
                key={index}
                className="aspect-square overflow-hidden cursor-pointer group"
              >
                <img 
                  src={img}
                  alt={`Instagram ${index + 1}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section 
        id="newsletter"
        data-animate
        className="py-32 md:py-48 px-6"
      >
        <div className={cn(
          'max-w-xl mx-auto text-center transition-all duration-1000',
          visibleSections.has('newsletter') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        )}>
          <h2 className="text-3xl md:text-4xl font-extralight tracking-wide mb-4">Stay unseen.</h2>
          <p className="font-light text-grey-cool mb-8">
            Exclusive access. Early releases. No noise.
          </p>
          <form className="flex flex-col sm:flex-row gap-3">
            <input 
              type="email"
              placeholder="Your email"
              className="flex-1 px-6 py-4 bg-transparent border border-grey-muted/50 rounded-full text-sm font-light tracking-wide placeholder:text-grey-light focus:outline-none focus:border-charcoal transition-colors"
            />
            <button 
              type="submit"
              className="px-8 py-4 bg-charcoal text-white rounded-full text-sm font-light tracking-[0.15em] uppercase magnetic-btn hover:bg-charcoal-soft transition-colors"
            >
              Subscribe
            </button>
          </form>
          <p className="text-xs text-grey-light mt-4 font-light">
            By subscribing, you agree to our Privacy Policy.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-charcoal text-white py-20 px-6">
        <div className="max-w-[1800px] mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-16">
            {/* Brand */}
            <div className="col-span-2 md:col-span-1">
              <span className="text-2xl font-extralight tracking-[0.3em]">.incognito</span>
              <p className="mt-4 text-sm font-light text-grey-light leading-relaxed">
                Crafted for the unannounced.
              </p>
            </div>

            {/* Shop */}
            <div>
              <h4 className="text-sm font-light tracking-[0.15em] uppercase mb-6">Shop</h4>
              <ul className="space-y-3">
                {['New Arrivals', 'Bestsellers', 'Outerwear', 'Tops', 'Bottoms', 'Accessories'].map(item => (
                  <li key={item}>
                    <button className="text-sm font-light text-grey-light hover:text-white transition-colors">
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="text-sm font-light tracking-[0.15em] uppercase mb-6">Company</h4>
              <ul className="space-y-3">
                {['About', 'Careers', 'Press', 'Sustainability', 'Contact'].map(item => (
                  <li key={item}>
                    <button className="text-sm font-light text-grey-light hover:text-white transition-colors">
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Help */}
            <div>
              <h4 className="text-sm font-light tracking-[0.15em] uppercase mb-6">Help</h4>
              <ul className="space-y-3">
                {['FAQ', 'Shipping', 'Returns', 'Size Guide', 'Track Order'].map(item => (
                  <li key={item}>
                    <button className="text-sm font-light text-grey-light hover:text-white transition-colors">
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="text-sm font-light tracking-[0.15em] uppercase mb-6">Legal</h4>
              <ul className="space-y-3">
                {['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Accessibility'].map(item => (
                  <li key={item}>
                    <button className="text-sm font-light text-grey-light hover:text-white transition-colors">
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom Footer */}
          <div className="pt-8 border-t border-grey-cool/20 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-6">
              {/* Social Links */}
              {['Instagram', 'Twitter', 'Pinterest', 'YouTube'].map(social => (
                <button key={social} className="text-sm font-light text-grey-light hover:text-white transition-colors">
                  {social}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-6">
              {/* Language */}
              <select className="bg-transparent text-sm font-light text-grey-light border-none focus:outline-none cursor-pointer">
                <option value="en">English</option>
                <option value="fr">Français</option>
                <option value="de">Deutsch</option>
                <option value="ja">日本語</option>
              </select>

              {/* Currency */}
              <select className="bg-transparent text-sm font-light text-grey-light border-none focus:outline-none cursor-pointer">
                <option value="usd">USD $</option>
                <option value="eur">EUR €</option>
                <option value="gbp">GBP £</option>
                <option value="jpy">JPY ¥</option>
              </select>
            </div>

            <p className="text-xs font-light text-grey-light">
              © 2024 .incognito. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
