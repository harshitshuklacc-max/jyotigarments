/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Order, Product } from '../types';
import {
  Package,
  Heart,
  Truck,
  MapPin,
  Clock,
  Phone,
  Trash,
  ShoppingBag,
  ExternalLink,
  Sliders
} from 'lucide-react';
import { fetchUserOrders } from '../data/dbHelper';

export const CustomerProfileDashboard: React.FC = () => {
  const {
    currentUser,
    userProfile,
    wishlist,
    products,
    toggleWishlist,
    navigateTo,
    addToCart,
    loginWithGoogle
  } = useApp();

  const [orders, setOrders] = useState<Order[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [activeTab, setActiveTab] = useState<'orders' | 'wishlist'>('orders');

  // Load orders from Firestore using helper
  useEffect(() => {
    if (!currentUser) return;
    setLoadingOrders(true);
    fetchUserOrders(currentUser.uid)
      .then((res) => {
        setOrders(res || []);
      })
      .catch(console.error)
      .finally(() => setLoadingOrders(false));
  }, [currentUser]);

  if (!currentUser) {
    return (
      <div id="profile-dashboard" className="max-w-md mx-auto px-4 py-20 text-center text-xs">
        <div className="bg-white rounded-lg p-8 border border-neutral-205 shadow-md">
          <Package size={40} className="text-amber-500 mx-auto mb-3" />
          <h2 className="font-sans text-lg font-bold text-neutral-900 mb-2">Customer Profile Portal</h2>
          <p className="text-neutral-500 mb-6 font-light">
            Please log in with Google to view your order tracking histories, download tax invoices, and manage your custom wishlist files.
          </p>
          <button
            onClick={loginWithGoogle}
            className="w-full bg-amber-500 hover:bg-amber-600 text-neutral-950 font-bold py-2.5 rounded shadow hover:scale-[1.01] transition"
          >
            Sign in with Google
          </button>
        </div>
      </div>
    );
  }

  // Filter wishlist products
  const wishlistProducts = products.filter((p) => wishlist.includes(p.id));

  // Order status badge styling helper
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <span className="bg-amber-100 text-amber-800 text-[9px] font-bold uppercase py-0.5 px-2 rounded">Pending Approval</span>;
      case 'processing':
        return <span className="bg-sky-100 text-sky-800 text-[9px] font-bold uppercase py-0.5 px-2 rounded">Processing Pack</span>;
      case 'shipped':
        return <span className="bg-indigo-100 text-indigo-800 text-[9px] font-bold uppercase py-0.5 px-2 rounded">Shipped / Transit</span>;
      case 'delivered':
        return <span className="bg-green-100 text-green-800 text-[9px] font-bold uppercase py-0.5 px-2 rounded">Delivered</span>;
      case 'cancelled':
        return <span className="bg-red-100 text-red-800 text-[9px] font-bold uppercase py-0.5 px-2 rounded">Cancelled</span>;
      default:
        return <span className="bg-neutral-100 text-neutral-700 text-[9px] font-bold uppercase py-0.5 px-2 rounded">{status}</span>;
    }
  };

  return (
    <div id="profile-dashboard" className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
      
      {/* Top Welcome Title Grid */}
      <div className="bg-neutral-900 text-white rounded-lg p-6 mb-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-center md:text-left">
          <span className="text-[10px] uppercase font-bold tracking-widest text-amber-400 font-mono">Verified Customer Profile</span>
          <h2 className="font-sans text-xl font-bold font-sans mt-0.5">{currentUser.displayName || 'Customer Guest'}</h2>
          <p className="text-[11px] text-neutral-400 font-light mt-1">{currentUser.email}</p>
        </div>
        
        {/* Logistics overview stat box */}
        <div className="flex gap-4">
          <div className="bg-neutral-800 p-3.5 rounded text-center border border-neutral-700/50">
            <span className="text-[9px] text-neutral-400 uppercase tracking-widest block font-mono">My Wishlist</span>
            <span className="font-bold text-amber-400 text-lg md:text-xl leading-none">{wishlist.length} items</span>
          </div>
          <div className="bg-neutral-800 p-3.5 rounded text-center border border-neutral-700/50">
            <span className="text-[9px] text-neutral-400 uppercase tracking-widest block font-mono">Cloud Orders</span>
            <span className="font-bold text-amber-400 text-lg md:text-xl leading-none">{orders.length} transactions</span>
          </div>
        </div>
      </div>

      {/* Selector Tabs Row */}
      <div className="flex border-b border-neutral-200 gap-6 mb-6">
        <button
          onClick={() => setActiveTab('orders')}
          className={`pb-2.5 text-sm font-semibold transition border-b-2 ${
            activeTab === 'orders' ? 'border-amber-500 text-neutral-950' : 'border-transparent text-neutral-500 hover:text-neutral-950'
          }`}
        >
          <span className="flex items-center gap-1.5">
            <Package size={15} />
            My Historic Orders ({orders.length})
          </span>
        </button>

        <button
          onClick={() => setActiveTab('wishlist')}
          className={`pb-2.5 text-sm font-semibold transition border-b-2 ${
            activeTab === 'wishlist' ? 'border-amber-500 text-neutral-950' : 'border-transparent text-neutral-500 hover:text-neutral-950'
          }`}
        >
          <span className="flex items-center gap-1.5">
            <Heart size={15} />
            My Custom Wishlist ({wishlist.length})
          </span>
        </button>
      </div>

      {/* Dynamic Tab Body renders */}
      {activeTab === 'orders' && (
        <div className="space-y-6">
          {loadingOrders ? (
            <div className="py-12 text-center text-neutral-400 text-xs font-light">
              <span className="animate-spin inline-block h-4 w-4 border-2 border-amber-500 border-t-transparent rounded-full mr-2"></span>
              Synchronizing orders data to Firestore...
            </div>
          ) : orders.length === 0 ? (
            <div className="bg-neutral-50 rounded-lg p-12 text-center border border-neutral-100 max-w-lg mx-auto">
              <ShoppingBag size={32} className="text-neutral-300 mx-auto mb-2" />
              <p className="font-light text-neutral-500">You haven't placed any apparel orders under this account yet.</p>
              <button
                onClick={() => navigateTo('shop', null)}
                className="mt-4 bg-amber-500 hover:bg-amber-600 text-neutral-950 font-bold py-2 px-6 rounded text-xs shadow"
              >
                Start Browsing Apparel
              </button>
            </div>
          ) : (
            <div className="space-y-5 text-left text-xs">
              {orders.map((ord) => (
                <div key={ord.id} className="bg-white rounded-lg border border-neutral-150 p-4 sm:p-5 shadow-xs">
                  
                  {/* Summary Bar */}
                  <div className="flex flex-wrap justify-between items-center border-b border-neutral-100 pb-3 gap-2">
                    <div className="font-mono">
                      <span className="text-neutral-500">Order ID: </span>
                      <strong className="text-neutral-800">#{ord.id}</strong>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-neutral-400 font-light">
                        {new Date(ord.createdAt).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </span>
                      {getStatusBadge(ord.orderStatus)}
                    </div>
                  </div>

                  {/* Order Contents detail */}
                  <div className="py-4 grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
                    
                    {/* Items thumbnails (cols 6) */}
                    <div className="md:col-span-6 space-y-2">
                      <span className="text-[10px] text-neutral-400 uppercase tracking-widest block">Purchased Textiles:</span>
                      {ord.items.map((item, index) => (
                        <div key={index} className="flex gap-2.5 items-center">
                          <div className="aspect-3/4 h-8 bg-neutral-100 rounded overflow-hidden border border-neutral-155 shrink-0">
                            <img src={item.imageUrl} alt="" referrerPolicy="no-referrer" className="w-full h-full object-cover object-top" />
                          </div>
                          <div>
                            <span className="font-semibold text-neutral-800 line-clamp-1">{item.name}</span>
                            <span className="text-[9px] text-neutral-400 font-mono">
                              Qty: {item.quantity} x ₹{item.price} • Variant: {item.selectedSize} / {item.selectedColor}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Shipping Address details (cols 4) */}
                    <div className="md:col-span-4 text-left border-t md:border-t-0 md:border-l border-neutral-100 pt-3 md:pt-0 md:pl-5 space-y-1">
                      <span className="text-[10px] text-neutral-400 uppercase tracking-widest block">Recipient Details:</span>
                      <p className="font-semibold text-neutral-800">{ord.customerName}</p>
                      <p className="font-light text-neutral-500 leading-tight">{ord.shippingAddress}</p>
                      <p className="font-light text-neutral-500 font-mono text-[10px]">{ord.city}, {ord.state} - {ord.zipCode}</p>
                      <span className="text-[10px] text-neutral-400 block font-mono">Mobile: {ord.customerPhone}</span>
                    </div>

                    {/* Checkout Billing Totals (cols 2) */}
                    <div className="md:col-span-2 text-right border-t md:border-t-0 md:border-l border-neutral-100 pt-3 md:pt-0 md:pl-5">
                      <span className="text-[10px] text-neutral-400 uppercase tracking-widest block">Order total:</span>
                      <span className="text-base font-black text-neutral-950 font-mono block mt-1">₹{ord.totalAmount.toLocaleString('en-IN')}</span>
                      <span className="block text-[8px] text-neutral-400 font-light font-mono mt-1">
                        (Incl. ₹{ord.gstAmount} GST)
                      </span>
                    </div>

                  </div>

                  {/* Tracking Log status information */}
                  <div className="bg-neutral-50 p-2.5 rounded border border-neutral-150 flex flex-wrap justify-between items-center text-[10px] gap-2">
                    <div className="flex items-center gap-1">
                      <Truck size={12} className="text-amber-500 animate-pulse" />
                      <span>Tracking ID: <strong className="font-mono">{ord.trackingNumber}</strong></span>
                    </div>
                    <div className="flex gap-4">
                      <span>Gateway Mode: <strong className="uppercase font-mono">{ord.paymentMethod === 'cod' ? 'COD' : 'Paid Online'}</strong></span>
                      <span>Delivery Hub: <strong className="text-neutral-700">{ord.city} (Chhattisgarh)</strong></span>
                    </div>
                  </div>

                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'wishlist' && (
        <div>
          {wishlistProducts.length === 0 ? (
            <div className="bg-neutral-50 rounded-lg p-12 text-center border border-neutral-100 max-w-lg mx-auto text-xs">
              <Heart size={32} className="text-neutral-300 mx-auto mb-2" />
              <p className="font-light text-neutral-500">Your visual favorites library is blank.</p>
              <button
                onClick={() => navigateTo('shop', null)}
                className="mt-4 bg-amber-500 hover:bg-amber-600 text-neutral-950 font-bold py-2 px-6 rounded shadow"
              >
                Browse Fabrics & Apparel
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 text-xs text-left">
              {wishlistProducts.map((p) => (
                <div key={p.id} className="group bg-white rounded-lg border border-neutral-100 relative overflow-hidden shadow-xs hover:shadow-md flex flex-col h-full">
                  
                  {/* Thumb Preview */}
                  <div
                    onClick={() => navigateTo('product', null, p.id)}
                    className="aspect-3/4 bg-neutral-105 overflow-hidden cursor-pointer relative"
                  >
                    <img src={p.images?.[0]} alt="" referrerPolicy="no-referrer" className="w-full h-full object-cover object-top group-hover:scale-105 transition duration-500" />
                    
                    {/* Delete bookmark overlay */}
                    <button
                      onClick={() => toggleWishlist(p.id)}
                      className="absolute top-2 right-2 bg-white/90 p-1.5 rounded-full hover:bg-red-50 hover:text-red-600 transition"
                      title="Remove Bookmark"
                    >
                      <Trash size={12} />
                    </button>
                  </div>

                  {/* Info block */}
                  <div className="p-3 flex flex-col flex-1">
                    <span className="text-[10px] text-neutral-400 font-light block mb-0.5">{p.brand}</span>
                    <h4
                      onClick={() => navigateTo('product', null, p.id)}
                      className="font-sans text-xs font-semibold text-neutral-800 hover:text-amber-600 cursor-pointer mb-2.5 truncate"
                    >
                      {p.name}
                    </h4>
                    
                    {/* Cart add btn and pricing */}
                    <div className="flex items-center justify-between gap-1.5 mt-auto">
                      <span className="font-bold text-neutral-900 font-mono text-[13px]">₹{p.salePrice}</span>
                      <button
                        onClick={() => {
                          addToCart(p, p.sizes?.[0] || 'Free Size', p.colors?.[0] || 'Default', 1);
                        }}
                        className="bg-neutral-950 text-white font-bold py-1 px-2.5 rounded text-[10px] hover:bg-amber-500 hover:text-neutral-950 transition"
                      >
                        Add to Cart
                      </button>
                    </div>

                  </div>

                </div>
              ))}
            </div>
          )}
        </div>
      )}

    </div>
  );
};
