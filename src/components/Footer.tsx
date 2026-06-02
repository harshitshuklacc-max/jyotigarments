/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  MapPin,
  Phone,
  Clock,
  ShieldCheck,
  Instagram,
  Facebook,
  Award
} from 'lucide-react';

export const Footer: React.FC = () => {
  const { navigateTo } = useApp();
  const [email, setEmail] = useState('');
  const [newsSubscribed, setNewsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setNewsSubscribed(true);
      setEmail('');
      setTimeout(() => setNewsSubscribed(false), 5000);
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer id="jyoti-footer" className="bg-zinc-950 text-zinc-400 text-xs border-t border-zinc-905 border-zinc-900/60 pb-8">
      
      {/* Prime Features / Trust Badges Row */}
      <div className="border-b border-zinc-955 border-zinc-900/80 py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
          <div className="flex flex-col md:flex-row items-center gap-3">
            <div className="bg-zinc-900 p-2.5 rounded-full text-amber-204 text-amber-200 border border-zinc-800 shadow-sm">
              <Award size={18} />
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm">4.5★ Google Rating</h4>
              <p className="text-[11px] text-neutral-500">Validated premium fashion boutique with 11+ organic five star reviews.</p>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-3">
            <div className="bg-zinc-900 p-2.5 rounded-full text-amber-200 border border-zinc-800 shadow-sm">
              <ShieldCheck size={18} />
            </div>
            <div>
              <h4 className="text-zinc-200 font-semibold text-sm">GST Invoice Compliant</h4>
              <p className="text-[11px] text-zinc-500 font-light">Every transactional delivery comes with fully verified HSN-coded bills.</p>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-3">
            <div className="bg-zinc-900 p-2.5 rounded-full text-amber-200 border border-zinc-800 shadow-sm">
              <Clock size={18} />
            </div>
            <div>
              <h4 className="text-zinc-200 font-semibold text-sm">Open 7 Days a Week</h4>
              <p className="text-[11px] text-zinc-500 font-light">Step-in and explore collections from 10:30 AM up to 9:30 PM daily.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Core Columns */}
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        
        {/* Brand Column & Socials */}
        <div className="space-y-4">
          <h3 className="font-serif text-lg font-bold text-amber-100 tracking-tight">
            JYOTI <span className="font-light opacity-65 italic">GARMENTS</span>
          </h3>
          <p className="text-[11px] leading-relaxed font-light text-zinc-400">
            Bringing elite contemporary fabrics, handcrafted embroidery, sarees, kurtis, fine formal tailoring, and playful kids wear directly to Bilaspur's fashion enthusiasts since our inception. Truly clothing Bilaspur in pride.
          </p>
          <div className="flex items-center gap-3 pt-2">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="text-neutral-500 hover:text-white transition">
              <Facebook size={16} />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-neutral-500 hover:text-amber-500 transition">
              <Instagram size={16} />
            </a>
          </div>
        </div>

        {/* Resources / Links */}
        <div>
          <h4 className="text-xs font-semibold text-zinc-300 mb-4 uppercase tracking-[0.14em] font-mono">Store Sections</h4>
          <ul className="space-y-2 font-light">
            <li><button onClick={() => navigateTo('shop', 'mens-wear')} className="hover:text-amber-200 hover:underline transition">Men's Apparel</button></li>
            <li><button onClick={() => navigateTo('shop', 'womens-wear')} className="hover:text-amber-200 hover:underline transition">Women's Fashion</button></li>
            <li><button onClick={() => navigateTo('shop', 'kids-wear')} className="hover:text-amber-200 hover:underline transition">Kids Wardrobe</button></li>
            <li><button onClick={() => navigateTo('shop', 'ethnic-wear')} className="hover:text-amber-200 hover:underline transition">Indian Ethnic Traditions</button></li>
            <li><button onClick={() => navigateTo('about')} className="hover:text-amber-200 hover:underline transition">About the Founders</button></li>
          </ul>
        </div>

        {/* Legal Policies */}
        <div>
          <h4 className="text-xs font-semibold text-zinc-300 mb-4 uppercase tracking-[0.14em] font-mono">Customer Care</h4>
          <ul className="space-y-2 font-light text-[11px]">
            <li><button onClick={() => navigateTo('terms')} className="hover:text-amber-200 hover:underline transition">Terms & Conditions</button></li>
            <li><button onClick={() => navigateTo('privacy')} className="hover:text-amber-200 hover:underline transition">Privacy Protection Policy</button></li>
            <li><button onClick={() => navigateTo('refunds')} className="hover:text-amber-200 hover:underline transition">Exchange & Refund Rules</button></li>
            <li><button onClick={() => navigateTo('blog')} className="hover:text-amber-200 hover:underline transition font-semibold text-amber-300">Jyoti Style Blog</button></li>
          </ul>

          <div className="mt-5">
            <h5 className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono mb-2">Newsletter SignUp</h5>
            <form onSubmit={handleSubscribe} className="flex gap-1.5">
              <input
                type="email"
                placeholder="Subscribe email..."
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-zinc-900 border border-zinc-800 text-zinc-100 py-1.5 px-3 rounded text-[11px] w-full focus:outline-hidden focus:border-amber-500/60"
              />
              <button type="submit" className="bg-amber-200 hover:bg-amber-300 text-zinc-950 font-bold py-1.5 px-3 rounded shadow-sm">
                Join
              </button>
            </form>
            {newsSubscribed && <p className="text-[10px] text-amber-300 mt-1 font-semibold">Successfully joined!</p>}
          </div>
        </div>

        {/* Store Location Info & Embedded Map */}
        <div className="space-y-3 text-[11px] font-light text-zinc-300">
          <h4 className="text-xs font-semibold text-zinc-300 uppercase tracking-[0.14em] font-mono">Location & Hours</h4>
          <div className="flex items-start gap-2">
            <MapPin size={14} className="text-amber-400 shrink-0 mt-0.5" />
            <span>Near Amar Dry Cleaners, Chatapara, Tilak Nagar, Bilaspur, Chhattisgarh 495001, India</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone size={14} className="text-amber-400" />
            <span className="font-mono text-zinc-300">+91 87703 19313</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock size={14} className="text-amber-400" />
            <span className="text-zinc-300 font-mono">10:30 AM - 9:30 PM Daily</span>
          </div>

          {/* Embedded Google Map */}
          <div className="pt-2 rounded-lg overflow-hidden border border-zinc-800 h-28 w-full bg-zinc-90 w-full bg-zinc-900 relative shadow-md">
            <iframe
              title="Jyoti Garments Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3697.126487900762!2d82.14819777598871!3d22.083015450371903!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a280b181a4dedcb%3A0xe5a1b32d56a3ba00!2sTilak%20Nagar%20Bilaspur!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 grayscale contrast-125 opacity-30 hover:opacity-100 transition duration-300"
            ></iframe>
          </div>
        </div>

      </div>

      {/* Extreme Bottom Bar */}
      <div className="bg-zinc-950 py-4 px-4 sm:px-6 lg:px-8 border-t border-zinc-900 mx-auto">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2 text-[10px] text-zinc-500 text-center sm:text-left font-light">
          <p>© {currentYear} Jyoti Garments. Handcrafted premium fashion in Bilaspur, CG. All Rights Reserved.</p>
          <div className="flex items-center gap-3 text-zinc-500">
            <span>Powered by secure Firebase ABAC architecture</span>
            <span>•</span>
            <span className="text-amber-205 text-amber-200/60 font-mono font-semibold">100% Secure Shopping</span>
          </div>
        </div>
      </div>

    </footer>
  );
};
