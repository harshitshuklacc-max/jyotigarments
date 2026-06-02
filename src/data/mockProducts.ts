/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, Category, Banner, Coupon } from '../types';

export const INITIAL_CATEGORIES: Category[] = [
  { id: 'cat-mens', name: "Men's Wear", slug: 'mens-wear', description: 'Shirts, Jeans, T-shirting & Casuals', displayOrder: 1 },
  { id: 'cat-womens', name: "Women's Wear", slug: 'womens-wear', description: 'Kurtis, Sarees, Dresses & Styles', displayOrder: 2 },
  { id: 'cat-kids', name: "Kids Wear", slug: 'kids-wear', description: 'Cute & Vibrant daily wear sets', displayOrder: 3 },
  { id: 'cat-ethnic', name: "Ethnic Wear", slug: 'ethnic-wear', description: 'Rich Indian Traditional textiles', displayOrder: 4 },
  { id: 'cat-casual', name: "Casual Wear", slug: 'casual-wear', description: 'Relaxed street fashion & everyday looks', displayOrder: 5 },
  { id: 'cat-formal', name: "Formal Wear", slug: 'formal-wear', description: 'Sharp executive corporate suiting & shirts', displayOrder: 6 },
  { id: 'cat-seasonal', name: "Seasonal Collections", slug: 'seasonal', description: 'Dynamic weather collections & festive drops', displayOrder: 7 }
];

export const INITIAL_BANNERS: Banner[] = [
  {
    id: 'banner-1',
    imageUrl: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600&auto=format&fit=crop&q=80',
    title: 'Festive Season Grand Launch!',
    subtitle: 'Flat 20% Off on Premium Silk Sarees & Ethnic Kurtis at Bilaspur Main Store.',
    linkTo: '/category/ethnic-wear',
    isActive: true,
    displayOrder: 1
  },
  {
    id: 'banner-2',
    imageUrl: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1600&auto=format&fit=crop&q=80',
    title: 'Modern Menswear Tailoring',
    subtitle: 'Sharp Slim-Fit Formals and Premium Denim Casuals for the Contemporary Gent.',
    linkTo: '/category/mens-wear',
    isActive: true,
    displayOrder: 2
  },
  {
    id: 'banner-3',
    imageUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&auto=format&fit=crop&q=80',
    title: 'Vibrant Kids Wear Carnival',
    subtitle: 'All-day playtime comfort in organic cotton and active playful prints.',
    linkTo: '/category/kids-wear',
    isActive: true,
    displayOrder: 3
  }
];

