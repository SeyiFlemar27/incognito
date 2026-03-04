import React, { useState } from 'react';
import { Product } from '../data/store';
import { useStore } from '../context/StoreContext';
import { cn } from '../utils/cn';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
  index?: number;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onSelect, index = 0 }) => {
  const { addToWishlist, removeFromWishlist, isInWishlist, openQuickView } = useStore();
  const [isHovered, setIsHovered] = useState(false);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);

  const inWishlist = isInWishlist(product.id);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(price);
  };

  return (
    <div 
      className="group relative animate-fade-in-up"
      style={{ animationDelay: `${index * 0.1}s` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setSelectedSize(null);
      }}
    >
      {/* Image Container */}
      <div 
        className="relative aspect-[3/4] bg-sand-light rounded-2xl overflow-hidden cursor-pointer mb-4"
        onClick={() => onSelect(product)}
      >
        <img 
          src={product.images[isHovered && product.images[1] ? 1 : 0]}
          alt={product.name}
          className="w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-105"
        />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {product.isNew && (
            <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-xs font-light tracking-[0.15em] uppercase rounded-full">
              New
            </span>
          )}
          {product.isBestseller && (
            <span className="px-3 py-1 bg-charcoal/90 text-white text-xs font-light tracking-[0.15em] uppercase rounded-full">
              Bestseller
            </span>
          )}
          {product.stockCount && product.stockCount < 10 && (
            <span className="px-3 py-1 bg-sand/90 backdrop-blur-sm text-xs font-light tracking-wide rounded-full">
              Only {product.stockCount} left
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button 
          onClick={(e) => {
            e.stopPropagation();
            inWishlist ? removeFromWishlist(product.id) : addToWishlist(product);
          }}
          className={cn(
            'absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300',
            inWishlist ? 'bg-charcoal text-white' : 'bg-white/90 backdrop-blur-sm text-charcoal hover:bg-charcoal hover:text-white'
          )}
        >
          <svg 
            className="w-5 h-5" 
            fill={inWishlist ? 'currentColor' : 'none'} 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>

        {/* Quick View */}
        <button 
          onClick={(e) => {
            e.stopPropagation();
            openQuickView(product);
          }}
          className={cn(
            'absolute bottom-4 left-4 right-4 py-3 bg-white/95 backdrop-blur-sm text-charcoal text-sm font-light tracking-[0.15em] uppercase rounded-full transition-all duration-300',
            isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          )}
        >
          Quick View
        </button>

        {/* Size Preview on Hover */}
        <div className={cn(
          'absolute bottom-20 left-4 right-4 flex justify-center gap-2 transition-all duration-300',
          isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        )}>
          {product.sizes.slice(0, 5).map(size => (
            <button
              key={size}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedSize(size === selectedSize ? null : size);
              }}
              className={cn(
                'w-10 h-10 rounded-full text-xs font-light tracking-wide transition-all duration-200',
                selectedSize === size 
                  ? 'bg-charcoal text-white' 
                  : 'bg-white/90 backdrop-blur-sm text-charcoal hover:bg-charcoal hover:text-white'
              )}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Product Info */}
      <div className="space-y-2">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-light tracking-wide text-charcoal group-hover:text-grey-cool transition-colors duration-300">
              {product.name}
            </h3>
            <p className="text-sm text-grey-light font-light tracking-wide">
              {product.tagline}
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <span className="font-light tracking-wide">{formatPrice(product.price)}</span>
          {product.originalPrice && (
            <span className="text-grey-light line-through text-sm font-light">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>

        {/* Color Options */}
        <div className="flex gap-2 pt-1">
          {product.colors.map(color => (
            <div
              key={color.name}
              className="w-4 h-4 rounded-full border border-grey-muted/50 cursor-pointer hover:scale-110 transition-transform"
              style={{ backgroundColor: color.hex }}
              title={color.name}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
