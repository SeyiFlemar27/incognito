import React, { useState } from 'react';
import { Product, products } from '../data/store';
import { useStore } from '../context/StoreContext';
import ProductCard from './ProductCard';
import { cn } from '../utils/cn';

interface ProductDetailProps {
  product: Product;
  onBack: () => void;
  onSelectProduct: (product: Product) => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ product, onBack, onSelectProduct }) => {
  const { addToCart, addToWishlist, isInWishlist } = useStore();
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>(product.colors[0]?.name || '');
  const [currentImage, setCurrentImage] = useState(0);
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'details' | 'shipping' | 'care'>('details');

  const inWishlist = isInWishlist(product.id);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(price);
  };

  const handleAddToCart = () => {
    if (selectedSize && selectedColor) {
      addToCart(product, selectedSize, selectedColor, quantity);
    }
  };

  const relatedProducts = products
    .filter(p => p.id !== product.id && (p.category === product.category || p.collection === product.collection))
    .slice(0, 4);

  return (
    <div className="min-h-screen pt-24">
      {/* Back Button */}
      <div className="px-6 md:px-12 py-6">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-grey-cool hover:text-charcoal transition-colors group"
        >
          <svg className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
          </svg>
          <span className="text-sm font-light tracking-wide">Back</span>
        </button>
      </div>

      {/* Product Section */}
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 pb-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Images */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="relative aspect-[3/4] bg-sand-light rounded-3xl overflow-hidden">
              <img 
                src={product.images[currentImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              
              {/* Badges */}
              <div className="absolute top-6 left-6 flex flex-col gap-2">
                {product.isNew && (
                  <span className="px-4 py-2 bg-white/90 backdrop-blur-sm text-xs font-light tracking-[0.15em] uppercase rounded-full">
                    New
                  </span>
                )}
                {product.isBestseller && (
                  <span className="px-4 py-2 bg-charcoal/90 text-white text-xs font-light tracking-[0.15em] uppercase rounded-full">
                    Bestseller
                  </span>
                )}
              </div>

              {/* Image Navigation */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
                {product.images.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImage(index)}
                    className={cn(
                      'w-2 h-2 rounded-full transition-all duration-300',
                      currentImage === index ? 'bg-charcoal w-8' : 'bg-charcoal/30'
                    )}
                  />
                ))}
              </div>
            </div>

            {/* Thumbnails */}
            <div className="flex gap-4">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImage(index)}
                  className={cn(
                    'w-20 h-24 rounded-xl overflow-hidden transition-all duration-300',
                    currentImage === index ? 'ring-2 ring-charcoal' : 'opacity-60 hover:opacity-100'
                  )}
                >
                  <img src={image} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="lg:pt-12">
            <div className="sticky top-32">
              {/* Collection */}
              <p className="text-sm font-light tracking-[0.2em] uppercase text-grey-cool mb-4">
                {product.collection}
              </p>

              {/* Title */}
              <h1 className="text-4xl md:text-5xl font-extralight tracking-wide mb-2">
                {product.name}
              </h1>
              <p className="text-lg text-grey-cool font-light tracking-wide mb-6">
                {product.tagline}
              </p>

              {/* Price */}
              <div className="flex items-center gap-4 mb-8">
                <span className="text-2xl font-light tracking-wide">{formatPrice(product.price)}</span>
                {product.originalPrice && (
                  <span className="text-grey-light line-through font-light">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
              </div>

              {/* Description */}
              <p className="text-grey-cool font-light leading-relaxed mb-8">
                {product.description}
              </p>

              {/* Color Selection */}
              <div className="mb-8">
                <p className="text-sm font-light tracking-[0.15em] uppercase mb-4">
                  Color — {selectedColor}
                </p>
                <div className="flex gap-3">
                  {product.colors.map(color => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color.name)}
                      className={cn(
                        'w-12 h-12 rounded-full transition-all duration-200',
                        selectedColor === color.name ? 'ring-2 ring-offset-4 ring-charcoal' : 'hover:scale-110'
                      )}
                      style={{ backgroundColor: color.hex }}
                      title={color.name}
                    />
                  ))}
                </div>
              </div>

              {/* Size Selection */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-sm font-light tracking-[0.15em] uppercase">
                    Size {selectedSize && `— ${selectedSize}`}
                  </p>
                  <button 
                    onClick={() => setShowSizeGuide(!showSizeGuide)}
                    className="text-sm font-light text-grey-cool underline hover:text-charcoal transition-colors"
                  >
                    Size Guide
                  </button>
                </div>
                <div className="flex flex-wrap gap-3">
                  {product.sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={cn(
                        'min-w-[56px] h-14 px-5 rounded-full text-sm font-light tracking-wide transition-all duration-200',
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

              {/* Size Guide */}
              {showSizeGuide && (
                <div className="mb-8 p-6 bg-sand rounded-2xl animate-fade-in">
                  <h4 className="font-light tracking-wide mb-4">Size Guide</h4>
                  <div className="grid grid-cols-4 gap-3 text-sm font-light">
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

              {/* Quantity */}
              <div className="mb-8">
                <p className="text-sm font-light tracking-[0.15em] uppercase mb-4">Quantity</p>
                <div className="inline-flex items-center border border-grey-muted/50 rounded-full">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-12 h-12 flex items-center justify-center text-grey-cool hover:text-charcoal transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                    </svg>
                  </button>
                  <span className="w-12 text-center font-light">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-12 h-12 flex items-center justify-center text-grey-cool hover:text-charcoal transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Stock Indicator */}
              {product.stockCount && product.stockCount < 10 && (
                <p className="text-sm font-light text-grey-cool mb-6">
                  Only {product.stockCount} left in stock
                </p>
              )}

              {/* Actions */}
              <div className="space-y-4 mb-12">
                <button 
                  onClick={handleAddToCart}
                  disabled={!selectedSize}
                  className={cn(
                    'w-full py-5 rounded-full text-sm font-light tracking-[0.2em] uppercase transition-all duration-300',
                    selectedSize
                      ? 'bg-charcoal text-white magnetic-btn hover:bg-charcoal-soft'
                      : 'bg-grey-muted text-grey-light cursor-not-allowed'
                  )}
                >
                  {selectedSize ? `Add to Bag — ${formatPrice(product.price * quantity)}` : 'Select a size'}
                </button>
                
                <button 
                  onClick={() => addToWishlist(product)}
                  className="w-full py-5 border border-charcoal rounded-full text-sm font-light tracking-[0.2em] uppercase hover:bg-charcoal hover:text-white transition-all duration-300 flex items-center justify-center gap-3"
                >
                  <svg 
                    className="w-5 h-5" 
                    fill={inWishlist ? 'currentColor' : 'none'} 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                  {inWishlist ? 'Saved to Wishlist' : 'Add to Wishlist'}
                </button>
              </div>

              {/* Info Tabs */}
              <div className="border-t border-grey-muted/30 pt-8">
                <div className="flex gap-8 mb-6">
                  {(['details', 'shipping', 'care'] as const).map(tab => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={cn(
                        'text-sm font-light tracking-[0.15em] uppercase transition-colors pb-2',
                        activeTab === tab 
                          ? 'text-charcoal border-b border-charcoal' 
                          : 'text-grey-cool hover:text-charcoal'
                      )}
                    >
                      {tab}
                    </button>
                  ))}
                </div>

                <div className="animate-fade-in">
                  {activeTab === 'details' && (
                    <div className="space-y-4">
                      <div className="flex items-center gap-4">
                        <span className="text-sm font-light text-grey-light w-24">Fabric</span>
                        <span className="font-light">{product.fabric}</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-sm font-light text-grey-light w-24">Fit</span>
                        <span className="font-light">{product.fit}</span>
                      </div>
                      <div className="pt-4">
                        <ul className="space-y-2">
                          {product.details.map((detail, index) => (
                            <li key={index} className="text-grey-cool font-light text-sm flex items-start gap-3">
                              <span className="w-1.5 h-1.5 bg-grey-cool rounded-full mt-1.5 flex-shrink-0" />
                              {detail}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}

                  {activeTab === 'shipping' && (
                    <div className="space-y-4 text-grey-cool font-light text-sm">
                      <p>Free shipping on orders over $300.</p>
                      <p>Standard delivery: 5-7 business days</p>
                      <p>Express delivery: 2-3 business days (+$25)</p>
                      <p>International shipping available to select countries.</p>
                    </div>
                  )}

                  {activeTab === 'care' && (
                    <div className="space-y-4 text-grey-cool font-light text-sm">
                      <p>Dry clean recommended.</p>
                      <p>If washing, use cold water and gentle cycle.</p>
                      <p>Lay flat to dry.</p>
                      <p>Iron on low heat if needed.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Complete the Look */}
        {relatedProducts.length > 0 && (
          <div className="mt-32">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-extralight tracking-wide mb-2">Complete the look</h2>
              <p className="text-grey-cool font-light">Pieces that pair perfectly</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedProducts.map((prod, index) => (
                <ProductCard 
                  key={prod.id} 
                  product={prod} 
                  onSelect={onSelectProduct}
                  index={index}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Mobile Sticky Add to Cart */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 p-4 glass border-t border-grey-muted/30 z-40">
        <button 
          onClick={handleAddToCart}
          disabled={!selectedSize}
          className={cn(
            'w-full py-4 rounded-full text-sm font-light tracking-[0.2em] uppercase transition-all duration-300',
            selectedSize
              ? 'bg-charcoal text-white'
              : 'bg-grey-muted text-grey-light cursor-not-allowed'
          )}
        >
          {selectedSize ? `Add to Bag — ${formatPrice(product.price)}` : 'Select a size'}
        </button>
      </div>
    </div>
  );
};

export default ProductDetail;
