import { useEffect, useMemo, useState } from 'react';
import { CartCheckoutDrawer } from './components/CartCheckoutDrawer';
import { ColorCraftSection } from './components/ColorCraftSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { OrdersModal } from './components/OrdersModal';
import { ProductCatalog } from './components/ProductCatalog';
import { ProductDetailModal } from './components/ProductDetailModal';
import { SellerStudioModal } from './components/SellerStudioModal';
import { INITIAL_PRODUCTS } from './data/initialProducts';
import {
  CartItem,
  GarmentSize,
  Language,
  Order,
  OrderStatus,
  PaymentMethod,
  Product,
  ProductCategory,
  ProductColorVariant,
  ShippingAddress,
} from './types/store';

const STORAGE_KEYS = {
  PRODUCTS: 'orvix_products_v1',
  CART: 'orvix_cart_v1',
  ORDERS: 'orvix_orders_v1',
  LANG: 'orvix_lang_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [lang, setLang] = useState<Language>(() => readStorage<Language>(STORAGE_KEYS.LANG, 'en'));
  const [products, setProducts] = useState<Product[]>(() =>
    readStorage<Product[]>(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS)
  );
  const [cart, setCart] = useState<CartItem[]>(() => readStorage<CartItem[]>(STORAGE_KEYS.CART, []));
  const [orders, setOrders] = useState<Order[]>(() =>
    readStorage<Order[]>(STORAGE_KEYS.ORDERS, [])
  );

  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('All');
  const [selectedColor, setSelectedColor] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');

  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [isOrdersOpen, setIsOrdersOpen] = useState(false);
  const [isStudioOpen, setIsStudioOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.LANG, JSON.stringify(lang));
    } catch {
      // Ignore storage quota errors
    }
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
    } catch {
      // Ignore storage quota errors
    }
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors
    }
  }, [orders]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((p) => {
      if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;
      if (selectedColor !== 'All' && p.colorFamily !== selectedColor) return false;
      if (q) {
        const haystack = `${p.name} ${p.nameHi} ${p.category} ${p.colorwayName} ${p.colorFamily} ${p.sku}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return [...list].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  }, [products, selectedCategory, selectedColor, searchQuery, sortBy]);

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);

  const handleAddToCart = (
    product: Product,
    size: GarmentSize,
    variant: ProductColorVariant,
    quantity: number
  ) => {
    const key = `${product.id}__${size}__${variant.name}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          name: product.name,
          nameHi: product.nameHi,
          price: product.price,
          imageUrl: product.imageUrl,
          silhouette: product.silhouette,
          colorName: variant.name,
          colorNameHi: variant.nameHi,
          colorHex: variant.hex,
          size,
          quantity,
        },
      ];
    });
  };

  const handleQuickAdd = (product: Product) => {
    if (product.stock <= 0) return;
    const defaultSize = product.sizes.includes('M') ? 'M' : product.sizes[0] ?? 'Free';
    const defaultVariant = product.variants[0] ?? {
      name: product.colorwayName,
      nameHi: product.colorwayNameHi,
      hex: product.primaryColorHex,
    };
    handleAddToCart(product, defaultSize, defaultVariant, 1);
    setIsBagOpen(true);
  };

  const handleUpdateCartQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const handlePlaceOrder = (
    shippingAddress: ShippingAddress,
    paymentMethod: PaymentMethod
  ): Order => {
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const shippingFee = subtotal >= 2999 ? 0 : 149;
    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      orderNumber: `ORV-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toISOString(),
      items: cart,
      subtotal,
      shippingFee,
      total: subtotal + shippingFee,
      paymentMethod,
      status: 'Confirmed',
      shippingAddress,
    };

    setOrders((prev) => [newOrder, ...prev]);

    // Deduct ordered stock from products
    setProducts((prev) =>
      prev.map((prod) => {
        const boughtQty = cart
          .filter((c) => c.productId === prod.id)
          .reduce((sum, c) => sum + c.quantity, 0);
        if (boughtQty <= 0) return prod;
        return { ...prod, stock: Math.max(0, prod.stock - boughtQty) };
      })
    );

    setCart([]);
    return newOrder;
  };

  const scrollToCollectionWithColor = (color: string) => {
    setSelectedCategory('All');
    setSelectedColor(color);
    const el = document.getElementById('collection');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#121316]">
      <Navbar
        lang={lang}
        onToggleLang={setLang}
        cartCount={cartCount}
        onOpenBag={() => setIsBagOpen(true)}
        onOpenOrders={() => setIsOrdersOpen(true)}
        onOpenStudio={() => setIsStudioOpen(true)}
      />

      <main>
        <HeroSection
          lang={lang}
          onOpenStudio={() => setIsStudioOpen(true)}
          onSelectColorFilter={scrollToCollectionWithColor}
        />

        <ProductCatalog
          lang={lang}
          products={filteredProducts}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          selectedColor={selectedColor}
          onSelectColor={setSelectedColor}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          sortBy={sortBy}
          onSortChange={setSortBy}
          onViewProduct={setActiveProduct}
          onQuickAdd={handleQuickAdd}
        />

        <ColorCraftSection
          lang={lang}
          selectedColor={selectedColor}
          onSelectColorAndScroll={scrollToCollectionWithColor}
        />
      </main>

      <Footer
        lang={lang}
        onToggleLang={setLang}
        onOpenStudio={() => setIsStudioOpen(true)}
        onOpenOrders={() => setIsOrdersOpen(true)}
      />

      <ProductDetailModal
        lang={lang}
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartCheckoutDrawer
        lang={lang}
        isOpen={isBagOpen}
        onClose={() => setIsBagOpen(false)}
        items={cart}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onPlaceOrder={handlePlaceOrder}
        onOpenOrders={() => setIsOrdersOpen(true)}
      />

      <OrdersModal
        lang={lang}
        isOpen={isOrdersOpen}
        onClose={() => setIsOrdersOpen(false)}
        orders={orders}
      />

      <SellerStudioModal
        lang={lang}
        isOpen={isStudioOpen}
        onClose={() => setIsStudioOpen(false)}
        products={products}
        orders={orders}
        onAddProduct={(prod) => setProducts((prev) => [prod, ...prev])}
        onUpdateProduct={(updated) =>
          setProducts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)))
        }
        onDeleteProduct={(id) => setProducts((prev) => prev.filter((p) => p.id !== id))}
        onUpdateOrderStatus={(orderId, status: OrderStatus) =>
          setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)))
        }
        onResetCatalog={() => setProducts(INITIAL_PRODUCTS)}
      />
    </div>
  );
}
