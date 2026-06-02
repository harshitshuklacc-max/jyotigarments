/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  ShoppingBag,
  Heart,
  User,
  Search,
  Menu,
  X,
  LogOut,
  Phone,
  Shield,
  Tag
} from 'lucide-react';

export const Header: React.FC = () => {
  const {
    currentUser,
    cart,
    wishlist,
    currentSection,
    navigateTo,
    logout,
    loginWithGoogle,
    categories
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showUserDropdown, setShowUserDropdown] = useState(false);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigateTo('shop', null, null);
      // We pass query using standard custom storage or filter in shop component
      localStorage.setItem('jg_search_filter', searchQuery.trim());
      setSearchQuery('');
    }
  };

  return (
    <header id="jyoti-header" className="sticky top-0 z-50 bg-zinc-950/95 backdrop-blur-md border-b border-zinc-900/80 shadow-lg">
      {/* Top Banner Alert (Store Phone & Address brief details) */}
      <div className="bg-amber-950/30 text-amber-200 text-[10px] sm:text-xs tracking-wide py-2 px-4 flex flex-wrap justify-between items-center border-b border-amber-900/20 sm:px-6 lg:px-8">
        <div className="flex items-center gap-1.5 font-light">
          <Phone size={11} className="text-amber-400" />
          <span>Call Store: <strong className="font-semibold text-amber-100">+91 87703 19313</strong></span>
          <span className="hidden md:inline ml-3 text-zinc-500">| Near Amar Dry Cleaners, Chatapara, Tilak Nagar, Bilaspur</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden sm:inline text-amber-200/90 font-light">• Open Daily: 10:30 AM - 9:30 PM •</span>
          <button
            onClick={() => navigateTo('admin')}
            className={`flex items-center gap-1 px-2 py-0.5 rounded text-[10px] uppercase tracking-wider font-mono font-medium transition ${
              currentSection === 'admin'
                ? 'bg-amber-500 text-neutral-950 font-bold shadow-sm'
                : 'bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-white'
            }`}
          >
            <Shield size={10} />
            <span>Staff Portal</span>
          </button>
        </div>
      </div>

      {/* Main Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 sm:h-24">
          
          {/* Logo Brand */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => navigateTo('home')}
              className="flex flex-col items-start cursor-pointer group"
            >
              <h1 className="text-2xl sm:text-3xl font-serif tracking-tighter text-amber-100 group-hover:text-amber-200 transition">
                JYOTI <span className="font-light opacity-60 italic">GARMENTS</span>
              </h1>
              <span className="text-[9px] tracking-[0.2em] text-zinc-500 uppercase font-mono leading-none mt-1">
                Bilaspur's Premium Fashion Destination
              </span>
            </button>
          </div>

          {/* Catalog Categories Navigation (Desktop) */}
          <nav className="hidden lg:flex items-center gap-8 text-xs uppercase tracking-widest font-semibold">
            <button
              onClick={() => navigateTo('home')}
              className={`pb-1 transition-all ${
                currentSection === 'home'
                  ? 'text-amber-200 border-b-2 border-amber-500'
                  : 'text-zinc-400 hover:text-zinc-100'
              }`}
            >
              Home
            </button>
            {categories.slice(0, 5).map((cat) => {
              const isActive = currentSection === 'shop' && localStorage.getItem('jg_selected_cat') === cat.slug;
              return (
                <button
                  key={cat.id}
                  onClick={() => navigateTo('shop', cat.slug)}
                  className={`pb-1 transition-all ${
                    isActive
                      ? 'text-amber-200 border-b-2 border-amber-500'
                      : 'text-zinc-400 hover:text-zinc-100'
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}
            <button
              onClick={() => navigateTo('shop', null)}
              className={`pb-1 transition-all ${
                currentSection === 'shop' && !localStorage.getItem('jg_selected_cat')
                  ? 'text-amber-200 border-b-2 border-amber-500'
                  : 'text-zinc-400 hover:text-zinc-100'
              }`}
            >
              Browse All
            </button>
          </nav>

          {/* Search, Wishlist, Cart & Profile Actions */}
          <div className="flex items-center gap-2 sm:gap-4 md:gap-6">
            
            {/* Search Input Bar (Desktop) */}
            <form onSubmit={handleSearchSubmit} className="hidden md:flex relative max-w-xs">
              <input
                type="text"
                placeholder="Search premium fashion..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-48 xl:w-60 bg-zinc-900 border border-zinc-800 rounded-full py-1.5 pl-4 pr-8 text-xs text-zinc-100 placeholder-zinc-500 focus:outline-hidden focus:ring-1 focus:ring-amber-500/50 focus:bg-zinc-950 transition"
              />
              <button type="submit" className="absolute right-2.5 top-2.5 text-zinc-500 hover:text-zinc-300">
                <Search size={14} />
              </button>
            </form>

            {/* Loyalty Coupons Promotion link */}
            <button
              onClick={() => navigateTo('shop', 'mens-wear')} // trigger coupon display in banners
              className="text-zinc-400 hover:text-zinc-100 p-2 rounded-full hover:bg-zinc-900 relative pointer-events-auto transition"
              title="Offers & Coupons"
            >
              <Tag size={19} />
            </button>

            {/* Wishlist Link */}
            <button
              onClick={() => navigateTo('profile')}
              className="text-zinc-400 hover:text-zinc-100 p-2 rounded-full hover:bg-zinc-900 relative transition"
              title="My Wishlist"
            >
              <Heart size={19} />
              {wishlist.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-amber-500 text-neutral-950 text-[10px] h-4 w-4 rounded-full flex items-center justify-center font-bold">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Cart Link */}
            <button
              onClick={() => navigateTo('cart')}
              className="text-zinc-400 hover:text-zinc-100 p-2 rounded-full hover:bg-zinc-900 relative transition"
              title="Shopping Cart"
            >
              <ShoppingBag size={19} />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-amber-500 text-neutral-950 text-[10px] h-4 w-4 rounded-full flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </button>

            {/* User Icon dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowUserDropdown(!showUserDropdown)}
                className="flex items-center gap-1.5 text-zinc-400 hover:text-zinc-100 p-2 rounded-full hover:bg-zinc-900 transition"
              >
                <User size={19} />
                {currentUser && (
                  <span className="hidden md:inline text-xs font-medium text-zinc-300">
                    {currentUser.displayName?.split(' ')[0]}
                  </span>
                )}
              </button>

              {showUserDropdown && (
                <div className="absolute right-0 mt-2 w-48 bg-zinc-900 border border-zinc-800 rounded-lg shadow-xl py-1.5 text-xs z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  {currentUser ? (
                    <>
                      <div className="px-3 py-2 border-b border-zinc-805/50 border-zinc-800">
                        <p className="font-semibold text-zinc-100 truncate">{currentUser.displayName || 'Customer'}</p>
                        <p className="text-[10px] text-zinc-500 truncate">{currentUser.email}</p>
                      </div>
                      <button
                        onClick={() => { navigateTo('profile'); setShowUserDropdown(false); }}
                        className="w-full text-left px-3 py-2 text-zinc-300 hover:bg-zinc-800 hover:text-white"
                      >
                        My Profile & Orders
                      </button>
                      <button
                        onClick={() => { navigateTo('admin'); setShowUserDropdown(false); }}
                        className="w-full text-left px-3 py-2 text-zinc-300 hover:bg-amber-950/40 hover:text-amber-200"
                      >
                        Admin Dashboard
                      </button>
                      <button
                        onClick={() => { logout(); setShowUserDropdown(false); }}
                        className="w-full text-left px-3 py-2 text-red-400 hover:bg-red-950/40 border-t border-zinc-800 flex items-center gap-1.5 transition"
                      >
                        <LogOut size={12} />
                        Logout
                      </button>
                    </>
                  ) : (
                    <div className="p-3 text-center">
                      <p className="text-zinc-400 mb-2 font-light">Access your profile, tracking, & orders</p>
                      <button
                        onClick={() => { loginWithGoogle(); setShowUserDropdown(false); }}
                        className="w-full bg-amber-200 hover:bg-amber-300 text-zinc-950 font-bold py-1.5 rounded shadow-md transition"
                      >
                        Google Login
                      </button>
                      <div className="mt-2 text-[10px] text-zinc-550 text-zinc-500">
                        Staff? Go to <button onClick={() => { navigateTo('admin'); setShowUserDropdown(false); }} className="underline text-amber-200/70 hover:text-amber-200">Portal</button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden text-zinc-400 hover:text-zinc-150 p-1 hover:bg-zinc-900 rounded"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>

          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-zinc-900 border-b border-zinc-800 text-xs px-4 py-4 space-y-2.5 animate-in slide-in-from-top duration-200 text-zinc-300">
          {/* Quick Search */}
          <form onSubmit={handleSearchSubmit} className="relative w-full">
            <input
              type="text"
              placeholder="Search garments..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-lg py-2 pl-3 pr-8 text-zinc-100"
            />
            <button type="submit" className="absolute right-2.5 top-2.5 text-zinc-500">
              <Search size={14} />
            </button>
          </form>

          {/* Links */}
          <div className="flex flex-col space-y-2 pt-2">
            <button
              onClick={() => { navigateTo('home'); setMobileMenuOpen(false); }}
              className="w-full text-left py-1.5 px-2 text-zinc-100 hover:bg-zinc-850 hover:bg-zinc-800 rounded font-medium"
            >
              Home Page
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => { navigateTo('shop', cat.slug); setMobileMenuOpen(false); }}
                className="w-full text-left py-1.5 px-2 text-zinc-400 hover:bg-zinc-850 hover:bg-zinc-800 rounded hover:text-zinc-100"
              >
                {cat.name}
              </button>
            ))}
            <button
              onClick={() => { navigateTo('shop', null); setMobileMenuOpen(false); }}
              className="w-full text-left py-1.5 px-2 text-amber-200 hover:bg-zinc-850 hover:bg-zinc-800 rounded font-medium"
            >
              Browse All Clothing
            </button>
            <div className="border-t border-zinc-800 my-2 pt-2">
              {currentUser ? (
                <div className="flex justify-between items-center px-2 py-1">
                  <div>
                    <span className="font-semibold text-zinc-150">{currentUser.displayName || 'Customer'}</span>
                    <span className="block text-[10px] text-zinc-500">{currentUser.email}</span>
                  </div>
                  <button
                    onClick={() => { logout(); setMobileMenuOpen(false); }}
                    className="text-red-400 font-bold"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => { loginWithGoogle(); setMobileMenuOpen(false); }}
                  className="w-full bg-amber-200 hover:bg-amber-300 text-zinc-950 font-bold py-2 rounded text-center shadow-md"
                >
                  Login with Google
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
