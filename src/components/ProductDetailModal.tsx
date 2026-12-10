import React, { useEffect, useState } from 'react';
import { Check, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { UI_COPY } from '../data/i18n';
import { GarmentSize, Language, Product, ProductColorVariant } from '../types/store';
import { ProductVisual } from './GarmentGraphic';

interface ProductDetailModalProps {
  lang: Language;
  product: Product | null;
  onClose: () => void;
  onAddToCart: (
    product: Product,
    size: GarmentSize,
    variant: ProductColorVariant,
    quantity: number
  ) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  lang,
  product,
  onClose,
  onAddToCart,
}) => {
  const [selectedSize, setSelectedSize] = useState<GarmentSize>('M');
  const [selectedVariant, setSelectedVariant] = useState<ProductColorVariant | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[0] ?? 'M');
      setSelectedVariant(
        product.variants[0] ?? {
          name: product.colorwayName,
          nameHi: product.colorwayNameHi,
          hex: product.primaryColorHex,
        }
      );
      setQuantity(1);
      setJustAdded(false);
    }
  }, [product]);

  if (!product) return null;

  const t = UI_COPY[lang];
  const displayName = lang === 'en' ? product.name : product.nameHi;
  const displayCategory = lang === 'en' ? product.category : product.categoryHi;
  const displayDesc = lang === 'en' ? product.description : product.descriptionHi;
  const displayFabric = lang === 'en' ? product.fabric : product.fabricHi;
  const activeVariant = selectedVariant ?? {
    name: product.colorwayName,
    nameHi: product.colorwayNameHi,
    hex: product.primaryColorHex,
  };
  const isOutOfStock = product.stock <= 0;

  const handleAdd = () => {
    if (isOutOfStock) return;
    onAddToCart(product, selectedSize, activeVariant, quantity);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1600);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-3 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={displayName}
      onClick={onClose}
    >
      <div
        className="relative grid max-h-[92vh] w-full max-w-4xl grid-cols-1 overflow-y-auto rounded-2xl bg-[#FAF9F6] shadow-2xl md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-black/10 bg-white text-[#121316] transition-colors hover:bg-[#121316] hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Left Image Stage */}
        <div className="bg-[#F2EFE9] md:col-span-6">
          <div className="aspect-[4/3] h-full w-full md:aspect-auto md:min-h-[460px]">
            <ProductVisual
              imageUrl={product.imageUrl}
              silhouette={product.silhouette}
              colorHex={activeVariant.hex}
              alt={displayName}
            />
          </div>
        </div>

        {/* Right Contiguous Purchase Module */}
        <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#525660]">
              <span>{displayCategory}</span>
              <span aria-hidden="true">·</span>
              <span>{product.sku}</span>
              <span aria-hidden="true">·</span>
              <span className={isOutOfStock ? 'font-semibold text-[#DC2626]' : 'font-semibold text-[#047857]'}>
                {isOutOfStock ? t.outOfStock : `${t.inStock} (${product.stock} ${t.left})`}
              </span>
            </div>

            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#121316] sm:text-3xl">
              {displayName}
            </h2>

            <div className="mt-3 flex items-baseline gap-3">
              <span className="text-2xl font-bold text-[#121316] tabular-nums">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              {product.compareAtPrice && product.compareAtPrice > product.price && (
                <span className="text-sm text-[#767A85] line-through tabular-nums">
                  ₹{product.compareAtPrice.toLocaleString('en-IN')}
                </span>
              )}
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#454852]">{displayDesc}</p>

            {/* Colorway Selector */}
            <div className="mt-6">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#121316]">{t.selectColor}</span>
                <span className="text-[#525660]">
                  {lang === 'en' ? activeVariant.name : activeVariant.nameHi}
                </span>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2.5">
                {product.variants.map((variant) => {
                  const active = variant.name === activeVariant.name;
                  return (
                    <button
                      key={variant.name}
                      type="button"
                      onClick={() => setSelectedVariant(variant)}
                      className={`inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium transition-all ${
                        active
                          ? 'border-[#121316] bg-white text-[#121316] shadow-xs'
                          : 'border-black/15 bg-transparent text-[#525660] hover:border-black/35'
                      }`}
                    >
                      <span
                        className="h-4 w-4 rounded-full border border-black/15"
                        style={{ backgroundColor: variant.hex }}
                      />
                      <span>{lang === 'en' ? variant.name : variant.nameHi}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size Selector */}
            <div className="mt-5">
              <span className="block text-xs font-semibold text-[#121316]">{t.selectSize}</span>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {product.sizes.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`min-h-[40px] min-w-[48px] cursor-pointer rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                        active
                          ? 'border-[#121316] bg-[#121316] text-white'
                          : 'border-black/15 bg-white text-[#121316] hover:border-black/40'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Fabric Note */}
            <div className="mt-5 border-t border-black/10 pt-4">
              <p className="text-xs font-semibold text-[#121316]">{t.fabricCare}</p>
              <p className="mt-1 text-xs leading-relaxed text-[#525660]">{displayFabric}</p>
            </div>
          </div>

          {/* Quantity + Primary Buy Action */}
          <div className="mt-6 flex items-center gap-3 border-t border-black/10 pt-5">
            <div className="flex min-h-[44px] items-center rounded-lg border border-black/15 bg-white">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="flex h-11 w-10 cursor-pointer items-center justify-center text-[#121316] hover:bg-[#F2EFE9]"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="w-8 text-center text-sm font-semibold tabular-nums">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(Math.max(1, product.stock), q + 1))}
                aria-label="Increase quantity"
                className="flex h-11 w-10 cursor-pointer items-center justify-center text-[#121316] hover:bg-[#F2EFE9]"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>

            <button
              type="button"
              disabled={isOutOfStock}
              onClick={handleAdd}
              className={`flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold text-white transition-colors disabled:cursor-not-allowed disabled:bg-black/30 ${
                justAdded ? 'bg-[#047857]' : 'bg-[#1D4ED8] hover:bg-[#1E40AF]'
              }`}
            >
              {justAdded ? <Check className="h-4 w-4" /> : <ShoppingBag className="h-4 w-4" />}
              <span>{isOutOfStock ? t.outOfStock : justAdded ? t.addedToBag : t.addToBag}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
