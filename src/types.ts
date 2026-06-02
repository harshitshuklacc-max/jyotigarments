/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ProductVariant {
  size: string;
  color: string;
  stock: number;
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  barcode: string;
  category: string;
  brand: string;
  description: string;
  images: string[];
  price: number;
  salePrice: number;
  stockQuantity: number;
  sizes: string[];
  colors: string[];
  tags: string[];
  status: 'active' | 'draft' | 'low_stock';
  displayOrder?: number;
  createdAt: number; // UTC timestamp
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  displayOrder: number;
}

export interface CartItem {
  product: Product;
  selectedSize: string;
  selectedColor: string;
  quantity: number;
}

export interface OrderItem {
  productId: string;
  name: string;
  sku: string;
  price: number;
  quantity: number;
  selectedSize: string;
  selectedColor: string;
  imageUrl: string;
}

export interface Order {
  id: string;
  userId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  items: OrderItem[];
  totalAmount: number;
  gstAmount: number;
  paymentMethod: 'cod' | 'online';
  paymentStatus: 'pending' | 'completed' | 'failed' | 'refunded';
  orderStatus: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  shippingAddress: string;
  city: string;
  state: string;
  zipCode: string;
  trackingNumber: string;
  couponCode?: string;
  discountApplied: number;
  createdAt: number;
  updatedAt: number;
}

export interface InventoryLog {
  id: string;
  productId: string;
  productName: string;
  quantityChange: number; // positive or negative
  type: 'order_deduction' | 'admin_restock' | 'damage' | 'return_add' | 'initial';
  previousQty: number;
  newQty: number;
  reason: string;
  createdAt: number;
}

export interface Review {
  id: string;
  productId: string;
  productName: string;
  userId: string;
  userName: string;
  rating: number; // 1-5
  reviewText: string;
  status: 'pending' | 'approved' | 'spam';
  createdAt: number;
}

export interface Coupon {
  id: string;
  code: string;
  discountType: 'percentage' | 'flat';
  discountValue: number;
  minPurchase: number;
  isActive: boolean;
  expiresAt: number;
}

export interface Banner {
  id: string;
  imageUrl: string;
  title: string;
  subtitle: string;
  linkTo: string;
  isActive: boolean;
  displayOrder: number;
}

export interface UserProfile {
  id: string; // matches auth.uid
  email: string;
  displayName: string;
  phone: string;
  role: 'customer' | 'admin';
  shippingAddress: string;
  city?: string;
  state?: string;
  zipCode?: string;
  wishlist: string[]; // active product IDs
}

export interface DashboardStats {
  totalSales: number;
  totalOrders: number;
  totalProducts: number;
  totalCustomers: number;
  revenueByMonth: { month: string; amount: number }[];
  salesByCategory: { name: string; value: number }[];
  lowStockItemsCount: number;
}
