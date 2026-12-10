import { Language, OrderStatus, ProductCategory } from '../types/store';

export const CATEGORY_LABELS: Record<ProductCategory, { en: string; hi: string }> = {
  All: { en: 'All Pieces', hi: 'सभी कपड़े' },
  'Jackets & Knitwear': { en: 'Jackets & Knits', hi: 'जैकेट और निटवेयर' },
  Hoodies: { en: 'Hoodies', hi: 'हुडीज़' },
  'Co-ords': { en: 'Co-ord Sets', hi: 'को-ऑर्ड सेट' },
  'Tees & Tops': { en: 'Tees & Tops', hi: 'टी-शर्ट और टॉप' },
  Accessories: { en: 'Accessories', hi: 'एक्सेसरीज़' },
};

export const ORDER_STATUS_LABELS: Record<OrderStatus, { en: string; hi: string }> = {
  Confirmed: { en: 'Confirmed — Preparing Shipment', hi: 'कन्फर्म — पैकिंग की तैयारी' },
  Packed: { en: 'Packed at Atelier', hi: 'स्टूडियो में पैक हो गया' },
  Shipped: { en: 'In Transit via Express Courier', hi: 'डिलीवरी के लिए रवाना' },
  Delivered: { en: 'Delivered', hi: 'डिलीवर हो गया' },
};

export const UI_COPY: Record<
  Language,
  {
    promoText: string;
    navCollection: string;
    navCraft: string;
    navOrders: string;
    navStudio: string;
    bagLabel: string;
    heroKicker: string;
    heroTitle: string;
    heroSubtitle: string;
    heroPrimaryCta: string;
    heroSecondaryCta: string;
    proof1Title: string;
    proof1Desc: string;
    proof2Title: string;
    proof2Desc: string;
    proof3Title: string;
    proof3Desc: string;
    proof4Title: string;
    proof4Desc: string;
    catalogTitle: string;
    catalogSubtitle: string;
    searchPlaceholder: string;
    allColors: string;
    sortFeatured: string;
    sortLowHigh: string;
    sortHighLow: string;
    quickAdd: string;
    viewPiece: string;
    outOfStock: string;
    inStock: string;
    left: string;
    noMatchesTitle: string;
    noMatchesDesc: string;
    clearFilters: string;
    craftKicker: string;
    craftTitle: string;
    craftDesc: string;
    craftHint: string;
    selectSize: string;
    selectColor: string;
    fabricCare: string;
    addToBag: string;
    addedToBag: string;
    yourBag: string;
    emptyBagTitle: string;
    emptyBagDesc: string;
    continueShopping: string;
    freeShippingUnlocked: string;
    freeShippingRemaining: string;
    subtotal: string;
    shipping: string;
    free: string;
    total: string;
    proceedCheckout: string;
    checkoutTitle: string;
    backToBag: string;
    deliveryDetails: string;
    fullName: string;
    phoneNumber: string;
    streetAddress: string;
    city: string;
    pincode: string;
    paymentMethod: string;
    upiLabel: string;
    cardLabel: string;
    codLabel: string;
    codNote: string;
    placeOrder: string;
    orderSuccessTitle: string;
    orderSuccessDesc: string;
    trackOrder: string;
    ordersTitle: string;
    noOrdersTitle: string;
    noOrdersDesc: string;
    studioTitle: string;
    studioSubtitle: string;
    studioTabInventory: string;
    studioTabAdd: string;
    studioTabOrders: string;
    footerTagline: string;
    newsletterTitle: string;
    newsletterPlaceholder: string;
    newsletterButton: string;
    newsletterThanks: string;
  }
