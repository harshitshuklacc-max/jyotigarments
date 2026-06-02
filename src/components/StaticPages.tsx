/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Sparkles, AlertTriangle, ShieldCheck, ChevronDown, Award } from 'lucide-react';

/* 1. About Us Component */
export const AboutUs: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 text-neutral-800 text-xs text-left animate-in fade-in duration-350 space-y-8">
      
      {/* Editorial Header */}
      <div className="border-b border-neutral-100 pb-5 text-center">
        <span className="text-[10px] tracking-widest uppercase font-mono font-bold text-amber-600 block mb-1">Our Heritage</span>
        <h1 className="font-sans text-xl sm:text-2xl font-bold uppercase tracking-wide text-neutral-900">About Jyoti Garments</h1>
        <p className="text-neutral-500 font-light mt-1.5 text-xs">Elegant Couture and Traditional Handloom Weaves in Bilaspur, Chhattisgarh.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center pb-6">
        <div className="space-y-4 font-light leading-relaxed">
          <p>
            Established with a deep commitment to bring Indian textile heritage to daily couture, <strong>Jyoti Garments</strong> is a premium landmark fashion outlet located in Tilak Nagar, Chatapara, Bilaspur. Since our inception, we have curated timeless designs for Men, Women, and Children.
          </p>
          <p>
            Our core collections specialize in exquisite <strong>Ethnic Wear</strong> (such as handloomed Silk Sarees, designer Kurtis, embroidered sherwanis) alongside highly durable casuals, and formal shirts. Every garment is selected for its cotton richness, organic softness, and premium stitching quality.
          </p>
        </div>
        <div className="aspect-4/3 rounded-xl overflow-hidden shadow-md border border-neutral-150">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=500"
            alt="Boutique outlet showroom"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <div className="border-t border-neutral-105 pt-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="text-center bg-neutral-50 p-4 rounded-lg">
          <Award className="text-amber-500 h-6 w-6 mx-auto mb-2" />
          <h3 className="font-bold text-neutral-950 mb-1">Authentic Weave</h3>
          <p className="text-neutral-500 font-light text-[11px]">Direct logistics sourcing from weavers across India.</p>
        </div>
        <div className="text-center bg-neutral-50 p-4 rounded-lg">
          <ShieldCheck className="text-amber-500 h-6 w-6 mx-auto mb-2" />
          <h3 className="font-bold text-neutral-951 mb-1">GST Certified billings</h3>
          <p className="text-neutral-500 font-light text-[11px]">Honest invoicing compliance according to tax laws.</p>
        </div>
        <div className="text-center bg-neutral-50 p-4 rounded-lg">
          <Sparkles className="text-amber-500 h-6 w-6 mx-auto mb-2" />
          <h3 className="font-bold text-neutral-952 mb-1">Tailored Fitting</h3>
          <p className="text-neutral-500 font-light text-[11px]">In-house tailors ensuring absolute perfection for wedding seasons.</p>
        </div>
      </div>

    </div>
  );
};

