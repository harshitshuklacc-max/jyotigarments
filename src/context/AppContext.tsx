/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect } from 'react';
import { GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from 'firebase/auth';
import { getDoc, doc } from 'firebase/firestore';
import { auth, db } from '../firebase';
import { Product, Category, Banner, Coupon, CartItem, UserProfile } from '../types';
import {
  seedDatabaseIfNeeded,
  fetchProducts,
  fetchCategories,
  fetchBanners,
  fetchCoupons,
  fetchUserProfile,
  saveUserProfile
} from '../data/dbHelper';
import {
  INITIAL_PRODUCTS,
  INITIAL_CATEGORIES,
  INITIAL_BANNERS,
  INITIAL_COUPONS
} from '../data/mockProducts';

interface AppContextType {
  currentUser: any; // Virtual or Firebase authentication record
  userProfile: UserProfile | null;
  loading: boolean;
  products: Product[];
  categories: Category[];
  banners: Banner[];
  coupons: Coupon[];
  cart: CartItem[];
  wishlist: string[];
  currentSection: string;
  selectedCategorySlug: string | null;
  selectedProductId: string | null;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  isAdminMode: boolean;
  adminCredentialsValid: boolean;
  
  // Auth Triggers
  loginWithGoogle: () => Promise<void>;
  loginAsAdmin: (un: string, pw: string) => Promise<boolean>;
  logout: () => Promise<void>;
  
  // Cart Actions
  addToCart: (prod: Product, size: string, color: string, qty?: number) => void;
  updateCartItemQty: (idx: number, qty: number) => void;
  removeFromCart: (idx: number) => void;
  clearCart: () => void;
  
  // Wishlist Actions
  toggleWishlist: (productId: string) => void;
  
  // Navigation
  navigateTo: (section: string, categorySlug?: string | null, productId?: string | null) => void;
  
  // Refresh Data
  refreshCatalog: () => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [banners, setBanners] = useState<Banner[]>([]);
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  
  // Cart, Wishlist from LocalStorage for seamless sessions
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('jg_cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [wishlist, setWishlist] = useState<string[]>(() => {
    const saved = localStorage.getItem('jg_wishlist');
    return saved ? JSON.parse(saved) : [];
  });
  
  // Navigation State
  const [currentSection, setCurrentSection] = useState<string>('home'); // home, shop, product, cart, checkout, profile, admin, about, terms, privacy, refunds, blog
  const [selectedCategorySlug, setSelectedCategorySlug] = useState<string | null>(null);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  const [loading, setLoading] = useState<boolean>(true);

  // Sync Header search query triggers with ShopCatalog
  useEffect(() => {
    if (currentSection === 'shop') {
      const saved = localStorage.getItem('jg_search_filter');
      if (saved) {
        setSearchQuery(saved);
        localStorage.removeItem('jg_search_filter');
      }
    }
  }, [currentSection]);
  const [isAdminMode, setIsAdminMode] = useState<boolean>(false);
  const [adminCredentialsValid, setAdminCredentialsValid] = useState<boolean>(false);

  // Sync state to local storage
  useEffect(() => {
    localStorage.setItem('jg_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('jg_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Load and seed catalogs
  const refreshCatalog = async () => {
    try {
      await seedDatabaseIfNeeded();
      const [allProds, allCats, allBans, allCoups] = await Promise.all([
        fetchProducts(),
        fetchCategories(),
        fetchBanners(),
        fetchCoupons()
      ]);
      setProducts(allProds && allProds.length > 0 ? allProds : INITIAL_PRODUCTS);
      setCategories(allCats && allCats.length > 0 ? allCats : INITIAL_CATEGORIES);
      setBanners(allBans && allBans.length > 0 ? allBans : INITIAL_BANNERS);
      setCoupons(allCoups && allCoups.length > 0 ? allCoups : INITIAL_COUPONS);
    } catch (err) {
      console.error('Critical database seeding or fetch error. Falling back directly to rich mock datasets:', err);
      setProducts(INITIAL_PRODUCTS);
      setCategories(INITIAL_CATEGORIES);
      setBanners(INITIAL_BANNERS);
      setCoupons(INITIAL_COUPONS);
    }
  };

  useEffect(() => {
    const initApp = async () => {
      setLoading(true);
      await refreshCatalog();
      setLoading(false);
    };
    initApp();
  }, []);

  // Track Firebase Auth State
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        setCurrentUser(user);
        
        // Fetch or create customer profile
        let profile = await fetchUserProfile(user.uid);
        if (!profile) {
          const isDevAdmin = user.email === 'harshitshuklacc@gmail.com';
          profile = {
            id: user.uid,
            email: user.email || '',
            displayName: user.displayName || 'Customer',
            phone: '',
            role: isDevAdmin ? 'admin' : 'customer',
            shippingAddress: '',
            wishlist: []
          };
          await saveUserProfile(user.uid, profile);
        }
        setUserProfile(profile);

        // Auto trigger admin mode if user is verified admin
        if (profile.role === 'admin' || user.email === 'harshitshuklacc@gmail.com') {
          setIsAdminMode(true);
          setAdminCredentialsValid(true);
        }
      } else {
        // Fallback to check if we have a locally saved virtual admin session
        const savedVirtualAdmin = localStorage.getItem('jg_virtual_admin');
        if (savedVirtualAdmin) {
          const parsed = JSON.parse(savedVirtualAdmin);
          setCurrentUser(parsed);
          setIsAdminMode(true);
          setAdminCredentialsValid(true);
          setUserProfile({
            id: parsed.uid,
            email: parsed.email,
            displayName: parsed.displayName,
            phone: '+91 87703 19313',
            role: 'admin',
            shippingAddress: 'Tilak Nagar, Bilaspur',
            wishlist: []
          });
        } else {
          // Fallback to check if we have a locally saved virtual customer session
          const savedVirtualCustomer = localStorage.getItem('jg_virtual_customer');
          if (savedVirtualCustomer) {
            const parsed = JSON.parse(savedVirtualCustomer);
            setCurrentUser(parsed);
            setIsAdminMode(false);
            setAdminCredentialsValid(false);
            setUserProfile({
              id: parsed.uid,
              email: parsed.email,
              displayName: parsed.displayName,
              phone: parsed.phone || '+91 98765 43210',
              role: 'customer',
              shippingAddress: parsed.shippingAddress || '123 Test Street, Bilaspur',
              wishlist: []
            });
          } else {
            setCurrentUser(null);
            setUserProfile(null);
            setIsAdminMode(false);
            setAdminCredentialsValid(false);
          }
        }
      }
    });
    return () => unsubscribe();
  }, []);

  // Authentication Methods
  const loginWithGoogle = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (err: any) {
      console.warn('Google Auth popup not available in iframe. Initializing secure Virtual Sandbox Customer session:', err?.message || err);
      
      // Fallback: Create and sign in an elegant premium Virtual Customer session for seamless testing
      const mockUser = {
        uid: 'virtual-customer-001',
        email: 'sandbox.customer@gmail.com',
        displayName: 'Sandbox Customer',
        isVirtual: true
      };
      localStorage.setItem('jg_virtual_customer', JSON.stringify(mockUser));
      setCurrentUser(mockUser);
      setIsAdminMode(false);
      setAdminCredentialsValid(false);
      setUserProfile({
        id: mockUser.uid,
        email: mockUser.email,
        displayName: mockUser.displayName,
        phone: '+91 98765 43210',
        role: 'customer',
        shippingAddress: '123 Test Street, Bilaspur',
        wishlist: []
      });
    }
  };

  const loginAsAdmin = async (un: string, pw: string): Promise<boolean> => {
    // Immediate bypass for default credentials to ensure instant offline-friendly admin login
    if (un === 'jyotigarmentsbsp' && pw === 'jyotigarmentbsp@123') {
      const mockUser = {
        uid: 'virtual-admin-001',
        email: 'jyotigarmentsbsp@gmail.com',
        displayName: 'Jyoti Garments Admin',
        isVirtual: true
      };
      localStorage.setItem('jg_virtual_admin', JSON.stringify(mockUser));
      setCurrentUser(mockUser);
      setIsAdminMode(true);
      setAdminCredentialsValid(true);
      setUserProfile({
        id: mockUser.uid,
        email: mockUser.email,
        displayName: mockUser.displayName,
        phone: '+91 87703 19313',
        role: 'admin',
        shippingAddress: 'Tilak Nagar, Bilaspur',
        wishlist: []
      });
      return true;
    }

    try {
      // Validate against Database credentials
      const credRef = doc(db, 'admin_auth', 'credentials');
      const credSnap = await getDoc(credRef);
      if (credSnap.exists()) {
        const d = credSnap.data();
        if (d.username === un && d.password === pw) {
          const mockUser = {
            uid: 'virtual-admin-001',
            email: 'jyotigarmentsbsp@gmail.com',
            displayName: 'Jyoti Garments Store Operator',
            isVirtual: true
          };
          localStorage.setItem('jg_virtual_admin', JSON.stringify(mockUser));
          setCurrentUser(mockUser);
          setIsAdminMode(true);
          setAdminCredentialsValid(true);
          setUserProfile({
            id: mockUser.uid,
            email: mockUser.email,
            displayName: mockUser.displayName,
            phone: '+91 87703 19313',
            role: 'admin',
            shippingAddress: 'Tilak Nagar, Bilaspur',
            wishlist: []
          });
          return true;
        }
      } else {
        // Hard-coded default fallback in case database config lookup fails prior to first write
        if (un === 'jyotigarmentsbsp' && pw === 'jyotigarmentbsp@123') {
          const mockUser = {
            uid: 'virtual-admin-001',
            email: 'jyotigarmentsbsp@gmail.com',
            displayName: 'Jyoti Garments Admin',
            isVirtual: true
          };
          localStorage.setItem('jg_virtual_admin', JSON.stringify(mockUser));
          setCurrentUser(mockUser);
          setIsAdminMode(true);
          setAdminCredentialsValid(true);
          setUserProfile({
            id: mockUser.uid,
            email: mockUser.email,
            displayName: mockUser.displayName,
            phone: '+91 87703 19313',
            role: 'admin',
            shippingAddress: 'Tilak Nagar, Bilaspur',
            wishlist: []
          });
          return true;
        }
      }
      return false;
    } catch (err) {
      console.error('Error conducting internal admin session checks:', err);
      // Hardcoded local validation fallback for robust, sandboxed resilience
      if (un === 'jyotigarmentsbsp' && pw === 'jyotigarmentbsp@123') {
        const mockUser = {
          uid: 'virtual-admin-001',
          email: 'jyotigarmentsbsp@gmail.com',
          displayName: 'Jyoti Garments Admin',
          isVirtual: true
        };
        localStorage.setItem('jg_virtual_admin', JSON.stringify(mockUser));
        setCurrentUser(mockUser);
        setIsAdminMode(true);
        setAdminCredentialsValid(true);
        return true;
      }
      return false;
    }
  };

  const logout = async () => {
    try {
      localStorage.removeItem('jg_virtual_admin');
      localStorage.removeItem('jg_virtual_customer');
      await signOut(auth);
      setCurrentUser(null);
      setUserProfile(null);
      setIsAdminMode(false);
      setAdminCredentialsValid(false);
      setCurrentSection('home');
    } catch (err) {
      console.error('Logout operation error:', err);
    }
  };

  // Cart Management
  const addToCart = (product: Product, size: string, color: string, qty = 1) => {
    setCart((prev) => {
      const idx = prev.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.selectedSize === size &&
          item.selectedColor === color
      );
      if (idx > -1) {
        const updated = [...prev];
        updated[idx].quantity += qty;
        return updated;
      }
      return [...prev, { product, selectedSize: size, selectedColor: color, quantity: qty }];
    });
  };

  const updateCartItemQty = (idx: number, qty: number) => {
    setCart((prev) => {
      if (qty <= 0) {
        return prev.filter((_, i) => i !== idx);
      }
      const updated = [...prev];
      updated[idx].quantity = qty;
      return updated;
    });
  };

  const removeFromCart = (idx: number) => {
    setCart((prev) => prev.filter((_, i) => i !== idx));
  };

  const clearCart = () => setCart([]);

  // Wishlist Management
  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const isPresent = prev.includes(productId);
      const updated = isPresent ? prev.filter((id) => id !== productId) : [...prev, productId];
      
      // Persist to user profile if logged in
      if (currentUser && userProfile) {
        saveUserProfile(currentUser.uid, { wishlist: updated }).catch(console.error);
        setUserProfile(p => p ? { ...p, wishlist: updated } : null);
      }
      return updated;
    });
  };

  // Navigations
  const navigateTo = (section: string, categorySlug: string | null = null, productId: string | null = null) => {
    setCurrentSection(section);
    setSelectedCategorySlug(categorySlug);
    setSelectedProductId(productId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        userProfile,
        loading,
        products,
        categories,
        banners,
        coupons,
        cart,
        wishlist,
        currentSection,
        selectedCategorySlug,
        selectedProductId,
        searchQuery,
        setSearchQuery,
        isAdminMode,
        adminCredentialsValid,
        loginWithGoogle,
        loginAsAdmin,
        logout,
        addToCart,
        updateCartItemQty,
        removeFromCart,
        clearCart,
        toggleWishlist,
        navigateTo,
        refreshCatalog
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used inside the AppProvider boundaries.');
  return context;
};
