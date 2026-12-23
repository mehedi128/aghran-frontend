import React, { useState, useMemo, useEffect, useRef } from 'react';
import { 
  Phone, 
  MessageCircle, 
  CheckCircle2, 
  Truck, 
  ShieldCheck, 
  Star, 
  Sparkles, 
  Flame, 
  ArrowUpRight, 
  Lock,
  ShoppingBag,
  Gift,
  Heart,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { getNextOrderNumber } from '../../services/orderNumberService';
import { normalizeBdPhone, isValidBdMobile } from '../../utils/phone';
import { ProductVariant, CartItem, OrderCustomerInfo } from '../../types';
import { sendUtsabComboOrderToGoogleSheet } from '../../services/googleSheetsService';
import { trackLandingEvent } from '../../services/facebookTrackingService';

// Product & Showcase Images (small WebP copies made for this page; originals stay for other pages)
import utsabComboImg from '../../assets/images/utsab-opt/hero.webp';
import pataNokshiImg1 from '../../assets/images/utsab-opt/item_nokshi.webp';
import jhinukNokshiImg from '../../assets/images/utsab-opt/item_jhinuk.webp';
import puliPithaImg from '../../assets/images/utsab-opt/item_puli.webp';
import narikelNaruImg from '../../assets/images/utsab-opt/item_naru.webp';
import utsab1kgPreviewImg from '../../assets/images/utsab-opt/pkg_utsab1kg.webp';
import charPithaComboImg from '../../assets/images/utsab-opt/pkg_charpitha.webp';
import tinPithaComboImg from '../../assets/images/utsab-opt/pkg_tinpitha.webp';
import puliNaru1kgPreviewImg from '../../assets/images/utsab-opt/pkg_pulinaru1kg.webp';
import puliNaru500gPreviewImg from '../../assets/images/utsab-opt/pkg_pulinaru500g.webp';

// Brand logo
import aghranLogoImg from '../../assets/images/aghran_logo.svg';

// Real customer review screenshots
import reviewMessengerImg from '../../assets/images/utsab-opt/review_messenger.webp';
import reviewWhatsappImg from '../../assets/images/utsab-opt/review_whatsapp.webp';
import reviewFacebookImg from '../../assets/images/utsab-opt/review_facebook.webp';

// Clean SVG WhatsApp Icon
const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
  </svg>
);

interface ComboPackageOption {
  id: string;
  productId: string;
  name: string;
  nameEnglish: string;
  weight: string;
  weightKg: number;
  price: number;
  originalPrice: number;
  savings: number;
  image: string;
  badge?: string;
  description?: string;
  freeDelivery?: boolean;
  highlight?: boolean;
  /** Customer picks one of these for the pack; the pick is added to the item name in the order */
  choices?: string[];
}

