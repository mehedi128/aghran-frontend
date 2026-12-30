import { Product, Testimonial, Coupon } from '../types';
import utsabComboImage from '../assets/images/utsab_combo_pack_classic.webp';
import pataNokshiImage1 from '../assets/images/pata_n0.webp';
import pataNokshiImage2 from '../assets/images/pata_n1.webp';
import nokshiPithaImage1 from '../assets/images/nokshi_pitha_village_1787466507600.webp';
import nokshiPithaImage2 from '../assets/images/nokshi_pitha_clay_1787466525945.webp';
import narikelPuliImage1 from '../assets/images/narikel_puli_pitha_1.webp';
import narikelPuliImage2 from '../assets/images/narikel_puli_pitha_2.webp';
import charPithaComboImage from '../assets/images/char_pitha_combo.webp';
import tinPithaComboImage from '../assets/images/tin_pitha_combo.webp';
import puliNaruComboImage from '../assets/images/puli_naru_combo.webp';
import syringePithaImage from '../assets/images/syringe_pitha.webp';
import jhinukPithaImage1 from '../assets/images/jn0.webp';
import jhinukPithaImage2 from '../assets/images/jn1.webp';
import phulNokshiImage1 from '../assets/images/pn0.webp';
import phulNokshiImage2 from '../assets/images/pn1.webp';
import phulNokshiImage3 from '../assets/images/pn2.webp';
import reviewUserImage1 from '../assets/images/review_user_1.webp';
import reviewUserImage2 from '../assets/images/review_user_2.webp';
import reviewUserImage3 from '../assets/images/review_user_3.webp';
import narikelNaruImage from '../assets/images/narikel-naru.webp';
import dhekiChalerGuraImg1 from '../assets/images/dheki_chaler_gura_1.webp';
import dhekiChalerGuraBannerImg from '../assets/images/dheki_chaler_gura_banner.webp';
import dhekiChalerGuraTextureImg from '../assets/images/dheki_chaler_gura_texture.webp';

