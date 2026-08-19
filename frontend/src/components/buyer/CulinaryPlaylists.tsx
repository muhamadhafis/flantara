'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronLeft, 
  ChevronRight, 
  Flame, 
  Cake, 
  Sun, 
  Crown, 
  Cherry, 
  ArrowRight,
  SlidersHorizontal,
  ExternalLink
} from 'lucide-react';
import { ProductCard } from '@/components/product/ProductCard';
import { ProductStatus, type Product } from '@/types';

export interface CollectionPosterTheme {
  id: string;
  title: string;
  subtitle: string;
  tagline: string;
  category: 'all' | 'spicy' | 'pastry' | 'tropical' | 'berries';
  icon: any;
  badge: string;
  posterImage: string;
  gradientOverlay: string;
  itemCount: number;
  exploreQueryParam: string;
  products: Product[];
}

const POSTER_THEMES: CollectionPosterTheme[] = [
  {
    id: 'chili-party',
    title: 'Chili Party Indonesia',
    subtitle: 'Cabai Artisanal & Rempah Pedas Rare',
    tagline: 'Kurasi komoditas cabai super pedas aroma floral & asap dari petani terverifikasi Toraja, Tapin & Merauke.',
    category: 'spicy',
    icon: Flame,
    badge: '🔥 HIGH HEAT SELECTION',
    posterImage: '/images/collections/chili-party.png',
    gradientOverlay: 'from-black/85 via-red-950/70 to-transparent',
    itemCount: 4,
    exploreQueryParam: 'category=rempah',
    products: [
      {
        id: 'prod-chili-1',
        name: 'Cabai Katokkon Organik Toraja',
        description: 'Cabai khas Toraja dengan tingkat kepedasan tinggi 200k SHU, aroma citrus dan floral alami.',
        price: 185000,
        unit: 'kg',
        stock: 50,
        status: ProductStatus.AVAILABLE,
        harvestDate: '2026-08-01',
        images: ['/images/hero/Banner-1.png'],
        farmerId: 'farmer-1',
        categoryId: 'cat-chili',
        createdAt: '2026-08-01',
        updatedAt: '2026-08-01',
        farmer: {
          id: 'farmer-1',
          userId: 'u-f1',
          farmName: 'Kebun Katokkon Toraja',
          location: 'Toraja Utara, Sulawesi Selatan',
          bio: 'Petani spesialis cabai lokal khas Toraja',
          isVerified: true,
          rating: 4.9,
          createdAt: '2025-01-01',
          updatedAt: '2025-01-01',
          user: { id: 'u-f1', name: 'Pak Dian Toraja' }
        }
      },
      {
        id: 'prod-chili-2',
        name: 'Cabai Rawit Hiyung Tapin',
        description: 'Cabai terpedas di Indonesia dengan Indikasi Geografis resmi dari Tapin Kalimantan Selatan.',
        price: 210000,
        unit: 'kg',
        stock: 35,
        status: ProductStatus.AVAILABLE,
        harvestDate: '2026-08-05',
        images: ['/images/hero/Banner-2.png'],
        farmerId: 'farmer-2',
        categoryId: 'cat-chili',
        createdAt: '2026-08-05',
        updatedAt: '2026-08-05',
        farmer: {
          id: 'farmer-2',
          userId: 'u-f2',
          farmName: 'Lahan Cabai Hiyung Tapin',
          location: 'Tapin, Kalimantan Selatan',
          bio: 'Pengembang varietas Cabai Hiyung ASLI',
          isVerified: true,
          rating: 5.0,
          createdAt: '2025-01-01',
          updatedAt: '2025-01-01',
          user: { id: 'u-f2', name: 'Pak Syahril Tapin' }
        }
      },
      {
        id: 'prod-chili-3',
        name: 'Cabai Jawa Soliter Kering',
        description: 'Rempah herbal kayu pedas langka khas Madura untuk bahan jamu dan bumbu kuliner mewah.',
        price: 160000,
        unit: 'kg',
        stock: 25,
        status: ProductStatus.PRE_ORDER,
        harvestDate: '2026-08-20',
        images: ['/images/hero/Banner-3.png'],
        farmerId: 'farmer-3',
        categoryId: 'cat-chili',
        createdAt: '2026-08-02',
        updatedAt: '2026-08-02',
        farmer: {
          id: 'farmer-3',
          userId: 'u-f3',
          farmName: 'Kebun Rempah Madura',
          location: 'Sumenep, Jawa Timur',
          bio: 'Petani rempah tradisional Jawa & Madura',
          isVerified: true,
          rating: 4.8,
          createdAt: '2025-01-01',
          updatedAt: '2025-01-01',
          user: { id: 'u-f3', name: 'Bu Sumarti Madura' }
        }
      },
      {
        id: 'prod-chili-4',
        name: 'Cabai Red Savina Merauke',
        description: 'Cabai pedas rasa manis tersembunyi hasil panen tanah organik Merauke Papua.',
        price: 195000,
        unit: 'kg',
        stock: 40,
        status: ProductStatus.AVAILABLE,
        harvestDate: '2026-08-03',
        images: ['/images/hero/Banner-4.png'],
        farmerId: 'farmer-4',
        categoryId: 'cat-chili',
        createdAt: '2026-08-03',
        updatedAt: '2026-08-03',
        farmer: {
          id: 'farmer-4',
          userId: 'u-f4',
          farmName: 'Lahan Organik Merauke',
          location: 'Merauke, Papua',
          bio: 'Petani komoditas rempah pedas timur Indonesia',
          isVerified: true,
          rating: 4.7,
          createdAt: '2025-01-01',
          updatedAt: '2025-01-01',
          user: { id: 'u-f4', name: 'Marten Merauke' }
        }
      }
    ]
  },
  {
    id: 'gala-cake-party',
    title: 'Gala Cake Party',
    subtitle: 'Bahan Pastry Grade AAA & Chocolatier',
    tagline: 'Vanili gourmet, nangka cacao nibs, jam markisa & kayu manis Kerinci untuk toko pastry mewah.',
    category: 'pastry',
    icon: Cake,
    badge: '🍰 PASTRY & BAKERY SELECTION',
    posterImage: '/images/collections/gala-cake.png',
    gradientOverlay: 'from-black/85 via-amber-950/70 to-transparent',
    itemCount: 4,
    exploreQueryParam: 'category=vanilla',
    products: [
      {
        id: 'prod-gala-1',
        name: 'Vanili Planifolia Gourmet Alor',
        description: 'Polong vanili utuh basah 35% moisture dengan aroma butterscotch dan krim lembut.',
        price: 4200000,
        unit: 'kg',
        stock: 15,
        status: ProductStatus.AVAILABLE,
        harvestDate: '2026-07-28',
        images: ['/images/hero/Banner-2.png'],
        farmerId: 'farmer-g1',
        categoryId: 'cat-vanilla',
        createdAt: '2026-07-28',
        updatedAt: '2026-07-28',
        farmer: {
          id: 'farmer-g1',
          userId: 'u-g1',
          farmName: 'Kebun Vanili Pulau Alor',
          location: 'Pulau Alor, NTT',
          bio: 'Spesialis vanili eksportir ke Eropa',
          isVerified: true,
          rating: 5.0,
          createdAt: '2025-01-01',
          updatedAt: '2025-01-01',
          user: { id: 'u-g1', name: 'Stefanus Alor' }
        }
      },
      {
        id: 'prod-gala-2',
        name: 'Kakao Single-Origin Berau Nibs',
        description: 'Cacao nibs fermentasi sempurna 72 jam dengan keasaman red fruit dan aroma nutty.',
        price: 280000,
        unit: 'kg',
        stock: 80,
        status: ProductStatus.AVAILABLE,
        harvestDate: '2026-08-02',
        images: ['/images/hero/Banner-1.png'],
        farmerId: 'farmer-g2',
        categoryId: 'cat-cacao',
        createdAt: '2026-08-02',
        updatedAt: '2026-08-02',
        farmer: {
          id: 'farmer-g2',
          userId: 'u-g2',
          farmName: 'Koperasi Kakao Berau',
          location: 'Berau, Kalimantan Timur',
          bio: 'Mitra produsen cokelat artisan nusantara',
          isVerified: true,
          rating: 4.9,
          createdAt: '2025-01-01',
          updatedAt: '2025-01-01',
          user: { id: 'u-g2', name: 'Budi Berau' }
        }
      },
      {
        id: 'prod-gala-3',
        name: 'Selai Jam Markisa Artisan Malino',
        description: 'Selai markisa buah asli 100% tanpa bahan pengawet untuk topping cake dan dessert.',
        price: 145000,
        unit: 'kg',
        stock: 60,
        status: ProductStatus.AVAILABLE,
        harvestDate: '2026-08-04',
        images: ['/images/hero/Banner-3.png'],
        farmerId: 'farmer-g3',
        categoryId: 'cat-pastry',
        createdAt: '2026-08-04',
        updatedAt: '2026-08-04',
        farmer: {
          id: 'farmer-g3',
          userId: 'u-g3',
          farmName: 'Olahan Markisa Malino',
          location: 'Gowa, Sulawesi Selatan',
          bio: 'Produsen olahan markisa dataran tinggi Malino',
          isVerified: true,
          rating: 4.8,
          createdAt: '2025-01-01',
          updatedAt: '2025-01-01',
          user: { id: 'u-g3', name: 'Ibu Ratna Malino' }
        }
      },
      {
        id: 'prod-gala-4',
        name: 'Kayu Manis Batang Kerinci AAAA',
        description: 'Kayu manis batang kualitas ekspor tinggi kandungan minyak atsiri dari lereng Gunung Kerinci.',
        price: 175000,
        unit: 'kg',
        stock: 120,
        status: ProductStatus.AVAILABLE,
        harvestDate: '2026-07-20',
        images: ['/images/hero/Banner-4.png'],
        farmerId: 'farmer-g4',
        categoryId: 'cat-cinnamon',
        createdAt: '2026-07-20',
        updatedAt: '2026-07-20',
        farmer: {
          id: 'farmer-g4',
          userId: 'u-g4',
          farmName: 'Kebun Kayu Manis Kerinci',
          location: 'Kerinci, Jambi',
          bio: 'Penghasil kayu manis kualitas ekspor dunia',
          isVerified: true,
          rating: 5.0,
          createdAt: '2025-01-01',
          updatedAt: '2025-01-01',
          user: { id: 'u-g4', name: 'Pak Hasan Kerinci' }
        }
      }
    ]
  },
  {
    id: 'summer-fest',
    title: 'Summer Fest Tropical',
    subtitle: 'Buah-Buahan Tropis Segar Panen Raya',
    tagline: 'Manggis Wanayasa, Nanas Simadu Subang, Markisa Malino & Durian Musang King Medan.',
    category: 'tropical',
    icon: Sun,
    badge: '☀️ TROPICAL HARVEST',
    posterImage: '/images/collections/summer-fest.png',
    gradientOverlay: 'from-black/85 via-emerald-950/70 to-transparent',
    itemCount: 4,
    exploreQueryParam: 'category=buah',
    products: [
      {
        id: 'prod-sum-1',
        name: 'Manggis Wanayasa Super Purwakarta',
        description: 'Ratu buah nusantara dengan daging putih salju manis floral dan kulit mulus kualitas ekspor.',
        price: 95000,
        unit: 'kg',
        stock: 100,
        status: ProductStatus.AVAILABLE,
        harvestDate: '2026-08-06',
        images: ['/images/hero/Banner-3.png'],
        farmerId: 'farmer-s1',
        categoryId: 'cat-fruit',
        createdAt: '2026-08-06',
        updatedAt: '2026-08-06',
        farmer: {
          id: 'farmer-s1',
          userId: 'u-s1',
          farmName: 'Kebun Manggis Wanayasa',
          location: 'Purwakarta, Jawa Barat',
          bio: 'Kelompok tani manggis Wanayasa berlisensi GlobalGAP',
          isVerified: true,
          rating: 4.9,
          createdAt: '2025-01-01',
          updatedAt: '2025-01-01',
          user: { id: 'u-s1', name: 'H. Asep Wanayasa' }
        }
      },
      {
        id: 'prod-sum-2',
        name: 'Nanas Simadu Subang Asli',
        description: 'Nanas Simadu manis tinggi brix 18+ sangat berair tanpa rasa gatal di lidah.',
        price: 45000,
        unit: 'kg',
        stock: 200,
        status: ProductStatus.AVAILABLE,
        harvestDate: '2026-08-07',
        images: ['/images/hero/Banner-4.png'],
        farmerId: 'farmer-s2',
        categoryId: 'cat-fruit',
        createdAt: '2026-08-07',
        updatedAt: '2026-08-07',
        farmer: {
          id: 'farmer-s2',
          userId: 'u-s2',
          farmName: 'Kebun Nanas Simadu Subang',
          location: 'Subang, Jawa Barat',
          bio: 'Pelestar varietas asli Nanas Simadu Subang',
          isVerified: true,
          rating: 4.9,
          createdAt: '2025-01-01',
          updatedAt: '2025-01-01',
          user: { id: 'u-s2', name: 'Kang Ujang Subang' }
        }
      },
      {
        id: 'prod-sum-3',
        name: 'Puree Durian Musang King Dairi',
        description: 'Daging durian murni tanpa biji tekstur lembut custard legit beraroma bittersweet.',
        price: 350000,
        unit: 'kg',
        stock: 30,
        status: ProductStatus.PRE_ORDER,
        harvestDate: '2026-08-25',
        images: ['/images/hero/Banner-1.png'],
        farmerId: 'farmer-s3',
        categoryId: 'cat-fruit',
        createdAt: '2026-08-01',
        updatedAt: '2026-08-01',
        farmer: {
          id: 'farmer-s3',
          userId: 'u-s3',
          farmName: 'Kebun Durian Musang King Dairi',
          location: 'Dairi, Sumatera Utara',
          bio: 'Spesialis durian mentega premium dataran tinggi',
          isVerified: true,
          rating: 4.8,
          createdAt: '2025-01-01',
          updatedAt: '2025-01-01',
          user: { id: 'u-s3', name: 'Bang Ucok Dairi' }
        }
      },
      {
        id: 'prod-sum-4',
        name: 'Markisa Manis Malino Grade A',
        description: 'Markisa manis segar khas Malino dengan aroma harum yang membangkitkan selera.',
        price: 85000,
        unit: 'kg',
        stock: 90,
        status: ProductStatus.AVAILABLE,
        harvestDate: '2026-08-05',
        images: ['/images/hero/Banner-2.png'],
        farmerId: 'farmer-s4',
        categoryId: 'cat-fruit',
        createdAt: '2026-08-05',
        updatedAt: '2026-08-05',
        farmer: {
          id: 'farmer-s4',
          userId: 'u-s4',
          farmName: 'Kebun Markisa Tinggimoncong',
          location: 'Gowa, Sulawesi Selatan',
          bio: 'Petani markisa senior dataran tinggi Malino',
          isVerified: true,
          rating: 4.9,
          createdAt: '2025-01-01',
          updatedAt: '2025-01-01',
          user: { id: 'u-s4', name: 'Pak Daeng Malino' }
        }
      }
    ]
  },
  {
    id: 'signature-fruit',
    title: 'Indonesian Signature Fruit',
    tagline: 'Buah-buahan warisan leluhur nusantara: Rambutan Binjai, Salak Pondoh, Buah Naga & Pepaya Calina.',
    subtitle: 'Koleksi Buah Warisan Leluhur Nusantara',
    category: 'tropical',
    icon: Crown,
    badge: '👑 HERITAGE ARCHIPELAGO',
    posterImage: '/images/collections/signature-fruit.png',
    gradientOverlay: 'from-black/85 via-amber-950/70 to-transparent',
    itemCount: 4,
    exploreQueryParam: 'category=buah',
    products: [
      {
        id: 'prod-sig-1',
        name: 'Rambutan Binjai Super',
        description: 'Rambutan Binjai asli dengan daging ngelupas renyah berair dan rasa manis segar yang pekat.',
        price: 65000,
        unit: 'kg',
        stock: 150,
        status: ProductStatus.AVAILABLE,
        harvestDate: '2026-08-06',
        images: ['/images/hero/Banner-4.png'],
        farmerId: 'farmer-sf1',
        categoryId: 'cat-fruit',
        createdAt: '2026-08-06',
        updatedAt: '2026-08-06',
        farmer: {
          id: 'farmer-sf1',
          userId: 'u-sf1',
          farmName: 'Kebun Rambutan Binjai',
          location: 'Binjai, Sumatera Utara',
          bio: 'Pemilik kebun induk Rambutan Binjai',
          isVerified: true,
          rating: 5.0,
          createdAt: '2025-01-01',
          updatedAt: '2025-01-01',
          user: { id: 'u-sf1', name: 'H. Rahman Binjai' }
        }
      },
      {
        id: 'prod-sig-2',
        name: 'Buah Naga Merah Banyuwangi',
        description: 'Buah naga merah pekat kandungan antioksidan tinggi dipetik segar dari perkebunan organik.',
        price: 55000,
        unit: 'kg',
        stock: 180,
        status: ProductStatus.AVAILABLE,
        harvestDate: '2026-08-04',
        images: ['/images/hero/Banner-1.png'],
        farmerId: 'farmer-sf2',
        categoryId: 'cat-fruit',
        createdAt: '2026-08-04',
        updatedAt: '2026-08-04',
        farmer: {
          id: 'farmer-sf2',
          userId: 'u-sf2',
          farmName: 'Koperasi Naga Organik Banyuwangi',
          location: 'Banyuwangi, Jawa Timur',
          bio: 'Petani naga organik pesisir Banyuwangi',
          isVerified: true,
          rating: 4.8,
          createdAt: '2025-01-01',
          updatedAt: '2025-01-01',
          user: { id: 'u-sf2', name: 'Pak Made Banyuwangi' }
        }
      },
      {
        id: 'prod-sig-3',
        name: 'Salak Pondoh Super Sleman',
        description: 'Salak Pondoh renyah manis mirip apel dengan aroma nanas yang khas dan daging tebal.',
        price: 48000,
        unit: 'kg',
        stock: 220,
        status: ProductStatus.AVAILABLE,
        harvestDate: '2026-08-05',
        images: ['/images/hero/Banner-2.png'],
        farmerId: 'farmer-sf3',
        categoryId: 'cat-fruit',
        createdAt: '2026-08-05',
        updatedAt: '2026-08-05',
        farmer: {
          id: 'farmer-sf3',
          userId: 'u-sf3',
          farmName: 'Kebun Salak Sleman',
          location: 'Sleman, DI Yogyakarta',
          bio: 'Pengembang varietas Salak Pondoh Super lereng Merapi',
          isVerified: true,
          rating: 4.9,
          createdAt: '2025-01-01',
          updatedAt: '2025-01-01',
          user: { id: 'u-sf3', name: 'Pak Hadi Sleman' }
        }
      },
      {
        id: 'prod-sig-4',
        name: 'Pepaya Calina Bogor Single-Origin',
        description: 'Pepaya Calina ukuran pas daging merah oranye padat dan manis dengan daya simpan prima.',
        price: 32000,
        unit: 'kg',
        stock: 300,
        status: ProductStatus.AVAILABLE,
        harvestDate: '2026-08-07',
        images: ['/images/hero/Banner-3.png'],
        farmerId: 'farmer-sf4',
        categoryId: 'cat-fruit',
        createdAt: '2026-08-07',
        updatedAt: '2026-08-07',
        farmer: {
          id: 'farmer-sf4',
          userId: 'u-sf4',
          farmName: 'Kebun Pepaya Dramaga',
          location: 'Bogor, Jawa Barat',
          bio: 'Petani pepaya Calina binaan riset IPB',
          isVerified: true,
          rating: 4.7,
          createdAt: '2025-01-01',
          updatedAt: '2025-01-01',
          user: { id: 'u-sf4', name: 'Drh. Bambang Bogor' }
        }
      }
    ]
  },
  {
    id: 'berry-party',
    title: 'Wild Berry Party',
    subtitle: 'Buah Berry Liar Dataran Tinggi Pegunungan',
    tagline: 'Mulberry Bedugul, Raspberry Tengger, Blueberry Ciwidey & Puree Dieng dipetik secara eksklusif.',
    category: 'berries',
    icon: Cherry,
    badge: '🫐 HIGHLAND WILD HARVEST',
    posterImage: '/images/collections/berry-party.png',
    gradientOverlay: 'from-black/85 via-purple-950/70 to-transparent',
    itemCount: 4,
    exploreQueryParam: 'category=berry',
    products: [
      {
        id: 'prod-ber-1',
        name: 'Mulberry Liar Dataran Tinggi Bedugul',
        description: 'Berry gelap pekat hasil petik liar hutan Bedugul Bali rasa jammy asam manis segar.',
        price: 240000,
        unit: 'kg',
        stock: 20,
        status: ProductStatus.AVAILABLE,
        harvestDate: '2026-08-04',
        images: ['/images/hero/Banner-1.png'],
        farmerId: 'farmer-b1',
        categoryId: 'cat-berry',
        createdAt: '2026-08-04',
        updatedAt: '2026-08-04',
        farmer: {
          id: 'farmer-b1',
          userId: 'u-b1',
          farmName: 'Kelompok Pemetik Bedugul',
          location: 'Bedugul, Bali',
          bio: 'Pemetik buah liar pegunungan murni Bali',
          isVerified: true,
          rating: 4.9,
          createdAt: '2025-01-01',
          updatedAt: '2025-01-01',
          user: { id: 'u-b1', name: 'I Wayan Bedugul' }
        }
      },
      {
        id: 'prod-ber-2',
        name: 'Raspberry Gunung Bromo Tengger',
        description: 'Raspberry liar merah ruby dengan aroma floral manis wangi dari lereng Gunung Bromo.',
        price: 310000,
        unit: 'kg',
        stock: 15,
        status: ProductStatus.PRE_ORDER,
        harvestDate: '2026-08-22',
        images: ['/images/hero/Banner-2.png'],
        farmerId: 'farmer-b2',
        categoryId: 'cat-berry',
        createdAt: '2026-08-02',
        updatedAt: '2026-08-02',
        farmer: {
          id: 'farmer-b2',
          userId: 'u-b2',
          farmName: 'Kebun Raspberry Tengger',
          location: 'Gunung Tengger, Jawa Timur',
          bio: 'Petani berry dingin lereng Bromo',
          isVerified: true,
          rating: 4.8,
          createdAt: '2025-01-01',
          updatedAt: '2025-01-01',
          user: { id: 'u-b2', name: 'Pak Joko Bromo' }
        }
      },
      {
        id: 'prod-ber-3',
        name: 'Blueberry Asia Ciwidey Highland',
        description: 'Blueberry Asia kulit garing garing dengan rasa nectar segar asam manis seimbang.',
        price: 290000,
        unit: 'kg',
        stock: 25,
        status: ProductStatus.AVAILABLE,
        harvestDate: '2026-08-05',
        images: ['/images/hero/Banner-3.png'],
        farmerId: 'farmer-b3',
        categoryId: 'cat-berry',
        createdAt: '2026-08-05',
        updatedAt: '2026-08-05',
        farmer: {
          id: 'farmer-b3',
          userId: 'u-b3',
          farmName: 'Farm Ciwidey Berry Heights',
          location: 'Ciwidey, Jawa Barat',
          bio: 'Perintis budidaya blueberry Asia dingin Ciwidey',
          isVerified: true,
          rating: 4.9,
          createdAt: '2025-01-01',
          updatedAt: '2025-01-01',
          user: { id: 'u-b3', name: 'Teh Eni Ciwidey' }
        }
      },
      {
        id: 'prod-ber-4',
        name: 'Puree Berry Rempah Dieng Heritage',
        description: 'Konsentrat puree berry alami Dieng dengan infusi kayu manis dan cengkeh lembut.',
        price: 190000,
        unit: 'kg',
        stock: 40,
        status: ProductStatus.AVAILABLE,
        harvestDate: '2026-08-03',
        images: ['/images/hero/Banner-4.png'],
        farmerId: 'farmer-b4',
        categoryId: 'cat-berry',
        createdAt: '2026-08-03',
        updatedAt: '2026-08-03',
        farmer: {
          id: 'farmer-b4',
          userId: 'u-b4',
          farmName: 'Olahan Dieng Heritage',
          location: 'Dataran Tinggi Dieng, Jawa Tengah',
          bio: 'Pengolah olahan buah rempah dingin Dieng',
          isVerified: true,
          rating: 4.8,
          createdAt: '2025-01-01',
          updatedAt: '2025-01-01',
          user: { id: 'u-b4', name: 'Pak Slamet Dieng' }
        }
      }
    ]
  }
];

