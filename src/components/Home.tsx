/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useApp } from '../context/AppContext';
import { HeroCarousel } from './HeroCarousel';
import { ProductCard } from './ProductCard';
import {
  Sparkles,
  Award,
  Truck,
  Heart,
  MessageSquare,
  MapPin,
  ChevronRight,
  TrendingUp,
  ShieldCheck,
  Star
} from 'lucide-react';

export const Home: React.FC = () => {
  const { products, categories, navigateTo } = useApp();

  // New arrivals: last 4 created items
  const newArrivals = products.slice(0, 4);

  // Best Sellers (e.g. products styled with 'Best Seller' tag or highest prices as premium selection)
  const bestSellers = products.filter(p => p.tags.includes('Best Seller')).slice(0, 4);
  if (bestSellers.length === 0) {
    bestSellers.push(...products.slice(2, 6)); // fallback if tags don't match
  }

  return (
    <div id="homepage-root" className="space-y-12 pb-16 animate-in fade-in duration-300">
      
      {/* Dynamic Promotion Carousel Banner */}
      <HeroCarousel />

      {/* Quick Visual Categories Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-xs">
        <span className="text-[10px] uppercase font-bold tracking-widest text-amber-400 block mb-1.5 font-mono">
          Explore Showcase Tabs
        </span>
        <h2 className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-zinc-100 mb-8">
          Shop by Department Category
        </h2>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
          {categories.slice(0, 7).map((cat) => (
            <button
              key={cat.id}
              onClick={() => navigateTo('shop', cat.slug)}
              className="bg-zinc-900 hover:bg-amber-950/20 border border-zinc-800/80 hover:border-amber-500/20 p-4 rounded-xl cursor-pointer hover:scale-[1.03] transition-all duration-300 flex flex-col items-center gap-2 group"
            >
              <div className="h-10 w-10 rounded-full bg-zinc-950 flex items-center justify-center text-amber-200 font-mono text-[11px] font-extrabold group-hover:bg-amber-950 border border-zinc-800 group-hover:border-amber-500/30">
                {cat.name.charAt(0)}
              </div>
              <span className="font-semibold text-zinc-300 group-hover:text-amber-200 tracking-tight leading-none truncate w-full transition">
                {cat.name}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Dynamic New Arrivals showcase Row */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left text-xs">
        <div className="flex justify-between items-baseline mb-6 border-b border-zinc-900 pb-2">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-widest text-amber-400 block font-mono">
              Fresh Showroom Arrivals
            </span>
            <h2 className="font-serif text-lg sm:text-xl font-bold text-zinc-100 mt-1">
              New Apparel Drops
            </h2>
          </div>
          <button
            onClick={() => navigateTo('shop', null)}
            className="text-zinc-400 hover:text-amber-300 font-medium font-mono text-[11px] inline-flex items-center gap-0.5 transition"
          >
            <span>Explore All Dropped Materials</span>
            <ChevronRight size={12} />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {newArrivals.map((prod) => (
            <ProductCard key={prod.id} product={prod} />
          ))}
        </div>
      </section>

      {/* Mid static Banner Campaign (Premium Indian silks callout) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-zinc-950 text-white rounded-2xl overflow-hidden p-6 sm:p-10 md:p-14 relative flex flex-col md:flex-row items-center gap-8 shadow-2xl border border-zinc-900">
          <div className="absolute inset-x-0 bottom-0 top-0 opacity-5 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]"></div>
          
          <div className="relative text-center md:text-left space-y-4 md:w-3/5">
            <span className="text-[10px] tracking-widest uppercase font-mono font-bold text-amber-400">Exclusive Bilaspur Handlooms</span>
            <h3 className="font-serif text-xl sm:text-2xl font-bold uppercase tracking-tight leading-snug">
              Authentic Indian Sarees & Sherwanis
            </h3>
            <p className="text-xs text-zinc-300 font-light leading-relaxed max-w-lg">
              Explore our master-crafted Kanjeevarams, Banarasis, and Chanderi kurtis directly handloomed by weavers in Chhattisgarh and across Indian handcraft states. Timeless, pure silk textures, detailed embroidery, and eye-catching prints.
            </p>
            <button
              onClick={() => navigateTo('shop', 'ethnic-wear')}
              className="bg-amber-205 bg-amber-205 bg-amber-200 hover:bg-amber-300 text-zinc-950 px-5 py-2.5 rounded-md text-xs font-bold transition duration-300 hover:scale-[1.03] shadow-md"
            >
              Examine Ethnic Collection Collections
            </button>
          </div>

          <div className="relative md:w-2/5 aspect-4/3 w-full max-w-sm rounded-lg overflow-hidden border border-zinc-800 shadow-md">
            <img
              src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&auto=format&fit=crop&q=80"
              alt="Silk Saree"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>
      </section>

      {/* Best Sellers Grid Row */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left text-xs">
        <div className="flex justify-between items-baseline mb-6 border-b border-zinc-900 pb-2">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-widest text-amber-400 block font-mono">
              Highly Acclaimed Fabrics
            </span>
            <h2 className="font-serif text-lg sm:text-xl font-bold text-zinc-100 mt-1">
              Store's Best Sellers Collections
            </h2>
          </div>
          <button
            onClick={() => navigateTo('shop', null)}
            className="text-zinc-400 hover:text-amber-300 font-medium font-mono text-[11px] inline-flex items-center gap-0.5 transition"
          >
            <span>Browse All Best Sellers</span>
            <ChevronRight size={12} />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {bestSellers.map((prod) => (
            <ProductCard key={prod.id} product={prod} />
          ))}
        </div>
      </section>

      {/* Customer Reviews block */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-xs bg-zinc-900/40 py-12 rounded-2xl border border-zinc-900/85">
        <span className="text-[10px] uppercase font-bold tracking-widest text-amber-400 block mb-1.5 font-mono">
          Bilaspur Resident Opinions
        </span>
        <h2 className="font-serif text-xl sm:text-2xl font-bold text-zinc-150 mb-8">
          Loved by 11+ Verified Customers
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-zinc-950 p-5 rounded-xl border border-zinc-900/80 shadow-md text-left flex flex-col justify-between">
            <div className="text-amber-400 flex mb-2.5">
              {[1, 2, 3, 4, 5].map((s) => <Star key={s} size={11} fill="currentColor" />)}
            </div>
            <p className="text-[11.5px] text-zinc-300 italic font-light font-sans mb-4 leading-relaxed">
              "The embroidery on the Red Kanjeevaram Silk saree I purchased is incredibly detailed. The shop is located in Tilak Nagar and they have outstanding ethnic wear. Best in Bilaspur!"
            </p>
            <div className="border-t border-zinc-900/60 pt-2 flex items-center justify-between text-[10px]">
              <span className="font-semibold text-zinc-200">Radhika Dewangan</span>
              <span className="text-zinc-500 font-mono">Bilaspur User</span>
            </div>
          </div>

          <div className="bg-zinc-950 p-5 rounded-xl border border-zinc-900/80 shadow-md text-left flex flex-col justify-between">
            <div className="text-amber-400 flex mb-2.5">
              {[1, 2, 3, 4, 5].map((s) => <Star key={s} size={11} fill="currentColor" />)}
            </div>
            <p className="text-[11.5px] text-zinc-300 italic font-light font-sans mb-4 leading-relaxed">
              "Highly professional tailoring fit. I bought Oxford shirts and denim casual wear, and the material doesn't shrink or fade even after multiple washes. Truly premium."
            </p>
            <div className="border-t border-zinc-90 w-full border-zinc-900/60 pt-2 flex items-center justify-between text-[10px]">
              <span className="font-semibold text-zinc-200">Harish Sahu</span>
              <span className="text-zinc-500 font-mono">Chatapara Resident</span>
            </div>
          </div>

          <div className="bg-zinc-950 p-5 rounded-xl border border-zinc-900/80 shadow-md text-left flex flex-col justify-between">
            <div className="text-amber-400 flex mb-2.5">
              {[1, 2, 3, 4, 5].map((s) => <Star key={s} size={11} fill="currentColor" />)}
            </div>
            <p className="text-[11.5px] text-zinc-300 italic font-light font-sans mb-4 leading-relaxed">
              "Incredibly responsive WhatsApp order delivery support. I requested standard home delivery for Anarkali kurti, and they brought the parcel within 3 hours directly to Raipur! Highly recommended."
            </p>
            <div className="border-t border-zinc-90 w-full border-zinc-900/60 pt-2 flex items-center justify-between text-[10px]">
              <span className="font-semibold text-zinc-200">Kavita Sharma</span>
              <span className="text-zinc-500 font-mono">Online Buyer</span>
            </div>
          </div>
        </div>

        {/* Aggregate citation */}
        <div className="mt-8 flex items-center justify-center gap-1.5 text-zinc-500 font-mono text-[10px]">
          <Award size={12} className="text-amber-400" />
          <span>Google Review Verified Score: <strong className="text-zinc-300">4.5 / 5.0</strong> based on 11+ organic reviews.</span>
        </div>
      </section>

    </div>
  );
};