export const INITIAL_PRODUCTS: Product[] = [
  // ==================== TOP SELLING NOKSHI PITHA PRODUCTS ====================
  {
    id: 'pitha-1',
    slug: 'pata-nokshi-pitha',
    nameBangla: 'পাতা নকশি পিঠা',
    nameEnglish: 'পাতা নকশি পিঠা (Pata Nokshi Pitha)',
    category: 'pitha',
    categoryBangla: 'ঐতিহ্যবাহী পিঠা',
    categoryEnglish: 'Traditional Pitha',
    price: 399,
    originalPrice: 499,
    discountPercentage: 20,
    weight: '500g Pack',
    variants: [
      { id: 'v1', name: '500g', weight: '500g', price: 399, originalPrice: 499, inStock: true },
      { id: 'v2', name: '1kg', weight: '1kg', price: 650, originalPrice: 799, inStock: true },
      { id: 'v3', name: '2kg', weight: '2kg', price: 1299, originalPrice: 1450, inStock: true },
      { id: 'v4', name: '3kg', weight: '3kg', price: 1899, originalPrice: 2100, inStock: true }
    ],
    descriptionBangla: 'পাতা নকশি পিঠা আমাদের অন্যতম সেরা ও জনপ্রিয় পিঠার একটি। আমাদের এই পাতা নকশি পিঠাটি এতোটাই মচমচে, খাস্তা আর সুস্বাদু যা খেয়ে আপনি রীতিমতো অবাক হয়ে যাবেন, ব্যাপারটা কিন্তু আসলেই সত্য! আমাদের তৈরী সকল পিঠাতে কোনো রকম এডিশনাল চিনি ব্যবহার করা হয় না। পিঠা মুখে দিলে একটা ওয়েল ব্যালেন্সড টেস্ট ফিল করবেন। আমাদের পাতা নকশি পিঠাটি না খাওয়া পর্যন্ত বুঝবেন না পিঠাটি কি পরিমাণ নিখুঁত আর পারফেক্ট টেস্টি যা আপনাকে একের অধিক পিঠা খেতে রীতিমতো বাধ্য করবে।',
    descriptionEnglish: 'Hand-carved leaf pattern Nokshi Pitha. Extra crisp, balanced sweetness with authentic date jaggery, zero added chemical sugar, fried in pure oil.',
    shortDescription: 'হাতে সুই দিয়ে কাটা নিখুঁত পাতার নকশা, মচমচে খাস্তা ও নো-এডিশনাল কালার পিঠা।',
    ingredients: [
      'চালের গুড়ো।',
      'অথেন্টিক মিঠাই।',
      'নো এডিশনাল কালার ।',
      'সয়াবিন তেল।'
    ],
    features: [
      '১০০% হাতে সুই দিয়ে নিখুঁত কারুকাজ কাটা',
      'কোনো প্রকার কেমিক্যাল নেই',
      'ওয়েল ব্যালেন্সড মিষ্টি ও মুখে মেল্ট হওয়া মচমচে ভাব'
    ],
    stockStatus: 'In Stock',
    stockCount: 50,
    rating: 4.9,
    reviewCount: 128,
    images: [
      pataNokshiImage1,
      pataNokshiImage2
    ],
    isFeatured: true,
    isTopSeller: true,
    badge: 'বেস্ট সেলিং',
    origin: 'অঘ্রাণ হেরিটেজ কিচেন',
    shelfLife: '২০-২৫ দিন (এয়ারটাইট বক্সে সংরক্ষণ করুন)',
    storageAdvice: 'শুকনো ও নরমাল তাপমাত্রার এয়ারটাইট বক্সে সংরক্ষণ করুন। খাওয়ার আগে সামান্য গরম করে নিলে স্বাদ দ্বিগুণ হয়।'
  },
  {
    id: 'pitha-2',
    slug: 'phool-nokshi-pitha',
    nameBangla: 'ফুল নকশি পিঠা',
    nameEnglish: 'ফুল নকশি পিঠা (Phul Nokshi Pitha)',
    category: 'pitha',
    categoryBangla: 'ঐতিহ্যবাহী পিঠা',
    categoryEnglish: 'Traditional Pitha',
    price: 399,
    originalPrice: 499,
    discountPercentage: 20,
    weight: '500g Pack',
    variants: [
      { id: 'v1', name: '500g', weight: '500g', price: 399, originalPrice: 499, inStock: true },
      { id: 'v2', name: '1kg', weight: '1kg', price: 650, originalPrice: 799, inStock: true },
      { id: 'v3', name: '2kg', weight: '2kg', price: 1299, originalPrice: 1450, inStock: true },
      { id: 'v4', name: '3kg', weight: '3kg', price: 1899, originalPrice: 2100, inStock: true }
    ],
    descriptionBangla: 'ফুল নকশি পিঠা আমাদের বেস্ট সেলিং প্রোডাক্টের মধ্যে একটি। আমাদের এই ফুল নকশি পিঠাটি এতোটাই মচমচে আর সুস্বাদু যা খেয়ে আপনি রীতিমতো অবাক হয়ে যাবেন, ব্যাপারটা কিন্তু আসলেই সত্য। আমাদের তৈরী সকল পিঠাতে কোনো রকম এডিশনাল চিনি ব্যাবহার করা হয় না। পিঠা মুখে দিলে একটা ওয়েল ব্যালেন্সড টেস্ট ফিল করবেন। আমাদের ফুল নকশি পিঠাটি না খাওয়া পর্যন্ত বুঝবেন না পিঠাটি কি পরিমান সফট আর পারফেক্ট টেস্টি যা আপনাকে একের অধিক পিঠা খেতে রীতিমতো বাধ্য করবে।',
    descriptionEnglish: 'Our flagship Phul Nokshi Pitha. Extremely crunchy, delicious, zero added sugar, made with premium rice flour and authentic date palm jaggery.',
    shortDescription: 'এতোটাই মচমচে আর সুস্বাদু যা আপনাকে একের অধিক পিঠা খেতে বাধ্য করবে!',
    ingredients: [
      'চালের গুড়ো।',
      'অথেন্টিক মিঠাই।',
      'নো এডিশনাল কালার ।',
      'সয়াবিন তেল।'
    ],
    features: [
      '১০০% হাতে সুই দিয়ে নিখুঁত কারুকাজ কাটা',
      'কোনো প্রকার কেমিক্যাল নেই',
      'ওয়েল ব্যালেন্সড মিষ্টি ও মুখে মেল্ট হওয়া মচমচে ভাব'
    ],
    stockStatus: 'In Stock',
    stockCount: 45,
    rating: 5.0,
    reviewCount: 156,
    images: [
      phulNokshiImage1,
      phulNokshiImage2,
      phulNokshiImage3
    ],
    isFeatured: true,
    isTopSeller: true,
    badge: 'বেস্ট সেলিং',
    origin: 'অঘ্রাণ হেরিটেজ কিচেন',
    shelfLife: '২০-২৫ দিন (এয়ারটাইট বক্সে সংরক্ষণ করুন)',
    storageAdvice: 'শুকনো কাঁচের বা ফুড-গ্রেড এয়ারটাইট বয়ামে সংরক্ষণ করুন।'
  },
  {
    id: 'pitha-3',
    slug: 'jinuk-nokshi-pitha',
    nameBangla: 'ঝিনুক নকশি পিঠা',
    nameEnglish: 'ঝিনুক নকশি পিঠা (Jhinuk Nokshi Pitha)',
    category: 'pitha',
    categoryBangla: 'ঐতিহ্যবাহী পিঠা',
    categoryEnglish: 'Traditional Pitha',
    price: 399,
    originalPrice: 499,
    discountPercentage: 20,
    weight: '500g Pack',
    variants: [
      { id: 'v1', name: '500g', weight: '500g', price: 399, originalPrice: 499, inStock: true },
      { id: 'v2', name: '1kg', weight: '1kg', price: 650, originalPrice: 799, inStock: true },
      { id: 'v3', name: '2kg', weight: '2kg', price: 1299, originalPrice: 1450, inStock: true },
      { id: 'v4', name: '3kg', weight: '3kg', price: 1899, originalPrice: 2100, inStock: true }
    ],
    descriptionBangla: 'ঝিনুক নকশি পিঠা আমাদের গ্রাহকদের আরেকটি অত্যন্ত প্রিয় আইটেম। ঝিনুকের নিখুঁত খাঁজকাটা প্যাটার্নে তৈরি এই পিঠাটি মুখে দিলেই পাবেন এক অপূর্ব মুচমুচে খাস্তা অনুভূতি। আমাদের অন্য সব পিঠার মতোই এতে কোনো প্রকার কৃত্রিম চিনি বা কেমিক্যাল মেশানো হয় না। অথেন্টিক মিঠাইয়ের পরিমিত মিষ্টিতে তৈরি এই পিঠার ব্যালেন্সড স্বাদ বাচ্চা থেকে মুরুব্বি সবার মন কাড়বে। না খাওয়া পর্যন্ত বুঝবেন না এটা কতটা লোভনীয় আর পারফেক্ট টেস্টি!',
    descriptionEnglish: 'Seashell embossed crunchy Jhinuk Nokshi Pitha. Pure rice flour, authentic date jaggery glaze, zero added sugar, highly addictive crunch.',
    shortDescription: 'ঝিনুকের খাঁজকাটা প্যাটার্নের মুচমুচে খাস্তা ও ব্যালেন্সড মিষ্টির পিঠা।',
    ingredients: [
      'চালের গুড়ো।',
      'অথেন্টিক মিঠাই।',
      'নো এডিশনাল কালার ।',
      'সয়াবিন তেল।'
    ],
    features: [
      '১০০% হাতে সুই দিয়ে নিখুঁত কারুকাজ কাটা',
      'কোনো প্রকার কেমিক্যাল নেই',
      'ওয়েল ব্যালেন্সড মিষ্টি ও মুখে মেল্ট হওয়া মচমচে ভাব'
    ],
    stockStatus: 'In Stock',
    stockCount: 40,
    rating: 4.9,
    reviewCount: 110,
    images: [
      jhinukPithaImage1,
      jhinukPithaImage2
    ],
    isFeatured: true,
    isTopSeller: true,
    badge: 'বেস্ট সেলিং',
    origin: 'অঘ্রাণ হেরিটেজ কিচেন',
    shelfLife: '২০-২৫ দিন (এয়ারটাইট বক্সে সংরক্ষণ করুন)',
    storageAdvice: 'বাতাস ঢুকবে না এমন জারে সংরক্ষণ করুন যাতে মচমচে ভাব অটুট থাকে।'
  },
  {
    id: 'pitha-combo-pack',
    slug: 'pitha-combo-pack',
    nameBangla: 'উৎসব কম্বো প্যাক (1 KG)',
    nameEnglish: 'Utsab Combo Pack (1 kg) - All-in-One Nokshi & Puli Pitha',
    category: 'pitha',
    categoryBangla: 'ঐতিহ্যবাহী পিঠা',
    categoryEnglish: 'Traditional Pitha',
    price: 1099,
    originalPrice: 1250,
    discountPercentage: 12,
    weight: '1 kg',
    variants: [],
    descriptionBangla: 'নকশি ২৫০ গ্রাম + ঝিনুক ২৫০ গ্রাম + নারিকেল পুলি ২৫০ গ্রাম + নারিকেল নাড়ু ২৫০ গ্রাম নিয়ে মোট ১ কেজির সেরা সমাহার আমাদের উৎসব কম্বো প্যাক (১ কেজি)। আমাদের তৈরি সকল পিঠাতে কোনো প্রকার কেমিক্যাল বা কৃত্রিম রঙ ব্যবহার করা হয় না। মুখে দিলেই অসাধারণ মচমচে ও খাঁটি স্বাদ পাবেন। সাথে থাকছে ফ্রি ডেলিভারি!',
    descriptionEnglish: 'Utsab Combo Pack (1 kg) featuring Nokshi Pitha 250g, Jhinuk Pitha 250g, Narikel Puli 250g, and pure Narikel Naru 250g with Free Delivery across Bangladesh.',
    shortDescription: 'নকশি ২৫০ গ্রাম + ঝিনুক ২৫০ গ্রাম + নারিকেল পুলি ২৫০ গ্রাম + নারিকেল নাড়ু ২৫০ গ্রাম (মোট ১ কেজি)।',
    ingredients: [
      'নকশি পিঠা (২৫০ গ্রাম)',
      'ঝিনুক পিঠা (২৫০ গ্রাম)',
      'নারিকেল পুলি পিঠা (২৫০ গ্রাম)',
      'খাঁটি নারিকেল নাড়ু (২৫০ গ্রাম)',
      'খাঁটি চালের গুঁড়ো, অথেন্টিক গুড়/মিঠাই ও নারিকেল'
    ],
    features: [
      '১০০% হাতে সুই দিয়ে নিখুঁত কারুকাজ কাটা',
      'কোনো প্রকার কেমিক্যাল বা কৃত্রিম রঙ নেই',
      'ওয়েল ব্যালেন্সড মিষ্টি ও মুখে মেল্ট হওয়া মচমচে ভাব',
      'সম্পূর্ণ ফ্রি হোম ডেলিভারি'
    ],
    stockStatus: 'In Stock',
    stockCount: 50,
    rating: 5.0,
    reviewCount: 248,
    images: [
      utsabComboImage
    ],
    isFeatured: true,
    isTopSeller: true,
    freeDelivery: true,
    badge: 'ফ্রি ডেলিভারি',
    origin: 'অঘ্রাণ হেরিটেজ কিচেন',
    shelfLife: '২০-২৫ দিন (এয়ারটাইট বক্সে সংরক্ষণ করুন)',
    storageAdvice: 'শুকনো ও স্বাভাবিক তাপমাত্রায় বাতাস ঢুকবে না এমন এয়ারটাইট বক্সে বা কাঁচের বয়ামে সংরক্ষণ করুন যাতে মচমচে ভাব দীর্ঘ দিন অটুট থাকে।'
  },

  {
    id: 'char-pitha-combo',
    slug: 'char-pitha-combo',
    nameBangla: 'গ্রামীণ ৪ পিঠা কম্বো – (১.২৫ কেজি)',
    nameEnglish: 'Gramin 4 Pitha Combo (1.25 kg)',
    category: 'pitha',
    categoryBangla: 'ঐতিহ্যবাহী পিঠা',
    categoryEnglish: 'Traditional Pitha',
    price: 1290,
    weight: '1.25 kg',
    variants: [],
    descriptionBangla: 'নকশি ৫০০ গ্রাম + শিরিষ ২৫০ গ্রাম + পয়সা ২৫০ গ্রাম + ঝিনুক ২৫০ গ্রাম নিয়ে মোট ১ কেজি ২৫০ গ্রামের গ্রামীণ ৪ পিঠা কম্বো। এক প্যাকেই চার রকমের পিঠা। সাথে থাকছে ফ্রি ডেলিভারি!',
    descriptionEnglish: 'Gramin 4 Pitha Combo (1.25 kg) with Nokshi Pitha 500g, Shirish Pitha 250g, Poysha Pitha 250g and Jhinuk Pitha 250g. Free Delivery across Bangladesh.',
    shortDescription: 'নকশি ৫০০ গ্রাম + শিরিষ ২৫০ গ্রাম + পয়সা ২৫০ গ্রাম + ঝিনুক ২৫০ গ্রাম (মোট ১.২৫ কেজি)।',
    ingredients: [
      'নকশি পিঠা (৫০০ গ্রাম)',
      'শিরিষ পিঠা (২৫০ গ্রাম)',
      'পয়সা পিঠা (২৫০ গ্রাম)',
      'ঝিনুক পিঠা (২৫০ গ্রাম)'
    ],
    features: [
      'এক প্যাকে চার রকমের পিঠা',
      'কোনো প্রকার কেমিক্যাল বা কৃত্রিম রঙ নেই',
      'সম্পূর্ণ ফ্রি হোম ডেলিভারি'
    ],
    stockStatus: 'In Stock',
    stockCount: 50,
    // New product: no reviews yet, so the rating is hidden until there are real ones
    rating: 0,
    reviewCount: 0,
    images: [
      charPithaComboImage
    ],
    isFeatured: true,
    freeDelivery: true,
    badge: 'নতুন',
    origin: 'অঘ্রাণ হেরিটেজ কিচেন',
    shelfLife: 'এয়ারটাইট বক্সে সংরক্ষণ করুন',
    storageAdvice: 'শুকনো স্থানে বাতাস ঢুকবে না এমন এয়ারটাইট বক্সে রাখুন।'
  },

  {
    id: 'combo-pitha-utsab',
    slug: 'combo-pitha-utsab',
    nameBangla: 'উৎসব কম্বো প্যাক (2 KG)',
    nameEnglish: 'Utsab Combo Pack (2 kg)',
    category: 'pitha',
    categoryBangla: 'ঐতিহ্যবাহী পিঠা',
    categoryEnglish: 'Traditional Pitha',
    price: 1999,
    originalPrice: 2500,
    discountPercentage: 20,
    weight: '2 kg',
    variants: [],
    descriptionBangla: 'নকশি ৫০০ গ্রাম + ঝিনুক ৫০০ গ্রাম + নারিকেল পুলি ৫০০ গ্রাম + নারিকেল নাড়ু ৫০০ গ্রাম নিয়ে মোট ২ কেজির মেগা সমাহার আমাদের উৎসব কম্বো প্যাক (২ কেজি)। আমাদের তৈরি সকল পিঠাতে কোনো প্রকার কেমিক্যাল বা কৃত্রিম রঙ ব্যবহার করা হয় না। মুখে দিলেই অসাধারণ মচমচে ও খাঁটি স্বাদ পাবেন। সাথে থাকছে ফ্রি ডেলিভারি!',
    descriptionEnglish: 'Utsab Combo Pack (2 kg) featuring Nokshi Pitha 500g, Jhinuk Pitha 500g, Narikel Puli 500g, and pure Narikel Naru 500g with Free Delivery across Bangladesh.',
    shortDescription: 'নকশি ৫০০ গ্রাম + ঝিনুক ৫০০ গ্রাম + নারিকেল পুলি ৫০০ গ্রাম + নারিকেল নাড়ু ৫০০ গ্রাম (মোট ২ কেজি)।',
    ingredients: [
      'নকশি পিঠা (৫০০ গ্রাম)',
      'ঝিনুক পিঠা (৫০০ গ্রাম)',
      'নারিকেল পুলি পিঠা (৫০০ গ্রাম)',
      'খাঁটি নারিকেল নাড়ু (৫০০ গ্রাম)',
      'খাঁটি চালের গুঁড়ো, অথেন্টিক গুড়/মিঠাই ও নারিকেল'
    ],
    features: [
      '১০০% হাতে সুই দিয়ে নিখুঁত কারুকাজ কাটা',
      'কোনো প্রকার কেমিক্যাল নেই',
      'ওয়েল ব্যালেন্সড মিষ্টি ও মুখে মেল্ট হওয়া মচমচে ভাব',
      'সম্পূর্ণ ফ্রি হোম ডেলিভারি'
    ],
    stockStatus: 'In Stock',
    stockCount: 35,
    rating: 5.0,
    reviewCount: 82,
    images: [
      utsabComboImage
    ],
    isFeatured: true,
    isTopSeller: true,
    freeDelivery: true,
    badge: 'ফ্রি ডেলিভারি',
    origin: 'অঘ্রাণ হেরিটেজ কিচেন',
    shelfLife: '২০-২৫ দিন (এয়ারটাইট বক্সে সংরক্ষণ করুন)',
    storageAdvice: 'শুকনো স্থানে এয়ারটাইট বক্সে রাখুন।'
  },

  {
    id: 'tin-pitha-combo',
    slug: 'tin-pitha-combo',
    nameBangla: 'গ্রামীণ ৩ পিঠা কম্বো – ১ কেজি',
    nameEnglish: 'Gramin 3 Pitha Combo (1 kg)',
    category: 'pitha',
    categoryBangla: 'ঐতিহ্যবাহী পিঠা',
    categoryEnglish: 'Traditional Pitha',
    price: 990,
    weight: '1 kg',
    // Same weight and price: the variant is the customer's choice of puli or naru
    variants: [
      { id: 'tin-pitha-puli', name: 'পুলি পিঠা', weight: '1 kg', price: 990, inStock: true },
      { id: 'tin-pitha-naru', name: 'নারিকেল নাড়ু', weight: '1 kg', price: 990, inStock: true }
    ],
    descriptionBangla: 'নকশি ৫০০ গ্রাম + ঝিনুক ২৫০ গ্রাম + আপনার পছন্দের পুলি পিঠা অথবা নারিকেল নাড়ু ২৫০ গ্রাম নিয়ে মোট ১ কেজির গ্রামীণ ৩ পিঠা কম্বো। সাথে থাকছে ফ্রি ডেলিভারি!',
    descriptionEnglish: 'Gramin 3 Pitha Combo (1 kg) with Nokshi Pitha 500g, Jhinuk Pitha 250g and your choice of Puli Pitha or Narikel Naru 250g. Free Delivery across Bangladesh.',
    shortDescription: 'নকশি ৫০০ গ্রাম + ঝিনুক ২৫০ গ্রাম + পুলি পিঠা অথবা নারিকেল নাড়ু ২৫০ গ্রাম (মোট ১ কেজি)।',
    ingredients: [
      'নকশি পিঠা (৫০০ গ্রাম)',
      'ঝিনুক পিঠা (২৫০ গ্রাম)',
      'পুলি পিঠা অথবা নারিকেল নাড়ু (২৫০ গ্রাম)'
    ],
    features: [
      'পুলি বা নাড়ু, নিজের পছন্দে বেছে নিন',
      'কোনো প্রকার কেমিক্যাল বা কৃত্রিম রঙ নেই',
      'সম্পূর্ণ ফ্রি হোম ডেলিভারি'
    ],
    stockStatus: 'In Stock',
    stockCount: 50,
    // New product: no reviews yet, so the rating is hidden until there are real ones
    rating: 0,
    reviewCount: 0,
    images: [
      tinPithaComboImage
    ],
    isFeatured: true,
    freeDelivery: true,
    badge: 'নতুন',
    origin: 'অঘ্রাণ হেরিটেজ কিচেন',
    shelfLife: 'এয়ারটাইট বক্সে সংরক্ষণ করুন',
    storageAdvice: 'শুকনো স্থানে বাতাস ঢুকবে না এমন এয়ারটাইট বক্সে রাখুন।'
  },

  {
    id: 'puli-naru-combo-1kg',
    slug: 'puli-naru-combo-1kg',
    nameBangla: 'নারিকেল পুলি ও নাড়ু কম্বো (১ কেজি)',
    nameEnglish: 'Narikel Puli & Naru Combo (1 kg)',
    category: 'pitha',
    categoryBangla: 'ঐতিহ্যবাহী পিঠা',
    categoryEnglish: 'Traditional Pitha',
    price: 1299,
    originalPrice: 1499,
    discountPercentage: 13,
    weight: '1 kg',
    variants: [
      { id: 'puli-naru-combo-1kg-v1', name: '1 kg', weight: '1 kg', price: 1299, originalPrice: 1499, inStock: true }
    ],
    descriptionBangla: 'নারিকেল পুলি ৫০০ গ্রাম + নারিকেল নাড়ু ৫০০ গ্রাম নিয়ে মোট ১ কেজির কম্বো। সাথে থাকছে ফ্রি ডেলিভারি!',
    descriptionEnglish: 'Narikel Puli 500g and Narikel Naru 500g in one 1 kg combo. Free Delivery across Bangladesh.',
    shortDescription: 'নারিকেল পুলি ৫০০ গ্রাম + নারিকেল নাড়ু ৫০০ গ্রাম (মোট ১ কেজি)।',
    ingredients: [
      'নারিকেল পুলি (৫০০ গ্রাম)',
      'নারিকেল নাড়ু (৫০০ গ্রাম)'
    ],
    features: [
      'এক প্যাকে পুলি আর নাড়ু দুটোই',
      'কোনো প্রকার কেমিক্যাল বা কৃত্রিম রঙ নেই',
      'সম্পূর্ণ ফ্রি হোম ডেলিভারি'
    ],
    stockStatus: 'In Stock',
    stockCount: 50,
    // No reviews yet, so the rating is hidden until there are real ones
    rating: 0,
    reviewCount: 0,
    images: [
      puliNaruComboImage
    ],
    isFeatured: true,
    freeDelivery: true,
    origin: 'অঘ্রাণ হেরিটেজ কিচেন',
    shelfLife: 'নারিকেল পুলি ৭ দিন, নাড়ু এয়ারটাইট বক্সে ২০–২৫ দিন',
    storageAdvice: 'শুকনো স্থানে বাতাস ঢুকবে না এমন এয়ারটাইট বক্সে রাখুন।'
  },

  {
    id: 'puli-naru-combo-500g',
    slug: 'puli-naru-combo-500g',
    nameBangla: 'নারিকেল পুলি ও নাড়ু কম্বো (৫০০ গ্রাম)',
    nameEnglish: 'Narikel Puli & Naru Combo (500 g)',
    category: 'pitha',
    categoryBangla: 'ঐতিহ্যবাহী পিঠা',
    categoryEnglish: 'Traditional Pitha',
    price: 599,
    originalPrice: 799,
    discountPercentage: 25,
    weight: '500 g',
    variants: [
      { id: 'puli-naru-combo-500g-v1', name: '500 g', weight: '500 g', price: 599, originalPrice: 799, inStock: true }
    ],
    descriptionBangla: 'নারিকেল পুলি ২৫০ গ্রাম + নারিকেল নাড়ু ২৫০ গ্রাম নিয়ে মোট ৫০০ গ্রামের কম্বো।',
    descriptionEnglish: 'Narikel Puli 250g and Narikel Naru 250g in one 500 g combo.',
    shortDescription: 'নারিকেল পুলি ২৫০ গ্রাম + নারিকেল নাড়ু ২৫০ গ্রাম (মোট ৫০০ গ্রাম)।',
    ingredients: [
      'নারিকেল পুলি (২৫০ গ্রাম)',
      'নারিকেল নাড়ু (২৫০ গ্রাম)'
    ],
    features: [
      'এক প্যাকে পুলি আর নাড়ু দুটোই',
      'কোনো প্রকার কেমিক্যাল বা কৃত্রিম রঙ নেই',
      'অল্প পরিমাণে দুটোই চেখে দেখার সুযোগ'
    ],
    stockStatus: 'In Stock',
    stockCount: 50,
    // No reviews yet, so the rating is hidden until there are real ones
    rating: 0,
    reviewCount: 0,
    images: [
      puliNaruComboImage
    ],
    isFeatured: true,
    // Not free delivery: the normal delivery charge applies to this pack
    origin: 'অঘ্রাণ হেরিটেজ কিচেন',
    shelfLife: 'নারিকেল পুলি ৭ দিন, নাড়ু এয়ারটাইট বক্সে ২০–২৫ দিন',
    storageAdvice: 'শুকনো স্থানে বাতাস ঢুকবে না এমন এয়ারটাইট বক্সে রাখুন।'
  },

  {
    id: 'syringe-pitha',
    slug: 'syringe-pitha',
    nameBangla: 'সিরিঞ্জ পিঠা',
    nameEnglish: 'সিরিঞ্জ পিঠা (Syringe Pitha)',
    category: 'pitha',
    categoryBangla: 'ঐতিহ্যবাহী পিঠা',
    categoryEnglish: 'Traditional Pitha',
    price: 400,
    weight: '500g Pack',
    variants: [
      { id: 'v-syringe-500g', name: '500g', weight: '500g', price: 400, inStock: true },
      { id: 'v-syringe-1kg', name: '1kg', weight: '1kg', price: 750, inStock: true }
    ],
    descriptionBangla: 'প্রাকৃতিক সবজির রস, বিটরুট, গাজর ও পালং শাকের রসে তৈরি। কোনো কৃত্রিম রং নয়, স্বাস্থ্যসম্মত ও সুস্বাদু সিরিঞ্জ পিঠা। পিঠা কাঁচা পাঠানো হয়, ভেজে খেতে হবে।',
    descriptionEnglish: 'Syringe Pitha coloured naturally with beetroot, carrot and spinach juice. No artificial colours. Delivered raw, fry before eating.',
    shortDescription: 'বিটরুট, গাজর ও পালং শাকের রসে তৈরি, কোনো কৃত্রিম রং নেই। কাঁচা পিঠা, ভেজে খেতে হবে।',
    ingredients: [
      'বিটরুটের রস',
      'গাজরের রস',
      'পালং শাকের রস'
    ],
    features: [
      'প্রাকৃতিক সবজির রসে তৈরি',
      'কোনো কৃত্রিম রং নেই',
      'স্বাস্থ্যসম্মত ও সুস্বাদু',
      'কাঁচা পিঠা, ভেজে খেতে হবে'
    ],
    stockStatus: 'In Stock',
    stockCount: 50,
    // New product: no reviews yet, so the rating is hidden until there are real ones
    rating: 0,
    reviewCount: 0,
    images: [
      syringePithaImage
    ],
    isFeatured: true,
    badge: 'নতুন',
    origin: 'অঘ্রাণ হেরিটেজ কিচেন',
    shelfLife: 'এয়ারটাইট বক্সে সংরক্ষণ করুন',
    storageAdvice: 'শুকনো স্থানে বাতাস ঢুকবে না এমন এয়ারটাইট বক্সে রাখুন।'
  },

  {
    id: 'special-narikel-naru',
    slug: 'special-narikel-naru',
    nameBangla: 'স্পেশাল নারকেল নাড়ু',
    nameEnglish: 'Special Narikel Naru',
    category: 'pitha',
    categoryBangla: 'ঐতিহ্যবাহী মিষ্টি ও নাড়ু',
    categoryEnglish: 'Traditional Sweets & Naru',
    price: 999,
    originalPrice: 1150,
    discountPercentage: 13,
    weight: '1 kg',
    variants: [
      { id: 'v-naru-500g', name: '৫০০ গ্রাম', weight: '500g', price: 550, originalPrice: 650, inStock: true },
      { id: 'v-naru-1kg', name: '১ কেজি', weight: '1 kg', price: 999, originalPrice: 1150, inStock: true }
    ],
    descriptionBangla: 'ঘরোয়া স্বাদ ও ঐতিহ্যের ছোঁয়ায় তৈরি খাঁটি নারকেল ও নির্ভেজাল গুড়ে প্রস্তুত আমাদের স্পেশাল নারকেল নাড়ু। সম্পূর্ণ ঘরোয়া পরিবেশে কোনো প্রকার কেমিক্যাল বা কৃত্রিম রঙ ছাড়া শতভাগ স্বাস্থ্যসম্মত উপায়ে তৈরি। মুখে দিলেই পাবেন খাঁটি নারকেলের মিষ্টি সুবাস ও পারফেক্ট স্বাদ। প্রতিদিনের মিষ্টি মুখ কিংবা উৎসব-আপ্যায়নে অতুলনীয়!',
    descriptionEnglish: 'Authentic traditional handmade Narikel Naru (sweet coconut balls) crafted with 100% pure fresh grated coconut and premium date/cane jaggery with sesame seeds. 100% homemade taste with no artificial colors or preservatives.',
    shortDescription: 'ঘরোয়া স্বাদ ও ঐতিহ্যের ছোঁয়ায় ১০০% খাঁটি নারকেল ও নির্ভেজাল গুড়ে তৈরি স্পেশাল নারকেল নাড়ু।',
    ingredients: [
      'বাছাইকৃত টাটকা খাঁটি নারকেল।',
      'খাঁটি দেশি গুড় / চিনি।',
      'সাদা তিল।',
      'সুগন্ধি এলাচ গুঁড়ো।',
      '১০০% কেমিক্যাল ও কৃত্রিম রঙ মুক্ত।'
    ],
    features: [
      'ঘরোয়া পরিবেশে মা-দাদীদের হাতের মতো নিখুঁত খাঁটি স্বাদ',
      '১০০% খাঁটি ও নির্ভেজাল উপকরণে প্রস্তুত',
      'কোনো প্রকার কেমিক্যাল বা কৃত্রিম ফ্লেভার নেই',
      'ফুড-গ্রেড এয়ারটাইট বক্সে স্বাস্থ্যসম্মত প্যাকেজিং',
      'সারা দেশে দ্রুত ক্যাশ অন হোম ডেলিভারি'
    ],
    stockStatus: 'In Stock',
    stockCount: 40,
    rating: 5.0,
    reviewCount: 96,
    images: [
      narikelNaruImage
    ],
    isFeatured: true,
    isTopSeller: true,
    badge: 'ঘরোয়া স্বাদ',
    origin: 'অঘ্রাণ হেরিটেজ কিচেন',
    shelfLife: '৩০ দিন (এয়ারটাইট বয়ামে সংরক্ষণ করুন)',
    storageAdvice: 'শুকনো ও পরিষ্কার এয়ারটাইট বয়ামে সংরক্ষণ করুন যাতে ক্রাঞ্চি ও ফ্রেশ স্বাদ দীর্ঘ দিন অটুট থাকে।'
  },
  {
    id: 'chaler-gura-1',
    slug: 'dheki-chata-atop-chaler-gura',
    nameBangla: 'ঢেঁকি ছাঁটা আতপ চালের গুঁড়া',
    nameEnglish: 'Dheki-chata Atop Rice Flour (100% Organic)',
    category: 'pitha',
    categoryBangla: 'ঐতিহ্যবাহী পিঠার উপকরণ',
    categoryEnglish: 'Traditional Pitha Ingredients',
    price: 490,
    originalPrice: 590,
    discountPercentage: 17,
    weight: '3 kg Pack',
    variants: [
      { id: 'v-chal-3kg', name: '৩ কেজি (3 kg)', weight: '3 kg', price: 490, originalPrice: 590, inStock: true },
      { id: 'v-chal-5kg', name: '৫ কেজি (5 kg)', weight: '5 kg', price: 790, originalPrice: 980, inStock: true }
    ],
    descriptionBangla: 'গ্রামবাংলার প্রাচীন কাঠের ঢেঁকিতে ঐতিহ্যবাহী উপায়ে ধীরে ধীরে কুটে তৈরি আমাদের এই ঢেঁকি ছাঁটা সুগন্ধি আতপ চালের গুঁড়া। আধুনিক মেশিনে চালের গুঁড়া তৈরির সময় উচ্চ তাপে চালের স্বাভাবিক পুষ্টি ও মিষ্টি সুবাস নষ্ট হয়ে যায়, কিন্তু আমাদের ঐতিহ্যবাহী কাঠের ঢেঁকির গুঁড়ায় চালের প্রাকৃতিক আর্দ্রতা, মিষ্টি ঘ্রাণ ও ফাইবার শতভাগ অটুট থাকে। ভাপা পিঠা, চিতই পিঠা, নকশি পিঠা, পুলি পিঠা কিংবা যেকোনো শীতকালীন পিঠার জন্য এটি অতুলনীয়। কোনো রকম কৃত্রিম রঙ বা কেমিক্যাল ছাড়া সম্পূর্ণ নির্ভেজাল।',
    descriptionEnglish: 'Traditionally crushed in wooden Dheki (pedal-pounder), this premium fragrant Atop rice flour preserves authentic aroma, natural moisture, and fiber. Ideal for authentic Bangladeshi winter pithas like Vapa, Chitoi, Nokshi, and Puli pitha. 100% chemical-free.',
    shortDescription: 'কাঠের ঢেঁকিতে ছাঁটা খাঁটি সুবাসিত আতপ চালের গুঁড়া - শীতের পারফেক্ট পিঠাপুলির সেরা উপকরণ।',
    ingredients: [
      '১০০% খাঁটি দেশি সুগন্ধি আতপ চাল',
      'প্রাকৃতিক উপায়ে রোদে শুকানো',
      'জিরো প্রিজারভেটিভ বা কেমিক্যাল'
    ],
    features: [
      'বাছাইকৃত দেশীয় আতপ চাল — মানসম্মত চাল বেছে নিয়ে তৈরি',
      'রোদে ভালোভাবে শুকানো — চাল ও গুঁড়া উভয়ই রোদে শুকিয়ে নেওয়া',
      'মিহি ও ঝরঝরে গুঁড়া — মিশ্রণে সহজে মেশে এবং সুন্দর পিঠা তৈরিতে সহায়ক',
      'পিঠা-পুলির জন্য উপযোগী — ভাপা, চিতই, পাটিসাপটা, পুলি ও নকশি পিঠার পারফেক্ট',
      'যত্নসহকারে প্রস্তুত — পরিষ্কারভাবে ভাঙানো, চেলে নেওয়া ও প্যাকেটজাত',
      'পরিচ্ছন্ন প্যাকেজিং — রান্নাঘর পর্যন্ত শতভাগ সতেজ ও সুরক্ষিত'
    ],
    stockStatus: 'In Stock',
    stockCount: 60,
    rating: 5.0,
    reviewCount: 78,
    images: [
      dhekiChalerGuraImg1,
      dhekiChalerGuraBannerImg,
      dhekiChalerGuraTextureImg
    ],
    isFeatured: true,
    isTopSeller: true,
    badge: 'ঢেঁকি ছাঁটা খাঁটি',
    origin: 'অঘ্রাণ ঐতিহ্যবাহী পল্লী কিচেন, বগুড়া',
    shelfLife: '৩ মাস (শুকনো পাত্রে রাখুন)',
    storageAdvice: 'বায়ুরোধী (এয়ারটাইট) পাত্রে স্বাভাবিক তাপমাত্রায় সংরক্ষণ করুন। সরাসরি রোদ বা আর্দ্রতা থেকে দূরে রাখুন।'
  },

  // ==================== OTHER AUTHENTIC PRODUCTS ====================
  {
    id: 'top-3',
    slug: 'deshi-mustard-oil-5-liter',
    nameBangla: 'কাঠের ঘানি ভাঙা খাঁটি দেশি সরিষার তেল ৫ লিটার',
    nameEnglish: 'Deshi Mustard Oil 5 liter',
    category: 'mosolla',
    categoryBangla: 'সরিষার তেল',
    categoryEnglish: 'Mustard Oil',
    price: 350,
    originalPrice: 499,
    discountPercentage: 30,
    weight: '500g Pack',
    variants: [
      { id: 'v1', name: '500g', weight: '500g', price: 350, originalPrice: 499, inStock: true },
      { id: 'v2', name: '1kg', weight: '1kg', price: 650, originalPrice: 799, inStock: true },
      { id: 'v3', name: '2kg', weight: '2kg', price: 1299, originalPrice: 1450, inStock: true },
      { id: 'v4', name: '3kg', weight: '3kg', price: 1899, originalPrice: 2100, inStock: true }
    ],
    descriptionBangla: 'সিরাজগঞ্জ ও নাটোরের দেশি মাঘী সরিষা কাঠের ঘানিতে ধীরে ধীরে কোল্ড-প্রেস করে সংগৃহীত ১০০% ঝাঁঝালো খাঁটি সরিষার তেল। খাঁটি কাঁচা সুবাস ও রান্নার স্বাদ বাড়াতে অতুলনীয়।',
    descriptionEnglish: 'Cold-pressed authentic mustard oil from local Maghi mustard seeds in traditional wooden mills. Pungent, unrefined, and loaded with natural omega-3 fatty acids.',
    shortDescription: 'Wood-pressed pungent raw mustard oil with natural aroma.',
    ingredients: ['100% Deshi First-Press Maghi Mustard Seeds'],
    features: [
      'Cold-pressed in slow-moving wooden ghani',
      'High pungency and natural golden color',
      'Zero chemical extraction, zero palm oil dilution'
    ],
    stockStatus: 'In Stock',
    stockCount: 50,
    rating: 4.9,
    reviewCount: 290,
    images: [
      'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=800&q=80'
    ],
    isFeatured: true,
    isTopSeller: false,
    badge: 'ঘানি ভাঙা',
    origin: 'Sirajganj Traditional Ghani',
    shelfLife: '12 Months',
    storageAdvice: 'Store in a cool and dry place away from heat.'
  },
  {
    id: 'top-4',
    slug: 'black-seed-honey-1kg',
    nameBangla: 'খাঁটি কালোজিরা ফুলের মধু ১ কেজি',
    nameEnglish: 'Black Seed Honey 1kg',
    category: 'mosolla',
    categoryBangla: 'কালোজিরা মধু',
    categoryEnglish: 'Black Seed Honey',
    price: 350,
    originalPrice: 499,
    discountPercentage: 30,
    weight: '500g Pack',
    variants: [
      { id: 'v1', name: '500g', weight: '500g', price: 350, originalPrice: 499, inStock: true },
      { id: 'v2', name: '1kg', weight: '1kg', price: 650, originalPrice: 799, inStock: true },
      { id: 'v3', name: '2kg', weight: '2kg', price: 1299, originalPrice: 1450, inStock: true },
      { id: 'v4', name: '3kg', weight: '3kg', price: 1899, originalPrice: 2100, inStock: true }
    ],
    descriptionBangla: 'মাঠের কালোজিরা ফুলের প্রস্ফুটন মৌসুমে মৌমাছির তৈরি প্রাকৃতিক কালোজিরা মধু। কালচে লালচে রঙের এই মধু ঔষধি গুণাগুণে ভরপুর ও রোগ প্রতিরোধ ক্ষমতা বৃদ্ধিতে অত্যন্ত কার্যকর।',
    descriptionEnglish: 'Single-origin unheated pure honey produced when bees forage on blooming black cumin (Kalojeera) flower fields. Renowned for its immunity booster properties and distinctive caramel molasses flavor.',
    shortDescription: 'Pure black seed flower nectar honey packed with therapeutic vitality.',
    ingredients: ['100% Pure Black Seed Flower Honey (কালোজিরা ফুলের মধু)'],
    features: [
      'Naturally harvested during black seed flowering season',
      'Rich dark amber color with thick molasses notes',
      '100% natural, chemical-free and unpasteurized'
    ],
    stockStatus: 'In Stock',
    stockCount: 35,
    rating: 4.9,
    reviewCount: 215,
    images: [
      'https://images.unsplash.com/photo-1587049352851-8d4e89133924?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=800&q=80'
    ],
    isFeatured: true,
    isTopSeller: false,
    badge: 'কালোজিরা মধু',
    origin: 'Natore Black Cumin Farms',
    shelfLife: '24 Months',
    storageAdvice: 'Store at room temperature.'
  },

  // ==================== MORE PITHA PRODUCTS ====================
  {
    id: 'pitha-4',
    slug: 'narikel-puli-pitha',
    nameBangla: 'নারিকেল পুলি পিঠা',
    nameEnglish: 'Traditional Narikel Puli',
    category: 'pitha',
    categoryBangla: 'ঐতিহ্যবাহী পিঠা',
    categoryEnglish: 'Traditional Pitha',
    price: 590,
    originalPrice: 599,
    discountPercentage: 2,
    weight: '500g Pack',
    variants: [
      { id: 'v1', name: '500g', weight: '500g', price: 590, originalPrice: 599, inStock: true },
      { id: 'v2', name: '1kg', weight: '1kg', price: 1090, originalPrice: 1150, inStock: true },
      { id: 'v3', name: '2kg', weight: '2kg', price: 2090, originalPrice: 2100, inStock: true }
    ],
    descriptionBangla: 'ভাজা নারিকেলের লোভনীয় পুর ও খাঁটি খেজুরের গুড়ে প্রস্তুত নরম সুস্বাদু ঐতিহ্যবাহী নারিকেল পুলি পিঠা। চালের নরম খোলসের ভেতরে রসালো নারিকেল ও এলাচের সুবাস মন ভরিয়ে দেয়।',
    descriptionEnglish: 'Authentic Bengali Narikel Puli dumplings stuffed with a rich, caramelized filling of grated fresh coconut, roasted sesame, and pure date palm jaggery.',
    shortDescription: 'Crescent rice dumplings packed with caramelized grated coconut and date jaggery.',
    ingredients: ['Fresh Grated Coconut (নারিকেল কোরা)', 'Pure Date Jaggery (খেজুর গুড়)', 'Native Rice Flour', 'Green Cardamom', 'Milk Mawa'],
    features: [
      'Stuffed generously with fresh juicy coconut and jaggery',
      'Zero refined sugar — 100% natural date palm sweetness',
      'Prepared fresh with delicate soft outer crescent fold',
      'Hygienic vacuum food-grade packaging'
    ],
    stockStatus: 'In Stock',
    stockCount: 30,
    rating: 4.9,
    reviewCount: 185,
    images: [
      narikelPuliImage1,
      narikelPuliImage2
    ],
    isFeatured: true,
    isTopSeller: false,
    badge: 'রসালো পুর',
    origin: 'Barishal Coconut Groves Kitchen',
    shelfLife: '7 Days (Refrigerated) / 3 Days (Room Temp)',
    storageAdvice: 'Store in refrigerator. Steam or pan-warm for 1-2 minutes before serving.'
  },

  // ==================== MOSOLLA / SPICES CATEGORY ====================
  {
    id: 'mosolla-1',
    slug: 'pure-turmeric-powder',
    nameBangla: 'ঘানি/ঢেঁকি ভাঙা খাঁটি হলুদ গুঁড়া',
    nameEnglish: 'Pure Stone-Ground Turmeric Powder',
    category: 'mosolla',
    categoryBangla: 'মসলা',
    categoryEnglish: 'Spices',
    price: 350,
    originalPrice: 499,
    discountPercentage: 30,
    weight: '500g Pack',
    variants: [
      { id: 'v1', name: '500g', weight: '500g', price: 350, originalPrice: 499, inStock: true },
      { id: 'v2', name: '1kg', weight: '1kg', price: 650, originalPrice: 799, inStock: true },
      { id: 'v3', name: '2kg', weight: '2kg', price: 1299, originalPrice: 1450, inStock: true },
      { id: 'v4', name: '3kg', weight: '3kg', price: 1899, originalPrice: 2100, inStock: true }
    ],
    descriptionBangla: 'পাবনা ও নাটোরের বাছাইকৃত দেশি কাঁচা হলুদ রোদে শুকিয়ে নিজস্ব তত্ত্বাবধানে চূর্ণ করা ১০০% নির্ভেজাল হলুদ গুঁড়া। কোনো প্রকার কৃত্রিম রং, ক্ষতিকারক সিসা (Lead Chromate) বা ধানের কুঁড়ার ভেজাল নেই। তরকারিতে দেয় নিখুঁত প্রাকৃতিক সোনালী রং ও ঝাঁঝালো সুবাস।',
    descriptionEnglish: '100% pure native turmeric harvested directly from rural farmers in Natore & Pabna. Naturally sun-dried and slowly stone-milled with zero artificial food dyes or fillers. Imparts a bright golden color and authentic herbal earthiness to your curries.',
    shortDescription: 'Sun-dried native yellow turmeric, cold stone-ground with zero adulteration.',
    ingredients: ['100% Single-Origin Deshi Dried Turmeric Root'],
    features: [
      'Zero lead chromate, zero artificial yellow color, zero chalk powder',
      'High natural curcumin content (verified 4.2%+)',
      'Stone-milled at low temperatures to retain natural essential oils',
      'Airtight food-grade pet container keeps aroma fresh for months'
    ],
    stockStatus: 'In Stock',
    stockCount: 120,
    rating: 4.9,
    reviewCount: 245,
    images: [
      'https://images.unsplash.com/photo-1615485500704-8e990f9900f7?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80'
    ],
    isFeatured: true,
    isTopSeller: true,
    badge: '100% Pure & Lab Tested',
    origin: 'Natore Organic Farmers Cooperative',
    shelfLife: '12 Months',
    storageAdvice: 'Keep in a cool, dry place away from direct sunlight. Seal cap tightly after each use.'
  },
  {
    id: 'mosolla-2',
    slug: 'pure-chili-powder',
    nameBangla: 'বগুড়ার ঝাল মরিচ গুঁড়া',
    nameEnglish: 'Authentic Bogura Red Chili Powder',
    category: 'mosolla',
    categoryBangla: 'মসলা',
    categoryEnglish: 'Spices',
    price: 350,
    originalPrice: 499,
    discountPercentage: 30,
    weight: '500g Pack',
    variants: [
      { id: 'v1', name: '500g', weight: '500g', price: 350, originalPrice: 499, inStock: true },
      { id: 'v2', name: '1kg', weight: '1kg', price: 650, originalPrice: 799, inStock: true },
      { id: 'v3', name: '2kg', weight: '2kg', price: 1299, originalPrice: 1450, inStock: true },
      { id: 'v4', name: '3kg', weight: '3kg', price: 1899, originalPrice: 2100, inStock: true }
    ],
    descriptionBangla: 'মরিচের স্বর্গভূমি উত্তরবঙ্গের বগুড়া থেকে সংগৃহীত সেরা জাতের বোঁটাবিহীন লাল মরিচ। কাঠফাটা রোদে শুকানোর পর কাঠের ঘানি ও পাথরে ধীরে ধীরে গুঁড়া করা। তীব্র ঝাঁঝ ও উজ্জ্বল প্রাকৃতিক রক্তিম রঙের নিশ্চয়তা।',
    descriptionEnglish: 'Sourced from the famous chili heartland of Bogura. Whole red chilies are de-stemmed, thoroughly washed, solar-dried, and ground at controlled speeds to preserve volatile capsaicin oils and vibrant natural redness.',
    shortDescription: 'Sun-dried Bogura red chilies ground with natural fiery punch and deep color.',
    ingredients: ['100% Bogura Sun-Dried Whole Red Chili (Stemless)'],
    features: [
      'Stemless (বোঁটা ছাড়া) processing for uncompromised purity',
      'No brick dust, Sudan dye, or synthetic red pigmentation',
      'Perfect balance of pungent heat and rich aroma',
      'Tested for zero aflatoxin & microbial safety'
    ],
    stockStatus: 'In Stock',
    stockCount: 95,
    rating: 4.9,
    reviewCount: 210,
    images: [
      'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1615485500704-8e990f9900f7?auto=format&fit=crop&w=800&q=80'
    ],
    isFeatured: true,
    isTopSeller: true,
    badge: 'Bogura Heritage',
    origin: 'Sariakandi, Bogura',
    shelfLife: '12 Months',
    storageAdvice: 'Store in an airtight jar in a dry cabinet. Use a clean dry spoon.'
  },
  {
    id: 'mosolla-3',
    slug: 'pure-coriander-powder',
    nameBangla: 'সুগন্ধি দেশি ধনিয়া গুঁড়া',
    nameEnglish: 'Fragrant Roasted Coriander Powder',
    category: 'mosolla',
    categoryBangla: 'মসলা',
    categoryEnglish: 'Spices',
    price: 350,
    originalPrice: 499,
    discountPercentage: 30,
    weight: '500g Pack',
    variants: [
      { id: 'v1', name: '500g', weight: '500g', price: 350, originalPrice: 499, inStock: true },
      { id: 'v2', name: '1kg', weight: '1kg', price: 650, originalPrice: 799, inStock: true },
      { id: 'v3', name: '2kg', weight: '2kg', price: 1299, originalPrice: 1450, inStock: true },
      { id: 'v4', name: '3kg', weight: '3kg', price: 1899, originalPrice: 2100, inStock: true }
    ],
    descriptionBangla: 'ফরিদপুরের বিখ্যাত সুগন্ধি ছোট দানার দেশি ধনিয়া বীজ। হালকা আঁচে সুবাস বের হওয়া পর্যন্ত ভেজে তারপর গুঁড়া করা। মাংস, ডাল, মাছ ও তরকারিতে দারুণ স্নিগ্ধ ঘ্রাণ সৃষ্টি করে।',
    descriptionEnglish: 'Small-grain native coriander seeds from Faridpur, lightly artisan-roasted to unlock citrusy herbal notes before being finely milled. Elevates daily curries, stews, and marinades.',
    shortDescription: 'Gently roasted native coriander seeds ground to fragrant perfection.',
    ingredients: ['100% Native Deshi Coriander Seeds'],
    features: [
      'Lightly slow-roasted to bring out rich essential oils',
      'Completely free from husk chaff and wood dust adulteration',
      'Gives a sweet, earthy, citrusy aroma to any dish'
    ],
    stockStatus: 'In Stock',
    stockCount: 65,
    rating: 4.8,
    reviewCount: 114,
    images: [
      'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=800&q=80'
    ],
    isFeatured: false,
    isTopSeller: false,
    badge: 'Slow Roasted',
    origin: 'Faridpur Agro Hub',
    shelfLife: '12 Months',
    storageAdvice: 'Airtight container in a dark dry spot.'
  },
  {
    id: 'mosolla-4',
    slug: 'special-shahi-garam-masala',
    nameBangla: 'স্পেশাল শাহী গরম মসলা (১৪ পদের মিশ্রণ)',
    nameEnglish: 'Royal Shahi Garam Masala Blend (14 Spices)',
    category: 'mosolla',
    categoryBangla: 'মসলা',
    categoryEnglish: 'Spices',
    price: 350,
    originalPrice: 499,
    discountPercentage: 30,
    weight: '500g Pack',
    variants: [
      { id: 'v1', name: '500g', weight: '500g', price: 350, originalPrice: 499, inStock: true },
      { id: 'v2', name: '1kg', weight: '1kg', price: 650, originalPrice: 799, inStock: true },
      { id: 'v3', name: '2kg', weight: '2kg', price: 1299, originalPrice: 1450, inStock: true },
      { id: 'v4', name: '3kg', weight: '3kg', price: 1899, originalPrice: 2100, inStock: true }
    ],
    descriptionBangla: 'সবুজ ছোট এলাচ, বড় কালো এলাচ, দারুচিনি, লবঙ্গ, জয়ফল, জয়ত্রী, তেজপাতা, স্টার অ্যানিস, শাহি জিরা সহ ১৪টি প্রিমিয়াম সুগন্ধি মসলার রাজকীয় সিক্রেট রেসিপি। কাচ্চি বিরিয়ানি, রোস্ট ও রেজালার অতুলনীয় ঘ্রাণ নিশ্চিত করে।',
    descriptionEnglish: 'A secret royal blend of 14 whole whole exotic spices including green cardamom, dark mace, nutmeg, cinnamon quills, cloves, star anise, and shahi jeera. The gold standard for biryani, roast, and rezala.',
    shortDescription: 'Handcrafted blend of 14 royal spices for biryani, meat roasts and korma.',
    ingredients: [
      'Green Cardamom', 'Black Cardamom', 'Ceylon Cinnamon', 'Cloves', 'Mace (জয়ত্রী)',
      'Nutmeg (জয়ফল)', 'Star Anise', 'Shahi Jeera', 'Bay Leaves', 'Black Peppercorns', 'Kabab Chini'
    ],
    features: [
      '14 premium whole spices hand-sorted and stone-crushed',
      'No cheap coriander/cumin filler dilution',
      'Small pinch brings royal wedding-house Mughlai aroma',
      'Packed in moisture-proof seal jar'
    ],
    stockStatus: 'In Stock',
    stockCount: 80,
    rating: 5.0,
    reviewCount: 312,
    images: [
      'https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1532336414038-cf19250c5757?auto=format&fit=crop&w=800&q=80'
    ],
    isFeatured: true,
    isTopSeller: true,
    badge: '👑 Royal Blend',
    origin: 'Aghran Signature Master Blend',
    shelfLife: '12 Months',
    storageAdvice: 'Keep securely closed to lock in volatile essential oils.'
  },
  {
    id: 'mosolla-5',
    slug: 'traditional-panch-phoron',
    nameBangla: 'ঐতিহ্যবাহী খাঁটি পাঁচ ফোড়ন',
    nameEnglish: 'Traditional Bengali Panch Phoron (5-Spice Blend)',
    category: 'mosolla',
    categoryBangla: 'মসলা',
    categoryEnglish: 'Spices',
    price: 350,
    originalPrice: 499,
    discountPercentage: 30,
    weight: '500g Pack',
    variants: [
      { id: 'v1', name: '500g', weight: '500g', price: 350, originalPrice: 499, inStock: true },
      { id: 'v2', name: '1kg', weight: '1kg', price: 650, originalPrice: 799, inStock: true },
      { id: 'v3', name: '2kg', weight: '2kg', price: 1299, originalPrice: 1450, inStock: true },
      { id: 'v4', name: '3kg', weight: '3kg', price: 1899, originalPrice: 2100, inStock: true }
    ],
    descriptionBangla: 'মেথি, কালোজিরা, জিরা, মৌরি এবং সরিষা দানার নিখুঁত সুষম অনুপাতে প্রস্তুত খাঁটি পাঁচ ফোড়ন। পাঁচমিশালি তরকারি, ডাল তড়কা, মাছের ঝোল ও সুস্বাদু আচার তৈরিতে অপরিহার্য।',
    descriptionEnglish: 'The quintessential Bengali five-spice whole blend in precise classical ratios: Fenugreek seeds, Nigella (Kalojeera), Cumin seeds, Sweet fennel (Mouri), and Black mustard. Essential for tempering daal, shukto, and pickles.',
    shortDescription: 'Equal-ratio classic whole five spices for Bengali tempering and pickles.',
    ingredients: ['Fenugreek Seeds (মেথি)', 'Nigella Seeds (কালোজিরা)', 'Cumin Seeds (জিরা)', 'Fennel Seeds (মৌরি)', 'Black Mustard (কালো সরিষা)'],
    features: [
      'Hand-cleaned whole seeds free from dust and sand stones',
      'Unbroken seeds to deliver maximum burst of flavor when tempered in oil',
      'A staple of traditional Bengali vegetarian cuisine'
    ],
    stockStatus: 'In Stock',
    stockCount: 70,
    rating: 4.8,
    reviewCount: 92,
    images: [
      'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80'
    ],
    isFeatured: false,
    isTopSeller: false,
    badge: '100% Natural',
    origin: 'Rangpur Spice Growers Collective',
    shelfLife: '18 Months',
    storageAdvice: 'Keep in an airtight jar at room temperature.'
  },
  {
    id: 'mosolla-6',
    slug: 'pure-raw-mustard-oil',
    nameBangla: 'ঘানি ভাঙা খাঁটি সরিষার তেল (কাঠের ঘানি)',
    nameEnglish: 'Pure Cold-Pressed Wood Ghani Mustard Oil',
    category: 'mosolla',
    categoryBangla: 'মসলা',
    categoryEnglish: 'Spices',
    price: 350,
    originalPrice: 499,
    discountPercentage: 30,
    weight: '500g Pack',
    variants: [
      { id: 'v1', name: '500g', weight: '500g', price: 350, originalPrice: 499, inStock: true },
      { id: 'v2', name: '1kg', weight: '1kg', price: 650, originalPrice: 799, inStock: true },
      { id: 'v3', name: '2kg', weight: '2kg', price: 1299, originalPrice: 1450, inStock: true },
      { id: 'v4', name: '3kg', weight: '3kg', price: 1899, originalPrice: 2100, inStock: true }
    ],
    descriptionBangla: 'প্রাচীন কাঠের ঘানিতে ধীরে ধীরে পেষাই করা ঝাঁঝালো খাঁটি সরিষার তেল। কোনো কেমিক্যাল রিফাইনিং বা পাম তেলের মিশ্রণ নেই। ভর্তা, ইলিশ মাছ ভাজা ও আচারে এনে দেয় খাঁটি গ্রামীণ স্বাদ।',
    descriptionEnglish: 'Authentic cold-pressed mustard oil extracted from choice local Maghi mustard seeds in traditional wooden mills (Ghani). Raw, pungent, unrefined, and loaded with natural omega-3s.',
    shortDescription: 'Wood-pressed pungent raw mustard oil with zero chemical refining.',
    ingredients: ['100% First-Press Native Mustard Seeds (মাঘী সরিষা)'],
    features: [
      'Extracted at temperatures under 40°C to preserve pungent allyl isothiocyanate',
      'Natural deep golden clarity and signature authentic aroma',
      'Ideal for raw bhortas, pickles, and traditional fish curries'
    ],
    stockStatus: 'In Stock',
    stockCount: 55,
    rating: 4.9,
    reviewCount: 184,
    images: [
      'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=800&q=80'
    ],
    isFeatured: true,
    isTopSeller: true,
    badge: 'Wood-Pressed',
    origin: 'Sirajganj Traditional Ghani',
    shelfLife: '12 Months',
    storageAdvice: 'Store in dark amber/glass bottle away from heat.'
  },
  // ==================== COMBO OFFER PACKS ====================

  {
    id: 'combo-royal-heritage',
    slug: 'combo-royal-heritage',
    nameBangla: 'অঘ্রাণ প্রিমিয়াম হেরিটেজ বক্স',
    nameEnglish: 'অঘ্রাণ প্রিমিয়াম হেরিটেজ বক্স (Aghran Royal Heritage Pack)',
    category: 'mosolla',
    categoryBangla: 'ঐতিহ্যবাহী কম্বো',
    categoryEnglish: 'Spices & Sweeteners',
    price: 3450,
    originalPrice: 4100,
    discountPercentage: 16,
    weight: 'Royal Heritage Box',
    descriptionBangla: 'সুন্দরবনের খাঁটি খলিশা ফুলের মধু (১ কেজি) + পাবনার খাঁটি দানাদার গাওয়া ঘি (১ কেজি) + হাতে তৈরি স্পেশাল নকশী পিঠা (১৫ পিস) নিয়ে রাজকীয় হেরিটেজ কম্বো বক্স।',
    descriptionEnglish: 'Luxury Royal Heritage Gift Pack containing 1kg Wild Sundarban Honey, 1kg Pure Gawa Ghee, and 15 pcs Handcrafted Nokshi Pitha.',
    shortDescription: 'সুন্দরবনের খলিশা মধু + পাবনার খাঁটি গাওয়া ঘি + প্রিমিয়াম নকশী পিঠা।',
    ingredients: [
      'সুন্দরবনের প্রাকৃতিক মধু (১ কেজি)',
      'পাবনার খাঁটি গাওয়া ঘি (১ কেজি)',
      'হাতে তৈরি নকশী পিঠা স্পেশাল প্যাক (১৫ পিস)'
    ],
    features: [
      'সুন্দরবনের ১ নম্বর খলিশা মধু ও পাবনার সেরা ঘি',
      '১০০% খাঁটি ও ল্যাব-পরীক্ষিত বিশুদ্ধতা',
      'অভিজাত কাঠের লুকের প্রিমিয়াম গিফট বক্স'
    ],
    stockStatus: 'In Stock',
    stockCount: 15,
    rating: 5.0,
    reviewCount: 52,
    images: [
      'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=800&q=80',
      nokshiPithaImage1
    ],
    isFeatured: true,
    isTopSeller: true,
    badge: 'মেগা ডিসকাউন্ট',
    origin: 'Sundarbans & Pabna Heritage Collective',
    shelfLife: '12 Months',
    storageAdvice: 'Keep in a cool and dry location.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-jahid-jhinuk',
    author: 'Jahid Hasan Pappu',
    authorBangla: 'জাহিদ হাসান পাপ্পু',
    location: 'Dhaka, Bangladesh',
    rating: 5,
    comment: 'The Jhinuk Pithas were extraordinary, ordered some more pithas today!',
    commentBangla: 'ঝিনুক পিঠাগুলো অসাধারণ ছিল , আজকে আরও বেশ কিছু পিঠা অর্ডার করে দিলাম',
    productName: 'ঝিনুক নকশি পিঠা (Jhinuk Nokshi Pitha)',
    verifiedBuyer: true,
    avatarUrl: reviewUserImage1
  },
  {
    id: 't-abu-hanif',
    author: 'Abu Hanif',
    authorBangla: 'আবু হানিফ',
    location: 'Gazipur',
    rating: 5,
    comment: 'tasty and delicious. Will order again.',
    commentBangla: 'অনেক সুস্বাদু ও মুখরোচক ছিল। আবারও অর্ডার করব।',
    productName: 'Traditional Pitha & Delicacies',
    verifiedBuyer: true,
    avatarUrl: reviewUserImage2
  },
  {
    id: 't-mohammad-arafat',
    author: 'Mohammad Arafat',
    authorBangla: 'মোহাম্মদ আরাফাত',
    location: 'Tongi',
    rating: 5,
    comment: 'দেখতে যতটুকু লোভনীয় খেতে তারথেকে বেশি মজা কোনো ভেজাল নেই একদম পিওর জিনিস কোয়ালিটি এবং কোয়ান্টিটি একদমই বেস্ট ইনশাল্লাহ পরবর্তীতে আবার অর্ডার করবো',
    commentBangla: 'দেখতে যতটুকু লোভনীয় খেতে তারথেকে বেশি মজা কোনো ভেজাল নেই একদম পিওর জিনিস কোয়ালিটি এবং কোয়ান্টিটি একদমই বেস্ট ইনশাল্লাহ পরবর্তীতে আবার অর্ডার করবো',
    productName: 'Traditional Pitha Collection',
    verifiedBuyer: true,
    avatarUrl: reviewUserImage3
  }
];

