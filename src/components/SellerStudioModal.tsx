import React, { useState } from 'react';
import { Pencil, Plus, RotateCcw, Trash2, Upload, X } from 'lucide-react';
import { CATEGORY_LABELS, ORDER_STATUS_LABELS, UI_COPY } from '../data/i18n';
import {
  GarmentSilhouette,
  GarmentSize,
  Language,
  Order,
  OrderStatus,
  Product,
  ProductCategory,
} from '../types/store';
import { GarmentGraphic, ProductVisual } from './GarmentGraphic';

interface SellerStudioModalProps {
  lang: Language;
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  orders: Order[];
  onAddProduct: (product: Product) => void;
  onUpdateProduct: (product: Product) => void;
  onDeleteProduct: (id: string) => void;
  onUpdateOrderStatus: (orderId: string, status: OrderStatus) => void;
  onResetCatalog: () => void;
}

const ALL_SIZES: GarmentSize[] = ['XS', 'S', 'M', 'L', 'XL', 'Free'];
const SILHOUETTES: GarmentSilhouette[] = [
  'hoodie',
  'bomber',
  'coord',
  'tee',
  'cardigan',
  'trouser',
  'tote',
  'cap',
];

const COLOR_FAMILIES: Array<{
  family: Product['colorFamily'];
  hex: string;
  label: string;
}> = [
  { family: 'Cobalt', hex: '#1E40AF', label: 'Cobalt Indigo' },
  { family: 'Saffron', hex: '#D97706', label: 'Marigold Saffron' },
  { family: 'Emerald', hex: '#047857', label: 'Botanical Emerald' },
  { family: 'Crimson', hex: '#DC2626', label: 'Vermilion Crimson' },
  { family: 'Plum', hex: '#6D28D9', label: 'Jamun Plum' },
  { family: 'Multicolor', hex: '#2563EB', label: 'Color Block Multi' },
];

