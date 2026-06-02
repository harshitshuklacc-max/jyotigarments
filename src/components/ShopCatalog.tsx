/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { ProductCard } from './ProductCard';
import { SlidersHorizontal, Search, Sparkles, Filter, X } from 'lucide-react';

export const ShopCatalog: React.FC = () => {
  const {
    products,
    categories,
    selectedCategorySlug,
    searchQuery,
    setSearchQuery,
    navigateTo
  } = useApp();

  // Local filter states
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [priceTier, setPriceTier] = useState<string>('');
  const [sortOrder, setSortOrder] = useState<string>('match');

  // Trigger scroll to top on category change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [selectedCategorySlug]);

  // Compute Active Filters
  const filteredProducts = products.filter((p) => {
    // 1. Matches active category Slug
    if (selectedCategorySlug) {
      const activeCat = categories.find((c) => c.slug === selectedCategorySlug);
      if (activeCat && p.category !== activeCat.id) {
        return false;
      }
    }

    // 2. Matches active text Search Query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      const titleMatch = p.name.toLowerCase().includes(q);
      const descMatch = p.description.toLowerCase().includes(q);
      const tagsMatch = p.tags.some((t) => t.toLowerCase().includes(q));
      const brandMatch = p.brand.toLowerCase().includes(q);
      const skuMatch = p.sku.toLowerCase().includes(q);
      if (!titleMatch && !descMatch && !tagsMatch && !brandMatch && !skuMatch) {
        return false;
      }
    }

    // 3. Matches active apparel size Filter
    if (selectedSize) {
      if (!p.sizes?.includes(selectedSize)) {
        return false;
      }
    }

    // 4. Matches price range filter
    if (priceTier) {
      if (priceTier === 'under1k' && p.salePrice >= 1000) return false;
      if (priceTier === '1kTo3k' && (p.salePrice < 1000 || p.salePrice > 3000)) return false;
      if (priceTier === 'over3k' && p.salePrice <= 3000) return false;
    }

    return true;
  });

  // Sortings computations
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortOrder === 'lowToHigh') {
      return a.salePrice - b.salePrice;
    }
    if (sortOrder === 'highToLow') {
      return b.salePrice - a.salePrice;
    }
    // Default best match
    return 0;
  });

  const clearAllFilters = () => {
    setSelectedSize('');
    setPriceTier('');
    setSortOrder('match');
    setSearchQuery('');
  };

  const activeCategoryObject = categories.find((c) => c.slug === selectedCategorySlug);

  return (
    <div id="shop-catalog" className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 text-xs text-left">
      
      {/* Top Header Segment */}
      <div className="border-b border-zinc-900 pb-5 mb-8">
        <h1 className="font-serif text-xl sm:text-2xl font-bold text-zinc-50 uppercase tracking-widest text-[16px] sm:text-2xl">
          {activeCategoryObject ? activeCategoryObject.name : 'Exclusive Showroom Catalog'}
        </h1>
        <p className="text-zinc-400 font-light mt-1">
          {activeCategoryObject
            ? activeCategoryObject.description
            : 'Explore high-end Indian sarees, designer kurtis, children cotton garments and men couture styled for your beauty.'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Left Desktop Sidebar Filters */}
        <div className="lg:col-span-1 space-y-6 bg-zinc-900/90 border border-zinc-800/80 rounded-lg p-4 sm:p-5 h-fit shadow-xl">
          
          <div className="flex justify-between items-center pb-2 border-b border-zinc-800/80">
            <span className="font-bold text-zinc-100 tracking-wide inline-flex items-center gap-1.5 font-mono">
              <Filter size={13} className="text-amber-400" />
              <span>Catalog Filters</span>
            </span>
            {(selectedSize || priceTier || searchQuery || selectedCategorySlug) && (
              <button
                onClick={clearAllFilters}
                className="text-red-400 hover:text-red-300 text-[10px] font-semibold flex items-center gap-0.5"
              >
                <X size={10} />
                <span>Reset All</span>
              </button>
            )}
          </div>

          {/* Quick Search bar */}
          <div className="space-y-1.5">
            <label className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Search Catalog</label>
            <div className="relative">
              <input
                type="text"
                placeholder="Search Sarees, size, color..."
                value={searchQuery}
                aria-label="Search Catalog"
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 text-zinc-100 rounded-md py-1.5 pl-3 pr-8 focus:bg-zinc-950 focus:border-amber-500/40 text-xs transition placeholder:text-zinc-650"
              />
              <Search size={13} className="absolute right-2.5 top-2.5 text-zinc-500" />
            </div>
          </div>

          {/* Department Categories List */}
          <div className="space-y-2">
            <label className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold block">Departments</label>
            <div className="flex flex-col gap-1 text-[11px]">
              <button
                onClick={() => navigateTo('shop', null)}
                className={`text-left py-1.5 px-2 rounded transition font-mono ${
                  !selectedCategorySlug ? 'bg-amber-95 w-full bg-amber-950/40 border border-amber-500/20 text-amber-200 font-bold' : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-950/60'
                }`}
              >
                All Apparel Styles
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => navigateTo('shop', cat.slug)}
                  className={`text-left py-1.5 px-2 rounded transition font-mono ${
                    selectedCategorySlug === cat.slug ? 'bg-amber-95 w-full bg-amber-950/40 border border-amber-500/20 text-amber-205 text-amber-200 font-bold' : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-950/60'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Size Filter selection list */}
          <div className="space-y-1.5 pt-4 border-t border-zinc-800/60">
            <label className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold block">Size Option</label>
            <div className="flex flex-wrap gap-1.5">
              {['S', 'M', 'L', 'XL', 'XXL', 'Free Size'].map((sz) => (
                <button
                  key={sz}
                  onClick={() => setSelectedSize(selectedSize === sz ? '' : sz)}
                  className={`h-7 px-2.5 rounded text-[10px] border font-semibold transition ${
                    selectedSize === sz
                      ? 'border-amber-500 bg-amber-950/40 text-amber-200 shadow-md scale-102'
                      : 'border-zinc-800 bg-zinc-950 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          {/* Price tiers ranges list */}
          <div className="space-y-2 pt-4 border-t border-zinc-800/60">
            <label className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold block">Budget Tiers</label>
            <div className="flex flex-col gap-1.5 text-[11px]">
              <label className="flex items-center gap-2 cursor-pointer group text-zinc-400 font-light select-none">
                <input
                  type="radio"
                  name="ptier"
                  checked={priceTier === ''}
                  onChange={() => setPriceTier('')}
                  className="accent-amber-500"
                />
                <span className="text-zinc-300 group-hover:text-zinc-100 transition">All Budget Ranges</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer group text-zinc-400 font-light select-none">
                <input
                  type="radio"
                  name="ptier"
                  checked={priceTier === 'under1k'}
                  onChange={() => setPriceTier('under1k')}
                  className="accent-amber-500"
                />
                <span className="text-zinc-300 group-hover:text-zinc-100 transition">Under ₹1,000 (Casual)</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer group text-zinc-400 font-light select-none">
                <input
                  type="radio"
                  name="ptier"
                  checked={priceTier === '1kTo3k'}
                  onChange={() => setPriceTier('1kTo3k')}
                  className="accent-amber-500"
                />
                <span className="text-zinc-300 group-hover:text-zinc-150 group-hover:text-zinc-150 transition font-mono">₹1,000 - ₹3,000 (Festive)</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer group text-zinc-400 font-light select-none">
                <input
                  type="radio"
                  name="ptier"
                  checked={priceTier === 'over3k'}
                  onChange={() => setPriceTier('over3k')}
                  className="accent-amber-500"
                />
                <span className="text-zinc-300 group-hover:text-zinc-200 transition font-mono font-mono">₹3,000+ (Premium Bridal)</span>
              </label>
            </div>
          </div>

        </div>

        {/* Right Active Grid Showcase */}
        <div className="lg:col-span-3 space-y-6">
          
          {/* Sorter bar */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-3 sm:p-4 flex flex-col sm:flex-row justify-between items-center gap-3 shadow-md">
            <span className="text-zinc-400 font-light">
              Showing <strong className="text-zinc-200">{sortedProducts.length}</strong> of <strong className="text-zinc-200">{products.length}</strong> clothing models
            </span>
            
            <div className="flex items-center gap-2.5">
              <span className="text-zinc-500 block sm:inline">Sort options:</span>
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                className="bg-zinc-950 border border-zinc-800 rounded py-1 px-3 text-zinc-200 font-semibold focus:outline-hidden"
              >
                <option value="match">Featured Match</option>
                <option value="lowToHigh">Price: Low to High</option>
                <option value="highToLow">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Primary Cards container */}
          {sortedProducts.length === 0 ? (
            <div className="bg-zinc-900 rounded-lg p-16 text-center border border-zinc-800 shadow-md">
              <SlidersHorizontal size={32} className="text-zinc-650 text-zinc-500 mx-auto mb-2.5" />
              <p className="font-light text-zinc-400">No apparel matching your catalog filters were located.</p>
              <button
                onClick={clearAllFilters}
                className="mt-4 bg-amber-200 hover:bg-amber-300 text-zinc-950 font-serif text-xs font-bold py-2 px-6 rounded shadow-md hover:scale-[1.01] transition"
              >
                Reset Search Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {sortedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