export function CulinaryPlaylists() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'spicy' | 'pastry' | 'tropical' | 'berries'>('all');
  const [activeThemeId, setActiveThemeId] = useState<string>('chili-party');

  const sliderRef = useRef<HTMLDivElement>(null);

  const filteredThemes = selectedCategory === 'all' 
    ? POSTER_THEMES 
    : POSTER_THEMES.filter(t => t.category === selectedCategory);

  const activeTheme = POSTER_THEMES.find(t => t.id === activeThemeId) || POSTER_THEMES[0];

  const handleScroll = (direction: 'left' | 'right') => {
    if (sliderRef.current) {
      const scrollAmount = direction === 'left' ? -420 : 420;
      sliderRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section className="mb-12 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-terracotta bg-terracotta/10 px-2.5 py-0.5 rounded-full border border-terracotta/20">
              Curated Thematic Posters
            </span>
            <span className="text-xs text-coffee-text/50">• Click Poster to Filter</span>
          </div>
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-coffee-dark tracking-tight">
            Koleksi Poster Tematik Bahan Baku
          </h2>
          <p className="text-xs md:text-sm text-coffee-text/70 mt-1 max-w-2xl">
            Klik pada poster koleksi di bawah ini untuk menyaring produk komoditas unggulan. Setiap kartu produk akan membawa Anda ke profil petani lengkap & transaksi checkout.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {[
            { id: 'all', label: 'Semua Poster', icon: SlidersHorizontal },
            { id: 'spicy', label: '🌶️ Chili Party', icon: Flame },
            { id: 'pastry', label: '🍰 Gala Cake', icon: Cake },
            { id: 'tropical', label: '☀️ Summer Fest', icon: Sun },
            { id: 'berries', label: '🫐 Berry Party', icon: Cherry },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedCategory(tab.id as any)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all whitespace-nowrap ${
                selectedCategory === tab.id
                  ? 'bg-coffee-dark text-cream-base shadow-sm font-semibold'
                  : 'bg-cream-surface text-coffee-text/70 hover:text-coffee-dark hover:bg-white border border-border-subtle'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Moving High-Impact Poster Slider */}
      <div className="relative group">
        {/* Navigation Controls */}
        <button
          onClick={() => handleScroll('left')}
          className="absolute -left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-cream-surface text-coffee-dark flex items-center justify-center border border-border-subtle shadow-lg opacity-0 group-hover:opacity-100 hover:bg-terracotta hover:text-white transition-all"
          aria-label="Previous poster"
        >
          <ChevronLeft size={20} />
        </button>

        <button
          onClick={() => handleScroll('right')}
          className="absolute -right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-cream-surface text-coffee-dark flex items-center justify-center border border-border-subtle shadow-lg opacity-0 group-hover:opacity-100 hover:bg-terracotta hover:text-white transition-all"
          aria-label="Next poster"
        >
          <ChevronRight size={20} />
        </button>

        {/* Poster Carousel Container */}
        <div
          ref={sliderRef}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory scrollbar-none py-2 scroll-smooth"
        >
          {filteredThemes.map((theme) => {
            const Icon = theme.icon;
            const isActive = activeThemeId === theme.id;

            return (
              <motion.div
                key={theme.id}
                layout
                onClick={() => setActiveThemeId(theme.id)}
                className={`snap-start flex-shrink-0 w-80 md:w-[420px] h-64 rounded-3xl overflow-hidden relative cursor-pointer group/poster border-2 transition-all duration-500 shadow-card ${
                  isActive
                    ? 'border-terracotta ring-4 ring-terracotta/20 scale-[1.01]'
                    : 'border-transparent hover:border-terracotta/50'
                }`}
              >
                {/* Poster Background Image */}
                <Image
                  src={theme.posterImage}
                  alt={theme.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover/poster:scale-105"
                  sizes="(max-width: 768px) 320px, 420px"
                />

                {/* Dark Editorial Gradient Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t ${theme.gradientOverlay}`} />

                {/* Content Overlay */}
                <div className="absolute inset-0 p-6 flex flex-col justify-between z-10">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] uppercase tracking-widest font-bold px-3 py-1 rounded-full bg-black/60 text-white backdrop-blur-md border border-white/20 flex items-center gap-1.5 shadow-md">
                      <Icon size={14} className="text-gold" />
                      {theme.badge}
                    </span>

                    <span className="text-xs font-mono font-medium text-cream-base/80 bg-black/40 px-2.5 py-0.5 rounded-full border border-white/10">
                      {theme.itemCount} Komoditas
                    </span>
                  </div>

                  <div>
                    <p className="text-xs font-serif italic text-gold/90 mb-0.5">
                      {theme.subtitle}
                    </p>
                    <h3 className="font-serif text-2xl md:text-3xl font-bold text-white leading-tight mb-2 drop-shadow-md">
                      {theme.title}
                    </h3>
                    <p className="text-xs text-cream-base/80 line-clamp-2 leading-relaxed mb-4 max-w-sm">
                      {theme.tagline}
                    </p>

                    <div className="flex items-center justify-between pt-2 border-t border-white/20">
                      <span className="text-xs text-gold font-semibold flex items-center gap-1">
                        {isActive ? '✓ Sedang Ditampilkan' : 'Klik Untuk Filter'}
                      </span>

                      <Link
                        href={`/explore?${theme.exploreQueryParam}`}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white/20 hover:bg-white text-white hover:text-coffee-dark text-xs font-semibold backdrop-blur-md border border-white/30 transition-all"
                      >
                        Buka Catalog <ExternalLink size={12} />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Filtered Standard Product Cards Showcase */}
      <AnimatePresence mode="wait">
        {activeTheme && (
          <motion.div
            key={activeTheme.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="bg-cream-surface rounded-3xl border border-border-subtle p-6 md:p-8 space-y-6"
          >
            {/* Header info for filtered items */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-border-subtle">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-semibold text-terracotta uppercase tracking-wider">
                    Hasil Filter Poster
                  </span>
                  <span className="text-xs text-coffee-text/40">• {activeTheme.badge}</span>
                </div>
                <h3 className="font-serif text-2xl font-bold text-coffee-dark">
                  {activeTheme.title}
                </h3>
                <p className="text-xs text-coffee-text/60 mt-0.5">
                  Klik pada kartu produk untuk melihat profil petani, lokasi lahan, sertifikasi, dan melakukan checkout.
                </p>
              </div>

              <Link
                href={`/explore?${activeTheme.exploreQueryParam}`}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-cta-primary text-cream-base font-medium text-xs hover:bg-cta-primary-hover transition-colors self-start md:self-auto"
              >
                Lihat Semua di Catalog
                <ArrowRight size={14} />
              </Link>
            </div>

            {/* Standard Product Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {activeTheme.products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