export const SellerStudioModal: React.FC<SellerStudioModalProps> = ({
  lang,
  isOpen,
  onClose,
  products,
  orders,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
  onUpdateOrderStatus,
  onResetCatalog,
}) => {
  const [activeTab, setActiveTab] = useState<'inventory' | 'add' | 'orders'>('inventory');
  const [editingId, setEditingId] = useState<string | null>(null);

  const [name, setName] = useState('');
  const [nameHi, setNameHi] = useState('');
  const [category, setCategory] = useState<Exclude<ProductCategory, 'All'>>('Hoodies');
  const [price, setPrice] = useState('2499');
  const [stock, setStock] = useState('15');
  const [colorFamily, setColorFamily] = useState<Product['colorFamily']>('Cobalt');
  const [colorHex, setColorHex] = useState('#1E40AF');
  const [colorwayName, setColorwayName] = useState('Cobalt Indigo');
  const [silhouette, setSilhouette] = useState<GarmentSilhouette>('hoodie');
  const [sizes, setSizes] = useState<GarmentSize[]>(['S', 'M', 'L', 'XL']);
  const [imageUrl, setImageUrl] = useState('');
  const [description, setDescription] = useState('');
  const [fabric, setFabric] = useState('100% Combed Cotton (380 GSM)');
  const [formMsg, setFormMsg] = useState('');

  if (!isOpen) return null;

  const t = UI_COPY[lang];
  const grossRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const lowStockCount = products.filter((p) => p.stock <= 8).length;

  const resetForm = () => {
    setEditingId(null);
    setName('');
    setNameHi('');
    setCategory('Hoodies');
    setPrice('2499');
    setStock('15');
    setColorFamily('Cobalt');
    setColorHex('#1E40AF');
    setColorwayName('Cobalt Indigo');
    setSilhouette('hoodie');
    setSizes(['S', 'M', 'L', 'XL']);
    setImageUrl('');
    setDescription('');
    setFabric('100% Combed Cotton (380 GSM)');
    setFormMsg('');
  };

  const handleStartEdit = (p: Product) => {
    setEditingId(p.id);
    setName(p.name);
    setNameHi(p.nameHi);
    setCategory(p.category);
    setPrice(String(p.price));
    setStock(String(p.stock));
    setColorFamily(p.colorFamily);
    setColorHex(p.primaryColorHex);
    setColorwayName(p.colorwayName);
    setSilhouette(p.silhouette);
    setSizes(p.sizes);
    setImageUrl(p.imageUrl ?? '');
    setDescription(p.description);
    setFabric(p.fabric);
    setFormMsg('');
    setActiveTab('add');
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const toggleSize = (size: GarmentSize) => {
    setSizes((prev) =>
      prev.includes(size) ? (prev.length > 1 ? prev.filter((s) => s !== size) : prev) : [...prev, size]
    );
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const numericPrice = Math.max(99, Number(price) || 0);
    const numericStock = Math.max(0, Number(stock) || 0);

    if (!name.trim()) {
      setFormMsg(lang === 'en' ? 'Product title is required.' : 'प्रोडक्ट का नाम लिखना आवश्यक है।');
      return;
    }

    const builtProduct: Product = {
      id: editingId ?? `orv-custom-${Date.now()}`,
      sku: editingId
        ? products.find((p) => p.id === editingId)?.sku ?? `ORV-${Date.now().toString().slice(-4)}`
        : `ORV-${Date.now().toString().slice(-4)}`,
      name: name.trim(),
      nameHi: nameHi.trim() || name.trim(),
      category,
      categoryHi: CATEGORY_LABELS[category].hi,
      price: numericPrice,
      stock: numericStock,
      tag: numericStock <= 5 && numericStock > 0 ? 'Low Stock' : 'New Launch',
      tagHi: numericStock <= 5 && numericStock > 0 ? 'कम स्टॉक' : 'नया लॉन्च',
      colorFamily,
      primaryColorHex: colorHex,
      colorwayName: colorwayName.trim() || colorFamily,
      colorwayNameHi: colorwayName.trim() || colorFamily,
      variants: [{ name: colorwayName.trim() || colorFamily, nameHi: colorwayName.trim() || colorFamily, hex: colorHex }],
      sizes,
      imageUrl: imageUrl.trim() || undefined,
      silhouette,
      description:
        description.trim() ||
        'Small-batch ORVIX studio garment crafted with saturated reactive pigment dyes.',
      descriptionHi:
        description.trim() || 'ORVIX स्टूडियो द्वारा छोटे बैच में तैयार प्रीमियम परिधान।',
      fabric: fabric.trim() || '100% Combed Cotton',
      fabricHi: fabric.trim() || '100% कॉम्बेड कॉटन',
      featured: true,
    };

    if (editingId) {
      onUpdateProduct(builtProduct);
    } else {
      onAddProduct(builtProduct);
    }
    resetForm();
    setActiveTab('inventory');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-3 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={t.studioTitle}
      onClick={onClose}
    >
      <div
        className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-[#FAF9F6] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/10 bg-white px-6 py-4">
          <div>
            <h2 className="font-display text-xl font-bold text-[#121316]">{t.studioTitle}</h2>
            <p className="text-xs text-[#525660]">{t.studioSubtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Seller Studio"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-[#525660] hover:bg-[#F2EFE9]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* 4-Column Store KPI Bar */}
        <div className="grid grid-cols-2 divide-x divide-y divide-black/10 border-b border-black/10 bg-white sm:grid-cols-4 sm:divide-y-0">
          <div className="px-5 py-3.5">
            <p className="text-xs text-[#525660]">{lang === 'en' ? 'Total Revenue' : 'कुल बिक्री'}</p>
            <p className="mt-1 text-lg font-bold text-[#121316] tabular-nums">
              ₹{grossRevenue.toLocaleString('en-IN')}
            </p>
          </div>
          <div className="px-5 py-3.5">
            <p className="text-xs text-[#525660]">
              {lang === 'en' ? 'Active Products' : 'कुल प्रोडक्ट्स'}
            </p>
            <p className="mt-1 text-lg font-bold text-[#121316] tabular-nums">{products.length}</p>
          </div>
          <div className="px-5 py-3.5">
            <p className="text-xs text-[#525660]">
              {lang === 'en' ? 'Customer Orders' : 'प्राप्त ऑर्डर्स'}
            </p>
            <p className="mt-1 text-lg font-bold text-[#121316] tabular-nums">{orders.length}</p>
          </div>
          <div className="px-5 py-3.5">
            <p className="text-xs text-[#525660]">
              {lang === 'en' ? 'Low Stock Alerts' : 'कम स्टॉक अलर्ट'}
            </p>
            <p className="mt-1 text-lg font-bold text-[#D97706] tabular-nums">{lowStockCount}</p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/10 bg-[#F2EFE9] px-6 py-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                setActiveTab('inventory');
              }}
              className={`min-h-[38px] cursor-pointer rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'inventory'
                  ? 'bg-[#121316] text-white'
                  : 'bg-white text-[#3F424A] hover:text-[#121316]'
              }`}
            >
              {t.studioTabInventory}
            </button>
            <button
              type="button"
              onClick={() => {
                resetForm();
                setActiveTab('add');
              }}
              className={`inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'add'
                  ? 'bg-[#1D4ED8] text-white'
                  : 'bg-white text-[#3F424A] hover:text-[#121316]'
              }`}
            >
              <Plus className="h-3.5 w-3.5" />
              <span>
                {editingId
                  ? lang === 'en'
                    ? 'Editing Product'
                    : 'प्रोडक्ट संपादित करें'
                  : t.studioTabAdd}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('orders')}
              className={`min-h-[38px] cursor-pointer rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'orders'
                  ? 'bg-[#121316] text-white'
                  : 'bg-white text-[#3F424A] hover:text-[#121316]'
              }`}
            >
              {t.studioTabOrders} ({orders.length})
            </button>
          </div>

          <button
            type="button"
            onClick={onResetCatalog}
            className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg border border-black/15 bg-white px-3 py-1.5 text-xs font-medium text-[#525660] hover:text-[#121316]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{lang === 'en' ? 'Restore Default Catalog' : 'डिफ़ॉल्ट कैटलॉग रीसेट'}</span>
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === 'inventory' && (
            <div className="overflow-x-auto rounded-xl border border-black/10 bg-white">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-black/10 bg-[#FAF9F6] text-xs text-[#525660]">
                  <tr>
                    <th className="px-4 py-3 font-semibold">{lang === 'en' ? 'Product' : 'प्रोडक्ट'}</th>
                    <th className="px-4 py-3 font-semibold">{lang === 'en' ? 'Category' : 'कैटेगरी'}</th>
                    <th className="px-4 py-3 font-semibold">{lang === 'en' ? 'Price' : 'कीमत'}</th>
                    <th className="px-4 py-3 font-semibold">{lang === 'en' ? 'Stock' : 'स्टॉक'}</th>
                    <th className="px-4 py-3 text-right font-semibold">
                      {lang === 'en' ? 'Actions' : 'एक्शन'}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/[0.06]">
                  {products.map((p) => (
                    <tr key={p.id} className="hover:bg-[#FAF9F6]">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-black/10 bg-[#F2EFE9]">
                            <ProductVisual
                              imageUrl={p.imageUrl}
                              silhouette={p.silhouette}
                              colorHex={p.primaryColorHex}
                              alt={p.name}
                            />
                          </div>
                          <div>
                            <p className="font-semibold text-[#121316]">
                              {lang === 'en' ? p.name : p.nameHi}
                            </p>
                            <p className="text-xs text-[#525660]">
                              {p.sku} · {lang === 'en' ? p.colorwayName : p.colorwayNameHi}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-xs text-[#525660]">
                        {lang === 'en' ? p.category : p.categoryHi}
                      </td>
                      <td className="px-4 py-3 font-semibold text-[#121316] tabular-nums">
                        ₹{p.price.toLocaleString('en-IN')}
                      </td>
                      <td className="px-4 py-3 tabular-nums">
                        <span
                          className={`text-xs font-semibold ${
                            p.stock === 0
                              ? 'text-[#DC2626]'
                              : p.stock <= 8
                              ? 'text-[#D97706]'
                              : 'text-[#047857]'
                          }`}
                        >
                          {p.stock} {lang === 'en' ? 'units' : 'पीस'}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleStartEdit(p)}
                            aria-label={`Edit ${p.name}`}
                            className="inline-flex h-9 cursor-pointer items-center gap-1 rounded-lg border border-black/15 px-2.5 text-xs font-medium text-[#121316] hover:bg-[#F2EFE9]"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                            <span>{lang === 'en' ? 'Edit' : 'एडिट'}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteProduct(p.id)}
                            aria-label={`Delete ${p.name}`}
                            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-black/15 text-[#DC2626] hover:bg-[#FEE2E2]"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'add' && (
            <form
              onSubmit={handleSaveProduct}
              className="grid grid-cols-1 gap-6 rounded-xl border border-black/10 bg-white p-6 lg:grid-cols-12"
            >
              <div className="space-y-4 lg:col-span-8">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-[#121316]">
                      {lang === 'en' ? 'Product Title (English)' : 'प्रोडक्ट का नाम (English)'}
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g., Sunset Ochre Oversized Hoodie"
                      className="mt-1.5 min-h-[42px] w-full rounded-lg border border-black/15 px-3.5 text-sm focus:border-[#1D4ED8] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#121316]">
                      {lang === 'en' ? 'Hindi Title (Optional)' : 'हिंदी नाम (वैकल्पिक)'}
                    </label>
                    <input
                      type="text"
                      value={nameHi}
                      onChange={(e) => setNameHi(e.target.value)}
                      placeholder="जैसे, सनसेट ओकर हुडी"
                      className="mt-1.5 min-h-[42px] w-full rounded-lg border border-black/15 px-3.5 text-sm focus:border-[#1D4ED8] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#121316]">
                      {lang === 'en' ? 'Category' : 'कैटेगरी'}
                    </label>
                    <select
                      value={category}
                      onChange={(e) =>
                        setCategory(e.target.value as Exclude<ProductCategory, 'All'>)
                      }
                      className="mt-1.5 min-h-[42px] w-full rounded-lg border border-black/15 bg-white px-3 text-sm focus:border-[#1D4ED8] focus:outline-none"
                    >
                      <option value="Jackets & Knitwear">Jackets & Knitwear</option>
                      <option value="Hoodies">Hoodies</option>
                      <option value="Co-ords">Co-ords</option>
                      <option value="Tees & Tops">Tees & Tops</option>
                      <option value="Accessories">Accessories</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#121316]">
                      {lang === 'en' ? 'Price (₹)' : 'कीमत (₹)'}
                    </label>
                    <input
                      type="number"
                      min={99}
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      className="mt-1.5 min-h-[42px] w-full rounded-lg border border-black/15 px-3.5 text-sm tabular-nums focus:border-[#1D4ED8] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#121316]">
                      {lang === 'en' ? 'Stock Units' : 'स्टॉक संख्या'}
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={stock}
                      onChange={(e) => setStock(e.target.value)}
                      className="mt-1.5 min-h-[42px] w-full rounded-lg border border-black/15 px-3.5 text-sm tabular-nums focus:border-[#1D4ED8] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-[#121316]">
                      {lang === 'en' ? 'Color Family & Swatch' : 'रंग चुनें'}
                    </label>
                    <div className="mt-1.5 flex flex-wrap gap-2">
                      {COLOR_FAMILIES.map((cf) => (
                        <button
                          key={cf.family}
                          type="button"
                          onClick={() => {
                            setColorFamily(cf.family);
                            setColorHex(cf.hex);
                            setColorwayName(cf.label);
                          }}
                          className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium ${
                            colorFamily === cf.family
                              ? 'border-[#121316] bg-[#121316] text-white'
                              : 'border-black/15 bg-white text-[#3F424A]'
                          }`}
                        >
                          <span
                            className="h-3.5 w-3.5 rounded-full border border-white/40"
                            style={{ backgroundColor: cf.hex }}
                          />
                          <span>{cf.family}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#121316]">
                      {lang === 'en' ? 'Custom Shade Hex & Name' : 'कस्टम रंग कोड और नाम'}
                    </label>
                    <div className="mt-1.5 flex items-center gap-2">
                      <input
                        type="color"
                        value={colorHex}
                        onChange={(e) => setColorHex(e.target.value)}
                        aria-label="Pick garment color"
                        className="h-[42px] w-12 cursor-pointer rounded-lg border border-black/15 bg-white p-1"
                      />
                      <input
                        type="text"
                        value={colorwayName}
                        onChange={(e) => setColorwayName(e.target.value)}
                        className="min-h-[42px] flex-1 rounded-lg border border-black/15 px-3 text-sm focus:border-[#1D4ED8] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#121316]">
                    {lang === 'en' ? 'Available Sizes' : 'उपलब्ध साइज'}
                  </label>
                  <div className="mt-1.5 flex flex-wrap gap-2">
                    {ALL_SIZES.map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => toggleSize(sz)}
                        className={`min-h-[38px] min-w-[44px] cursor-pointer rounded-lg border px-3 text-xs font-semibold ${
                          sizes.includes(sz)
                            ? 'border-[#121316] bg-[#121316] text-white'
                            : 'border-black/15 bg-white text-[#525660]'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-[#121316]">
                      {lang === 'en' ? 'Studio Silhouette (if no photo)' : 'डिफ़ॉल्ट डिज़ाइन टेम्पलेट'}
                    </label>
                    <select
                      value={silhouette}
                      onChange={(e) => setSilhouette(e.target.value as GarmentSilhouette)}
                      className="mt-1.5 min-h-[42px] w-full rounded-lg border border-black/15 bg-white px-3 text-sm capitalize focus:border-[#1D4ED8] focus:outline-none"
                    >
                      {SILHOUETTES.map((sil) => (
                        <option key={sil} value={sil}>
                          {sil}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#121316]">
                      {lang === 'en' ? 'Upload Photo or Paste URL' : 'फोटो अपलोड करें या URL डालें'}
                    </label>
                    <div className="mt-1.5 flex items-center gap-2">
                      <input
                        type="text"
                        value={imageUrl.startsWith('data:') ? 'Uploaded image ready' : imageUrl}
                        onChange={(e) => setImageUrl(e.target.value)}
                        placeholder="https://... (optional)"
                        className="min-h-[42px] flex-1 rounded-lg border border-black/15 px-3 text-sm focus:border-[#1D4ED8] focus:outline-none"
                      />
                      <label className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-lg border border-black/15 bg-[#FAF9F6] px-3 text-xs font-semibold text-[#121316] hover:bg-[#EFECE5] whitespace-nowrap shrink-0">
                        <Upload className="h-3.5 w-3.5" />
                        <span>{lang === 'en' ? 'Upload' : 'फोटो'}</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#121316]">
                    {lang === 'en' ? 'Description & Fabric' : 'विवरण और कपड़ा'}
                  </label>
                  <textarea
                    rows={2}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder={
                      lang === 'en'
                        ? 'Describe silhouette, GSM weight, and pigment finish...'
                        : 'कपड़े की क्वालिटी, फिटिंग और रंग की खासियत लिखें...'
                    }
                    className="mt-1.5 w-full rounded-lg border border-black/15 p-3 text-sm focus:border-[#1D4ED8] focus:outline-none"
                  />
                </div>

                {formMsg && (
                  <p className="rounded-lg bg-[#FEE2E2] px-3 py-2 text-xs font-medium text-[#B91C1C]">
                    {formMsg}
                  </p>
                )}

                <div className="flex items-center gap-3 pt-1">
                  <button
                    type="submit"
                    className="min-h-[44px] cursor-pointer rounded-lg bg-[#1D4ED8] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#1E40AF]"
                  >
                    {editingId
                      ? lang === 'en'
                        ? 'Save Product Changes'
                        : 'बदलाव सेव करें'
                      : lang === 'en'
                      ? 'Publish Product to Store'
                      : 'स्टोर में पब्लिश करें'}
                  </button>
                  {editingId && (
                    <button
                      type="button"
                      onClick={() => {
                        resetForm();
                        setActiveTab('inventory');
                      }}
                      className="min-h-[44px] cursor-pointer rounded-lg border border-black/15 px-4 py-2.5 text-sm font-semibold text-[#525660]"
                    >
                      {lang === 'en' ? 'Cancel' : 'रद्द करें'}
                    </button>
                  )}
                </div>
              </div>

              {/* Live Card Preview */}
              <div className="lg:col-span-4">
                <p className="text-xs font-semibold text-[#525660]">
                  {lang === 'en' ? 'Live Storefront Preview' : 'लाइव कार्ड प्रिव्यू'}
                </p>
                <div className="mt-2 overflow-hidden rounded-2xl border border-black/10 bg-[#FAF9F6]">
                  <div className="aspect-[4/3] w-full bg-[#F2EFE9]">
                    {imageUrl ? (
                      <img
                        src={imageUrl}
                        alt="Preview"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <GarmentGraphic silhouette={silhouette} colorHex={colorHex} label={name} />
                    )}
                  </div>
                  <div className="bg-white p-4">
                    <p className="text-xs text-[#525660]">
                      {category} · {colorwayName}
                    </p>
                    <p className="mt-1 text-base font-semibold text-[#121316]">
                      {name || (lang === 'en' ? 'Your Product Name' : 'आपके प्रोडक्ट का नाम')}
                    </p>
                    <p className="mt-2 text-sm font-bold text-[#121316] tabular-nums">
                      ₹{(Number(price) || 0).toLocaleString('en-IN')}
                    </p>
                  </div>
                </div>
              </div>
            </form>
          )}

          {activeTab === 'orders' && (
            <div className="space-y-4">
              {orders.length === 0 ? (
                <div className="rounded-xl border border-black/10 bg-white py-12 text-center">
                  <p className="font-display text-lg font-bold text-[#121316]">
                    {t.noOrdersTitle}
                  </p>
                  <p className="mt-1 text-sm text-[#525660]">
                    {lang === 'en'
                      ? 'New orders placed by shoppers will appear here for fulfillment.'
                      : 'ग्राहकों द्वारा किए गए नए ऑर्डर यहाँ दिखेंगे।'}
                  </p>
                </div>
              ) : (
                orders.map((order) => (
                  <div
                    key={order.id}
                    className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-black/10 bg-white p-5"
                  >
                    <div>
                      <p className="text-sm font-bold text-[#121316] tabular-nums">
                        #{order.orderNumber} · ₹{order.total.toLocaleString('en-IN')}
                      </p>
                      <p className="mt-0.5 text-xs text-[#525660]">
                        {order.shippingAddress.fullName} ({order.shippingAddress.phone}) ·{' '}
                        {order.shippingAddress.city} · {order.paymentMethod}
                      </p>
                      <p className="mt-1 text-xs text-[#3F424A]">
                        {order.items
                          .map((i) => `${i.name} (${i.size} × ${i.quantity})`)
                          .join(', ')}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <select
                        value={order.status}
                        onChange={(e) =>
                          onUpdateOrderStatus(order.id, e.target.value as OrderStatus)
                        }
                        aria-label={`Update status for order ${order.orderNumber}`}
                        className="min-h-[40px] cursor-pointer rounded-lg border border-black/15 bg-[#FAF9F6] px-3 text-xs font-semibold text-[#121316] focus:border-[#1D4ED8] focus:outline-none"
                      >
                        {(['Confirmed', 'Packed', 'Shipped', 'Delivered'] as OrderStatus[]).map(
                          (st) => (
                            <option key={st} value={st}>
                              {ORDER_STATUS_LABELS[st][lang]}
                            </option>
                          )
                        )}
                      </select>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