/* 2. Expandable FAQ list */
export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqItems = [
    {
      q: "Where is Jyoti Garments physical showroom located?",
      a: "Our showroom is located Near Amar Dry Cleaners, Chatapara, Tilak Nagar, Bilaspur, Chhattisgarh 495001, India. You are welcome to visit daily (closes at 9:30 PM)."
    },
    {
      q: "Do you offer tailored stitching support?",
      a: "Yes! For bespoke items (such as wedding Sherwanis or designer blouses), we have skilled in-house master tailors to execute adjustments."
    },
    {
      q: "What is your standard delivery duration?",
      a: "For locations across Bilaspur and Raipur we deliver within 24 hours. Domestic shipments bound outside Chhattisgarh are delivered within 4-5 business days."
    },
    {
      q: "Can I pay Cash on Delivery?",
      a: "Yes! Cash on Delivery is supported for all local orders across Bilaspur."
    },
    {
      q: "Whom should I contact for bulk orders?",
      a: "Please place click to call button or direct write to us at +91 87703 19313. We support wholesaling prices too!"
    }
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 text-neutral-800 text-xs text-left animate-in fade-in duration-300">
      <div className="border-b border-neutral-100 pb-5 mb-8">
        <span className="text-[10px] tracking-widest uppercase font-mono font-bold text-amber-600 block mb-1">Help Desk</span>
        <h1 className="font-sans text-xl sm:text-2xl font-bold uppercase tracking-wide text-neutral-900">Frequently Asked Questions</h1>
      </div>

      <div className="space-y-4">
        {faqItems.map((item, idx) => (
          <div key={idx} className="bg-white rounded-lg border border-neutral-200 overflow-hidden shadow-xs">
            <button
              onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
              className="w-full p-4 text-left font-bold text-neutral-900 flex justify-between items-center bg-neutral-50/50 hover:bg-neutral-50 transition"
            >
              <span>{item.q}</span>
              <ChevronDown size={14} className={`text-neutral-500 transition-transform ${openIndex === idx ? 'rotate-180' : ''}`} />
            </button>
            {openIndex === idx && (
              <div className="p-4 border-t border-neutral-100 text-neutral-600 leading-relaxed font-light">
                {item.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

/* 3. Fashion Blog section */
export const BlogSection: React.FC = () => {
  const posts = [
    {
      title: "Chanderi and Kosa Handloom: Sourced Pride of Chhattisgarh Weavers",
      date: "May 28, 2026",
      desc: "An elaborate breakdown of the fine silk embroidery of Chanderi sarees. Learn the detailed handcrafting methodology behind Chhattisgarh organic weavers, and why Kosa Silk is highly valued globally.",
      img: "https://images.unsplash.com/photo-1610030470298-40b355e717de?w=450"
    },
    {
      title: "Traditional Saree draping guidelines for Festive season",
      date: "April 15, 2026",
      desc: "From standard Nivi style draping styles to traditional Bengali weaves. Our boutique fashion experts compile top styling parameters, choosing matching heavy blouses, and designer clutches for weddings.",
      img: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=450"
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 text-neutral-800 text-xs text-left animate-in fade-in duration-300">
      
      <div className="border-b border-neutral-100 pb-5 mb-8 text-center">
        <span className="text-[10px] tracking-widest uppercase font-mono font-bold text-amber-600 block mb-1">Fashion Journal</span>
        <h1 className="font-sans text-xl sm:text-2xl font-bold uppercase tracking-wide text-neutral-900">Jyoti Garments Blog</h1>
        <p className="text-neutral-500 mt-1 font-light">Our style guidelines, ethnic design blogs and seasonal fabric trends.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs">
        {posts.map((post, index) => (
          <div key={index} className="bg-white rounded-xl overflow-hidden border border-neutral-150 flex flex-col h-full shadow-xs group">
            <div className="aspect-video w-full overflow-hidden bg-neutral-100 relative">
              <img
                src={post.img}
                alt={post.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-102 transition duration-300"
              />
            </div>
            <div className="p-5 flex flex-col flex-1 text-left">
              <span className="text-[10px] text-amber-650 font-bold tracking-wider font-mono uppercase mb-1.5 block">{post.date}</span>
              <h3 className="font-sans text-sm font-bold text-neutral-900 group-hover:text-amber-650 transition leading-snug mb-2.5">
                {post.title}
              </h3>
              <p className="text-neutral-500 font-light leading-relaxed mb-4 flex-1">
                {post.desc}
              </p>
              <span className="text-neutral-900 font-bold group-hover:underline cursor-pointer block mt-auto">Read Full Journal Article →</span>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

/* 4. Terms and conditions */
export const TermsConditions: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8 text-neutral-800 text-xs text-left font-light leading-relaxed space-y-4 animate-in fade-in duration-300">
      <h1 className="font-sans text-lg font-bold text-neutral-900 uppercase tracking-wide border-b border-neutral-100 pb-2 mb-4">Terms & Conditions of Use</h1>
      
      <p>
        These Terms govern the online checkout services and catalog queries relating to <strong>Jyoti Garments</strong> boutique showroom located in Tilak Nagar, Chatapara, Bilaspur, CG 495001. By utilizing this sandboxed platform, you agree to these legal conditions outlined below:
      </p>

      <h3 className="font-bold text-neutral-950 mt-4 block">1. Sourcing Accuracy</h3>
      <p>
        While we strive to ensure stock levels correspond to real-time warehouse inventory, certain handloom materials might display slight color variations. Tax invoicing includes standard CGST (6%) and SGST (6%) fashion retail parameters.
      </p>

      <h3 className="font-bold text-neutral-950 mt-4 block">2. In-Store tailoring customizers</h3>
      <p>
        Alteration requests require manual confirmations during standard showroom opening business hours. Tailoring customizations once modified physically cannot be cancelled.
      </p>

      <h3 className="font-bold text-neutral-950 mt-4 block">3. Jurisdiction of Chhattisgarh State</h3>
      <p>
        Any transaction dispute claims shall fall exclusively under the judicial courts located at Bilaspur High Court, Chhattisgarh State.
      </p>
    </div>
  );
};

/* 5. Privacy Policy */
export const PrivacyPolicy: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8 text-neutral-800 text-xs text-left font-light leading-relaxed space-y-4 animate-in fade-in duration-300">
      <h1 className="font-sans text-lg font-bold text-neutral-900 uppercase tracking-wide border-b border-neutral-100 pb-2 mb-4">Privacy Framework Shield</h1>
      
      <p>
        At <strong>Jyoti Garments Bilaspur</strong>, customer trust is our paramount asset. We are committed to protecting the privacy of your customer profiles and transaction histories logged on our digital platforms.
      </p>

      <h3 className="font-bold text-neutral-950 mt-4 block">1. Personal Profile Sourcing</h3>
      <p>
        We restrict profile logins using Google Authentication. Your email ID, telephone, and delivery zip details are utilized exclusively to sync transit tracking logs and dispatching invoices on standard Firestore.
      </p>

      <h3 className="font-bold text-neutral-950 mt-4 block">2. Sandboxed Payments security</h3>
      <p>
        Our payment gateway integration simulated inside this platform is sandboxed and does not process or debit any real monetary balances. Do not supply highly sensitive actual private credit credentials.
      </p>

      <h3 className="font-bold text-neutral-950 mt-4 block">3. Cookie analytics</h3>
      <p>
        Standard local storage trackers remain initialized solely to hold client-side bookmarks, favorites wishlist lists, and apparel carts caches between browser reloads.
      </p>
    </div>
  );
};

/* 6. Returns & Refunds policy */
export const ReturnRefunds: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8 text-neutral-800 text-xs text-left font-light leading-relaxed space-y-4 animate-in fade-in duration-300 font-sans">
      <h1 className="font-sans text-lg font-bold text-neutral-900 uppercase tracking-wide border-b border-neutral-100 pb-2 mb-4 font-sans">Returns & Exchanges Policy</h1>
      
      <div className="bg-neutral-50 p-4 rounded-lg border border-neutral-200 flex gap-3 text-neutral-500 leading-relaxed mb-6 font-mono text-[11px]">
        <AlertTriangle size={18} className="text-amber-500 shrink-0" />
        <p>
          <strong>7-Day Showroom Inspection Guarantee:</strong> Unworn sarees, kurtis, or shirts retaining their original handloom price tags are eligible for exchange or store credit vouchers.
        </p>
      </div>

      <h3 className="font-bold text-neutral-950 block">1. Saree exchange parameters</h3>
      <p>
        Due to the luxury textile weave nature of pure Chanderi or Banarasi sarees, returns will only be admitted if the fabric remains completely uncut, unworn, and presentation bags align to checkout states.
      </p>

      <h3 className="font-bold text-neutral-900 mt-4 block">2. Refund modes</h3>
      <p>
        For cash orders (COD) processed locally in Bilaspur, refunds are compiled via direct UPI payout or store credit vouchers. For gateway transactions, credit appears within 3-4 working days post-showroom confirmation.
      </p>

      <h3 className="font-bold text-neutral-900 mt-4 block">3. Ineligible Categories</h3>
      <p>
        Alteration tailored clothes, inner cotton briefs, seasonal promotional clearouts, and custom color dyed silks are strictly ineligible for standard return parameters.
      </p>
    </div>
  );
};