export const UtsabComboLandingPage: React.FC = () => {
  const { products, placeOrder } = useStore();

  // Utsab Combo Package Options (1 KG is primary & default)
  const packages: ComboPackageOption[] = useMemo(() => [
    {
      id: 'opt-utsab-1kg',
      productId: 'pitha-combo-pack',
      name: 'উৎসব কম্বো প্যাক (১ কেজি)',
      nameEnglish: 'Utsab Combo Pack (1 kg)',
      description: 'নকশি ২৫০ গ্রাম + ঝিনুক ২৫০ গ্রাম + নারিকেল পুলি ২৫০ গ্রাম + নারিকেল নাড়ু ২৫০ গ্রাম',
      weight: '1 kg',
      weightKg: 1,
      price: 1099,
      originalPrice: 1250,
      savings: 151,
      image: utsab1kgPreviewImg,
      badge: '🚚 ফ্রি হোম ডেলিভারি',
      freeDelivery: true,
      highlight: true
    },
    {
      id: 'opt-char-pitha',
      productId: 'char-pitha-combo',
      name: 'গ্রামীণ ৪ পিঠা কম্বো – (১.২৫ কেজি)',
      nameEnglish: 'Gramin 4 Pitha Combo (1.25 kg)',
      description: 'নকশি ৫০০ গ্রাম + শিরিষ ২৫০ গ্রাম + পয়সা ২৫০ গ্রাম + ঝিনুক ২৫০ গ্রাম',
      weight: '1.25 kg',
      weightKg: 1.25,
      price: 1290,
      // No struck-through "old" price: this pack is new at 1290
      originalPrice: 0,
      savings: 0,
      image: charPithaComboImg,
      badge: '🚚 ফ্রি হোম ডেলিভারি',
      freeDelivery: true
    },
    {
      id: 'opt-tin-pitha',
      productId: 'tin-pitha-combo',
      name: 'গ্রামীণ ৩ পিঠা কম্বো – ১ কেজি',
      nameEnglish: 'Gramin 3 Pitha Combo (1 kg)',
      description: 'নকশি ৫০০ গ্রাম + ঝিনুক ২৫০ গ্রাম + পুলি পিঠা অথবা নারিকেল নাড়ু ২৫০ গ্রাম',
      weight: '1 kg',
      weightKg: 1,
      price: 990,
      // No struck-through "old" price: this pack is new at 990
      originalPrice: 0,
      savings: 0,
      image: tinPithaComboImg,
      badge: '🚚 ফ্রি হোম ডেলিভারি',
      freeDelivery: true,
      choices: ['পুলি পিঠা', 'নারিকেল নাড়ু']
    },
    {
      id: 'opt-puli-naru-1kg',
      productId: 'pitha-4',
      name: 'নারিকেল পুলি ও নাড়ু কম্বো (১ কেজি)',
      nameEnglish: 'Narikel Puli & Naru Combo (1 kg)',
      description: 'নারিকেল পুলি ৫০০ গ্রাম + নারিকেল নাড়ু ৫০০ গ্রাম (মোট ১ কেজি)',
      weight: '1 kg',
      weightKg: 1,
      price: 1299,
      originalPrice: 1499,
      savings: 200,
      image: puliNaru1kgPreviewImg,
      badge: '🚚 ফ্রি হোম ডেলিভারি',
      freeDelivery: true
    },
    {
      id: 'opt-puli-naru-500g',
      productId: 'pitha-4',
      name: 'নারিকেল পুলি ও নাড়ু কম্বো (৫০০ গ্রাম)',
      nameEnglish: 'Narikel Puli & Naru Combo (500 g)',
      description: 'নারিকেল পুলি ২৫০ গ্রাম + নারিকেল নাড়ু ২৫০ গ্রাম (মোট ৫০০ গ্রাম)',
      weight: '500g',
      weightKg: 0.5,
      price: 599,
      originalPrice: 799,
      savings: 200,
      image: puliNaru500gPreviewImg,
      // Delivery charge applies to this pack (80 TK Dhaka / 120 TK outside)
      freeDelivery: false
    }
  ], []);

  // Default selected: 1 KG Utsab Combo
  const [selectedItems, setSelectedItems] = useState<{ [pkgId: string]: number }>({
    'opt-utsab-1kg': 1
  });

  // The pre-selected package, until the customer picks something. Picking another package then
  // replaces it, so nobody orders the default by accident. Packages the customer picked add up.
  const untouchedDefault = useRef<string | null>('opt-utsab-1kg');
  const pickPackage = (pkgId: string, qty: number) => {
    const defaultId = untouchedDefault.current;
    untouchedDefault.current = null;
    setSelectedItems(prev => {
      const next = { ...prev };
      if (defaultId && defaultId !== pkgId) delete next[defaultId];
      next[pkgId] = qty;
      return next;
    });
  };

  // Picked choice per package (packages with `choices` start on the first one)
  const [selectedChoices, setSelectedChoices] = useState<{ [pkgId: string]: string }>({});
  const getChoice = (pkg: ComboPackageOption) => selectedChoices[pkg.id] || pkg.choices?.[0];

  // Customer review screenshot carousel
  const reviewSlides = [
    { src: reviewMessengerImg, alt: 'মেসেঞ্জারে গ্রাহকের রিভিউ' },
    { src: reviewWhatsappImg, alt: 'হোয়াটসঅ্যাপে গ্রাহকের রিভিউ' },
    { src: reviewFacebookImg, alt: 'ফেসবুকে গ্রাহকের রিকমেন্ডেশন' }
  ];
  // Slides visible at once: 1 on phones (screenshots must be readable), 3 from the sm breakpoint (tablet/desktop) up
  const getReviewsPerView = () =>
    typeof window !== 'undefined' && window.matchMedia('(min-width: 640px)').matches ? 3 : 1;
  const [reviewsPerView, setReviewsPerView] = useState(getReviewsPerView);
  const [reviewIndex, setReviewIndex] = useState(0);
  const [reviewTouchX, setReviewTouchX] = useState<number | null>(null);
  const reviewPositions = Math.max(1, reviewSlides.length - reviewsPerView + 1);
  const goToReview = (i: number) => {
    setReviewIndex(((i % reviewPositions) + reviewPositions) % reviewPositions);
  };

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 640px)');
    const onChange = () => setReviewsPerView(getReviewsPerView());
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Keep the index valid when the number of visible slides changes
  useEffect(() => {
    if (reviewIndex >= reviewPositions) setReviewIndex(0);
  }, [reviewPositions, reviewIndex]);

  // Auto-advance every 4s when there is something to slide; restarts after any manual change
  useEffect(() => {
    if (reviewPositions <= 1) return;
    const t = setTimeout(() => goToReview(reviewIndex + 1), 4000);
    return () => clearTimeout(t);
  }, [reviewIndex, reviewPositions]);

  // Hide the sticky mobile order bar while the package list or the order form is on screen,
  // so it never competes with the real "অর্ডার কনফার্ম করুন" button.
  const [orderAreaVisible, setOrderAreaVisible] = useState(false);
  useEffect(() => {
    const targets = ['package-selection', 'checkout-form-section']
      .map(id => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];
    if (targets.length === 0 || typeof IntersectionObserver === 'undefined') return;
    const visible = new Set<Element>();
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
      setOrderAreaVisible(visible.size > 0);
    });
    targets.forEach(t => io.observe(t));
    return () => io.disconnect();
  }, []);


  // 24-Hour Rolling Countdown Timer (Nokshi Pitha style)
  const calculateTimeLeft = () => {
    const now = new Date();
    const midnight = new Date();
    midnight.setHours(23, 59, 59, 999);
    
    const diff = midnight.getTime() - now.getTime();
    if (diff <= 0) {
      return { hours: 23, minutes: 59, seconds: 59 };
    }
    
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    return { hours, minutes, seconds };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Meta Pixel Tracking on mount
  // PageView is already sent by the base pixel in index.html (and on SPA navigation); sending it here double-counted it.
  useEffect(() => {
    trackLandingEvent('ViewContent', {
      content_name: 'উৎসব কম্বো প্যাক (১ কেজি) ল্যান্ডিং পেজ',
      content_ids: ['pitha-combo-pack'],
      content_type: 'product',
      value: 1099,
      currency: 'BDT'
    });
  }, []);

  // Customer Form Data
  const [formData, setFormData] = useState<OrderCustomerInfo>({
    fullName: '',
    phone: '',
    streetAddress: '',
    deliveryZone: 'dhaka',
    paymentMethod: 'cod',
    orderNotes: ''
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasTrackedCheckout, setHasTrackedCheckout] = useState(false);

  // Track InitiateCheckout once when customer interacts
  // AddPaymentInfo once, when the customer types the first character in name/phone/address
  const hasTrackedFormStart = useRef(false);
  const triggerFormStart = () => {
    if (hasTrackedFormStart.current) return;
    hasTrackedFormStart.current = true;
    trackLandingEvent('AddPaymentInfo', {
      content_name: 'উৎসব কম্বো ফর্ম পূরণ শুরু',
      content_ids: ['pitha-combo-pack'],
      content_type: 'product',
      value: totalAmount,
      currency: 'BDT'
    });
  };

  const triggerInitiateCheckout = () => {
    if (!hasTrackedCheckout) {
      setHasTrackedCheckout(true);
      trackLandingEvent('InitiateCheckout', {
        content_name: 'উৎসব কম্বো প্যাক অর্ডার ফর্ম',
        content_ids: ['pitha-combo-pack'],
        content_type: 'product',
        value: totalAmount,
        currency: 'BDT'
      });
    }
  };

  // Toggle or select package
  const handleToggleItem = (pkgId: string) => {
    triggerInitiateCheckout();
    if (!selectedItems[pkgId]) {
      pickPackage(pkgId, 1);
    } else {
      setSelectedItems(prev => {
        // If it's the only one, don't allow unselecting all
        if (Object.keys(prev).filter(k => prev[k] > 0).length <= 1) {
          return prev;
        }
        const updated = { ...prev };
        delete updated[pkgId];
        return updated;
      });
    }
    if (errors.items) {
      setErrors(prev => ({ ...prev, items: '' }));
    }
  };

  // Quantity Change
  const handleQuantityChange = (pkgId: string, qty: number) => {
    triggerInitiateCheckout();
    if (qty <= 0) {
      handleToggleItem(pkgId);
      return;
    }
    pickPackage(pkgId, Math.min(10, qty));
  };

  // Active selected list
  const activeSelectedList = useMemo(() => {
    return Object.keys(selectedItems)
      .map(id => {
        const pkg = packages.find(p => p.id === id);
        if (!pkg || !selectedItems[id]) return null;
        const choice = getChoice(pkg);
        return {
          ...pkg,
          name: choice ? `${pkg.name} (${choice})` : pkg.name,
          quantity: selectedItems[id]
        };
      })
      .filter(Boolean) as (ComboPackageOption & { quantity: number })[];
  }, [selectedItems, selectedChoices, packages]);

  // Calculations
  const subtotal = useMemo(() => {
    return activeSelectedList.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }, [activeSelectedList]);

  // Free delivery when at least one selected package carries free delivery
  // (the 500g Puli & Naru combo alone pays the delivery charge)
  const isFreeDeliveryQualified = activeSelectedList.some(item => item.freeDelivery);

  const shippingFee = useMemo(() => {
    if (activeSelectedList.length === 0) return 0;
    if (isFreeDeliveryQualified) return 0;
    return formData.deliveryZone === 'dhaka' ? 80 : 120;
  }, [activeSelectedList.length, isFreeDeliveryQualified, formData.deliveryZone]);

  const totalAmount = subtotal + shippingFee;

  // Form Validation
  const validateForm = () => {
    const errs: { [key: string]: string } = {};

    if (activeSelectedList.length === 0) {
      errs.items = 'অনুগ্রহ করে কমপক্ষে একটি প্যাকেজ নির্বাচন করুন।';
    }

    if (!formData.fullName.trim()) {
      errs.fullName = 'আপনার সম্পূর্ণ নাম লিখুন।';
    }

    // Accepts Bangla digits (০১৭...) and the 880 / +880 prefix
    const cleanPhone = normalizeBdPhone(formData.phone);
    if (!cleanPhone) {
      errs.phone = 'আপনার মোবাইল নাম্বার লিখুন।';
    } else if (!isValidBdMobile(cleanPhone)) {
      errs.phone = 'সঠিক ১১ ডিজিটের মোবাইল নাম্বার লিখুন (যেমন: 01712345678)';
    }

    if (!formData.streetAddress.trim()) {
      errs.streetAddress = 'আপনার সম্পূর্ণ ডেলিভারি ঠিকানা (বাসা/রোড, থানা, জেলা) লিখুন।';
    } else if (formData.streetAddress.trim().length < 8) {
      errs.streetAddress = 'অনুগ্রহ করে বিস্তারিত ঠিকানা লিখুন যাতে ডেলিভারিম্যান সহজে পৌঁছাতে পারে।';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };


  // Submit Order Handler
  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      const formEl = document.getElementById('checkout-form-section');
      if (formEl) formEl.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    setIsSubmitting(true);

    try {
      const matchedProduct = products.find(p => p.id === 'pitha-combo-pack') || products[0];

      const orderCartItems: CartItem[] = activeSelectedList.map(item => {
        const matchedVariant: ProductVariant = {
          id: item.id,
          name: item.weight,
          weight: item.weight,
          price: item.price,
          originalPrice: item.originalPrice,
          inStock: true
        };

        return {
          product: {
            ...matchedProduct,
            id: item.productId,
            nameBangla: item.name,
            price: item.price,
            originalPrice: item.originalPrice,
            images: [item.image, ...matchedProduct.images]
          },
          selectedVariant: matchedVariant,
          quantity: item.quantity,
          unitPrice: item.price
        };
      });

      // Global sequential Order ID: AGH-UC001, AGH-UC002...
      const customOrderId = await getNextOrderNumber('UC');

      const createdOrder = placeOrder({
        items: orderCartItems,
        // Store the phone as 01XXXXXXXXX so the sheet, SMS and courier get a usable number
        customer: { ...formData, phone: normalizeBdPhone(formData.phone) },
        subtotal: subtotal,
        shippingFee: shippingFee,
        discount: 0,
        total: totalAmount
      }, { 
        skipDefaultSheetSync: true,
        customOrderNumber: customOrderId
      });

      // Facebook tracking & Dedicated Google Sheet sync
      // Purchase pixel + CAPI event is already sent inside placeOrder(); do not call trackPurchase here (it double-counted orders).
      await sendUtsabComboOrderToGoogleSheet(createdOrder);

      // Redirect to Order Success Page
      window.location.href = '/?view=order-success';
    } catch (err) {
      console.error('Order submission error:', err);
      window.location.href = '/?view=order-success';
    } finally {
      setIsSubmitting(false);
    }
  };

  // Scroll to Package selection helper
  const scrollToPackage = (pkgId?: string) => {
    if (pkgId) {
      setSelectedItems({ [pkgId]: 1 });
    }
    triggerInitiateCheckout();
    const el = document.getElementById('package-selection');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FAF6EE] text-[#3A2A1E] font-bangla pb-20 selection:bg-[#FAC775] selection:text-[#3A2A1E]">
      
      {/* MAIN CHECKOUT CONTAINER */}
      <div className="max-w-4xl mx-auto px-4 py-6 sm:py-10 space-y-8" id="buynow">

        {/* 1. TOP NOTICE & INSTRUCTIONS BANNER (EXACT NOKSHI PITHA STYLE) */}
        <div className="text-center space-y-4">
          
          {/* Highlighted Offer Banner */}
          <div className="relative max-w-3xl mx-auto rounded-3xl p-[3px] bg-gradient-to-r from-[#E59E27] via-[#FFE066] to-[#E59E27] shadow-xl">
            <div className="rounded-[22px] bg-gradient-to-br from-[#1B5E20] via-[#2E7D32] to-[#1B5E20] px-4 py-5 sm:px-8 sm:py-7 text-center space-y-3 sm:space-y-4">
              <p className="font-serif-bangla font-black leading-snug text-2xl sm:text-4xl md:text-5xl text-white drop-shadow-md">
                🎉 এক প্যাকে <span className="text-[#FFE066]">৪ রকমের</span> পিঠার আনন্দ
              </p>
              <p className="font-serif-bangla font-bold text-sm min-[380px]:text-base sm:text-xl text-[#FFF3CC] leading-snug -mt-1">
                ♨️ অর্ডারের পর তাজা বানিয়ে পাঠানো হয়
              </p>
              <p className="inline-block max-w-full bg-[#D32F2F] text-white font-serif-bangla font-black text-base leading-snug min-[380px]:text-lg sm:text-2xl md:text-3xl px-4 py-2 sm:px-7 sm:py-2.5 rounded-full shadow-lg ring-2 ring-white/70 animate-pulse">
                🚚 ১ কেজি নিলেই ডেলিভারি <span className="text-[#FFE066]">ফ্রি</span>
              </p>
            </div>
          </div>

          {/* Utsab Combo Featured Image Banner */}
          <div className="max-w-2xl mx-auto rounded-3xl overflow-hidden shadow-lg border-2 border-[#D85A30]/20 bg-white relative group">
            <img 
              src={utsabComboImg} 
              alt="উৎসব কম্বো প্যাক ১ কেজি - ফ্রি হোম ডেলিভারি" 
              width={900}
              height={1125}
              fetchPriority="high"
              className="w-full h-auto object-cover rounded-3xl group-hover:scale-102 transition-transform duration-500"
            />
            <div className="absolute bottom-3 right-3 bg-black/70 text-white text-xs sm:text-sm font-black px-3 py-1 rounded-xl backdrop-blur-xs font-serif-bangla shadow-md">
              ৪টি পিঠার ১ কেজি সমাহার
            </div>
          </div>

          {/* TRUST STRIP: the main reasons to buy, visible before any long scroll */}
          <div className="grid grid-cols-2 gap-2 max-w-2xl mx-auto">
            {[
              { icon: Truck, text: 'ঢাকা ১–২ দিন, বাইরে ২–৪ দিন' },
              { icon: ShieldCheck, text: 'নষ্ট পেলে রিপ্লেস' },
              { icon: Lock, text: 'হাতে পেয়ে টাকা দিন' },
              { icon: CheckCircle2, text: 'হোমমেড, প্রিজারভেটিভ মুক্ত' }
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2 bg-white rounded-xl border border-[#2E7D32]/25 px-3 py-2.5 text-left">
                <Icon className="w-4 h-4 text-[#2E7D32] shrink-0" />
                <span className="font-serif-bangla font-bold text-xs sm:text-sm text-[#3A2A1E] leading-snug">{text}</span>
              </div>
            ))}
          </div>

          {/* 24-HOUR COUNTDOWN TIMER SECTION */}
          <div className="max-w-2xl mx-auto bg-gradient-to-br from-red-600 via-rose-600 to-red-700 rounded-3xl border-2 border-red-400/40 p-5 sm:p-6 shadow-xl shadow-red-600/25 space-y-4 text-center">
            <div className="flex items-center justify-center gap-2 text-xl sm:text-2xl font-black font-serif-bangla text-white drop-shadow-sm">
              <Flame className="w-6 h-6 sm:w-7 sm:h-7 text-yellow-300 animate-bounce shrink-0" />
              <span>🔥 বিঃদ্রঃ উৎসব অফারটি সীমিত সময়ের জন্য 🔥</span>
            </div>

            {/* Countdown Boxes */}
            <div className="flex items-center justify-center gap-2.5 sm:gap-4 font-mono">
              {/* Hours Box */}
              <div className="flex flex-col items-center justify-center bg-white text-red-600 px-3.5 py-2.5 sm:px-6 sm:py-3.5 rounded-2xl shadow-lg min-w-[72px] sm:min-w-[95px]">
                <span className="text-2xl sm:text-4xl font-black tracking-tight leading-none text-red-600">
                  {String(timeLeft.hours).padStart(2, '0')}
                </span>
                <span className="text-[11px] sm:text-xs font-sans font-bold tracking-wider uppercase text-gray-700 mt-1">
                  Hours
                </span>
              </div>

              <span className="text-xl sm:text-3xl font-black text-white -mt-3">:</span>

              {/* Minutes Box */}
              <div className="flex flex-col items-center justify-center bg-white text-red-600 px-3.5 py-2.5 sm:px-6 sm:py-3.5 rounded-2xl shadow-lg min-w-[72px] sm:min-w-[95px]">
                <span className="text-2xl sm:text-4xl font-black tracking-tight leading-none text-red-600">
                  {String(timeLeft.minutes).padStart(2, '0')}
                </span>
                <span className="text-[11px] sm:text-xs font-sans font-bold tracking-wider uppercase text-gray-700 mt-1">
                  Minutes
                </span>
              </div>

              <span className="text-xl sm:text-3xl font-black text-white -mt-3">:</span>

              {/* Seconds Box */}
              <div className="flex flex-col items-center justify-center bg-white text-red-600 px-3.5 py-2.5 sm:px-6 sm:py-3.5 rounded-2xl shadow-lg min-w-[72px] sm:min-w-[95px]">
                <span className="text-2xl sm:text-4xl font-black tracking-tight leading-none text-red-600">
                  {String(timeLeft.seconds).padStart(2, '0')}
                </span>
                <span className="text-[11px] sm:text-xs font-sans font-bold tracking-wider uppercase text-gray-700 mt-1">
                  Seconds
                </span>
              </div>
            </div>

            {/* Order Now Button (#19910f) */}
            <div className="pt-2">
              <button
                type="button"
                onClick={() => scrollToPackage('opt-utsab-1kg')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#19910f] hover:bg-[#157a0d] text-white font-black font-serif-bangla text-base sm:text-lg px-8 py-3.5 rounded-2xl shadow-lg shadow-[#19910f]/30 hover:shadow-xl transition-all transform active:scale-95 cursor-pointer border border-white/25"
              >
                <ShoppingBag className="w-5 h-5" />
                <span>অর্ডার করুন এখনই</span>
              </button>
            </div>
          </div>

          {/* 4-IN-1 COMBO BREAKDOWN SECTION */}
          <div className="max-w-3xl mx-auto space-y-4 pt-4">
            <div className="text-center space-y-1">
              <div className="inline-flex items-center gap-1.5 bg-[#FFF3CC] border border-[#E59E27] text-[#7A270D] px-3.5 py-1 rounded-full text-xs font-black">
                <Gift className="w-3.5 h-3.5 text-[#D85A30]" />
                <span>৪টি ঐতিহ্যবাহী আইটেমের রাজকীয় উৎসব</span>
              </div>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-black font-serif-bangla text-[#3A2A1E]">
                উৎসব কম্বো প্যাক (১ কেজি)-এ যা যা পাচ্ছেন
              </h2>
            </div>

            <div className="grid grid-cols-4 gap-1.5 sm:gap-4 max-w-2xl mx-auto pt-2">
              {/* Item 1: Nokshi Pitha */}
              <div className="bg-white rounded-xl sm:rounded-2xl p-1.5 sm:p-3 border border-[#D85A30]/20 text-center space-y-1.5 shadow-xs hover:shadow-md transition-all">
                <div className="aspect-square rounded-xl overflow-hidden bg-amber-50">
                  <img src={pataNokshiImg1} loading="lazy" decoding="async" alt="নকশি পিঠা" className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                </div>
                <div>
                  <h4 className="font-serif-bangla font-black text-xs sm:text-base text-[#3A2A1E] leading-snug">
                    নকশি পিঠা
                  </h4>
                  <span className="text-[11px] sm:text-xs font-bold text-[#D85A30] bg-[#FAF6EE] px-1.5 sm:px-2.5 py-0.5 rounded-md inline-block mt-0.5 border border-[#D85A30]/15">
                    ২৫০ গ্রাম
                  </span>
                </div>
              </div>

              {/* Item 2: Jhinuk Pitha */}
              <div className="bg-white rounded-xl sm:rounded-2xl p-1.5 sm:p-3 border border-[#D85A30]/20 text-center space-y-1.5 shadow-xs hover:shadow-md transition-all">
                <div className="aspect-square rounded-xl overflow-hidden bg-amber-50">
                  <img src={jhinukNokshiImg} loading="lazy" decoding="async" alt="ঝিনুক পিঠা" className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                </div>
                <div>
                  <h4 className="font-serif-bangla font-black text-xs sm:text-base text-[#3A2A1E] leading-snug">
                    ঝিনুক পিঠা
                  </h4>
                  <span className="text-[11px] sm:text-xs font-bold text-[#D85A30] bg-[#FAF6EE] px-1.5 sm:px-2.5 py-0.5 rounded-md inline-block mt-0.5 border border-[#D85A30]/15">
                    ২৫০ গ্রাম
                  </span>
                </div>
              </div>

              {/* Item 3: Narikel Puli Pitha */}
              <div className="bg-white rounded-xl sm:rounded-2xl p-1.5 sm:p-3 border border-[#D85A30]/20 text-center space-y-1.5 shadow-xs hover:shadow-md transition-all">
                <div className="aspect-square rounded-xl overflow-hidden bg-amber-50">
                  <img src={puliPithaImg} loading="lazy" decoding="async" alt="নারিকেল পুলি পিঠা" className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                </div>
                <div>
                  <h4 className="font-serif-bangla font-black text-xs sm:text-base text-[#3A2A1E] leading-snug">
                    নারিকেল পুলি
                  </h4>
                  <span className="text-[11px] sm:text-xs font-bold text-[#D85A30] bg-[#FAF6EE] px-1.5 sm:px-2.5 py-0.5 rounded-md inline-block mt-0.5 border border-[#D85A30]/15">
                    ২৫০ গ্রাম
                  </span>
                </div>
              </div>

              {/* Item 4: Narikel Naru */}
              <div className="bg-white rounded-xl sm:rounded-2xl p-1.5 sm:p-3 border border-[#D85A30]/20 text-center space-y-1.5 shadow-xs hover:shadow-md transition-all">
                <div className="aspect-square rounded-xl overflow-hidden bg-amber-50">
                  <img src={narikelNaruImg} loading="lazy" decoding="async" alt="নারিকেল নাড়ু" className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                </div>
                <div>
                  <h4 className="font-serif-bangla font-black text-xs sm:text-base text-[#3A2A1E] leading-snug">
                    নারিকেল নাড়ু
                  </h4>
                  <span className="text-[11px] sm:text-xs font-bold text-[#D85A30] bg-[#FAF6EE] px-1.5 sm:px-2.5 py-0.5 rounded-md inline-block mt-0.5 border border-[#D85A30]/15">
                    ২৫০ গ্রাম
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Simple Instruction Text */}
          <h1 className="text-lg sm:text-xl md:text-2xl font-bold font-serif-bangla text-[#3A2A1E] leading-relaxed max-w-3xl mx-auto px-2 pt-4">
            নিচে নাম, মোবাইল ও ঠিকানা দিয়ে <span className="text-[#B84218] font-black">অর্ডার কনফার্ম করুন</span>।
            <span className="block text-sm sm:text-base font-semibold text-[#706050] mt-1">সমস্যা হলে কল বা হোয়াটসঅ্যাপ করুন</span>
          </h1>

          {/* Action Buttons: Call & WhatsApp */}
          <div className="grid grid-cols-2 gap-2.5 sm:gap-4 max-w-xl mx-auto">
            <a
              href="tel:+8801752421224"
              className="inline-flex items-center justify-center gap-2 bg-[#D85A30] hover:bg-[#b84218] text-white font-bold text-sm sm:text-base px-2 py-3 sm:px-6 sm:py-4 rounded-2xl transition-all shadow-md hover:shadow-lg active:scale-95"
            >
              <Phone className="w-5 h-5" />
              <span>01752-421224</span>
            </a>
            <a
              href="https://wa.me/8801752421224?text=আমি উৎসব কম্বো প্যাক (১ কেজি) অর্ডার করতে চাই"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#19910f] hover:bg-[#157a0d] text-white font-bold text-sm sm:text-base px-2 py-3 sm:px-6 sm:py-4 rounded-2xl transition-all shadow-md hover:shadow-lg active:scale-95"
            >
              <MessageCircle className="w-5 h-5" />
              <span>হোয়াটসঅ্যাপ</span>
            </a>
          </div>

        </div>

        {/* 2. PRODUCT SELECTION CARD (STEP 1) */}
        <div id="package-selection" className="bg-white rounded-3xl border border-[#D85A30]/20 shadow-sm p-4 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-[#D85A30]/15 pb-3">
            <h2 className="text-base sm:text-lg font-bold font-serif-bangla text-[#3A2A1E] flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#D85A30] text-white text-xs flex items-center justify-center font-bold">১</span>
              <span>প্যাকেজ ও পরিমাণ সিলেক্ট করুন</span>
            </h2>
            <span className="text-xs text-[#888780] font-medium hidden sm:inline">
              (এক বা একাধিক সিলেক্ট করতে পারেন)
            </span>
          </div>

          {errors.items && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl font-bold">
              {errors.items}
            </div>
          )}

          {/* List of Product Options */}
          <div className="space-y-3">
            {packages.map((option) => {
              const isSelected = (selectedItems[option.id] || 0) > 0;
              const quantity = selectedItems[option.id] || 0;

              return (
                <div
                  key={option.id}
                  onClick={() => handleToggleItem(option.id)}
                  className={`relative p-3.5 sm:p-4 rounded-2xl border transition-all cursor-pointer flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center justify-between gap-3 ${
                    isSelected
                      ? option.freeDelivery
                        ? 'border-[#2E7D32] bg-[#E8F5E9]/70 shadow-md ring-2 ring-[#2E7D32]/50'
                        : option.highlight
                          ? 'border-[#D85A30] bg-[#FAEEDA]/90 shadow-md ring-2 ring-[#D85A30]/50'
                          : 'border-[#D85A30] bg-[#FAEEDA]/40 shadow-md ring-1 ring-[#D85A30]/50'
                      : option.freeDelivery
                        ? 'border-[#81C784]/80 bg-gradient-to-r from-[#F1F8E9] via-[#FFFDE7] to-[#F1F8E9] hover:border-[#2E7D32] shadow-xs'
                        : option.highlight
                          ? 'border-[#D85A30]/50 bg-gradient-to-r from-[#FFF9E6] via-[#FFF3CC]/50 to-[#FFF9E6] hover:border-[#D85A30] shadow-sm ring-1 ring-[#D85A30]/20'
                          : 'border-[#D85A30]/15 bg-white hover:border-[#D85A30]/40 hover:bg-[#FAF6EE]/50'
                  }`}
                >
                  {/* Top Badge (Free Delivery pill) */}
                  {option.badge && (
                    <div className="absolute -top-2.5 left-4 z-10">
                      <span className={`text-[10px] sm:text-[11px] font-black px-2.5 py-0.5 rounded-full shadow-sm uppercase tracking-wider ${
                        option.freeDelivery
                          ? 'bg-[#1B5E20] text-white border border-[#81C784]/70'
                          : 'bg-[#D85A30] text-white'
                      }`}>
                        {option.badge}
                      </span>
                    </div>
                  )}

                  {/* Left: Checkbox + Thumbnail + Title */}
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => handleToggleItem(option.id)}
                      onClick={(e) => e.stopPropagation()}
                      className="w-5 h-5 text-[#D85A30] rounded border-gray-300 focus:ring-[#D85A30] cursor-pointer shrink-0"
                    />

                    <img
                      src={option.image}
                      alt={option.name}
                      loading="lazy"
                      decoding="async"
                      className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl object-cover border border-[#D85A30]/20 shrink-0"
                    />

                    <div className="min-w-0 flex-1">
                      <h3 className="font-serif-bangla font-bold text-sm sm:text-base text-[#3A2A1E] leading-snug">
                        {option.name}
                      </h3>
                      {option.description && (
                        <p className="text-xs text-[#706050] font-serif-bangla mt-0.5 leading-snug">
                          {option.description}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Right: Quantity Selector + Price */}
                  <div 
                    className="flex items-center justify-between sm:justify-end gap-3 w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-t-0 border-[#D85A30]/10"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {/* Quantity modifier (+/-) */}
                    <div className="flex items-center border border-[#D85A30]/30 rounded-xl bg-[#FAF6EE] shadow-xs overflow-hidden">
                      <button
                        type="button"
                        onClick={() => handleQuantityChange(option.id, (selectedItems[option.id] || 0) - 1)}
                        className="w-8 h-8 flex items-center justify-center text-sm font-black text-[#3A2A1E] hover:bg-[#D85A30] hover:text-white transition-colors cursor-pointer"
                        title="কমিয়ে দিন"
                      >
                        -
                      </button>
                      <span className="w-8 text-center text-xs sm:text-sm font-black text-[#3A2A1E] font-mono">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleQuantityChange(option.id, (selectedItems[option.id] || 0) + 1)}
                        className="w-8 h-8 flex items-center justify-center text-sm font-black text-[#3A2A1E] hover:bg-[#D85A30] hover:text-white transition-colors cursor-pointer"
                        title="বাড়িয়ে দিন"
                      >
                        +
                      </button>
                    </div>

                    {/* Price display */}
                    <div className="text-right min-w-[85px]">
                      <span className="text-base sm:text-lg font-black text-[#D85A30] block font-mono">
                        ৳{(option.price * (quantity || 1)).toLocaleString()}
                      </span>
                      {option.originalPrice > 0 && (
                        <span className="text-[11px] text-[#888780] line-through font-mono">
                          ৳{(option.originalPrice * (quantity || 1)).toLocaleString()}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Choice inside the pack (puli or naru): picking one also selects the pack */}
                  {option.choices && (
                    <div className="w-full sm:basis-full flex flex-wrap items-center gap-2" onClick={(e) => e.stopPropagation()}>
                      <span className="text-xs font-bold font-serif-bangla text-[#3A2A1E]">কোনটা নিবেন?</span>
                      {option.choices.map(choice => {
                        const isPicked = isSelected && getChoice(option) === choice;
                        return (
                          <button
                            key={choice}
                            type="button"
                            aria-pressed={isPicked}
                            onClick={() => {
                              setSelectedChoices(prev => ({ ...prev, [option.id]: choice }));
                              if (!isSelected) handleToggleItem(option.id);
                            }}
                            className={`px-3 py-2 rounded-xl text-xs font-bold font-serif-bangla border transition-colors cursor-pointer ${
                              isPicked
                                ? 'bg-[#D85A30] text-white border-[#D85A30]'
                                : 'bg-white text-[#3A2A1E] border-[#D85A30]/40 hover:border-[#D85A30]'
                            }`}
                          >
                            {isPicked ? '✓ ' : ''}{choice}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {/* Delivery charge note: shown once a paid-delivery pack (500g) is selected */}
                  {isSelected && !option.freeDelivery && !isFreeDeliveryQualified && (
                    <div className="w-full sm:basis-full p-2.5 rounded-xl bg-[#FFF3E0] border border-[#E59E27]/60 text-[11px] sm:text-xs font-bold font-serif-bangla text-[#7A270D] leading-snug">
                      🚚 এই প্যাকে ডেলিভারি চার্জ যোগ হবে (ঢাকা ৳৮০ / বাইরে ৳১২০)।{' '}
                      <span className="text-[#1B5E20]">যেকোনো ১ কেজি প্যাক নিলে ডেলিভারি সম্পূর্ণ ফ্রি!</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* 3. CUSTOMER DETAILS FORM & CHECKOUT (STEP 2 & 3) */}
        <form 
          onSubmit={handleSubmitOrder} 
          onFocusCapture={triggerInitiateCheckout}
          className="space-y-8" 
          id="checkout-form-section"
        >
          
          {/* STEP 2: CUSTOMER SHIPPING INFO */}
          <div className="bg-white rounded-3xl border border-[#D85A30]/20 shadow-sm p-4 sm:p-6 space-y-4">
            <h2 className="text-base sm:text-lg font-bold font-serif-bangla text-[#3A2A1E] flex items-center gap-2 border-b border-[#D85A30]/15 pb-3">
              <span className="w-6 h-6 rounded-full bg-[#D85A30] text-white text-xs flex items-center justify-center font-bold">২</span>
              <span>আপনার নাম, ঠিকানা ও মোবাইল নাম্বার দিন</span>
            </h2>

            <div className="space-y-4">
              {/* Full Name */}
              <div>
                <label className="block text-xs sm:text-sm font-bold text-[#3A2A1E] mb-1 font-serif-bangla">
                  আপনার নাম <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  autoComplete="name"
                  value={formData.fullName}
                  onChange={(e) => { triggerFormStart(); setFormData({ ...formData, fullName: e.target.value }); }}
                  placeholder="সম্পূর্ণ নাম লিখুন"
                  className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-all ${
                    errors.fullName
                      ? 'border-red-500 bg-red-50/30 ring-1 ring-red-500'
                      : 'border-[#D85A30]/20 bg-[#FAF6EE]/40 focus:border-[#D85A30] focus:bg-white focus:ring-2 focus:ring-[#D85A30]/20'
                  }`}
                />
                {errors.fullName && (
                  <p className="text-xs text-red-600 mt-1 font-semibold">{errors.fullName}</p>
                )}
              </div>

              {/* Mobile Phone */}
              <div>
                <label className="block text-xs sm:text-sm font-bold text-[#3A2A1E] mb-1 font-serif-bangla">
                  মোবাইল নাম্বার <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  name="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  value={formData.phone}
                  onChange={(e) => { triggerFormStart(); setFormData({ ...formData, phone: e.target.value }); }}
                  placeholder="১১ ডিজিটের সচল মোবাইল নাম্বার (যেমন: 01712345678)"
                  className={`w-full px-4 py-3 rounded-xl border text-sm font-mono outline-none transition-all ${
                    errors.phone
                      ? 'border-red-500 bg-red-50/30 ring-1 ring-red-500'
                      : 'border-[#D85A30]/20 bg-[#FAF6EE]/40 focus:border-[#D85A30] focus:bg-white focus:ring-2 focus:ring-[#D85A30]/20'
                  }`}
                />
                {errors.phone && (
                  <p className="text-xs text-red-600 mt-1 font-semibold">{errors.phone}</p>
                )}
              </div>

              {/* Delivery Address */}
              <div>
                <label className="block text-xs sm:text-sm font-bold text-[#3A2A1E] mb-1 font-serif-bangla">
                  সম্পূর্ণ ঠিকানা (বাসা/রোড, থানা, জেলা) <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows={3}
                  name="street-address"
                  autoComplete="street-address"
                  value={formData.streetAddress}
                  onChange={(e) => { triggerFormStart(); setFormData({ ...formData, streetAddress: e.target.value }); }}
                  placeholder="রোড নং, বাড়ি/ফ্ল্যাট নং, এলাকা, থানা ও জেলার নাম বিস্তারিত লিখুন..."
                  className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-all ${
                    errors.streetAddress
                      ? 'border-red-500 bg-red-50/30 ring-1 ring-red-500'
                      : 'border-[#D85A30]/20 bg-[#FAF6EE]/40 focus:border-[#D85A30] focus:bg-white focus:ring-2 focus:ring-[#D85A30]/20'
                  }`}
                />
                {errors.streetAddress && (
                  <p className="text-xs text-red-600 mt-1 font-semibold">{errors.streetAddress}</p>
                )}
              </div>

              {/* Delivery Zone Selection: only needed when a delivery charge applies (500g pack alone) */}
              {isFreeDeliveryQualified ? (
                <div className="p-3 rounded-xl bg-[#E8F5E9] border border-[#81C784]/60 text-xs sm:text-sm font-bold text-[#1B5E20] font-serif-bangla text-center">
                  🎉 আপনি সারা বাংলাদেশে সম্পূর্ণ ফ্রি হোম ডেলিভারি পাচ্ছেন!
                </div>
              ) : (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-1 mb-2">
                  <label className="block text-xs sm:text-sm font-bold text-[#3A2A1E] font-serif-bangla">
                    ডেলিভারি এলাকা সিলেক্ট করুন:
                  </label>
                  {isFreeDeliveryQualified && (
                    <span className="text-[11px] font-bold text-[#1B5E20] bg-[#E8F5E9] px-2.5 py-0.5 rounded-full border border-[#81C784]/50">
                      🎉 আপনি সম্পূর্ণ ফ্রি ডেলিভারি পাচ্ছেন!
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label
                    className={`p-3.5 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                      formData.deliveryZone === 'dhaka'
                        ? 'border-[#D85A30] bg-[#FAEEDA]/60 shadow-xs ring-1 ring-[#D85A30]'
                        : 'border-[#D85A30]/20 bg-[#FAF6EE]/30 hover:border-[#D85A30]/40'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <input
                        type="radio"
                        name="deliveryZone"
                        value="dhaka"
                        checked={formData.deliveryZone === 'dhaka'}
                        onChange={() => setFormData({ ...formData, deliveryZone: 'dhaka' })}
                        className="accent-[#D85A30] w-4 h-4 cursor-pointer"
                      />
                      <span className="text-xs sm:text-sm font-bold font-serif-bangla text-[#3A2A1E]">
                        ঢাকা সিটির ভিতরে
                      </span>
                    </div>
                    <span className="text-xs sm:text-sm font-black font-sans">
                      {isFreeDeliveryQualified ? (
                        <span className="text-[#1B5E20] font-black font-serif-bangla">🚚 ফ্রি হোম ডেলিভারি (0 TK)</span>
                      ) : (
                        <span className="text-[#D85A30]">80 TK</span>
                      )}
                    </span>
                  </label>

                  <label
                    className={`p-3.5 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                      formData.deliveryZone === 'outside_dhaka'
                        ? 'border-[#D85A30] bg-[#FAEEDA]/60 shadow-xs ring-1 ring-[#D85A30]'
                        : 'border-[#D85A30]/20 bg-[#FAF6EE]/30 hover:border-[#D85A30]/40'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <input
                        type="radio"
                        name="deliveryZone"
                        value="outside_dhaka"
                        checked={formData.deliveryZone === 'outside_dhaka'}
                        onChange={() => setFormData({ ...formData, deliveryZone: 'outside_dhaka' })}
                        className="accent-[#D85A30] w-4 h-4 cursor-pointer"
                      />
                      <span className="text-xs sm:text-sm font-bold font-serif-bangla text-[#3A2A1E]">
                        ঢাকা সিটির বাইরে
                      </span>
                    </div>
                    <span className="text-xs sm:text-sm font-black font-sans">
                      {isFreeDeliveryQualified ? (
                        <span className="text-[#1B5E20] font-black font-serif-bangla">🚚 ফ্রি হোম ডেলিভারি (0 TK)</span>
                      ) : (
                        <span className="text-[#D85A30]">120 TK</span>
                      )}
                    </span>
                  </label>
                </div>

                {!isFreeDeliveryQualified && (
                  <p className="mt-3 p-3 rounded-xl bg-[#E8F5E9] border-2 border-dashed border-[#2E7D32]/60 text-xs sm:text-sm font-black text-[#1B5E20] font-serif-bangla leading-snug text-center">
                    💡 ৫০০ গ্রাম কম্বো ছাড়া অন্য যেকোনো প্যাকেজ নিলেই পাচ্ছেন{' '}
                    <span className="inline-block bg-[#1B5E20] text-white px-2 py-0.5 rounded-md">সম্পূর্ণ ফ্রি হোম ডেলিভারি!</span>
                  </p>
                )}
              </div>
              )}
            </div>
          </div>

          {/* STEP 3: ORDER SUMMARY & PAYMENT */}
          <div className="bg-white rounded-3xl border border-[#D85A30]/20 shadow-sm p-4 sm:p-6 space-y-4">
            <h2 className="text-base sm:text-lg font-bold font-serif-bangla text-[#3A2A1E] flex items-center gap-2 border-b border-[#D85A30]/15 pb-3">
              <span className="w-6 h-6 rounded-full bg-[#D85A30] text-white text-xs flex items-center justify-center font-bold">৩</span>
              <span>অর্ডার বিবরণী ও পেমেন্ট</span>
            </h2>

            {/* Selected Items Breakdown Table */}
            <div className="divide-y divide-[#D85A30]/10 border border-[#D85A30]/15 rounded-2xl overflow-hidden">
              <div className="p-3 bg-[#FAEEDA]/60 flex items-center justify-between text-xs font-bold text-[#3A2A1E]">
                <span>নির্বাচিত আইটেম</span>
                <span>মোট মূল্য</span>
              </div>

              {activeSelectedList.length === 0 ? (
                <div className="p-4 text-center text-xs text-[#888780]">
                  কোনো আইটেম সিলেক্ট করা হয়নি। উপরে গিয়ে প্যাকেজ নির্বাচন করুন।
                </div>
              ) : (
                activeSelectedList.map(item => (
                  <div key={item.id} className="p-3 flex items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="font-bold text-[#3A2A1E] font-serif-bangla truncate">
                        {item.name}
                      </span>
                      <span className="text-[#888780] font-black">× {item.quantity}</span>
                    </div>
                    <span className="font-black text-[#D85A30] shrink-0 font-mono">
                      ৳{(item.price * item.quantity).toLocaleString()}
                    </span>
                  </div>
                ))
              )}

              {/* Subtotal */}
              <div className="p-3 flex items-center justify-between text-xs bg-[#FAF6EE]/50">
                <span className="font-medium text-[#3A2A1E]/80">সাবটোটাল (Subtotal):</span>
                <span className="font-bold text-[#3A2A1E] font-mono">৳{subtotal.toLocaleString()}</span>
              </div>

              {/* Delivery charge */}
              <div className="p-3 flex items-center justify-between text-xs bg-[#FAF6EE]/50">
                <span className="font-medium text-[#3A2A1E]/80">ডেলিভারি চার্জ:</span>
                <span className={`font-bold ${isFreeDeliveryQualified ? 'text-[#1B5E20]' : 'text-[#3A2A1E]'} font-mono`}>
                  {isFreeDeliveryQualified ? '🚚 সম্পূর্ণ ফ্রি (0 TK)' : `৳${shippingFee}`}
                </span>
              </div>

              {/* Total */}
              <div className="p-4 flex items-center justify-between text-sm sm:text-base bg-[#FAEEDA]/80 font-bold border-t-2 border-[#D85A30]/20">
                <span className="text-[#3A2A1E] font-serif-bangla">সর্বমোট প্রদেয় বিল (Total):</span>
                <span className="text-xl sm:text-2xl font-black text-[#D85A30] font-mono">
                  ৳{totalAmount.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Payment Method Badge */}
            <div className="p-4 rounded-2xl bg-[#E8F5E9] border border-[#81C784]/60 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#2E7D32] shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-[#1B5E20] font-serif-bangla">
                  ক্যাশ অন ডেলিভারি (Cash On Delivery)
                </h4>
                <p className="text-xs sm:text-sm text-[#1B5E20] mt-0.5 font-serif-bangla font-semibold">
                  আমি অবশ্যই পণ্যটি রিসিভ করবো, পণ্যটি হাতে পেয়ে টাকা পরিশোধ করবো, ইনশাআল্লাহ
                </p>
              </div>
            </div>

            {/* BIG CALL TO ACTION PLACE ORDER BUTTON */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting || activeSelectedList.length === 0}
                className="w-full py-4 sm:py-5 px-6 rounded-2xl bg-[#D85A30] hover:bg-[#c24e27] active:scale-[0.99] text-white font-serif-bangla font-black text-lg sm:text-xl transition-all shadow-xl hover:shadow-2xl shadow-[#D85A30]/40 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed group cursor-pointer"
                id="place-order-submit-btn"
              >
                {isSubmitting ? (
                  <span>অর্ডার প্রসেসিং হচ্ছে...</span>
                ) : (
                  <>
                    <span>অর্ডার কনফার্ম করুন</span>
                    <span className="bg-white/20 px-3 py-1 rounded-xl text-base font-sans font-mono">
                      ৳{totalAmount.toLocaleString()}
                    </span>
                    <ArrowUpRight className="w-6 h-6 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </>
                )}
              </button>
            </div>

            {/* Trust Badges under button */}
            <div className="grid grid-cols-3 gap-2 pt-2 text-center text-[10px] sm:text-xs text-[#888780]">
              <div className="flex flex-col items-center gap-1 p-2 rounded-xl bg-[#FAF6EE]/50">
                <ShieldCheck className="w-4 h-4 text-[#639922]" />
                <span>নষ্ট পেলে রিপ্লেস</span>
              </div>
              <div className="flex flex-col items-center gap-1 p-2 rounded-xl bg-[#FAF6EE]/50">
                <Truck className="w-4 h-4 text-[#D85A30]" />
                <span>ঢাকায় ১–২ দিন, বাইরে ২–৪ দিন</span>
              </div>
              <div className="flex flex-col items-center gap-1 p-2 rounded-xl bg-[#FAF6EE]/50">
                <Lock className="w-4 h-4 text-[#3A2A1E]" />
                <span>হাতে পেয়ে পেমেন্ট</span>
              </div>
            </div>
          </div>
        </form>

        {/* GOOD-TO-KNOW INFO: one clean card, one row per fact (reads well on mobile) */}
        <div className="max-w-2xl mx-auto bg-white rounded-2xl border border-[#2E7D32]/25 shadow-xs divide-y divide-[#2E7D32]/10 text-left">
          {[
            { title: 'ডেলিভারি', text: 'ঢাকা ১–২ দিন, বাইরে ২–৪ দিন' },
            { title: 'সংরক্ষণ', text: 'এয়ারটাইট বক্সে ২০–২৫ দিন', note: 'নারিকেল পুলি ৭ দিন' },
            { title: 'রিপ্লেস', text: 'নষ্ট অবস্থায় পেলে রিপ্লেস' },
            { title: 'হোমমেড', text: 'প্রিজারভেটিভ মুক্ত' }
          ].map(row => (
            <div key={row.title} className="flex items-baseline justify-between gap-3 px-4 py-3">
              <span className="font-serif-bangla font-black text-sm sm:text-base text-[#1B5E20] shrink-0">{row.title}</span>
              <span className="text-right">
                <span className="block font-serif-bangla font-bold text-sm sm:text-base text-[#3A2A1E] leading-snug">{row.text}</span>
                {row.note && (
                  <span className="block font-serif-bangla text-[11px] sm:text-xs text-[#706050] leading-snug mt-0.5">{row.note}</span>
                )}
              </span>
            </div>
          ))}
        </div>

        {/* REAL CUSTOMER REVIEW SCREENSHOTS SECTION */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#D85A30]/20 space-y-6 shadow-sm mt-6">
          <div className="text-center space-y-1.5">
            <div className="inline-flex items-center gap-1.5 bg-[#FAF6EE] text-[#D85A30] text-xs font-black px-3.5 py-1 rounded-full border border-[#D85A30]/20">
              <Star className="w-3.5 h-3.5 fill-[#D85A30] text-[#D85A30]" />
              <span>গ্রাহকদের মূল্যবান প্রতিক্রিয়া (Customer Reviews)</span>
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-black font-serif-bangla text-[#3A2A1E]">
              আমাদের পিঠা খেয়ে সম্মানিত গ্রাহকরা যা বলছেন
            </h2>
            <p className="text-xs sm:text-sm text-[#888780] font-serif-bangla max-w-lg mx-auto">
              সারা দেশ থেকে শত শত পরিবার অঘ্রাণের খাঁটি পিঠার স্বাদ গ্রহণ করেছেন।
            </p>
          </div>

          <div
            className="relative pt-2"
            onTouchStart={(e) => setReviewTouchX(e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (reviewTouchX === null) return;
              const dx = e.changedTouches[0].clientX - reviewTouchX;
              if (Math.abs(dx) > 40) goToReview(reviewIndex + (dx < 0 ? 1 : -1));
              setReviewTouchX(null);
            }}
          >
            <div className="overflow-hidden rounded-2xl">
              <div
                className="flex transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${(reviewIndex * 100) / reviewsPerView}%)` }}
              >
                {reviewSlides.map((r) => (
                  <div key={r.alt} className="w-full sm:w-1/3 shrink-0 px-1 sm:px-2">
                    <div className="bg-[#FAF6EE]/60 rounded-2xl p-1.5 sm:p-2 border border-[#D85A30]/15 h-[580px] sm:h-[420px] md:h-[480px] flex items-center justify-center">
                      <img
                        src={r.src}
                        alt={r.alt}
                        loading="lazy"
                        className="max-w-full max-h-full object-contain rounded-xl"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {reviewPositions > 1 && (<>
            <button
              type="button"
              aria-label="আগের রিভিউ"
              onClick={() => goToReview(reviewIndex - 1)}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-white border border-[#D85A30]/30 shadow-md text-[#D85A30] flex items-center justify-center hover:bg-[#FAF6EE] active:scale-95"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              aria-label="পরের রিভিউ"
              onClick={() => goToReview(reviewIndex + 1)}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-9 h-9 rounded-full bg-white border border-[#D85A30]/30 shadow-md text-[#D85A30] flex items-center justify-center hover:bg-[#FAF6EE] active:scale-95"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            <div className="flex items-center justify-center gap-2 pt-4">
              {Array.from({ length: reviewPositions }, (_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`রিভিউ ${i + 1}`}
                  onClick={() => goToReview(i)}
                  className={`h-2 rounded-full transition-all ${i === reviewIndex ? 'w-6 bg-[#D85A30]' : 'w-2 bg-[#D85A30]/30'}`}
                />
              ))}
            </div>
            </>)}
          </div>
        </div>

        {/* FOOTER SECTION */}
        <footer className="mt-8 py-5 px-4 text-center bg-[#FFF5EB] border border-[#D85A30]/25 rounded-2xl shadow-sm">
          <img
            src={aghranLogoImg}
            alt="Aghran - অঘ্রাণ"
            loading="lazy"
            className="h-12 sm:h-14 w-auto mx-auto mb-5"
          />
          <p className="text-xs sm:text-sm text-[#3A2A1E]/80 font-medium font-serif-bangla mt-1">
            © {new Date().getFullYear()} All rights reserved.
          </p>
          <p className="text-[11px] sm:text-xs text-[#888780] font-serif-bangla mt-1">
            বাংলার ঐতিহ্যবাহী ও খাঁটি ঘরে তৈরি উৎসব কম্বো পিঠাপুলি
          </p>
        </footer>

        {/* STICKY MOBILE BOTTOM BAR FOR QUICK ORDER JUMP */}
        <div className={`fixed bottom-0 inset-x-0 bg-white/95 backdrop-blur-md border-t border-[#D85A30]/20 p-3 sm:hidden z-30 shadow-2xl flex items-center justify-between gap-3 transition-transform duration-300 ${orderAreaVisible ? 'translate-y-full pointer-events-none' : 'translate-y-0'}`}>
          <div className="min-w-0">
            <span className="text-[10px] text-[#888780] block font-serif-bangla leading-none truncate max-w-[140px]">
              উৎসব কম্বো প্যাক (১ কেজি)
            </span>
            <span className="text-base font-black text-[#D85A30] font-mono leading-tight">
              ৳{totalAmount.toLocaleString()}
            </span>
          </div>
          <button
            type="button"
            onClick={() => scrollToPackage()}
            className="flex-1 py-3 px-4 bg-[#D85A30] hover:bg-[#b84218] text-white font-serif-bangla font-black text-sm rounded-xl shadow-md flex items-center justify-center gap-2 cursor-pointer active:scale-95"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>অর্ডার করুন এখনই</span>
          </button>
        </div>


      </div>
    </div>
  );
};
