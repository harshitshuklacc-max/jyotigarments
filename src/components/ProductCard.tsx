/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useApp } from '../context/AppContext';
import { Product } from '../types';
import { Heart, Star, ShoppingCart } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { wishlist, toggleWishlist, navigateTo, addToCart } = useApp();

  const isFavorite = wishlist.includes(product.id);
  const discountPercent = Math.round(((product.price - product.salePrice) / product.price) * 100);

  const displayImage = product.images?.[0] || 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600';

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, product.sizes?.[0] || 'Free Size', product.colors?.[0] || 'Default', 1);
  };

  return (
    <div
      onClick={() => navigateTo('product', null, product.id)}
      className="group bg-zinc-900 border border-zinc-800/80 hover:border-amber-500/30 rounded-lg shadow-md hover:shadow-2xl cursor-pointer transition-all duration-300 flex flex-col h-full relative overflow-hidden"
    >
      
      {/* Product Image Stage */}
      <div className="aspect-3/4 w-full bg-zinc-950 overflow-hidden relative">
        <img
          src={displayImage}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-top group-hover:scale-[1.04] transition duration-500"
        />

        {/* Promo Overlay Tags */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5 z-10">
          {discountPercent > 0 && (
            <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-xs shadow-xs uppercase tracking-wider font-mono">
              {discountPercent}% OFF
            </span>
          )}
          {product.status === 'low_stock' && (
            <span className="bg-amber-500 text-neutral-950 text-[10px] font-bold px-2 py-0.5 rounded-xs shadow-xs uppercase font-mono">
              Low Stock
            </span>
          )}
          {product.price > 4000 && (
            <span className="bg-zinc-950 text-amber-450 text-amber-200 border border-amber-500/20 text-[10px] font-bold px-2 py-0.5 rounded-xs shadow-xs uppercase tracking-widest font-mono">
              Premium
            </span>
          )}
        </div>

        {/* Floating Heart Selector */}
        <button
          onClick={handleToggleWishlist}
          className={`absolute top-2.5 right-2.5 h-8 w-8 rounded-full shadow-md flex items-center justify-center transition border ${
            isFavorite
              ? 'bg-red-950/80 border-red-800 text-red-400 hover:bg-red-900'
              : 'bg-zinc-950/80 border-zinc-900 text-zinc-400 hover:text-red-400'
          }`}
          title={isFavorite ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart size={15} fill={isFavorite ? 'currentColor' : 'none'} />
        </button>

        {/* Hover Quick Add to Cart Panel */}
        <div className="absolute bottom-2 inset-x-2 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition duration-300 z-10">
          <button
            onClick={handleQuickAdd}
            className="w-full bg-amber-205 bg-amber-200 hover:bg-amber-300 text-zinc-950 text-[10px] font-bold py-2 rounded shadow-md flex items-center justify-center gap-1.5 transition active:scale-95"
          >
            <ShoppingCart size={11} className="text-zinc-950" />
            <span>QUICK ADD ({product.sizes?.[0] || 'Free Size'})</span>
          </button>
        </div>

      </div>

      {/* Description Info Area */}
      <div className="p-3.5 flex flex-col flex-1 bg-zinc-900">
        
        {/* Brand & Stars Row */}
        <div className="flex items-center justify-between text-[11px] mb-1.5 text-zinc-500 font-light">
          <span>{product.brand}</span>
          <div className="flex items-center gap-0.5 text-amber-400 font-semibold text-[10px]">
            <Star size={10} fill="currentColor" />
            <span>4.5</span>
          </div>
        </div>

        {/* Title */}
        <h4 className="font-sans text-xs font-semibold text-zinc-200 leading-tight mb-2.5 group-hover:text-amber-205 group-hover:text-amber-200 transition truncate-2-lines flex-1">
          {product.name}
        </h4>

        {/* Pricing Segment */}
        <div className="flex items-baseline gap-2 mt-auto">
          <span className="text-sm font-bold text-zinc-100">
            ₹{product.salePrice.toLocaleString('en-IN')}
          </span>
          {product.price > product.salePrice && (
            <>
              <span className="text-[11px] line-through text-zinc-500 font-light">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              <span className="text-[10px] text-amber-405 text-amber-300 font-semibold font-mono">
                ({discountPercent}% off)
              </span>
            </>
          )}
        </div>

        {/* Custom Stock indicators */}
        <div className="mt-2 text-[10px] text-zinc-500 border-t border-zinc-800/60 pt-1.5">
          {product.stockQuantity === 0 ? (
            <span className="text-red-400 font-semibold font-mono">Temporarily Sold Out</span>
          ) : product.stockQuantity <= 5 ? (
            <span className="text-amber-405 text-amber-400 font-medium font-mono">Only {product.stockQuantity} items left!</span>
          ) : (
            <span className="text-emerald-405 text-emerald-400 font-light font-mono">In Stock ({product.stockQuantity})</span>
          )}
        </div>

      </div>

    </div>
  );
};