export const SAMPLE_COUPONS: Coupon[] = [
  { code: 'AGHRAN10', discountPercent: 10, minSpend: 500, description: '10% OFF on orders above ৳500' },
  { code: 'FREESHIP', discountFixed: 70, minSpend: 1000, description: 'Free Dhaka delivery on orders above ৳1000' },
  { code: 'NOKSHI50', discountFixed: 50, minSpend: 600, description: 'Flat ৳50 OFF on Pitha orders' }
];

export const BANGLADESH_DISTRICTS: { [division: string]: string[] } = {
  'Dhaka': ['Dhaka City', 'Gazipur', 'Narayanganj', 'Narsingdi', 'Tangail', 'Manikganj', 'Munshiganj', 'Faridpur', 'Gopalganj', 'Madaripur', 'Rajbari', 'Shariatpur'],
  'Chattogram': ['Chattogram City', "Cox's Bazar", 'Cumilla', 'Feni', 'Brahmanbaria', 'Noakhali', 'Chandpur', 'Lakshmipur', 'Rangamati', 'Khagrachhari', 'Bandarban'],
  'Rajshahi': ['Rajshahi City', 'Bogura', 'Pabna', 'Natore', 'Naogaon', 'Sirajganj', 'Chapai Nawabganj', 'Joypurhat'],
  'Khulna': ['Khulna City', 'Jashore', 'Kushtia', 'Satkhira', 'Bagerhat', 'Jhenaidah', 'Chuadanga', 'Meherpur', 'Magura', 'Narail'],
  'Sylhet': ['Sylhet City', 'Moulvibazar', 'Habiganj', 'Sunamganj'],
  'Barishal': ['Barishal City', 'Bhola', 'Patuakhali', 'Pirojpur', 'Jhalokati', 'Barguna'],
  'Rangpur': ['Rangpur City', 'Dinajpur', 'Kurigram', 'Gaibandha', 'Nilphamari', 'Lalmonirhat', 'Thakurgaon', 'Panchagarh'],
  'Mymensingh': ['Mymensingh City', 'Jamalpur', 'Netrokona', 'Sherpur']
};