> = {
  en: {
    promoText: 'ORVIX Chromatic Drop 2026 Live · Free Pan-India Express Shipping above ₹2,999',
    navCollection: 'Collection',
    navCraft: 'Color Craft',
    navOrders: 'Orders',
    navStudio: 'Sell Studio',
    bagLabel: 'Bag',
    heroKicker: 'ORVIX Apparel House · Mumbai & Jaipur Chromatic Drop 2026',
    heroTitle: 'Vibrant chromatic tailoring, built for bold street presence.',
    heroSubtitle:
      'ORVIX crafts small-batch 400 GSM cotton hoodies, organic linen co-ords, and color-blocked outerwear dyed in saturated cobalt, marigold saffron, emerald, and vermilion.',
    heroPrimaryCta: 'Shop ORVIX Drop',
    heroSecondaryCta: 'Open Seller Studio',
    proof1Title: '380–420 GSM Cotton',
    proof1Desc: 'Pre-shrunk heavyweight weaves engineered by ORVIX to hold drape.',
    proof2Title: '48-Hour Studio Dispatch',
    proof2Desc: 'Quality-checked and shipped directly from our Mumbai & Jaipur ateliers.',
    proof3Title: 'Cash on Delivery & UPI',
    proof3Desc: 'Zero hidden charges with 14-day effortless size exchanges.',
    proof4Title: 'Reactive Pigment Dyes',
    proof4Desc: 'Color-fast washes tested across 40+ laundry cycles.',
    catalogTitle: 'ORVIX Chromatic Catalog',
    catalogSubtitle: 'Filter by garment silhouette or tap a pigment swatch to explore signature ORVIX colorways.',
    searchPlaceholder: 'Search jackets, hoodies, cobalt...',
    allColors: 'All Pigments',
    sortFeatured: 'Sort: Featured',
    sortLowHigh: 'Price: Low to High',
    sortHighLow: 'Price: High to Low',
    quickAdd: 'Quick Add',
    viewPiece: 'Select Size',
    outOfStock: 'Sold Out',
    inStock: 'In Stock',
    left: 'left',
    noMatchesTitle: 'No garments match these filters',
    noMatchesDesc: 'Try clearing your color or search filter to view the complete collection.',
    clearFilters: 'Reset Filters',
    craftKicker: 'Color Architecture',
    craftTitle: 'Every shade is mixed in small dye vats for unmistakable depth.',
    craftDesc:
      'Select any pigment block below to filter the live catalog by color family—from sunlit marigold saffron to deep coastal cobalt and botanical emerald.',
    craftHint: 'Click a pigment block to filter the store',
    selectSize: 'Select Size',
    selectColor: 'Colorway',
    fabricCare: 'Fabric & Construction',
    addToBag: 'Add to Bag',
    addedToBag: 'Added to Bag',
    yourBag: 'Shopping Bag',
    emptyBagTitle: 'Your shopping bag is empty',
    emptyBagDesc: 'Explore vibrant hoodies, linen co-ords, and statement outerwear to begin.',
    continueShopping: 'Browse Collection',
    freeShippingUnlocked: 'Complimentary express shipping unlocked',
    freeShippingRemaining: 'Add ₹{amount} more for complimentary express shipping',
    subtotal: 'Subtotal',
    shipping: 'Express Shipping',
    free: 'Free',
    total: 'Total Payable',
    proceedCheckout: 'Proceed to Checkout',
    checkoutTitle: 'Express Checkout',
    backToBag: 'Back to Bag',
    deliveryDetails: 'Delivery Address',
    fullName: 'Full Name',
    phoneNumber: 'Mobile Number (10 digits)',
    streetAddress: 'House / Street / Landmark',
    city: 'City & State',
    pincode: 'PIN Code (6 digits)',
    paymentMethod: 'Payment Method',
    upiLabel: 'UPI / QR Instant Pay',
    cardLabel: 'Credit or Debit Card',
    codLabel: 'Cash on Delivery (COD)',
    codNote: 'Pay ₹{total} in cash or UPI upon doorstep delivery. Free delivery above ₹2,999.',
    placeOrder: 'Confirm Order',
    orderSuccessTitle: 'Order Confirmed',
    orderSuccessDesc: 'Your order is confirmed and queued at our atelier for dispatch.',
    trackOrder: 'View My Orders',
    ordersTitle: 'Your Orders',
    noOrdersTitle: 'No orders placed yet',
    noOrdersDesc: 'Orders you place in checkout will appear here with live tracking stages.',
    studioTitle: 'Seller Studio',
    studioSubtitle: 'Add new clothing products, update inventory or pricing, and manage incoming customer orders.',
    studioTabInventory: 'Product Inventory',
    studioTabAdd: 'Add New Product',
    studioTabOrders: 'Customer Orders',
    footerTagline: 'ORVIX Apparel House — vivid contemporary streetwear and tailored essentials crafted across Mumbai and Jaipur.',
    newsletterTitle: 'Get early access to new pigment drops',
    newsletterPlaceholder: 'Enter your email address',
    newsletterButton: 'Subscribe',
    newsletterThanks: 'Subscribed — watch your inbox for the next color drop.',
  },
  hi: {
    promoText: 'ORVIX क्रोमैटिक ड्रॉप 2026 लाइव · ₹2,999 से ऊपर पूरे भारत में मुफ़्त एक्सप्रेस शिपिंग',
    navCollection: 'कलेक्शन',
    navCraft: 'रंग शिल्प',
    navOrders: 'मेरे ऑर्डर',
    navStudio: 'सेलर स्टूडियो',
    bagLabel: 'बैग',
    heroKicker: 'ORVIX अपैरल हाउस · मुंबई और जयपुर क्रोमैटिक एडिशन 2026',
    heroTitle: 'बोल्ड रंगों की आधुनिक पहचान, रोज़मर्रा के स्ट्रीटवेयर के साथ।',
    heroSubtitle:
      'ORVIX आपके लिए लाता है 400 GSM हैवीवेट कॉम्बेड कॉटन हुडीज़, ऑर्गेनिक लिनेन को-ऑर्ड्स और कोबाल्ट ब्लू, केसरिया, पन्ना हरा व सिंदूरी लाल रंगों में तैयार प्रीमियम परिधान।',
    heroPrimaryCta: 'ORVIX कलेक्शन देखें',
    heroSecondaryCta: 'सेलर स्टूडियो खोलें',
    proof1Title: '380–420 GSM कॉम्बेड कॉटन',
    proof1Desc: 'ORVIX द्वारा तैयार मोटा और टिकाऊ कपड़ा जो फिटिंग बरकरार रखे।',
    proof2Title: '48 घंटे में डिस्पैच',
    proof2Desc: 'हमारे मुंबई और जयपुर स्टूडियो से सीधे तेज़ शिपिंग।',
    proof3Title: 'कैश ऑन डिलीवरी व UPI',
    proof3Desc: '14 दिन की आसान एक्सचेंज सुविधा, कोई छिपा शुल्क नहीं।',
    proof4Title: 'पक्के और चमकदार रंग',
    proof4Desc: '40+ धुलाई के बाद भी रंग फीका न पड़ने की गारंटी।',
    catalogTitle: 'ORVIX क्रोमैटिक कैटलॉग',
    catalogSubtitle: 'अपनी पसंद की कैटेगरी चुनें या रंग पर क्लिक करके ORVIX के एक्सक्लूसिव परिधान खोजें।',
    searchPlaceholder: 'जैकेट, हुडी, कोबाल्ट खोजें...',
    allColors: 'सभी रंग',
    sortFeatured: 'क्रम: प्रमुख',
    sortLowHigh: 'कीमत: कम से ज़्यादा',
    sortHighLow: 'कीमत: ज़्यादा से कम',
    quickAdd: 'बैग में डालें',
    viewPiece: 'साइज चुनें',
    outOfStock: 'स्टॉक समाप्त',
    inStock: 'उपलब्ध',
    left: 'बचे हैं',
    noMatchesTitle: 'इस फ़िल्टर में कोई कपड़ा नहीं मिला',
    noMatchesDesc: 'सभी प्रोडक्ट देखने के लिए फ़िल्टर रीसेट करें।',
    clearFilters: 'फ़िल्टर हटाएँ',
    craftKicker: 'रंगों की कारीगरी',
    craftTitle: 'हर रंग को छोटे बैच में ख़ास गहराई के साथ रंगा जाता है।',
    craftDesc:
      'नीचे किसी भी रंग के ब्लॉक पर क्लिक करें और सीधे उस रंग के सारे परिधान देखें—केसरिया से लेकर कोबाल्ट ब्लू और पन्ना हरे तक।',
    craftHint: 'स्टोर फ़िल्टर करने के लिए किसी रंग पर क्लिक करें',
    selectSize: 'साइज चुनें',
    selectColor: 'रंग विकल्प',
    fabricCare: 'कपड़ा और देखभाल',
    addToBag: 'बैग में जोड़ें',
    addedToBag: 'बैग में जुड़ गया',
    yourBag: 'शॉपिंग बैग',
    emptyBagTitle: 'आपका शॉपिंग बैग खाली है',
    emptyBagDesc: 'शुरुआत करने के लिए हमारे रंगीन हुडीज़, जैकेट्स और को-ऑर्ड्स देखें।',
    continueShopping: 'कलेक्शन देखें',
    freeShippingUnlocked: 'मुफ़्त एक्सप्रेस शिपिंग अनलॉक हो गई है',
    freeShippingRemaining: 'मुफ़्त शिपिंग के लिए ₹{amount} और जोड़ें',
    subtotal: 'कुल कीमत',
    shipping: 'एक्सप्रेस शिपिंग',
    free: 'मुफ़्त',
    total: 'कुल भुगतान',
    proceedCheckout: 'चेकआउट करें',
    checkoutTitle: 'एक्सप्रेस चेकआउट',
    backToBag: 'बैग पर वापस जाएँ',
    deliveryDetails: 'डिलीवरी का पता',
    fullName: 'पूरा नाम',
    phoneNumber: 'मोबाइल नंबर (10 अंक)',
    streetAddress: 'मकान नंबर / गली / पता',
    city: 'शहर और राज्य',
    pincode: 'पिन कोड (6 अंक)',
    paymentMethod: 'भुगतान का तरीका',
    upiLabel: 'UPI / क्यूआर तुरंत भुगतान',
    cardLabel: 'क्रेडिट या डेबिट कार्ड',
    codLabel: 'कैश ऑन डिलीवरी (COD)',
    codNote: 'डिलीवरी के समय ₹{total} नकद या UPI से दें। ₹2,999 से ऊपर डिलीवरी मुफ़्त।',
    placeOrder: 'ऑर्डर कन्फर्म करें',
    orderSuccessTitle: 'ऑर्डर कन्फर्म हो गया',
    orderSuccessDesc: 'आपका ऑर्डर स्वीकार कर लिया गया है और जल्द ही डिस्पैच किया जाएगा।',
    trackOrder: 'मेरे ऑर्डर देखें',
    ordersTitle: 'आपके ऑर्डर',
    noOrdersTitle: 'अभी तक कोई ऑर्डर नहीं',
    noOrdersDesc: 'चेकआउट में किए गए सभी ऑर्डर यहाँ लाइव स्टेटस के साथ दिखेंगे।',
    studioTitle: 'सेलर स्टूडियो',
    studioSubtitle: 'अपने ब्रांड के नए प्रोडक्ट्स जोड़ें, कीमत या स्टॉक बदलें, और ग्राहकों के ऑर्डर मैनेज करें।',
    studioTabInventory: 'प्रोडक्ट इन्वेंटरी',
    studioTabAdd: 'नया प्रोडक्ट जोड़ें',
    studioTabOrders: 'ग्राहकों के ऑर्डर',
    footerTagline: 'ORVIX अपैरल हाउस — मुंबई और जयपुर में छोटे बैच में तैयार रंगीन और आधुनिक स्ट्रीटवेयर।',
    newsletterTitle: 'नए कलर ड्रॉप की जानकारी सबसे पहले पाएँ',
    newsletterPlaceholder: 'अपना ईमेल लिखें',
    newsletterButton: 'सब्सक्राइब',
    newsletterThanks: 'धन्यवाद! अगले कलर ड्रॉप की सूचना आपको ईमेल पर मिलेगी।',
  },
};
