import React, { useState, useEffect } from 'react';

const NewsletterModal: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    // Show modal after 8 seconds (less aggressive)
    const timer = setTimeout(() => {
      const hasSeenModal = localStorage.getItem('incognito_newsletter_seen');
      if (!hasSeenModal) {
        setIsVisible(true);
      }
    }, 8000);

    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    localStorage.setItem('incognito_newsletter_seen', 'true');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      setTimeout(() => {
        handleClose();
      }, 2000);
    }
  };

  if (!isVisible) return null;

  return (
    <>
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-charcoal/40 backdrop-blur-sm z-50 animate-fade-in"
        onClick={handleClose}
      />

      {/* Modal */}
      <div className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-lg bg-cream rounded-3xl z-50 overflow-hidden shadow-2xl animate-fade-in-up">
        <div className="relative">
          {/* Close Button */}
          <button 
            onClick={handleClose}
            className="absolute top-6 right-6 w-10 h-10 rounded-full flex items-center justify-center text-grey-cool hover:text-charcoal hover:bg-sand transition-all duration-300 z-10"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Content */}
          <div className="p-10 md:p-12 text-center">
            {!isSubmitted ? (
              <>
                <div className="mb-8">
                  <span className="text-3xl font-extralight tracking-[0.3em]">.incognito</span>
                </div>
                
                <h2 className="text-2xl md:text-3xl font-extralight tracking-wide mb-4">
                  Stay unseen.
                </h2>
                
                <p className="text-grey-cool font-light leading-relaxed mb-8 max-w-sm mx-auto">
                  Exclusive early access. Limited releases. No noise.
                  <br />
                  <span className="text-sm">Join the quiet few.</span>
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <input 
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email"
                    required
                    className="w-full px-6 py-4 bg-transparent border border-grey-muted/50 rounded-full text-center font-light tracking-wide placeholder:text-grey-light focus:outline-none focus:border-charcoal transition-colors"
                  />
                  <button 
                    type="submit"
                    className="w-full py-4 bg-charcoal text-white rounded-full font-light tracking-[0.2em] uppercase magnetic-btn hover:bg-charcoal-soft transition-colors"
                  >
                    Enter quietly
                  </button>
                </form>

                <p className="text-xs text-grey-light mt-6 font-light">
                  No spam. Unsubscribe anytime.
                </p>
              </>
            ) : (
              <div className="py-8 animate-fade-in">
                <svg className="w-16 h-16 text-charcoal mx-auto mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M5 13l4 4L19 7" />
                </svg>
                <h2 className="text-2xl font-extralight tracking-wide mb-2">Welcome.</h2>
                <p className="text-grey-cool font-light">You're now part of the quiet few.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default NewsletterModal;
