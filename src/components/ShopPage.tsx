import React, { useState, useMemo } from 'react';
import { products, categories, Product } from '../data/store';
import ProductCard from './ProductCard';
import { cn } from '../utils/cn';

interface ShopPageProps {
  onSelectProduct: (product: Product) => void;
}

const ShopPage: React.FC<ShopPageProps> = ({ onSelectProduct }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedCollection, setSelectedCollection] = useState('All');
  const [sortBy, setSortBy] = useState('newest');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 2000]);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const collectionOptions = ['All', ...new Set(products.map(p => p.collection))];

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (selectedCategory !== 'All') {
      result = result.filter(p => p.category === selectedCategory);
    }

    if (selectedCollection !== 'All') {
      result = result.filter(p => p.collection === selectedCollection);
    }

    result = result.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
      case 'bestseller':
        result.sort((a, b) => (b.isBestseller ? 1 : 0) - (a.isBestseller ? 1 : 0));
        break;
    }

    return result;
  }, [selectedCategory, selectedCollection, sortBy, priceRange]);

  const clearFilters = () => {
    setSelectedCategory('All');
    setSelectedCollection('All');
    setPriceRange([0, 2000]);
  };

  const hasActiveFilters = selectedCategory !== 'All' || selectedCollection !== 'All' || priceRange[0] > 0 || priceRange[1] < 2000;

  return (
    <div className="min-h-screen pt-32 pb-24 px-6">
      <div className="max-w-[1800px] mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extralight tracking-wide mb-4">Shop</h1>
          <p className="text-grey-cool font-light tracking-wide">Curated pieces for the unannounced</p>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-12 pb-8 border-b border-grey-muted/30">
          <div className="flex items-center gap-4 flex-wrap">
            {/* Mobile Filter Toggle */}
            <button 
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="md:hidden flex items-center gap-2 px-4 py-2 border border-grey-muted/50 rounded-full text-sm font-light"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
              </svg>
              Filters
              {hasActiveFilters && (
                <span className="w-2 h-2 bg-charcoal rounded-full" />
              )}
            </button>

            {/* Desktop Category Tabs */}
            <div className="hidden md:flex items-center gap-1 bg-sand-light rounded-full p-1">
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    'px-4 py-2 rounded-full text-sm font-light tracking-wide transition-all duration-300',
                    selectedCategory === category 
                      ? 'bg-charcoal text-white' 
                      : 'text-grey-cool hover:text-charcoal'
                  )}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Collection Filter */}
            <select
              value={selectedCollection}
              onChange={(e) => setSelectedCollection(e.target.value)}
              className="hidden md:block px-4 py-2 bg-transparent border border-grey-muted/50 rounded-full text-sm font-light tracking-wide focus:outline-none focus:border-charcoal transition-colors cursor-pointer"
            >
              {collectionOptions.map(collection => (
                <option key={collection} value={collection}>{collection === 'All' ? 'All Collections' : collection}</option>
              ))}
            </select>

            {/* Clear Filters */}
            {hasActiveFilters && (
              <button 
                onClick={clearFilters}
                className="hidden md:flex items-center gap-1 text-sm font-light text-grey-cool hover:text-charcoal transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
                Clear
              </button>
            )}
          </div>

          <div className="flex items-center gap-4">
            <span className="text-sm font-light text-grey-light">{filteredProducts.length} items</span>
            
            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 bg-transparent border border-grey-muted/50 rounded-full text-sm font-light tracking-wide focus:outline-none focus:border-charcoal transition-colors cursor-pointer"
            >
              <option value="newest">Newest</option>
              <option value="bestseller">Bestsellers</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Mobile Filter Panel */}
        <div className={cn(
          'md:hidden overflow-hidden transition-all duration-300 mb-8',
          isFilterOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        )}>
          <div className="p-6 bg-sand-light rounded-2xl space-y-6">
            {/* Category */}
            <div>
              <p className="text-sm font-light tracking-[0.15em] uppercase mb-3">Category</p>
              <div className="flex flex-wrap gap-2">
                {categories.map(category => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={cn(
                      'px-4 py-2 rounded-full text-sm font-light transition-all duration-200',
                      selectedCategory === category 
                        ? 'bg-charcoal text-white' 
                        : 'bg-white text-grey-cool'
                    )}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            {/* Collection */}
            <div>
              <p className="text-sm font-light tracking-[0.15em] uppercase mb-3">Collection</p>
              <div className="flex flex-wrap gap-2">
                {collectionOptions.map(collection => (
                  <button
                    key={collection}
                    onClick={() => setSelectedCollection(collection)}
                    className={cn(
                      'px-4 py-2 rounded-full text-sm font-light transition-all duration-200',
                      selectedCollection === collection 
                        ? 'bg-charcoal text-white' 
                        : 'bg-white text-grey-cool'
                    )}
                  >
                    {collection === 'All' ? 'All' : collection}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div>
              <p className="text-sm font-light tracking-[0.15em] uppercase mb-3">
                Price: ${priceRange[0]} - ${priceRange[1]}
              </p>
              <input
                type="range"
                min="0"
                max="2000"
                step="100"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                className="w-full accent-charcoal"
              />
            </div>

            {/* Clear */}
            {hasActiveFilters && (
              <button 
                onClick={clearFilters}
                className="w-full py-3 border border-charcoal rounded-full text-sm font-light tracking-wide hover:bg-charcoal hover:text-white transition-all duration-300"
              >
                Clear All Filters
              </button>
            )}
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredProducts.map((product, index) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onSelect={onSelectProduct}
                index={index}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-24">
            <svg className="w-16 h-16 text-grey-muted mx-auto mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
            <p className="text-grey-cool font-light mb-2">No products found</p>
            <p className="text-grey-light text-sm font-light mb-6">Try adjusting your filters</p>
            <button 
              onClick={clearFilters}
              className="px-6 py-3 bg-charcoal text-white rounded-full text-sm font-light tracking-wide magnetic-btn"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ShopPage;
