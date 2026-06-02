/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useApp } from '../context/AppContext';
import { ShoppingBag, Trash2, Plus, Minus, ArrowRight, ShieldCheck, HelpCircle } from 'lucide-react';

export const CartView: React.FC = () => {
  const { cart, updateCartItemQty, removeFromCart, navigateTo } = useApp();

  const subtotal = cart.reduce((sum, item) => sum + item.product.salePrice * item.quantity, 0);
  // Standard garments GST is 12% in India
  const gst = Math.round(subtotal * 0.12);
  const total = subtotal + gst;

  if (cart.length === 0) {
    return (
      <div id="cart-root" className="max-w-3xl mx-auto px-4 py-20 text-center text-xs">
        <div className="bg-zinc-900 rounded-lg p-10 border border-zinc-800 shadow-xl animate-in fade-in duration-300">
          <ShoppingBag size={48} className="text-zinc-750 text-zinc-600 mx-auto mb-4" />
          <h2 className="font-serif text-lg font-bold text-zinc-100 mb-2">Your Shopping Cart is Empty</h2>
          <p className="text-zinc-400 font-light mb-6">
            Explore our collections of gorgeous sarees, kurtis, and designer apparel to fill your closet!
          </p>
          <button
            onClick={() => navigateTo('shop', null)}
            className="bg-amber-200 hover:bg-amber-300 text-zinc-950 font-serif text-xs font-bold py-2.5 px-6 rounded shadow-md hover:scale-102 transition"
          >
            Start Shopping Catalog
          </button>
        </div>
      </div>
    );
  }

  return (
    <div id="cart-root" className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 text-xs text-left">
      <h1 className="font-serif text-xl sm:text-2xl font-bold text-zinc-100 mb-8 uppercase tracking-widest border-b border-zinc-900 pb-3">
        Shopping Cart Basket
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Columns List (lg:col-8) */}
        <div className="lg:col-span-8 space-y-4">
          
          <div className="bg-zinc-900 border border-zinc-800 rounded-lg shadow-md overflow-hidden divide-y divide-zinc-950">
            {cart.map((item, idx) => (
              <div key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}-${idx}`} className="p-4 sm:p-5 flex flex-col sm:flex-row gap-4 sm:items-center justify-between">
                
                {/* Thumb + description info */}
                <div className="flex gap-4 items-start sm:items-center">
                  <div
                    onClick={() => navigateTo('product', null, item.product.id)}
                    className="aspect-3/4 h-20 bg-zinc-950 rounded border border-zinc-800 overflow-hidden shrink-0 cursor-pointer"
                  >
                    <img
                      src={item.product.images?.[0] || 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=200'}
                      alt=""
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] text-amber-400 font-semibold uppercase block">{item.product.brand}</span>
                    <h3
                      onClick={() => navigateTo('product', null, item.product.id)}
                      className="text-xs font-semibold text-zinc-205 text-zinc-200 hover:text-amber-400 cursor-pointer line-clamp-1 leading-snug font-serif"
                    >
                      {item.product.name}
                    </h3>
                    
                    {/* Size and color overlays */}
                    <div className="flex flex-wrap gap-2 text-[10px] text-zinc-500 font-mono">
                      <span>Size: <strong className="text-zinc-300 font-bold uppercase">{item.selectedSize}</strong></span>
                      <span>|</span>
                      <span>Color: <strong className="text-zinc-300 font-normal uppercase">{item.selectedColor}</strong></span>
                    </div>
                  </div>
                </div>

                {/* Quantitative selectors and Totals row */}
                <div className="flex items-center justify-between sm:justify-end gap-6 border-t sm:border-t-0 pt-3 sm:pt-0 border-zinc-850 border-zinc-800">
                  
                  {/* Quantity adjust buttons block */}
                  <div className="flex items-center border border-zinc-800 rounded overflow-hidden shadow">
                    <button
                      onClick={() => updateCartItemQty(idx, item.quantity - 1)}
                      className="h-8 w-8 bg-zinc-950 hover:bg-zinc-900 text-zinc-400 flex items-center justify-center transition"
                      title="Reduce Quantity"
                    >
                      <Minus size={11} />
                    </button>
                    <span className="h-8 w-10 text-zinc-250 text-zinc-200 text-xs font-bold font-mono flex items-center justify-center bg-zinc-950">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateCartItemQty(idx, item.quantity + 1)}
                      disabled={item.quantity >= item.product.stockQuantity}
                      className="h-8 w-8 bg-zinc-950 hover:bg-zinc-900 text-zinc-400 disabled:opacity-40 flex items-center justify-center transition"
                      title="Increase Quantity"
                    >
                      <Plus size={11} />
                    </button>
                  </div>

                  {/* Price info segment */}
                  <div className="text-right shrink-0 min-w-[100px]">
                    <span className="text-xs font-extrabold text-zinc-100 font-mono">
                      ₹{(item.product.salePrice * item.quantity).toLocaleString('en-IN')}
                    </span>
                    <span className="block text-[10px] text-zinc-500 font-light font-mono">
                      (₹{item.product.salePrice} each)
                    </span>
                  </div>

                  {/* Remove line item completely */}
                  <button
                    onClick={() => removeFromCart(idx)}
                    className="text-zinc-500 hover:text-red-400 p-1.5 transition rounded-full hover:bg-red-950/20"
                    title="Remove item"
                  >
                    <Trash2 size={13} />
                  </button>

                </div>

              </div>
            ))}
          </div>

          <div className="flex justify-between items-center bg-zinc-90 w-full bg-zinc-900/40 p-3 rounded-lg border border-zinc-800 text-[11px] text-zinc-400">
            <span className="flex items-center gap-1">
              <ShieldCheck size={14} className="text-amber-500" />
              <span>Full compliance GST Invoice will be compiled.</span>
            </span>
            <button onClick={() => navigateTo('shop', null)} className="text-amber-200 hover:text-amber-300 font-mono font-semibold underline">
              Add more garments styles
            </button>
          </div>

        </div>

        {/* Right Columns Totals summary box (lg:col-4) */}
        <div className="lg:col-span-4 bg-zinc-900 border border-zinc-800 rounded-lg p-5 sm:p-6 shadow-xl text-left space-y-4">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-100 border-b border-zinc-800 pb-2.5 font-serif">
            Checkout Cost Tallies
          </h2>

          <div className="space-y-2.5 text-xs">
            <div className="flex justify-between text-zinc-400 font-light">
              <span>Gross Showroom Subtotal:</span>
              <span className="text-zinc-200 font-mono">₹{subtotal.toLocaleString('en-IN')}</span>
            </div>
            
            <div className="flex justify-between text-zinc-500 font-light">
              <span>Integrated GST (12% clothes):</span>
              <span className="text-zinc-300 font-mono">₹{gst.toLocaleString('en-IN')}</span>
            </div>

            <div className="flex justify-between text-zinc-400 font-light">
              <span>Shipping Fee (CG standard):</span>
              <span className="text-emerald-450 text-emerald-400 font-semibold font-mono">FREE</span>
            </div>

            {/* Invoiced Estimated Grand Total */}
            <div className="border-t border-zinc-850 border-zinc-800 pt-3.5 flex justify-between items-baseline text-zinc-200">
              <span className="font-bold text-sm">Invoice Grand Total:</span>
              <span className="text-xl font-black text-zinc-50 font-mono">
                ₹{total.toLocaleString('en-IN')}
              </span>
            </div>
          </div>

          <button
            onClick={() => navigateTo('checkout')}
            className="w-full bg-amber-200 text-zinc-950 font-serif text-xs font-bold py-3 px-6 rounded-md shadow-md mt-6 hover:bg-amber-300 transition flex items-center justify-center gap-1.5 hover:scale-[1.01] active:scale-95 cursor-pointer"
          >
            <span>Proceed to checkout portal</span>
            <ArrowRight size={13} className="text-zinc-950" />
          </button>

          {/* Quick FAQ / trust segment */}
          <div className="pt-4 border-t border-zinc-800 text-[10px] text-zinc-550 text-zinc-500 space-y-1 leading-snug">
            <p className="font-semibold text-zinc-400 flex items-center gap-0.5 font-mono">
              <HelpCircle size={11} />
              <span>Need styling support?</span>
            </p>
            <p className="font-light">Please call our retail office at <strong className="text-zinc-300 font-bold font-mono">+91 87703 19313</strong> or write to us on WhatsApp during business hours (closes at 9:30 PM daily).</p>
          </div>

        </div>

      </div>
    </div>
  );
};
