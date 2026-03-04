import React, { useState, useEffect, useRef } from 'react';
import { cn } from '../utils/cn';

const FounderSection: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -100px 0px' }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Parallax effect for the image
  useEffect(() => {
    const handleScroll = () => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        const scrollProgress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
        setScrollY(Math.max(0, Math.min(1, scrollProgress)));
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const brandValues = [
    {
      title: 'Silence',
      description: 'Power does not announce itself.'
    },
    {
      title: 'Precision',
      description: 'Every detail is intentional.'
    },
    {
      title: 'Presence',
      description: 'Identity without performance.'
    },
    {
      title: 'Timelessness',
      description: 'Built beyond seasons.'
    }
  ];

  return (
    <section 
      ref={sectionRef}
      className="relative py-32 md:py-48 lg:py-56 overflow-hidden"
    >
      {/* Subtle gradient transition from previous section */}
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal via-charcoal-soft to-transparent opacity-5 pointer-events-none" />
      
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        {/* Main Two-Column Layout */}
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Left Side - Founder Portrait */}
          <div 
            className={cn(
              'relative transition-all duration-1000 ease-out',
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
            )}
            style={{ transitionDelay: '0.2s' }}
          >
            <div className="relative aspect-[3/4] lg:aspect-[4/5] overflow-hidden rounded-2xl group">
              {/* Parallax Image Container */}
              <div 
                className="absolute inset-0 transition-transform duration-100"
                style={{ 
                  transform: `translateY(${scrollY * -30}px) scale(1.1)`,
                }}
              >
                {/* Founder Image - Editorial Style */}
                <img 
                  src="https://res.cloudinary.com/drefcs4o2/image/upload/v1772299028/photo_2026-02-28_18-16-53_x1shfm.jpg"
                  alt="Otakiti Blessing - Founder of .incognito"
                  className={cn(
                    'w-full h-full object-cover object-center transition-all duration-700',
                    'grayscale-[30%] contrast-[1.05] brightness-[0.95]',
                    'group-hover:grayscale-[20%] group-hover:scale-[1.02]',
                    imageLoaded ? 'opacity-100' : 'opacity-0'
                  )}
                  onLoad={() => setImageLoaded(true)}
                />
                
                {/* Loading placeholder */}
                {!imageLoaded && (
                  <div className="absolute inset-0 bg-gradient-to-br from-grey-muted to-charcoal-soft animate-pulse" />
                )}
              </div>
              
              {/* Soft Vignette Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/30 via-transparent to-charcoal/10 pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-r from-charcoal/20 via-transparent to-charcoal/10 pointer-events-none" />
              
              {/* Subtle corner accents */}
              <div className="absolute top-0 left-0 w-24 h-24 border-l border-t border-white/10" />
              <div className="absolute bottom-0 right-0 w-24 h-24 border-r border-b border-white/10" />
            </div>
            
            {/* Image Caption - Very Subtle */}
            <div 
              className={cn(
                'mt-6 transition-all duration-700',
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              )}
              style={{ transitionDelay: '0.6s' }}
            >
              <p className="text-xs font-light tracking-[0.2em] uppercase text-grey-light">
                Lagos, Nigeria 2026
              </p>
            </div>
          </div>

          {/* Right Side - Text Content */}
          <div className="lg:pl-8">
            {/* Section Title - Subtle */}
            <div 
              className={cn(
                'transition-all duration-700',
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              )}
              style={{ transitionDelay: '0.3s' }}
            >
              <p className="text-xs font-light tracking-[0.25em] uppercase text-grey-cool mb-8">
                BLU VIBES INCOPORATED
              </p>
            </div>

            {/* Founder Name */}
            <div 
              className={cn(
                'transition-all duration-700',
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              )}
              style={{ transitionDelay: '0.4s' }}
            >
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extralight tracking-wide mb-2">
                Otakiti Blessing
              </h2>
              <p className="text-sm font-light tracking-[0.15em] text-grey-cool mb-10">
                Founder, .incognito
              </p>
            </div>

            {/* Divider */}
            <div 
              className={cn(
                'w-16 h-px bg-grey-muted mb-10 transition-all duration-700',
                isVisible ? 'opacity-100 w-16' : 'opacity-0 w-0'
              )}
              style={{ transitionDelay: '0.5s' }}
            />

            {/* Main Story Copy */}
            <div 
              className={cn(
                'transition-all duration-700',
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              )}
              style={{ transitionDelay: '0.5s' }}
            >
              <div className="space-y-6 text-base md:text-lg font-light leading-relaxed text-grey-cool">
                <p className="text-charcoal">
                  .incognito was not created to be seen.
                  <br />
                  <span className="text-grey-cool">It was created to be felt.</span>
                </p>
                
                <p>
                  Founded by Otakiti Blessing, the brand was born from a belief that true presence 
                  does not require volume. In a world that constantly demands attention, .incognito 
                  exists for those who move with intention rather than noise.
                </p>
                
                <p>
                  Every piece is designed with restraint. Every silhouette carries quiet confidence. 
                  Every collection is an exploration of identity without announcement.
                </p>
                
                <p className="text-charcoal italic">
                  This is not fashion for visibility.
                  <br />
                  This is fashion for those who already know who they are.
                </p>
              </div>
            </div>

            {/* Brand Values Grid */}
            <div 
              className={cn(
                'mt-16 transition-all duration-700',
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              )}
              style={{ transitionDelay: '0.7s' }}
            >
              <div className="grid grid-cols-2 gap-8 md:gap-12">
                {brandValues.map((value, index) => (
                  <div 
                    key={value.title}
                    className={cn(
                      'transition-all duration-700',
                      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                    )}
                    style={{ transitionDelay: `${0.8 + index * 0.1}s` }}
                  >
                    <h3 className="text-sm md:text-base font-light tracking-[0.1em] text-charcoal mb-2">
                      {value.title}
                    </h3>
                    <p className="text-xs md:text-sm font-light text-grey-light leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Vision Statement - Centered Below */}
        <div 
          className={cn(
            'mt-32 md:mt-48 text-center transition-all duration-1000',
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          )}
          style={{ transitionDelay: '1s' }}
        >
          <div className="max-w-3xl mx-auto">
            {/* Subtle decorative line */}
            <div className="w-px h-16 bg-gradient-to-b from-transparent via-grey-muted to-transparent mx-auto mb-12" />
            
            <p className="text-xl md:text-2xl lg:text-3xl font-extralight tracking-wide text-charcoal leading-relaxed">
              ".incognito exists for the future of quiet dominance."
            </p>
            
            {/* Subtle decorative line */}
            <div className="w-px h-16 bg-gradient-to-b from-grey-muted via-grey-muted to-transparent mx-auto mt-12" />
          </div>
        </div>
      </div>

      {/* Atmospheric Background Elements */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-gradient-radial from-sand-light/30 to-transparent rounded-full blur-3xl pointer-events-none opacity-50" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-gradient-radial from-grey-muted/20 to-transparent rounded-full blur-3xl pointer-events-none opacity-30" />
    </section>
  );
};

export default FounderSection;
