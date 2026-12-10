import React from 'react';
import { Plus, Search, SlidersHorizontal } from 'lucide-react';
import { CATEGORY_LABELS, UI_COPY } from '../data/i18n';
import { Language, Product, ProductCategory } from '../types/store';
import { ProductVisual } from './GarmentGraphic';

interface ProductCatalogProps {
  lang: Language;
  products: Product[];
  selectedCategory: ProductCategory;
  onSelectCategory: (cat: ProductCategory) => void;
  selectedColor: string;
  onSelectColor: (color: string) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  sortBy: 'featured' | 'price-asc' | 'price-desc';
  onSortChange: (sort: 'featured' | 'price-asc' | 'price-desc') => void;
  onViewProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

const CATEGORIES: ProductCategory[] = [
  'All',
  'Jackets & Knitwear',
  'Hoodies',
  'Co-ords',
  'Tees & Tops',
  'Accessories',
];

const COLOR_FILTERS = [
  { id: 'All', hex: 'linear-gradient(135deg,#1E40AF,#D97706,#047857,#DC2626)', en: 'All', hi: 'सभी' },
  { id: 'Cobalt', hex: '#1E40AF', en: 'Cobalt', hi: 'कोबाल्ट' },
  { id: 'Saffron', hex: '#D97706', en: 'Saffron', hi: 'केसरिया' },
  { id: 'Emerald', hex: '#047857', en: 'Emerald', hi: 'पन्ना' },
  { id: 'Crimson', hex: '#DC2626', en: 'Crimson', hi: 'सिंदूरी' },
  { id: 'Plum', hex: '#6D28D9', en: 'Plum', hi: 'जामुनी' },
  { id: 'Multicolor', hex: 'conic-gradient(#1E40AF, #D97706, #047857, #1E40AF)', en: 'Multi', hi: 'मल्टी' },
];

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  lang,
  products,
  selectedCategory,
  onSelectCategory,
  selectedColor,
  onSelectColor,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  onViewProduct,
  onQuickAdd,
}) => {
  const t = UI_COPY[lang];

  const formatPrice = (amount: number) => `₹${amount.toLocaleString('en-IN')}`;

  return (
    <section
      id="collection"
      className="mx-auto max-w-[1440px] border-t border-black/10 px-4 py-14 sm:px-8 lg:py-20"
    >
      {/* Header Row */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h2
            className="font-display text-3xl font-bold tracking-tight text-[#121316] sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            {t.catalogTitle}
          </h2>
          <p className="mt-2 max-w-2xl text-[15px] text-[#525660]">{t.catalogSubtitle}</p>
        </div>

        {/* Search & Sort Controls */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative min-w-[220px] flex-1 sm:w-64 sm:flex-none">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#525660]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={t.searchPlaceholder}
              aria-label={t.searchPlaceholder}
              className="min-h-[42px] w-full rounded-lg border border-black/15 bg-white pr-3.5 pl-10 text-sm text-[#121316] placeholder:text-[#767A85] focus:border-[#1D4ED8] focus:outline-none"
            />
          </div>

          <div className="relative">
            <SlidersHorizontal className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#525660]" />
            <select
              value={sortBy}
              onChange={(e) =>
                onSortChange(e.target.value as 'featured' | 'price-asc' | 'price-desc')
              }
              aria-label="Sort products"
              className="min-h-[42px] cursor-pointer rounded-lg border border-black/15 bg-white pr-8 pl-8 text-sm font-medium text-[#121316] focus:border-[#1D4ED8] focus:outline-none"
            >
              <option value="featured">{t.sortFeatured}</option>
              <option value="price-asc">{t.sortLowHigh}</option>
              <option value="price-desc">{t.sortHighLow}</option>
            </select>
          </div>
        </div>
      </div>

      {/* Category Tabs + Color Swatch Filter Strip */}
      <div className="mt-7 flex flex-col justify-between gap-4 border-b border-black/10 pb-5 lg:flex-row lg:items-center">
        <div className="flex flex-wrap items-center gap-1.5 rounded-xl bg-[#EFECE5] p-1">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => onSelectCategory(category)}
                className={`min-h-[38px] cursor-pointer rounded-lg px-3.5 py-2 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-white text-[#121316] shadow-xs'
                    : 'text-[#525660] hover:text-[#121316]'
                }`}
              >
                {CATEGORY_LABELS[category][lang]}
              </button>
            );
          })}
        </div>

        {/* Functional Color Filter Swatches */}
        <div className="flex flex-wrap items-center gap-2">
          {COLOR_FILTERS.map((c) => {
            const isActive = selectedColor === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => onSelectColor(c.id)}
                className={`inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium transition-all duration-150 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'border-[#121316] bg-[#121316] text-white'
                    : 'border-black/15 bg-white text-[#3F424A] hover:border-black/35'
                }`}
              >
                <span
                  className="h-3.5 w-3.5 rounded-full border border-black/15 shrink-0"
                  style={{ background: c.hex }}
                  aria-hidden="true"
                />
                <span>{lang === 'en' ? c.en : c.hi}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Product Grid */}
      {products.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-black/10 bg-white px-6 py-16 text-center">
          <h3 className="font-display text-xl font-bold text-[#121316]">{t.noMatchesTitle}</h3>
          <p className="mt-2 text-sm text-[#525660]">{t.noMatchesDesc}</p>
          <button
            type="button"
            onClick={() => {
              onSelectCategory('All');
              onSelectColor('All');
              onSearchChange('');
            }}
            className="mt-5 inline-flex min-h-[42px] cursor-pointer items-center rounded-lg bg-[#121316] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
          >
            {t.clearFilters}
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {products.map((product) => {
            const displayName = lang === 'en' ? product.name : product.nameHi;
            const displayCategory = lang === 'en' ? product.category : product.categoryHi;
            const displayColor = lang === 'en' ? product.colorwayName : product.colorwayNameHi;
            const displayTag = lang === 'en' ? product.tag : product.tagHi;
            const isOutOfStock = product.stock <= 0;

            return (
              <article
                key={product.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-black/10 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(18,19,22,0.08)]"
              >
                {/* 65-75% Uniform Image Stage */}
                <div
                  onClick={() => onViewProduct(product)}
                  className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden bg-[#F2EFE9]"
                >
                  <ProductVisual
                    imageUrl={product.imageUrl}
                    silhouette={product.silhouette}
                    colorHex={product.primaryColorHex}
                    alt={displayName}
                    className="transition-transform duration-300 group-hover:scale-[1.03]"
                  />

                  {/* Quick Add Action on Hover / Touch */}
                  <button
                    type="button"
                    disabled={isOutOfStock}
                    onClick={(e) => {
                      e.stopPropagation();
                      onQuickAdd(product);
                    }}
                    className="absolute right-3 bottom-3 inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg bg-[#121316]/92 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-xs transition-all duration-150 hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:bg-black/40 whitespace-nowrap shrink-0"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>{isOutOfStock ? t.outOfStock : t.quickAdd}</span>
                  </button>
                </div>

                {/* Clean Card Metadata (Zero-Pill Discipline) */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs text-[#525660]">
                      <span>{displayCategory}</span>
                      <span aria-hidden="true">·</span>
                      <span>{displayColor}</span>
                      {displayTag && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-medium text-[#1D4ED8]">{displayTag}</span>
                        </>
                      )}
                    </div>

                    <h3 className="mt-1.5">
                      <button
                        type="button"
                        onClick={() => onViewProduct(product)}
                        className="cursor-pointer text-left text-base font-semibold text-[#121316] transition-colors hover:text-[#1D4ED8]"
                      >
                        {displayName}
                      </button>
                    </h3>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-black/[0.06] pt-3.5">
                    <div className="flex items-baseline gap-2">
                      <span className="text-[15px] font-bold text-[#121316] tabular-nums">
                        {formatPrice(product.price)}
                      </span>
                      {product.compareAtPrice && product.compareAtPrice > product.price && (
                        <span className="text-xs text-[#767A85] line-through tabular-nums">
                          {formatPrice(product.compareAtPrice)}
                        </span>
                      )}
                    </div>

                    {/* Variant Swatches */}
                    <div className="flex items-center gap-1.5">
                      {product.variants.map((v) => (
                        <span
                          key={v.name}
                          title={lang === 'en' ? v.name : v.nameHi}
                          className="h-3.5 w-3.5 rounded-full border border-black/15"
                          style={{ backgroundColor: v.hex }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};
