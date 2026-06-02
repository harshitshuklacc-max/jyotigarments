/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Product, Review } from '../types';
import {
  Heart,
  ShoppingCart,
  Phone,
  MessageCircle,
  Star,
  CheckCircle,
  Clock,
  ArrowLeft,
  ChevronRight,
  ShieldCheck,
  Send
} from 'lucide-react';
import { fetchApprovedReviewsForProduct, addReviewToProduct } from '../data/dbHelper';

export const ProductDetailView: React.FC = () => {
  const {
    selectedProductId,
    products,
    categories,
    wishlist,
    toggleWishlist,
    addToCart,
    navigateTo,
    currentUser
  } = useApp();

  const [product, setProduct] = useState<Product | null>(null);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [reviews, setReviews] = useState<Review[]>([]);
  
  // Review Form States
  const [reviewName, setReviewName] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewTxt, setReviewTxt] = useState('');
  const [reviewSubmitting, setReviewSubmitting] = useState(false);
  const [reviewSuccess, setReviewSuccess] = useState(false);

  // Load active product details & reviews
  useEffect(() => {
    if (!selectedProductId) return;
    const found = products.find(p => p.id === selectedProductId);
    if (found) {
      setProduct(found);
      setActiveImageIdx(0);
      setSelectedSize(found.sizes?.[0] || 'Free Size');
      setSelectedColor(found.colors?.[0] || 'Default');

      // Load Reviews from Firestore
      fetchApprovedReviewsForProduct(found.id)
        .then(res => setReviews(res || []))
        .catch(console.error);
    }
  }, [selectedProductId, products]);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center text-zinc-500 font-light">
        <p>Loading apparel details...</p>
        <button onClick={() => navigateTo('home')} className="mt-4 bg-amber-200 text-zinc-950 px-4 py-2 rounded font-bold hover:bg-amber-305 transition hover:scale-102">
          Return Home
        </button>
      </div>
    );
  }

  const discountPercent = Math.round(((product.price - product.salePrice) / product.price) * 100);
  const isFavorite = wishlist.includes(product.id);
  const activeImage = product.images?.[activeImageIdx] || 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800';

  const handleAddToCart = () => {
    addToCart(product, selectedSize, selectedColor, 1);
    navigateTo('cart');
  };

  // Click to WhatsApp message builder
  const handleWhatsAppOrder = () => {
    const textMsg = `Hello Jyoti Garments Bilaspur! I am interested in placing an order for:\n\n*Product:* ${product.name}\n*SKU:* ${product.sku}\n*Size:* ${selectedSize}\n*Color:* ${selectedColor}\n*Price:* INR ${product.salePrice}\n\nPlease confirm availability and payment modes! Thank you.`;
    const waUrl = `https://wa.me/918770319313?text=${encodeURIComponent(textMsg)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  // Submit Review to Firestore
  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewName.trim() || !reviewTxt.trim()) return;

    setReviewSubmitting(true);
    const newRevId = `rev-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    const freshReview: Review = {
      id: newRevId,
      productId: product.id,
      productName: product.name,
      userId: currentUser?.uid || 'anon-user',
      userName: reviewName.trim(),
      rating: reviewRating,
      reviewText: reviewTxt.trim(),
      status: 'approved', // Auto approve for instant visual persistence feedback
      createdAt: Date.now()
    };

    try {
      await addReviewToProduct(freshReview);
      setReviews(prev => [freshReview, ...prev]);
      setReviewSuccess(true);
      setReviewTxt('');
      setTimeout(() => setReviewSuccess(false), 5000);
    } catch (err) {
      console.error('Error adding your review to cloud logs:', err);
    } finally {
      setReviewSubmitting(false);
    }
  };

  const productCategory = categories.find(c => c.id === product.category);

  return (
    <div id="product-detail" className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
      
      {/* Breadcrumb Trail */}
      <nav className="flex items-center gap-1.5 text-xs text-zinc-500 font-light mb-6 select-none">
        <button onClick={() => navigateTo('home')} className="hover:text-amber-200 transition font-mono">HOME</button>
        <ChevronRight size={11} className="text-zinc-650" />
        <button
          onClick={() => navigateTo('shop', productCategory?.slug)}
          className="hover:text-amber-200 transition font-mono uppercase"
        >
          {productCategory?.name || 'APPAREL'}
        </button>
        <ChevronRight size={11} className="text-zinc-650" />
        <span className="text-zinc-350 font-medium truncate max-w-[200px]">{product.name}</span>
      </nav>

      {/* Main Structural Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pb-16">
        
        {/* Left Side: Images Swapper Gallery (lg:cols-5) */}
        <div className="lg:col-span-5 flex flex-col gap-3 animate-in fade-in duration-300">
          {/* Hero Stage Container */}
          <div className="aspect-3/4 w-full bg-zinc-950 rounded-lg overflow-hidden border border-zinc-800 relative group">
            <img
              src={activeImage}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top"
            />
            {discountPercent > 0 && (
              <span className="absolute top-4 left-4 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-sm shadow-md tracking-wider font-mono">
                SAVE ZARI {discountPercent}%
              </span>
            )}
          </div>

          {/* Sub Row: Thumbnail Previews */}
          {product.images && product.images.length > 1 && (
            <div className="flex gap-2.5 overflow-x-auto pb-1">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIdx(idx)}
                  className={`aspect-3/4 h-20 bg-zinc-950 rounded-md overflow-hidden border shrink-0 transition-all ${
                    idx === activeImageIdx ? 'border-amber-400 ring-1 ring-amber-400/20' : 'border-zinc-800/80 hover:border-zinc-600'
                  }`}
                >
                  <img src={img} alt="" referrerPolicy="no-referrer" className="w-full h-full object-cover object-top" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Side: Product Customizers (lg:cols-7) */}
        <div className="lg:col-span-7 flex flex-col">
          
          <div className="border-b border-zinc-900 pb-5">
            <span className="text-xs text-amber-400 font-semibold tracking-widest uppercase mb-1 block">
              {product.brand}
            </span>
            <h1 className="font-serif text-xl sm:text-2xl font-bold text-zinc-100 leading-tight mb-2">
              {product.name}
            </h1>
            
            {/* Reviews summary bar */}
            <div className="flex items-center gap-3 mt-2 text-xs">
              <div className="flex items-center text-amber-400">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} size={13} fill="currentColor" />
                ))}
                <span className="ml-1.5 text-zinc-200 font-bold">4.5</span>
              </div>
              <span className="text-zinc-700">|</span>
              <span className="text-zinc-400 font-light">{reviews.length} Customer Reviews</span>
            </div>
          </div>

          {/* Price segment */}
          <div className="py-4 border-b border-zinc-900">
            <div className="flex items-baseline gap-3">
              <span className="text-2xl font-extrabold text-zinc-100 font-mono">
                ₹{product.salePrice.toLocaleString('en-IN')}
              </span>
              {product.price > product.salePrice && (
                <>
                  <span className="text-sm line-through text-zinc-500 font-light font-mono">
                    ₹{product.price.toLocaleString('en-IN')}
                  </span>
                  <span className="bg-red-950/60 text-red-400 border border-red-900/35 text-xs font-semibold px-2 py-0.5 rounded font-mono">
                    Save ₹{(product.price - product.salePrice).toLocaleString('en-IN')}
                  </span>
                </>
              )}
            </div>
            <p className="text-[10px] text-zinc-500 mt-1">MRP Inclusive of all tax. Direct store billing.</p>
          </div>

          {/* Description */}
          <div className="py-4 border-b border-zinc-900">
            <h4 className="text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1.5">Description</h4>
            <p className="text-xs text-zinc-350 leading-relaxed font-light">
              {product.description}
            </p>
          </div>

          {/* Variants Selectors */}
          <div className="py-5 space-y-4">
            
            {/* SIZE */}
            {product.sizes && product.sizes.length > 0 && (
              <div>
                <div className="flex justify-between items-center mb-1.5 text-xs">
                  <span className="font-medium text-zinc-350">Select Variant Size:</span>
                  <span className="text-zinc-500 underline cursor-pointer hover:text-amber-200">Size Chart Guide</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSelectedSize(s)}
                      className={`min-w-12 h-9 px-3 border rounded text-xs font-semibold flex items-center justify-center transition-all ${
                        selectedSize === s
                          ? 'border-amber-500 bg-amber-950/40 text-amber-200 font-bold'
                          : 'border-zinc-800 bg-zinc-950 text-zinc-400 hover:border-zinc-700 hover:text-zinc-100'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* COLOR */}
            {product.colors && product.colors.length > 0 && (
              <div>
                <span className="text-xs font-medium text-zinc-350 block mb-1.5">Selected Color Accent:</span>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((c) => (
                    <button
                      key={c}
                      onClick={() => setSelectedColor(c)}
                      className={`h-8 px-4 border rounded-full text-xs transition-all ${
                        selectedColor === c
                          ? 'border-amber-500 bg-amber-950/40 text-amber-200 font-bold'
                          : 'border-zinc-800 bg-zinc-950 text-zinc-405 text-zinc-450 text-zinc-400 hover:border-zinc-700 hover:text-zinc-100'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Live Stock info banner */}
            <div className="bg-zinc-900/60 p-3 rounded border border-zinc-800 text-[11px] flex justify-between items-center">
              <div>
                <span className="text-zinc-500 font-light mr-1 block">Logistics Status:</span>
                {product.stockQuantity === 0 ? (
                  <span className="text-red-400 font-bold font-mono">Temporarily Out of Stock</span>
                ) : product.stockQuantity <= 5 ? (
                  <span className="text-amber-400 font-bold font-mono">Low Stock Warning: Only {product.stockQuantity} items left!</span>
                ) : (
                  <span className="text-emerald-400 font-medium font-mono">Ready Stock Available In-Store ({product.stockQuantity})</span>
                )}
              </div>
              <span className="text-[10px] font-mono text-zinc-500 tracking-wider">SKU: {product.sku}</span>
            </div>

          </div>

          {/* Action Operations Grid */}
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            
            {/* Add to Cart button */}
            <button
              onClick={handleAddToCart}
              disabled={product.stockQuantity === 0}
              className={`w-full py-3 px-6 rounded-md font-sans text-xs font-bold text-center transition flex items-center justify-center gap-1.5 shadow-md hover:scale-[1.01] active:scale-95 ${
                product.stockQuantity === 0
                  ? 'bg-zinc-900 border border-zinc-800 text-zinc-600 cursor-not-allowed'
                  : 'bg-amber-200 hover:bg-amber-300 text-zinc-950 font-extrabold'
              }`}
            >
              <ShoppingCart size={14} />
              <span>ADD TO SHOPPING CART (₹{product.salePrice})</span>
            </button>

            {/* Click to WhatsApp Quick order details */}
            <button
              onClick={handleWhatsAppOrder}
              className="w-full py-3 px-6 bg-emerald-600 hover:bg-emerald-700 text-white font-sans text-xs font-bold rounded-md hover:scale-[1.01] transition active:scale-95 flex items-center justify-center gap-1.5 shadow-md"
            >
              <MessageCircle size={14} fill="currentColor" />
              <span>ORDER ON WHATSAPP (+91)</span>
            </button>

            {/* Heart Favorite Trigger */}
            <button
              onClick={() => toggleWishlist(product.id)}
              className={`w-full py-2.5 px-6 border text-xs font-medium rounded-md transition flex items-center justify-center gap-1.5 ${
                isFavorite
                  ? 'border-red-950 bg-red-950/40 text-red-400 font-semibold'
                  : 'border-zinc-800 bg-zinc-950 text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200'
              }`}
            >
              <Heart size={13} fill={isFavorite ? 'currentColor' : 'none'} />
              <span>{isFavorite ? 'IN MY WISHLIST' : 'SAVE TO WISHLIST'}</span>
            </button>

            {/* Store Click to Call */}
            <a
              href="tel:+918770319313"
              className="w-full py-2.5 px-6 border border-zinc-800 bg-zinc-950 hover:bg-zinc-900 text-zinc-300 text-xs font-medium text-center rounded-md transition flex items-center justify-center gap-1.5 leading-none"
            >
              <Phone size={13} />
              <span>CALL STORE OWNER</span>
            </a>

          </div>

          {/* Secure Trust Banner Badge */}
          <div className="mt-6 flex flex-wrap gap-4 justify-between items-center border-t border-zinc-900 pt-5 text-[10px] text-zinc-550 text-zinc-500 font-mono">
            <div className="flex items-center gap-1">
              <ShieldCheck size={14} className="text-amber-500" />
              <span>100% Cotton & Organic Silks</span>
            </div>
            <span>•</span>
            <div className="flex items-center gap-1">
              <Clock size={14} className="text-amber-500" />
              <span>Same-Day Local Delivery across Bilaspur</span>
            </div>
            <span>•</span>
            <span>Tax Compliant GST Bills</span>
          </div>

        </div>

      </div>

      {/* Persistence Reviews List */}
      <section className="border-t border-zinc-900 pt-10 pb-16">
        <h3 className="font-serif text-base font-bold text-zinc-50 mb-6 uppercase tracking-widest font-mono">
          Customer Testimonials ({reviews.length})
        </h3>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Submit Review Form (lg:col-4) */}
          <div className="lg:col-span-4 bg-zinc-900 border border-zinc-800 rounded-lg p-5 self-start shadow-xl animate-in fade-in duration-300">
            <h4 className="text-xs font-semibold text-zinc-200 uppercase font-mono tracking-wider mb-3 block">Submit Product Review</h4>
            
            <form onSubmit={handleReviewSubmit} className="space-y-3">
              <div>
                <label className="text-[10px] uppercase text-zinc-500 block mb-1">Your Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Harshit Shukla"
                  value={reviewName}
                  onChange={(e) => setReviewName(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 text-zinc-100 rounded py-1.5 px-3 focus:outline-hidden text-xs focus:border-amber-550 focus:border-amber-500/40 transition placeholder:text-zinc-700"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase text-zinc-500 block mb-1">Overall Stars</label>
                <select
                  value={reviewRating}
                  onChange={(e) => setReviewRating(Number(e.target.value))}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded py-1.5 px-3 focus:outline-hidden text-xs font-semibold text-zinc-300 focus:border-amber-500/40 transition"
                >
                  <option value={5}>⭐⭐⭐⭐⭐ (5/5 Excellence)</option>
                  <option value={4}>⭐⭐⭐⭐ (4/5 Very Good)</option>
                  <option value={3}>⭐⭐⭐ (3/5 Standard)</option>
                  <option value={2}>⭐⭐ (2/5 Needs Improvement)</option>
                  <option value={1}>⭐ (1/5 Unsatisfactory)</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] uppercase text-zinc-500 block mb-1">Detailed Review</label>
                <textarea
                  required
                  rows={3}
                  placeholder="What is the embroidery quality? Color richness? Fabric soft feel?"
                  value={reviewTxt}
                  onChange={(e) => setReviewTxt(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 text-zinc-100 rounded py-1.5 px-3 focus:outline-hidden text-[11px] focus:border-amber-500/40 transition placeholder:text-zinc-700"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={reviewSubmitting}
                className="w-full bg-amber-200 hover:bg-amber-300 text-zinc-950 font-bold py-2 rounded text-center transition flex justify-center items-center gap-1 shadow-sm"
              >
                <Send size={11} className="text-zinc-950" />
                <span>{reviewSubmitting ? 'Logging Review...' : 'Send Review'}</span>
              </button>

              {reviewSuccess && (
                <p className="text-[10px] text-green-400 font-medium text-center animate-pulse">
                  Submitted! Your testimonial has been synced to the database.
                </p>
              )}
            </form>
          </div>

          {/* Testimonials List (lg:col-8) */}
          <div className="lg:col-span-8 flex flex-col gap-4">
            {reviews.length === 0 ? (
              <div className="bg-zinc-900/40 rounded-lg p-8 text-center text-zinc-500 font-light border border-zinc-800/80">
                <p>No verified customer reviews loaded for this textile yet.</p>
                <p className="text-[10px] mt-1 text-zinc-500 font-mono">Be the first to share your purchase experience!</p>
              </div>
            ) : (
              reviews.map((rev) => (
                <div key={rev.id} className="bg-zinc-900/90 rounded-lg p-4 border border-zinc-800 flex flex-col gap-1 shadow-md animate-in fade-in duration-300">
                  <div className="flex justify-between items-center text-[10px]">
                    <span className="font-semibold text-zinc-200">{rev.userName}</span>
                    <span className="text-zinc-500 font-mono">
                      {new Date(rev.createdAt).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric'
                      })}
                    </span>
                  </div>
                  <div className="flex text-amber-400 mb-1">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} size={11} fill="currentColor" />
                    ))}
                  </div>
                  <p className="text-xs text-zinc-300 font-light leading-relaxed italic">
                    "{rev.reviewText}"
                  </p>
                </div>
              ))
            )}
          </div>

        </div>

      </section>

    </div>
  );
};
