/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  collection,
  doc,
  setDoc,
  getDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  writeBatch,
  limit,
  onSnapshot
} from 'firebase/firestore';
import { db, OperationType, handleFirestoreError } from '../firebase';
import { Product, Category, Banner, Coupon, Order, InventoryLog, Review, UserProfile } from '../types';
import { INITIAL_PRODUCTS, INITIAL_CATEGORIES, INITIAL_BANNERS, INITIAL_COUPONS } from './mockProducts';

// --- DATABASE PRE-SEEDING ---
export async function seedDatabaseIfNeeded(): Promise<boolean> {
  const pCol = 'products';
  try {
    // Check if products already exist
    const snap = await getDocs(query(collection(db, pCol), limit(1)));
    if (!snap.empty) {
      console.log('Database already has content. Skipping initial seed.');
      return false;
    }

    console.log('Database is empty. Initiating rich catalog seeding...');
    const batch = writeBatch(db);

    // Seeding Categories
    const catCol = 'categories';
    for (const cat of INITIAL_CATEGORIES) {
      const ref = doc(db, catCol, cat.id);
      batch.set(ref, cat);
    }

    // Seeding Banners
    const banCol = 'banners';
    for (const ban of INITIAL_BANNERS) {
      const ref = doc(db, banCol, ban.id);
      batch.set(ref, ban);
    }

    // Seeding Coupons
    const coupCol = 'coupons';
    for (const coup of INITIAL_COUPONS) {
      const ref = doc(db, coupCol, coup.id);
      batch.set(ref, {
        ...coup,
        expiresAt: typeof coup.expiresAt === 'number' ? coup.expiresAt : Date.now() + 30 * 24 * 60 * 60 * 1000
      });
    }

    // Seeding Products
    for (const prod of INITIAL_PRODUCTS) {
      const ref = doc(db, pCol, prod.id);
      batch.set(ref, {
        ...prod,
        createdAt: prod.createdAt || Date.now()
      });
    }

    // Seeding default Admin Password credentials document
    // Highly secure for demo simulation, in actual production, we verify via server hashing
    const adminAuthCol = 'admin_auth';
    const authCreditRef = doc(db, adminAuthCol, 'credentials');
    batch.set(authCreditRef, {
      username: 'jyotigarmentsbsp',
      password: 'jyotigarmentbsp@123', // Initial demo password
      updatedAt: Date.now()
    });

    await batch.commit();
    console.log('Database seeded with categories, products, banners, coupons, and default admin configs successfully.');
    return true;
  } catch (err) {
    console.error('Error during automatic seed:', err);
    // Silent fail so we do not block standard load
    return false;
  }
}

// --- PRODUCTS HELPERS ---
const PROD_PATH = 'products';

export async function fetchProducts(): Promise<Product[]> {
  try {
    const q = query(collection(db, PROD_PATH), orderBy('createdAt', 'desc'));
    const snap = await getDocs(q);
    return snap.docs.map(d => ({ id: d.id, ...d.data() }) as Product);
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, PROD_PATH);
  }
}

export async function fetchProductById(id: string): Promise<Product | null> {
  const path = `${PROD_PATH}/${id}`;
  try {
    const snap = await getDoc(doc(db, PROD_PATH, id));
    if (!snap.exists()) return null;
    return { id: snap.id, ...snap.data() } as Product;
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, path);
  }
}