export const INITIAL_COUPONS: Coupon[] = [
  { id: 'c-1', code: 'JYOTI10', discountType: 'percentage', discountValue: 10, minPurchase: 500, isActive: true, expiresAt: Date.now() + 30 * 24 * 60 * 60 * 1000 },
  { id: 'c-2', code: 'BILASPUR500', discountType: 'flat', discountValue: 500, minPurchase: 3000, isActive: true, expiresAt: Date.now() + 30 * 24 * 60 * 60 * 1000 },
  { id: 'c-3', code: 'FESTIVE15', discountType: 'percentage', discountValue: 15, minPurchase: 1500, isActive: true, expiresAt: Date.now() + 15 * 24 * 60 * 60 * 1000 }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-saree-1',
    name: 'Kanjeevaram Silk Embroidered Saree',
    sku: 'JG-SR-KAN-001',
    barcode: '8907730001017',
    category: 'cat-ethnic',
    brand: 'Jyoti Handcrafted',
    description: 'A masterpiece woven with rich zari, featuring custom intricate golden borders and an elegant heavy pallu. Handloomed with traditional Indian premium mulberry silk. Comes with unstitched matching blouse fabric.',
    images: [
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=800&auto=format&fit=crop&q=80'
    ],
    price: 4999,
    salePrice: 3499,
    stockQuantity: 12,
    sizes: ['Free Size'],
    colors: ['Deep Gold Red', 'Royal Emerald Green', 'Peacock Blue'],
    tags: ['Saree', 'Wedding Wear', 'Pure Silk', 'Best Seller'],
    status: 'active',
    createdAt: Date.now() - 100 * 24 * 60 * 60 * 1000
  },
  {
    id: 'prod-kurti-1',
    name: 'Anarkali Cotton Chanderi Kurti Set',
    sku: 'JG-KT-CHA-002',
    barcode: '8907730001024',
    category: 'cat-womens',
    brand: 'Jyoti Styles',
    description: 'Drape yourself in effortless elegance with this breathable and lightweight cotton-chanderi flared Anarkali set. Trimmed with fine Gota patti borders and paired with printed palazzo trousers and dupatta.',
    images: [
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=800&auto=format&fit=crop&q=80'
    ],
    price: 2499,
    salePrice: 1699,
    stockQuantity: 28,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Peach Pink', 'Sky Blue', 'Mint Green'],
    tags: ['Kurti Set', 'Anarkali', 'Cotton', 'Summer Collection'],
    status: 'active',
    createdAt: Date.now() - 40 * 24 * 60 * 60 * 1000
  },
  {
    id: 'prod-dress-1',
    name: 'Vintage Floral Long Maxi Dress',
    sku: 'JG-DR-FLO-003',
    barcode: '8907730001031',
    category: 'cat-womens',
    brand: 'Jyoti Modern',
    description: 'Stunning tiered maxi dress with detailed floral prints, puff sleeves, and elastic waistband. Crafted in premium georgette fabric with soft internal satin lining.',
    images: [
      'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800&auto=format&fit=crop&q=80'
    ],
    price: 1999,
    salePrice: 1499,
    stockQuantity: 15,
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Rose Red', 'Creamy Yellow', 'Lavender'],
    tags: ['Maxi Dress', 'Western Wear', 'Floral', 'Sensational'],
    status: 'active',
    createdAt: Date.now() - 15 * 24 * 60 * 60 * 1000
  },
  {
    id: 'prod-shirt-1',
    name: 'Premium Oxford Casual Cotton Shirt',
    sku: 'JG-MS-OXF-004',
    barcode: '8907730001048',
    category: 'cat-mens',
    brand: 'Jyoti Tailoring',
    description: 'A versatile staple for the modern wardrobe. Woven in fine 100% long-staple cotton for a robust weight and breathable soft touch. Tailored fit with classic button-down collar details.',
    images: [
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1620012253295-c05cb3e65241?w=800&auto=format&fit=crop&q=80'
    ],
    price: 1299,
    salePrice: 999,
    stockQuantity: 45,
    sizes: ['38', '40', '42', '44'],
    colors: ['Mustard Yellow', 'Classic White', 'Light Azure'],
    tags: ['Shirts', 'Mens Casual', 'Cotton', 'Core Classic'],
    status: 'active',
    createdAt: Date.now() - 80 * 24 * 60 * 60 * 1000
  },
  {
    id: 'prod-jeans-1',
    name: 'Super-Stretch Slim Indigo Jeans',
    sku: 'JG-MJ-IND-005',
    barcode: '8907730001055',
    category: 'cat-casual',
    brand: 'Jyoti Denim Lab',
    description: 'Engineered with robust mid-weight denim and 2% elastane, delivering complete flex movement. Dark indigo wash styling with clean subtle contrasts whiskering.',
    images: [
      'https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&auto=format&fit=crop&q=80'
    ],
    price: 1899,
    salePrice: 1299,
    stockQuantity: 32,
    sizes: ['30', '32', '34', '36'],
    colors: ['Dark Indigo', 'Stone Washed Blue', 'Midnight Charcoal'],
    tags: ['Denim', 'Stretch Jeans', 'Slim Fit', 'Urban Casual'],
    status: 'active',
    createdAt: Date.now() - 60 * 24 * 60 * 60 * 1000
  },
  {
    id: 'prod-blazer-1',
    name: 'Structured Charcoal Tweed Blazer',
    sku: 'JG-MB-TWD-006',
    barcode: '8907730001062',
    category: 'cat-formal',
    brand: 'Jyoti Tailoring',
    description: 'Expertly structured wool-blend tweed blazer for premium layering. Single-breasted design with peak lapels, double back vents, and custom internal lining pockets.',
    images: [
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&auto=format&fit=crop&q=80'
    ],
    price: 4500,
    salePrice: 3299,
    stockQuantity: 3, // Low stock on purpose for dashboard alert testing!
    sizes: ['38', '40', '42', '44'],
    colors: ['Charcoal Gray', 'Espresso Brown', 'Navy Herringbone'],
    tags: ['Blazers', 'Executive Formal', 'Winter Season', 'Low Stock'],
    status: 'low_stock',
    createdAt: Date.now() - 95 * 24 * 60 * 60 * 1000
  },
  {
    id: 'prod-kid-1',
    name: 'Vibrant Cute Dino Organic T-Shirt Set',
    sku: 'JG-KD-DIN-007',
    barcode: '8907730001079',
    category: 'cat-kids',
    brand: 'Jyoti Babes',
    description: 'Ultra-soft hypo-allergenic cotton comfort top paired with matching denim shorts. Colorful dinosaur illustrations using skin-friendly non-toxic water-based inks.',
    images: [
      'https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=800&auto=format&fit=crop&q=80'
    ],
    price: 999,
    salePrice: 699,
    stockQuantity: 24,
    sizes: ['2-3 YRS', '4-5 YRS', '6-7 YRS'],
    colors: ['Sunshine Yellow', 'Mint Dino Green', 'Bubblegum Pink'],
    tags: ['Kids Wear', 'Sets', 'Organic Cotton', 'Dino Motif'],
    status: 'active',
    createdAt: Date.now() - 25 * 24 * 60 * 60 * 1000
  },
  {
    id: 'prod-saree-2',
    name: 'Banarasi Brocade Georgette Saree',
    sku: 'JG-SR-BAN-008',
    barcode: '8907730001086',
    category: 'cat-ethnic',
    brand: 'Jyoti Handcrafted',
    description: 'Expertly crafted Banarasi saree in floating georgette yarn. Allover woven zari brocade florals featuring exquisite attention to pallu motifs. Extremely lightweight draping.',
    images: [
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&auto=format&fit=crop&q=80'
    ],
    price: 3999,
    salePrice: 2899,
    stockQuantity: 14,
    sizes: ['Free Size'],
    colors: ['Maroon Red', 'Hot Pink', 'Tangerine Orange'],
    tags: ['Saree', 'Festive Collection', 'Banarasi', 'Bestseller'],
    status: 'active',
    createdAt: Date.now() - 50 * 24 * 60 * 60 * 1000
  },
  {
    id: 'prod-shervani-1',
    name: 'Premium Velvet Wedding Sherwani',
    sku: 'JG-ME-SHR-009',
    barcode: '8907730001093',
    category: 'cat-ethnic',
    brand: 'Jyoti Handcrafted',
    description: 'Regal Sherwani detailed with hand embroidery, royal buttons, and premium velvet fabric. Paired with satin silk churidar pants and matching gold stole.',
    images: [
      'https://images.unsplash.com/photo-1605518216938-7c31b7b14ad0?w=800&auto=format&fit=crop&q=80'
    ],
    price: 9999,
    salePrice: 7999,
    stockQuantity: 5,
    sizes: ['38', '40', '42'],
    colors: ['Royal Ivory White', 'Deep Crimson Red', 'Midnight Navy'],
    tags: ['Sherwani', 'Groom Fashion', 'Ethnic Wear', 'Premium Design'],
    status: 'active',
    createdAt: Date.now() - 110 * 24 * 60 * 60 * 1000
  }
];
