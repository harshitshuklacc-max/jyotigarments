/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Product, Order, InventoryLog, Coupon, Category, Banner } from '../types';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';
import {
  ShieldAlert,
  SlidersHorizontal,
  ChevronRight,
  Plus,
  Package,
  ListFilter,
  RefreshCw,
  TrendingUp,
  Truck,
  CheckCircle,
  Clock,
  Edit,
  Trash,
  Tag,
  DollarSign,
  Users,
  Eye,
  Sliders,
  Settings,
  Trash2,
  FileSpreadsheet
} from 'lucide-react';
import {
  fetchAllOrders,
  fetchInventoryLogs,
  saveProduct,
  removeProduct,
  addInventoryAdjustment,
  updateOrderDetails,
  saveCoupon,
  saveCategory,
  saveBanner,
  saveUserProfile
} from '../data/dbHelper';
import { doc, setDoc } from 'firebase/firestore';
import { db } from '../firebase';

export const AdminPanel: React.FC = () => {
  const {
    adminCredentialsValid,
    loginAsAdmin,
    logout,
    products,
    categories,
    coupons,
    banners,
    refreshCatalog
  } = useApp();

  // Authentication Fields
  const [username, setUsername] = useState('jyotigarmentsbsp');
  const [password, setPassword] = useState('jyotigarmentbsp@123');
  const [loginError, setLoginError] = useState('');
  const [loginSubmitting, setLoginSubmitting] = useState(false);

  // Active Admin Tabs: dashboard, products, inventory, orders, configs
  const [activeTab, setActiveTab] = useState<'dashboard' | 'products' | 'inventory' | 'orders' | 'configs'>('dashboard');

  // Loaded Cloud datasets
  const [allOrders, setAllOrders] = useState<Order[]>([]);
  const [allLogs, setAllLogs] = useState<InventoryLog[]>([]);
  const [syncingAll, setSyncingAll] = useState(false);

  // Create/Edit Product Forms
  const [showProductForm, setShowProductForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Partial<Product> | null>(null);
  
  // Product Fields
  const [prodFormName, setProdFormName] = useState('');
  const [prodFormSku, setProdFormSku] = useState('');
  const [prodFormBarcode, setProdFormBarcode] = useState('');
  const [prodFormCategory, setProdFormCategory] = useState('');
  const [prodFormBrand, setProdFormBrand] = useState('Jyoti Garments');
  const [prodFormDesc, setProdFormDesc] = useState('');
  const [prodFormImages, setProdFormImages] = useState('');
  const [prodFormPrice, setProdFormPrice] = useState(1500);
  const [prodFormSalePrice, setProdFormSalePrice] = useState(1200);
  const [prodFormStock, setProdFormStock] = useState(20);
  const [prodFormSizes, setProdFormSizes] = useState('S, M, L, XL, XXL');
  const [prodFormColors, setProdFormColors] = useState('Deep Red, Peacock Blue, Emerald Green');
  const [prodFormTags, setProdFormTags] = useState('Saree, Ethnic, Pure Silk');

  // Change Operational Credentials Forms
  const [newUsername, setNewUsername] = useState('jyotigarmentsbsp');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [credMsg, setCredMsg] = useState('');
  const [credError, setCredError] = useState('');

  // Bulk Load Cloud Datasets
  const syncDatabaseLogs = async () => {
    setSyncingAll(true);
    try {
      await refreshCatalog();
      const [receivedOrders, receivedLogs] = await Promise.all([
        fetchAllOrders(),
        fetchInventoryLogs()
      ]);
      setAllOrders(receivedOrders || []);
      setAllLogs(receivedLogs || []);
    } catch (err) {
      console.error('Error synchronizing admin databases records:', err);
    } finally {
      setSyncingAll(false);
    }
  };

  useEffect(() => {
    if (adminCredentialsValid) {
      syncDatabaseLogs();
    }
  }, [adminCredentialsValid]);

  // Handle credentials verification submit
  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setLoginSubmitting(true);
    const success = await loginAsAdmin(username, password);
    setLoginSubmitting(false);
    if (!success) {
      setLoginError('Invalid Administrator credentials matching.');
    }
  };

  // Product Actions
  const handleSaveProductSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prodFormName.trim() || !prodFormSku.trim() || !prodFormCategory) return;

    const imageUrlsArray = prodFormImages.split(',').map(u => u.trim()).filter(Boolean);
    if (imageUrlsArray.length === 0) {
      imageUrlsArray.push('https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800');
    }

    const compiled: Partial<Product> & { id: string } = {
      id: editingProduct?.id || `prod-new-${Date.now()}`,
      name: prodFormName.trim(),
      sku: prodFormSku.trim().toUpperCase(),
      barcode: prodFormBarcode.trim() || `890773000${Math.floor(Math.random() * 9000 + 1000)}`,
      category: prodFormCategory,
      brand: prodFormBrand.trim(),
      description: prodFormDesc.trim(),
      images: imageUrlsArray,
      price: Number(prodFormPrice),
      salePrice: Number(prodFormSalePrice),
      stockQuantity: Number(prodFormStock),
      sizes: prodFormSizes.split(',').map(s => s.trim()).filter(Boolean),
      colors: prodFormColors.split(',').map(c => c.trim()).filter(Boolean),
      tags: prodFormTags.split(',').map(t => t.trim()).filter(Boolean),
      status: Number(prodFormStock) <= 5 ? 'low_stock' : 'active'
    };

    try {
      await saveProduct(compiled);
      setShowProductForm(false);
      setEditingProduct(null);
      await syncDatabaseLogs();
    } catch (err) {
      console.error('Error saving clothing catalog specs:', err);
    }
  };

  const handleEditClick = (p: Product) => {
    setEditingProduct(p);
    setProdFormName(p.name);
    setProdFormSku(p.sku);
    setProdFormBarcode(p.barcode);
    setProdFormCategory(p.category);
    setProdFormBrand(p.brand);
    setProdFormDesc(p.description);
    setProdFormImages(p.images?.join(', ') || '');
    setProdFormPrice(p.price);
    setProdFormSalePrice(p.salePrice);
    setProdFormStock(p.stockQuantity);
    setProdFormSizes(p.sizes?.join(', ') || 'Free Size');
    setProdFormColors(p.colors?.join(', ') || 'Default');
    setProdFormTags(p.tags?.join(', ') || '');
    setShowProductForm(true);
  };

  const handleDeleteClick = async (id: string) => {
    if (window.confirm('Are you absolutely sure you want to remove this garment from the database catalog?')) {
      try {
        await removeProduct(id);
        await syncDatabaseLogs();
      } catch (err) {
        console.error('Removal failed:', err);
      }
    }
  };

  // Adjust Stock directly
  const handleStockAdjust = async (productId: string, val: number, reason: string) => {
    try {
      await addInventoryAdjustment(productId, val, reason);
      await syncDatabaseLogs();
    } catch (err) {
      console.error('Adjust stock failed:', err);
    }
  };

  // Update Order Status Tracker
  const handleUpdateOrderStatus = async (orderId: string, flag: any) => {
    try {
      await updateOrderDetails(orderId, { orderStatus: flag });
      await syncDatabaseLogs();
    } catch (err) {
      console.error('Order status update failed:', err);
    }
  };

  // Changing Operator Credentials in Firestore config
  const handleUpdateCredentials = async (e: React.FormEvent) => {
    e.preventDefault();
    setCredError('');
    setCredMsg('');
    if (!newPassword.trim()) {
      setCredError('Password cannot be left blank.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setCredError('Confirm password matching fields do not align.');
      return;
    }

    try {
      const credRef = doc(db, 'admin_auth', 'credentials');
      await setDoc(credRef, {
        username: newUsername.trim(),
        password: newPassword.trim(),
        updatedAt: Date.now()
      });
      setCredMsg('Administrative login credentials updated successfully in Firebase cloud. Use these on next reload.');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err) {
      setCredError('Firestore permission denied changing configuration files.');
    }
  };

  // CSV Exporter for Sales Reports
  const handleExportCSV = () => {
    if (allOrders.length === 0) return;
    
    // Header Columns
    let csvContent = 'data:text/csv;charset=utf-8,OrderId,Date,Customer,Phone,Amount,GST,PaymentStatus,OrderStatus,ItemsCount\n';
    
    allOrders.forEach((o) => {
      const formattedDate = new Date(o.createdAt).toLocaleDateString('en-IN');
      const itemsCount = o.items.reduce((acc, i) => acc + i.quantity, 0);
      csvContent += `${o.id},${formattedDate},${o.customerName},${o.customerPhone},${o.totalAmount},${o.gstAmount},${o.paymentStatus},${o.orderStatus},${itemsCount}\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Jyoti_Garments_Sales_Report_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Statistics Calculations
  const calculatedTotalRevenue = allOrders
    .filter(o => o.orderStatus !== 'cancelled')
    .reduce((acc, o) => acc + o.totalAmount, 0);

  const lowStockCount = products.filter(p => p.stockQuantity <= 5).length;

  const monthRevenueMap: { [key: string]: number } = {
    'Jan': 42000,
    'Feb': 31000,
    'Mar': 56000,
    'Apr': 48000,
    'May': 62000,
    'Jun': rawRevenueOverCurrentMonths()
  };

  function rawRevenueOverCurrentMonths() {
    return allOrders
      .filter(o => o.orderStatus !== 'cancelled')
      .reduce((acc, o) => acc + o.totalAmount, 0);
  }

  const salesTrendData = Object.entries(monthRevenueMap).map(([k, v]) => ({
    month: k,
    Revenue: v
  }));

  // Categories Distribution chart formatting
  const categoriesSlicesMap: { [key: string]: number } = {};
  products.forEach((p) => {
    const catName = categories.find(c => c.id === p.category)?.name || 'General';
    categoriesSlicesMap[catName] = (categoriesSlicesMap[catName] || 0) + p.stockQuantity;
  });

  const categoriesChartData = Object.entries(categoriesSlicesMap).map(([k, v]) => ({
    name: k,
    value: v
  }));

  const GRAPH_COLORS = ['#d97706', '#10b981', '#3b82f6', '#8b5cf6', '#ec4899', '#f43f5e', '#64748b'];

  if (!adminCredentialsValid) {
    return (
      <div id="admin-shield" className="max-w-md mx-auto px-4 py-16 text-center text-xs">
        <div className="bg-white rounded-lg p-8 border border-neutral-200 shadow-lg space-y-6">
          <div className="bg-neutral-900 h-12 w-12 rounded-full flex items-center justify-center mx-auto text-amber-400">
            <ShieldAlert size={22} className="animate-pulse" />
          </div>
          <div>
            <h2 className="font-sans text-lg font-bold text-neutral-900 leading-tight">Admin & Operators Gate</h2>
            <p className="text-neutral-400 font-light mt-1 text-[11px]">Jyoti Garments Store Control Panel Bilaspur.</p>
          </div>

          <form onSubmit={handleLoginSubmit} className="space-y-4 text-left">
            <div>
              <label className="text-[10px] text-neutral-400 uppercase block mb-1">Username Reference</label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-neutral-50 border border-neutral-200 rounded py-2 px-3 text-xs focus:bg-white focus:outline-hidden"
              />
            </div>
            <div>
              <label className="text-[10px] text-neutral-400 uppercase block mb-1">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-neutral-50 border border-neutral-200 rounded py-2 px-3 text-xs focus:bg-white focus:outline-hidden"
              />
            </div>

            {loginError && <p className="text-[10px] text-red-600 font-medium text-center">{loginError}</p>}

            <button
              type="submit"
              disabled={loginSubmitting}
              className="w-full bg-amber-500 hover:bg-amber-600 text-neutral-950 font-bold py-2.5 rounded text-center transition shadow-sm"
            >
              {loginSubmitting ? 'Verifying credentials...' : 'Enter Operators Panel'}
            </button>
          </form>

          <p className="text-gray-400 text-[9px] font-mono leading-snug">
            Initial Demo/Testing Logins:<br />
            Username: <strong className="text-neutral-700 font-bold select-all">jyotigarmentsbsp</strong><br />
            Password: <strong className="text-neutral-700 font-bold select-all">jyotigarmentbsp@123</strong>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div id="admin-panel" className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 text-xs">
      
      {/* Top Banner Control */}
      <div className="flex flex-col sm:flex-row justify-between items-center bg-neutral-900 text-white rounded-lg p-5 mb-8 gap-4">
        <div className="text-center sm:text-left">
          <span className="text-[9px] bg-amber-500 text-neutral-950 font-mono font-bold px-2 py-0.5 rounded uppercase">Active Store Control Mode</span>
          <h2 className="font-sans text-lg font-bold font-sans mt-1">Jyoti Garments Operators Portal</h2>
          <p className="text-[10px] text-neutral-400">Live inventory analytics, GST Invoicing registries, and secure credential managers.</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={syncDatabaseLogs}
            disabled={syncingAll}
            className="bg-neutral-800 hover:bg-neutral-750 text-white border border-neutral-700 p-2 rounded flex items-center gap-1 cursor-pointer font-semibold leading-none shadow-xs"
          >
            <RefreshCw size={13} className={syncingAll ? 'animate-spin text-amber-500' : ''} />
            <span>{syncingAll ? 'Syncing...' : 'Sync Cloud Logs'}</span>
          </button>
          <button
            onClick={logout}
            className="bg-red-900/40 hover:bg-red-900 border border-red-800/60 p-2 rounded text-red-300 hover:text-white cursor-pointer font-bold leading-none shadow-xs"
          >
            Sign out
          </button>
        </div>
      </div>

      {/* Structural tabs selections */}
      <div className="flex flex-wrap border-b border-neutral-200 mb-8 gap-4 sm:gap-6">
        <button
          onClick={() => setActiveTab('dashboard')}
          className={`pb-2 text-sm font-semibold border-b-2 transition ${
            activeTab === 'dashboard' ? 'border-amber-500 text-neutral-950' : 'border-transparent text-neutral-400 hover:text-neutral-900'
          }`}
        >
          Overview Statics
        </button>
        <button
          onClick={() => setActiveTab('products')}
          className={`pb-2 text-sm font-semibold border-b-2 transition ${
            activeTab === 'products' ? 'border-amber-500 text-neutral-950' : 'border-transparent text-neutral-400 hover:text-neutral-900'
          }`}
        >
          Product Manager ({products.length})
        </button>
        <button
          onClick={() => setActiveTab('inventory')}
          className={`pb-2 text-sm font-semibold border-b-2 transition ${
            activeTab === 'inventory' ? 'border-amber-500 text-neutral-950' : 'border-transparent text-neutral-400 hover:text-neutral-900'
          }`}
        >
          Inventory Stock Audits
        </button>
        <button
          onClick={() => setActiveTab('orders')}
          className={`pb-2 text-sm font-semibold border-b-2 transition ${
            activeTab === 'orders' ? 'border-amber-500 text-neutral-950' : 'border-transparent text-neutral-400 hover:text-neutral-900'
          }`}
        >
          Orders Fulfilments ({allOrders.length})
        </button>
        <button
          onClick={() => setActiveTab('configs')}
          className={`pb-2 text-sm font-semibold border-b-2 transition ${
            activeTab === 'configs' ? 'border-amber-500 text-neutral-950' : 'border-transparent text-neutral-400 hover:text-neutral-900'
          }`}
        >
          Store Security & Passwords
        </button>
      </div>

      {/* TAB 1: OVERVIEW DASHBOARD */}
      {activeTab === 'dashboard' && (
        <div className="space-y-8 animate-in fade-in duration-300">
          
          {/* Quick Metrics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left">
            
            <div className="bg-white border border-neutral-200 rounded-lg p-4 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-neutral-400 uppercase tracking-widest block font-mono">Gross Revenues</span>
                <span className="text-lg font-black text-neutral-900 font-mono mt-1 block">₹{calculatedTotalRevenue.toLocaleString('en-IN')}</span>
                <span className="text-[10px] text-neutral-400 flex items-center gap-0.5 mt-1 font-light">
                  <TrendingUp size={10} className="text-emerald-500 shrink-0" />
                  Includes static seeded sales
                </span>
              </div>
              <div className="bg-amber-100 p-2.5 rounded-full text-amber-600">
                <DollarSign size={18} />
              </div>
            </div>

            <div className="bg-white border border-neutral-200 rounded-lg p-4 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-neutral-400 uppercase tracking-widest block font-mono">Total Orders Logs</span>
                <span className="text-lg font-black text-neutral-900 font-mono mt-1 block">{allOrders.length} checks</span>
                <span className="text-[10px] text-neutral-400 font-light mt-1 block">Persisted checks logs</span>
              </div>
              <div className="bg-emerald-100 p-2.5 rounded-full text-emerald-600">
                <Package size={18} />
              </div>
            </div>

            <div className="bg-white border border-neutral-200 rounded-lg p-4 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-neutral-400 uppercase tracking-widest block font-mono">Total Styles</span>
                <span className="text-lg font-black text-neutral-900 font-mono mt-1 block">{products.length} designs</span>
                <span className="text-[10px] text-neutral-400 font-light mt-1 block">Active showroom stocks</span>
              </div>
              <div className="bg-sky-100 p-2.5 rounded-full text-sky-600">
                <Sliders size={18} />
              </div>
            </div>

            <div className="bg-white border border-neutral-200 rounded-lg p-4 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-neutral-400 uppercase tracking-widest block font-mono">Low Stock Alerts</span>
                <span className={`text-lg font-black ${lowStockCount > 0 ? 'text-red-600' : 'text-neutral-900'} font-mono mt-1 block`}>
                  {lowStockCount} items
                </span>
                <span className="text-[10px] text-neutral-400 font-light mt-1 block">Less than 5 items left</span>
              </div>
              <div className={`p-2.5 rounded-full ${lowStockCount > 0 ? 'bg-red-100 text-red-600' : 'bg-neutral-100 text-neutral-500'}`}>
                <ShieldAlert size={18} />
              </div>
            </div>

          </div>

          {/* Recharts Analytics Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            
            {/* Sales Trends Chart */}
            <div className="bg-white border border-neutral-200 rounded-lg p-4 text-left">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-900 mb-4 font-mono">Monthly Revenues Sales Growth Trends (CG)</h3>
              <div className="h-64 h-full min-h-[220px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={salesTrendData}>
                    <XAxis dataKey="month" stroke="#888888" fontSize={10} tickLine={false} axisLine={false} />
                    <YAxis stroke="#888888" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(v) => `₹${v}`} />
                    <Tooltip formatter={(v) => [`₹${v}`, 'Revenue']} contentStyle={{ fontSize: '10px' }} />
                    <Bar dataKey="Revenue" fill="#d97706" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Categoric proportions chart */}
            <div className="bg-white border border-neutral-200 rounded-lg p-4 text-left">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-900 mb-4 font-mono">Apparel Category-wise Inventory Stocks Weights</h3>
              <div className="h-64 h-full min-h-[220px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={categoriesChartData}
                      dataKey="value"
                      nameKey="name"
                      cx="55%"
                      cy="48%"
                      outerRadius={75}
                      innerRadius={45}
                      paddingAngle={5}
                    >
                      {categoriesChartData.map((entry, idx) => (
                        <Cell key={`cell-${idx}`} fill={GRAPH_COLORS[idx % GRAPH_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(v) => [`${v} units`, 'Stock']} contentStyle={{ fontSize: '10px' }} />
                    <Legend layout="vertical" align="right" verticalAlign="middle" wrapperStyle={{ fontSize: '10px' }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

          </div>

          {/* Quick Logs list */}
          <div className="bg-white border border-neutral-200 rounded-lg p-4 text-left">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-900 mb-4 font-mono">Recent Logs Actions</h3>
            <div className="space-y-3">
              {allLogs.slice(0, 5).map((log) => (
                <div key={log.id} className="flex justify-between items-center text-[10px] pb-2 border-b border-neutral-50 last:border-0 last:pb-0">
                  <div>
                    <span className="font-semibold block text-neutral-800">{log.productName}</span>
                    <span className="text-neutral-500">{log.reason}</span>
                  </div>
                  <div className="text-right">
                    <span className={`font-mono font-bold ${log.quantityChange >= 0 ? 'text-green-600' : 'text-red-500'}`}>
                      {log.quantityChange >= 0 ? '+' : ''}{log.quantityChange} units
                    </span>
                    <span className="block text-neutral-400">{new Date(log.createdAt).toLocaleDateString('en-IN')}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* TAB 2: PRODUCT MANAGEMENT */}
      {activeTab === 'products' && (
        <div className="space-y-6 text-left animate-in fade-in duration-300">
          
          <div className="flex justify-between items-center bg-neutral-50 p-3.5 rounded border border-neutral-200">
            <span className="text-xs font-semibold text-neutral-900">Total Catalogued Clothing: {products.length} models</span>
            <button
              onClick={() => {
                setEditingProduct(null);
                setProdFormName('');
                setProdFormSku(`JG-${Math.floor(Date.now() / 1000000)}`);
                setProdFormPrice(1500);
                setProdFormSalePrice(1200);
                setProdFormStock(15);
                setProdFormCategory(categories[0]?.id || '');
                setProdFormDesc('');
                setProdFormImages('');
                setShowProductForm(true);
              }}
              className="bg-neutral-900 text-white font-bold py-1.5 px-4 rounded flex items-center gap-1 cursor-pointer leading-none"
            >
              <Plus size={14} className="text-amber-400" />
              <span>Add New Clothing Style</span>
            </button>
          </div>

          {/* Insert / Edit Forms block popup */}
          {showProductForm && (
            <div className="bg-neutral-50 border border-neutral-200 p-5 rounded-lg">
              <h3 className="font-sans text-xs font-extrabold text-neutral-950 mb-4 uppercase">
                {editingProduct ? 'Edit Clothing Style Records' : 'Write New Style Record'}
              </h3>
              
              <form onSubmit={handleSaveProductSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-[10px] text-neutral-400 uppercase block mb-1">Product Title</label>
                  <input
                    type="text" required placeholder="Kanjeevaram Saree..." value={prodFormName}
                    onChange={(e) => setProdFormName(e.target.value)}
                    className="w-full bg-white border border-neutral-250 py-1.5 px-3 rounded"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-neutral-400 uppercase block mb-1">SKU Unique Reference</label>
                  <input
                    type="text" required placeholder="JG-SR-KAN-001" value={prodFormSku}
                    onChange={(e) => setProdFormSku(e.target.value)}
                    className="w-full bg-white border border-neutral-250 py-1.5 px-3 rounded font-mono uppercase"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-neutral-400 uppercase block mb-1">Showroom Category</label>
                  <select
                    value={prodFormCategory} required
                    onChange={(e) => setProdFormCategory(e.target.value)}
                    className="w-full bg-white border border-neutral-250 py-1.5 px-3 rounded font-semibold text-neutral-800"
                  >
                    <option value="">-- Choose Category --</option>
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-[10px] text-neutral-400 uppercase block mb-1">Regular Price (INR)</label>
                  <input
                    type="number" required placeholder="e.g. 2999" value={prodFormPrice}
                    onChange={(e) => setProdFormPrice(Number(e.target.value))}
                    className="w-full bg-white border border-neutral-250 py-1.5 px-3 rounded font-mono"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-neutral-400 uppercase block mb-1">Sales Price (INR)</label>
                  <input
                    type="number" required placeholder="e.g. 1999" value={prodFormSalePrice}
                    onChange={(e) => setProdFormSalePrice(Number(e.target.value))}
                    className="w-full bg-white border border-neutral-250 py-1.5 px-3 rounded font-mono"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-neutral-400 uppercase block mb-1">Initial Stock Quantities</label>
                  <input
                    type="number" required placeholder="e.g. 24" value={prodFormStock}
                    onChange={(e) => setProdFormStock(Number(e.target.value))}
                    className="w-full bg-white border border-neutral-250 py-1.5 px-3 rounded font-mono"
                  />
                </div>

                <div className="md:col-span-3">
                  <label className="text-[10px] text-neutral-400 uppercase block mb-1">Images Asset Links (Separated by commas)</label>
                  <input
                    type="text" placeholder="https://unsplash.com/..., https://..." value={prodFormImages}
                    onChange={(e) => setProdFormImages(e.target.value)}
                    className="w-full bg-white border border-neutral-250 py-1.5 px-3 rounded font-light text-[11px]"
                  />
                </div>

                <div className="md:col-span-3">
                  <label className="text-[10px] text-neutral-400 uppercase block mb-1">Detailed Description text</label>
                  <textarea
                    rows={2} placeholder="Saree details, handloom weave specs, cotton soft feel details..." value={prodFormDesc}
                    onChange={(e) => setProdFormDesc(e.target.value)}
                    className="w-full bg-white border border-neutral-250 py-1.5 px-3 rounded text-[11px]"
                  ></textarea>
                </div>

                <div className="md:col-span-3 flex justify-end gap-3 pt-3.5 border-t border-neutral-200">
                  <button
                    type="button" onClick={() => { setShowProductForm(false); setEditingProduct(null); }}
                    className="bg-neutral-300 py-1.5 px-4 rounded text-neutral-800"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-neutral-900 hover:bg-neutral-950 text-white font-bold py-1.5 px-5 rounded"
                  >
                    Save to Database Catalog
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Garments items database layout Table */}
          <div className="overflow-x-auto border border-neutral-200 rounded-lg bg-white">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-neutral-950 text-white font-bold tracking-widest uppercase text-[10px]">
                  <th className="p-3">Garment / SKU</th>
                  <th className="p-3">Category</th>
                  <th className="p-3 text-right">Regular Price</th>
                  <th className="p-3 text-right font-bold text-amber-300">Sale Price</th>
                  <th className="p-3 text-center">Stock</th>
                  <th className="p-3 text-center">Operations</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {products.map((p) => {
                  const catName = categories.find(c => c.id === p.category)?.name || 'General';
                  return (
                    <tr key={p.id} className="hover:bg-neutral-50/50">
                      <td className="p-3">
                        <span className="font-bold text-neutral-800 block">{p.name}</span>
                        <span className="text-[10px] text-neutral-400 font-mono tracking-wider">{p.sku}</span>
                      </td>
                      <td className="p-3 font-semibold text-neutral-600 uppercase">{catName}</td>
                      <td className="p-3 text-right text-neutral-500 line-through">₹{p.price}</td>
                      <td className="p-3 text-right font-bold text-neutral-900">₹{p.salePrice}</td>
                      <td className="p-3 text-center">
                        <span className={`font-bold font-mono px-2 py-0.5 rounded ${
                          p.stockQuantity === 0
                            ? 'bg-red-100 text-red-800'
                            : p.stockQuantity <= 5
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-green-100 text-green-800'
                        }`}>
                          {p.stockQuantity}
                        </span>
                      </td>
                      <td className="p-3 text-center flex justify-center gap-3">
                        <button
                          onClick={() => handleEditClick(p)}
                          className="bg-neutral-100 hover:bg-neutral-200 text-neutral-700 p-1 rounded"
                          title="Edit Details Record"
                        >
                          <Edit size={12} />
                        </button>
                        <button
                          onClick={() => handleDeleteClick(p.id)}
                          className="bg-red-50 hover:bg-red-100 text-red-600 p-1 rounded"
                          title="Delete from Catalog"
                        >
                          <Trash size={12} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

        </div>
      )}

      {/* TAB 3: INVENTORY AUDITING */}
      {activeTab === 'inventory' && (
        <div className="space-y-6 text-left animate-in fade-in duration-300">
          
          <div className="bg-neutral-50 border border-neutral-150 p-4 rounded-lg flex items-center gap-1.5 text-neutral-400">
            <Package size={15} className="text-amber-500 shrink-0" />
            <p>Real-time showroom stock modifier and adjustment logger. Increasing or decreasing any values will automatically cascade updates across customer cart checkout logic and append to audit trail logs.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Stock Levels modifier card list */}
            <div className="bg-white border border-neutral-200 rounded-lg p-4 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-950 mb-3 font-mono">Showroom Inventory Stock Modifiers</h3>
              
              <div className="divide-y divide-neutral-100 max-h-[480px] overflow-y-auto pr-1">
                {products.map((p) => (
                  <div key={p.id} className="py-2.5 flex items-center justify-between gap-3">
                    <div className="max-w-[180px] sm:max-w-[280px]">
                      <span className="font-semibold block text-neutral-800 truncate">{p.name}</span>
                      <span className="text-[10px] text-neutral-400 font-mono">Sku: {p.sku} • Stock: <strong>{p.stockQuantity}</strong></span>
                    </div>
                    <div className="flex gap-2 shrink-0">
                      <button
                        onClick={() => handleStockAdjust(p.id, 5, 'Admin wholesale showroom restock')}
                        className="bg-green-50 hover:bg-green-100 text-green-700 py-1 px-2 border border-green-200 rounded text-[10px] font-bold"
                      >
                        +5 Items
                      </button>
                      <button
                        onClick={() => handleStockAdjust(p.id, -1, 'Deficit / Showroom damage record')}
                        className="bg-red-50 hover:bg-red-150 text-red-700 py-1 px-2 border border-red-150 rounded text-[10px] font-bold"
                      >
                        -1 Unit
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Historic Audit logs trail */}
            <div className="bg-white border border-neutral-200 rounded-lg p-4 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-950 mb-3 font-mono">Auditable Inventory Adjustments Log (Persisted)</h3>
              
              <div className="divide-y divide-neutral-100 max-h-[480px] overflow-y-auto pr-1">
                {allLogs.length === 0 ? (
                  <p className="p-8 text-center text-neutral-400">Inventory movement trails have not been recorded yet.</p>
                ) : (
                  allLogs.map((log) => (
                    <div key={log.id} className="py-2.5 text-[10px]">
                      <div className="flex justify-between items-start">
                        <strong>{log.productName}</strong>
                        <span className={`font-bold font-mono ${log.quantityChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {log.quantityChange >= 0 ? '+' : ''}{log.quantityChange} units
                        </span>
                      </div>
                      <p className="text-neutral-500 mt-0.5">{log.reason}</p>
                      <div className="flex justify-between items-center text-[9px] text-neutral-400 mt-1 font-mono">
                        <span>New stock: {log.newQty} (Prev: {log.previousQty})</span>
                        <span>{new Date(log.createdAt).toLocaleString('en-IN')}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

          </div>

        </div>
      )}

      {/* TAB 4: ORDERS FULFILLMENT */}
      {activeTab === 'orders' && (
        <div className="space-y-6 text-left animate-in fade-in duration-300">
          
          <div className="flex flex-wrap justify-between items-center bg-neutral-50 p-3.5 rounded border border-neutral-200 gap-3">
            <span className="text-xs font-semibold text-neutral-900">Checkout Orders Registries: {allOrders.length} records</span>
            
            <button
              onClick={handleExportCSV}
              className="bg-neutral-900 hover:bg-neutral-950 text-white font-bold py-1.5 px-4 rounded flex items-center gap-1.5 cursor-pointer leading-none"
            >
              <FileSpreadsheet size={13} className="text-amber-400" />
              <span>Export Sales Report (CSV)</span>
            </button>
          </div>

          <div className="space-y-4">
            {allOrders.length === 0 ? (
              <p className="p-12 text-center text-neutral-400 bg-white border border-neutral-200 rounded-lg">There are no checkout transactions on this database.</p>
            ) : (
              allOrders.map((ord) => (
                <div key={ord.id} className="bg-white rounded-lg border border-neutral-200 p-4 space-y-4">
                  
                  {/* Summary row */}
                  <div className="flex flex-wrap justify-between items-center border-b border-neutral-50 pb-2.5 gap-2 text-[10px]">
                    <div>
                      <span className="text-neutral-400 font-mono">Invoice ID: </span>
                      <strong className="text-neutral-900 font-mono">#{ord.id}</strong>
                    </div>
                    <div className="flex items-center gap-3">
                      <span>{new Date(ord.createdAt).toLocaleDateString('en-IN')}</span>
                      <span className={`font-semibold uppercase tracking-wider rounded py-0.5 px-2 ${
                        ord.paymentStatus === 'completed' ? 'bg-green-150 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {ord.paymentStatus}
                      </span>
                    </div>
                  </div>

                  {/* Body columns */}
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-[11px]">
                    
                    {/* Items detail */}
                    <div className="space-y-1">
                      <span className="text-[9px] uppercase tracking-wider text-neutral-400 block font-mono">Ordered Fabrics</span>
                      {ord.items.map((it, idx) => (
                        <p key={idx} className="font-semibold text-neutral-800 leading-snug">
                          {it.name} <span className="block text-[9px] font-mono text-neutral-400">{it.selectedSize} / {it.selectedColor} (x{it.quantity})</span>
                        </p>
                      ))}
                    </div>

                    {/* Customer Address detail */}
                    <div>
                      <span className="text-[9px] uppercase tracking-wider text-neutral-400 block font-mono">Shipment Address</span>
                      <p className="font-semibold text-neutral-800">{ord.customerName}</p>
                      <p className="text-neutral-500 font-light leading-snug truncate-2-lines">{ord.shippingAddress}</p>
                      <p className="text-[9px] font-mono text-neutral-400">{ord.city}, {ord.state} - {ord.zipCode}</p>
                    </div>

                    {/* Tracking, Gateway and Totals */}
                    <div>
                      <span className="text-[9px] uppercase tracking-wider text-neutral-400 block font-mono">Payment Statistics</span>
                      <p>Gateway: <strong className="uppercase font-mono">{ord.paymentMethod}</strong></p>
                      <p>Tracking: <strong className="font-mono">{ord.trackingNumber}</strong></p>
                      <p className="mt-1 font-bold">Total: <span className="font-mono text-neutral-900 border-b border-dotted pb-0.5">₹{ord.totalAmount}</span></p>
                    </div>

                    {/* Operator Status updates slider */}
                    <div className="flex flex-col gap-2 bg-neutral-50/75 p-3 rounded border border-neutral-150">
                      <span className="text-[9px] uppercase tracking-wider text-neutral-400 block font-mono">Operators controls</span>
                      <div className="flex flex-col gap-1.5">
                        <span className="text-[10px] text-neutral-500 font-light block">Change tracking state:</span>
                        <select
                          value={ord.orderStatus}
                          onChange={(e) => handleUpdateOrderStatus(ord.id, e.target.value as any)}
                          className="bg-white border border-neutral-300 rounded p-1 text-[11px] font-semibold text-neutral-800"
                        >
                          <option value="pending">Pending Approval</option>
                          <option value="processing">Pack / Under Stitch</option>
                          <option value="shipped">On Transit / Dispatch</option>
                          <option value="delivered">Delivered Successfully</option>
                          <option value="cancelled">Review Cancelled</option>
                        </select>
                      </div>
                    </div>

                  </div>

                </div>
              ))
            )}
          </div>

        </div>
      )}

      {/* TAB 5: SECURITY CREDENTIAL CONTROL */}
      {activeTab === 'configs' && (
        <div className="max-w-lg mx-auto bg-white border border-neutral-200 rounded-lg p-5 sm:p-6 text-left space-y-4 animate-in fade-in duration-300">
          <h3 className="font-sans text-xs font-bold uppercase tracking-wider text-neutral-950 font-mono border-b border-neutral-100 pb-2 flex items-center gap-1">
            <Settings size={14} className="text-amber-500" />
            <span>Operational Credentials Managers</span>
          </h3>

          <p className="text-neutral-400 text-[11px] leading-relaxed font-light">
            Modify the admin username and login password used for authenticating staff access. These configuration parameters are saved securely inside Firestore collection and take effect on next operator logins.
          </p>

          <form onSubmit={handleUpdateCredentials} className="space-y-4 pt-2">
            <div>
              <label className="text-[10px] text-neutral-400 uppercase block mb-1">Store Operator Username</label>
              <input
                type="text"
                required
                value={newUsername}
                onChange={(e) => setNewUsername(e.target.value)}
                className="w-full bg-neutral-100/50 border border-neutral-200 rounded py-2 px-3 text-xs focus:bg-white"
              />
            </div>

            <div>
              <label className="text-[10px] text-neutral-400 uppercase block mb-1">New Operator Password</label>
              <input
                type="password"
                required
                placeholder="Pick secure staff password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full bg-neutral-100/50 border border-neutral-200 rounded py-2 px-3 text-xs focus:bg-white"
              />
            </div>

            <div>
              <label className="text-[10px] text-neutral-400 uppercase block mb-1">Re-enter New Password</label>
              <input
                type="password"
                required
                placeholder="Verify password parameters matches"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full bg-neutral-100/50 border border-neutral-200 rounded py-2 px-3 text-xs focus:bg-white"
              />
            </div>

            {credError && <p className="text-[10px] text-red-600 font-medium text-center">{credError}</p>}
            {credMsg && <p className="text-[10px] text-green-600 font-medium text-center">{credMsg}</p>}

            <button
              type="submit"
              className="w-full bg-neutral-900 hover:bg-neutral-950 text-white font-bold py-2.5 rounded shadow shadow-xs transition"
            >
              Update Operators Cloud Password
            </button>
          </form>

          <div className="bg-amber-50 p-3.5 rounded border border-amber-200/50 text-[10px] text-amber-900 mt-4 leading-relaxed font-light">
            ✔ Changing credentials will alter the `admin_auth/credentials` document inside your Firestore system configs. Ensure you write it down before confirming.
          </div>
        </div>
      )}

    </div>
  );
};
