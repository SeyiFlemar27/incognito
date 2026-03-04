import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { cn } from '../utils/cn';

const QuickView: React.FC = () => {
  const { isQuickViewOpen, quickViewProduct, closeQuickView, addToCart, addToWishlist, isInWishlist } = useStore();
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [currentImage, setCurrentImage] = useState(0);
  const [showSizeGuide, setShowSizeGuide] = useState(false);

  const product = quickViewProduct;

  if (!product) return null;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(price);
  };

  const handleAddToCart = () => {
    if (selectedSize && selectedColor) {
      addToCart(product, selectedSize, selectedColor);
      closeQuickView();
      setSelectedSize('');
      setSelectedColor('');
    }
  };

  const inWishlist = isInWishlist(product.id);

  return (
    <>
      {/* Overlay */}
      <div 
        className={cn(
          'fixed inset-0 bg-charcoal/30 backdrop-blur-sm z-50 transition-opacity duration-300',
          isQuickViewOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        )}
        onClick={closeQuickView}
      />

      {/* Modal */}
      <div className={cn(
        'fixed inset-4 md:inset-8 lg:inset-16 bg-cream rounded-3xl z-50 overflow-hidden shadow-2xl transition-all duration-500',
        isQuickViewOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'
      )}>
        <div className="h-full flex flex-col lg:flex-row">
          {/* Image Section */}
          <div className="lg:w-1/2 h-1/2 lg:h-full relative bg-sand-light">
            <img 
              src={product.images[currentImage]}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            
            {/* Image Navigation */}
            {product.images.length > 1 && (
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
                {product.images.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImage(index)}
                    className={cn(
                      'w-2 h-2 rounded-full transition-all duration-300',
                      currentImage === index ? 'bg-charcoal w-6' : 'bg-charcoal/30'
                    )}
                  />
                ))}
              </div>
            )}

            {/* Close Button */}
            <button 
              onClick={closeQuickView}
              className="absolute top-6 right-6 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-charcoal hover:bg-charcoal hover:text-white transition-all duration-300"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Info Section */}
          <div className="lg:w-1/2 h-1/2 lg:h-full overflow-y-auto p-8 lg:p-12 flex flex-col">
            <div className="flex-1">
              {/* Badges */}
              <div className="flex gap-2 mb-4">
                {product.isNew && (
                  <span className="px-3 py-1 bg-sand text-xs font-light tracking-[0.15em] uppercase rounded-full">
                    New
                  </span>
                )}
                {product.isBestseller && (
                  <span className="px-3 py-1 bg-charcoal text-white text-xs font-light tracking-[0.15em] uppercase rounded-full">
                    Bestseller
                  </span>
                )}
              </div>

              {/* Title & Price */}
              <h2 className="text-3xl lg:text-4xl font-extralight tracking-wide mb-2">{product.name}</h2>
              <p className="text-grey-cool font-light tracking-wide mb-4">{product.tagline}</p>
              <p className="text-2xl font-light tracking-wide mb-6">{formatPrice(product.price)}</p>

              {/* Description */}
              <p className="text-grey-cool font-light leading-relaxed mb-8">{product.description}</p>

              {/* Color Selection */}
              <div className="mb-6">
                <p className="text-sm font-light tracking-[0.15em] uppercase mb-3">
                  Color: {selectedColor || 'Select'}
                </p>
                <div className="flex gap-3">
                  {product.colors.map(color => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color.name)}
                      className={cn(
                        'w-10 h-10 rounded-full transition-all duration-200',
                        selectedColor === color.name ? 'ring-2 ring-offset-2 ring-charcoal' : 'hover:scale-110'
                      )}
                      style={{ backgroundColor: color.hex }}
                      title={color.name}
                    />
                  ))}
                </div>
              </div>

              {/* Size Selection */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-sm font-light tracking-[0.15em] uppercase">
                    Size: {selectedSize || 'Select'}
                  </p>
                  <button 
                    onClick={() => setShowSizeGuide(!showSizeGuide)}
                    className="text-sm font-light text-grey-cool underline hover:text-charcoal transition-colors"
                  >
                    Size Guide
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={cn(
                        'min-w-[48px] h-12 px-4 rounded-full text-sm font-light tracking-wide transition-all duration-200',
                        selectedSize === size 
                          ? 'bg-charcoal text-white' 
                          : 'bg-sand hover:bg-charcoal hover:text-white'
                      )}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Guide Modal */}
              {showSizeGuide && (
                <div className="mb-6 p-6 bg-sand rounded-2xl">
                  <h4 className="font-light tracking-wide mb-4">Size Guide</h4>
                  <div className="grid grid-cols-4 gap-2 text-sm font-light">
                    <span className="text-grey-cool">Size</span>
                    <span className="text-grey-cool">Chest</span>
                    <span className="text-grey-cool">Waist</span>
                    <span className="text-grey-cool">Length</span>
                    <span>S</span><span>36"</span><span>30"</span><span>26"</span>
                    <span>M</span><span>38"</span><span>32"</span><span>27"</span>
                    <span>L</span><span>40"</span><span>34"</span><span>28"</span>
                    <span>XL</span><span>42"</span><span>36"</span><span>29"</span>
                  </div>
                  {product.modelHeight && (
                    <p className="mt-4 text-sm text-grey-cool font-light">{product.modelHeight}</p>
                  )}
                </div>
              )}

              {/* Details */}
              <div className="mb-8">
                <p className="text-sm font-light tracking-[0.15em] uppercase mb-3">Details</p>
                <ul className="space-y-2">
                  {product.details.map((detail, index) => (
                    <li key={index} className="text-grey-cool font-light text-sm flex items-start gap-2">
                      <span className="w-1 h-1 bg-grey-cool rounded-full mt-2 flex-shrink-0" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3 pt-6 border-t border-grey-muted/30">
              <button 
                onClick={handleAddToCart}
                disabled={!selectedSize || !selectedColor}
                className={cn(
                  'w-full py-4 rounded-full text-sm font-light tracking-[0.2em] uppercase transition-all duration-300',
                  selectedSize && selectedColor
                    ? 'bg-charcoal text-white magnetic-btn hover:bg-charcoal-soft'
                    : 'bg-grey-muted text-grey-light cursor-not-allowed'
                )}
              >
                {selectedSize && selectedColor ? 'Add to Bag' : 'Select size & color'}
              </button>
              
              <button 
                onClick={() => addToWishlist(product)}
                className="w-full py-4 border border-charcoal rounded-full text-sm font-light tracking-[0.2em] uppercase hover:bg-charcoal hover:text-white transition-all duration-300 flex items-center justify-center gap-2"
              >
                <svg 
                  className="w-4 h-4" 
                  fill={inWishlist ? 'currentColor' : 'none'} 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                {inWishlist ? 'Saved' : 'Save to Wishlist'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default QuickView;