export async function saveProduct(prod: Partial<Product> & { id: string }): Promise<void> {
  const path = `${PROD_PATH}/${prod.id}`;
  try {
    const ref = doc(db, PROD_PATH, prod.id);
    const existingSnap = await getDoc(ref);
    const writeData = {
      ...prod,
      updatedAt: Date.now(),
      createdAt: existingSnap.exists() ? (existingSnap.data().createdAt || Date.now()) : Date.now()
    };
    await setDoc(ref, writeData, { merge: true });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function removeProduct(id: string): Promise<void> {
  const path = `${PROD_PATH}/${id}`;
  try {
    await deleteDoc(doc(db, PROD_PATH, id));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

// --- CATEGORIES HELPERS ---
const CAT_PATH = 'categories';

export async function fetchCategories(): Promise<Category[]> {
  try {
    const snap = await getDocs(query(collection(db, CAT_PATH), orderBy('displayOrder', 'asc')));
    return snap.docs.map(d => ({ id: d.id, ...d.data() }) as Category);
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, CAT_PATH);
  }
}

export async function saveCategory(cat: Category): Promise<void> {
  const path = `${CAT_PATH}/${cat.id}`;
  try {
    await setDoc(doc(db, CAT_PATH, cat.id), cat, { merge: true });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

// --- ORDERS HELPERS ---
const ORDER_PATH = 'orders';

export async function fetchAllOrders(): Promise<Order[]> {
  try {
    const snap = await getDocs(query(collection(db, ORDER_PATH), orderBy('createdAt', 'desc')));
    return snap.docs.map(d => ({ id: d.id, ...d.data() }) as Order);
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, ORDER_PATH);
  }
}

export async function fetchUserOrders(userId: string): Promise<Order[]> {
  try {
    const q = query(collection(db, ORDER_PATH), where('userId', '==', userId), orderBy('createdAt', 'desc'));
    const snap = await getDocs(q);
    return snap.docs.map(d => ({ id: d.id, ...d.data() }) as Order);
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, ORDER_PATH);
  }
}

export async function createNewOrder(order: Order): Promise<void> {
  const path = `${ORDER_PATH}/${order.id}`;
  try {
    // 1. Write Order document
    await setDoc(doc(db, ORDER_PATH, order.id), order);

    // 2. Transact stock updates and create inventory logs
    const batch = writeBatch(db);
    for (const item of order.items) {
      const prodRef = doc(db, PROD_PATH, item.productId);
      const prodSnap = await getDoc(prodRef);
      if (prodSnap.exists()) {
        const d = prodSnap.data() as Product;
        const oldQty = d.stockQuantity || 0;
        const newQty = Math.max(0, oldQty - item.quantity);
        
        // Update product stock
        batch.update(prodRef, { 
          stockQuantity: newQty,
          status: newQty <= 5 ? 'low_stock' : d.status
        });

        // Record Inventory History Log
        const logId = `log-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
        const logRef = doc(db, 'inventory_logs', logId);
        const log: InventoryLog = {
          id: logId,
          productId: item.productId,
          productName: item.name,
          quantityChange: -item.quantity,
          type: 'order_deduction',
          previousQty: oldQty,
          newQty: newQty,
          reason: `Decremented by Order #${order.id}`,
          createdAt: Date.now()
        };
        batch.set(logRef, log);
      }
    }
    await batch.commit();
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function updateOrderDetails(orderId: string, updates: Partial<Order>): Promise<void> {
  const path = `${ORDER_PATH}/${orderId}`;
  try {
    await updateDoc(doc(db, ORDER_PATH, orderId), {
      ...updates,
      updatedAt: Date.now()
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

// --- INVENTORY HISTORY ---
const LOG_PATH = 'inventory_logs';

export async function fetchInventoryLogs(): Promise<InventoryLog[]> {
  try {
    const snap = await getDocs(query(collection(db, LOG_PATH), orderBy('createdAt', 'desc')));
    return snap.docs.map(d => ({ id: d.id, ...d.data() }) as InventoryLog);
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, LOG_PATH);
  }
}

export async function addInventoryAdjustment(productId: string, quantityChange: number, reason: string): Promise<void> {
  const logId = `log-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
  const path = `${LOG_PATH}/${logId}`;
  try {
    const prodRef = doc(db, PROD_PATH, productId);
    const prodSnap = await getDoc(prodRef);
    if (!prodSnap.exists()) throw new Error(`Product not found: ${productId}`);

    const d = prodSnap.data() as Product;
    const oldQty = d.stockQuantity || 0;
    const newQty = Math.max(0, oldQty + quantityChange);

    const batch = writeBatch(db);
    batch.update(prodRef, {
      stockQuantity: newQty,
      status: newQty <= 5 ? 'low_stock' : (d.status === 'low_stock' && newQty > 5 ? 'active' : d.status)
    });

    const log: InventoryLog = {
      id: logId,
      productId,
      productName: d.name,
      quantityChange,
      type: quantityChange >= 0 ? 'admin_restock' : 'damage',
      previousQty: oldQty,
      newQty,
      reason,
      createdAt: Date.now()
    };
    batch.set(doc(db, LOG_PATH, logId), log);

    await batch.commit();
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

// --- REVIEWS ---
const REVIEW_PATH = 'reviews';

export async function fetchApprovedReviewsForProduct(productId: string): Promise<Review[]> {
  try {
    const q = query(
      collection(db, REVIEW_PATH),
      where('productId', '==', productId),
      where('status', '==', 'approved'),
      orderBy('createdAt', 'desc')
    );
    const snap = await getDocs(q);
    return snap.docs.map(d => ({ id: d.id, ...d.data() }) as Review);
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, REVIEW_PATH);
  }
}

export async function fetchAllReviews(): Promise<Review[]> {
  try {
    const q = query(collection(db, REVIEW_PATH), orderBy('createdAt', 'desc'));
    const snap = await getDocs(q);
    return snap.docs.map(d => ({ id: d.id, ...d.data() }) as Review);
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, REVIEW_PATH);
  }
}

export async function addReviewToProduct(review: Review): Promise<void> {
  const path = `${REVIEW_PATH}/${review.id}`;
  try {
    await setDoc(doc(db, REVIEW_PATH, review.id), review);
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function updateReviewStatus(reviewId: string, status: 'approved' | 'spam' | 'pending'): Promise<void> {
  const path = `${REVIEW_PATH}/${reviewId}`;
  try {
    await updateDoc(doc(db, REVIEW_PATH, reviewId), { status });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

// --- USER PROFILES ---
const USER_PATH = 'users';

export async function fetchUserProfile(userId: string): Promise<UserProfile | null> {
  const path = `${USER_PATH}/${userId}`;
  try {
    const snap = await getDoc(doc(db, USER_PATH, userId));
    if (!snap.exists()) return null;
    return { id: snap.id, ...snap.data() } as UserProfile;
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, path);
  }
}

export async function saveUserProfile(userId: string, profile: Partial<UserProfile>): Promise<void> {
  const path = `${USER_PATH}/${userId}`;
  try {
    await setDoc(doc(db, USER_PATH, userId), profile, { merge: true });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

// --- BANNERS HELPERS ---
const BANNER_PATH = 'banners';

export async function fetchBanners(): Promise<Banner[]> {
  try {
    const q = query(collection(db, BANNER_PATH), orderBy('displayOrder', 'asc'));
    const snap = await getDocs(q);
    return snap.docs.map(d => ({ id: d.id, ...d.data() }) as Banner);
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, BANNER_PATH);
  }
}

export async function saveBanner(banner: Banner): Promise<void> {
  const path = `${BANNER_PATH}/${banner.id}`;
  try {
    await setDoc(doc(db, BANNER_PATH, banner.id), banner, { merge: true });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

// --- COUPON HELPERS ---
const COUPON_PATH = 'coupons';

export async function fetchCoupons(): Promise<Coupon[]> {
  try {
    const snap = await getDocs(collection(db, COUPON_PATH));
    return snap.docs.map(d => ({ id: d.id, ...d.data() }) as Coupon);
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, COUPON_PATH);
  }
}

export async function saveCoupon(coupon: Coupon): Promise<void> {
  const path = `${COUPON_PATH}/${coupon.id}`;
  try {
    await setDoc(doc(db, COUPON_PATH, coupon.id), coupon, { merge: true });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}
