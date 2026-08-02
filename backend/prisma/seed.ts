import { PrismaClient, Role, Group, ProductStatus, TransactionStatus } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  await prisma.productView.deleteMany();
  await prisma.review.deleteMany();
  await prisma.transaction.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.farmer.deleteMany();
  await prisma.user.deleteMany();

  const password = await bcrypt.hash('password123', 12);

  // ── Categories ──────────────────────────────────────────────
  const categoryImages: Record<string, string> = {
    'cabai-rawit-merah': '/images/products/cinnamon-1.jpg',
    'cabai-keriting': '/images/products/cinnamon-1.jpg',
    'cabai-besar': '/images/products/cinnamon-1.jpg',
    'cabai-hijau': '/images/products/cinnamon-1.jpg',
    'cabai-gendot': '/images/products/cinnamon-1.jpg',
    'biji-kakao': '/images/products/cacao-1.jpg',
    'vanilla': '/images/products/vanilla-1.jpg',
    'kopi-arabika': '/images/products/coffee-1.jpg',
    'kopi-robusta': '/images/products/coffee-1.jpg',
    'gula-aren': '/images/products/vanilla-2.jpg',
    'stroberi': '/images/products/cacao-2.jpg',
    'blueberry': '/images/products/cacao-2.jpg',
    'ceri-tanah': '/images/products/cacao-2.jpg',
    'murbei': '/images/products/cacao-2.jpg',
    'ciplukan': '/images/products/cacao-2.jpg',
    'jahe': '/images/products/cinnamon-1.jpg',
    'kunyit': '/images/products/cinnamon-1.jpg',
    'lengkuas': '/images/products/cinnamon-1.jpg',
    'kayu-manis': '/images/products/cinnamon-1.jpg',
    'pala': '/images/products/cinnamon-1.jpg',
    'cengkeh': '/images/products/cinnamon-1.jpg',
    'lada-hitam': '/images/products/cinnamon-1.jpg',
    'serai': '/images/products/cinnamon-1.jpg',
    'kemiri': '/images/products/cinnamon-1.jpg',
    'kencur': '/images/products/cinnamon-1.jpg',
  };

  const categories = await Promise.all([
    // SPICY GALA
    prisma.category.create({ data: { name: 'Cabai Rawit Merah', slug: 'cabai-rawit-merah', group: Group.SPICY_GALA, icon: '🌶️', image: categoryImages['cabai-rawit-merah'] } }),
    prisma.category.create({ data: { name: 'Cabai Keriting', slug: 'cabai-keriting', group: Group.SPICY_GALA, icon: '🌶️', image: categoryImages['cabai-keriting'] } }),
    prisma.category.create({ data: { name: 'Cabai Besar', slug: 'cabai-besar', group: Group.SPICY_GALA, icon: '🌶️', image: categoryImages['cabai-besar'] } }),
    prisma.category.create({ data: { name: 'Cabai Hijau', slug: 'cabai-hijau', group: Group.SPICY_GALA, icon: '🫑', image: categoryImages['cabai-hijau'] } }),
    prisma.category.create({ data: { name: 'Cabai Gendot', slug: 'cabai-gendot', group: Group.SPICY_GALA, icon: '🌶️', image: categoryImages['cabai-gendot'] } }),

    // DESSERT PARTY
    prisma.category.create({ data: { name: 'Biji Kakao', slug: 'biji-kakao', group: Group.DESSERT_PARTY, icon: '🍫', image: categoryImages['biji-kakao'] } }),
    prisma.category.create({ data: { name: 'Vanilla', slug: 'vanilla', group: Group.DESSERT_PARTY, icon: '🌿', image: categoryImages['vanilla'] } }),
    prisma.category.create({ data: { name: 'Kopi Arabika', slug: 'kopi-arabika', group: Group.DESSERT_PARTY, icon: '☕', image: categoryImages['kopi-arabika'] } }),
    prisma.category.create({ data: { name: 'Kopi Robusta', slug: 'kopi-robusta', group: Group.DESSERT_PARTY, icon: '☕', image: categoryImages['kopi-robusta'] } }),
    prisma.category.create({ data: { name: 'Gula Aren', slug: 'gula-aren', group: Group.DESSERT_PARTY, icon: '🍯', image: categoryImages['gula-aren'] } }),

    // BERRY PICNIC
    prisma.category.create({ data: { name: 'Stroberi', slug: 'stroberi', group: Group.BERRY_PICNIC, icon: '🍓', image: categoryImages['stroberi'] } }),
    prisma.category.create({ data: { name: 'Blueberry', slug: 'blueberry', group: Group.BERRY_PICNIC, icon: '🫐', image: categoryImages['blueberry'] } }),
    prisma.category.create({ data: { name: 'Ceri Tanah', slug: 'ceri-tanah', group: Group.BERRY_PICNIC, icon: '🍒', image: categoryImages['ceri-tanah'] } }),
    prisma.category.create({ data: { name: 'Murbei', slug: 'murbei', group: Group.BERRY_PICNIC, icon: '🍇', image: categoryImages['murbei'] } }),
    prisma.category.create({ data: { name: 'Ciplukan', slug: 'ciplukan', group: Group.BERRY_PICNIC, icon: '🫐', image: categoryImages['ciplukan'] } }),

    // SPICE RUMBLING
    prisma.category.create({ data: { name: 'Jahe', slug: 'jahe', group: Group.SPICE_RUMBLING, icon: '🫚', image: categoryImages['jahe'] } }),
    prisma.category.create({ data: { name: 'Kunyit', slug: 'kunyit', group: Group.SPICE_RUMBLING, icon: '🟡', image: categoryImages['kunyit'] } }),
    prisma.category.create({ data: { name: 'Lengkuas', slug: 'lengkuas', group: Group.SPICE_RUMBLING, icon: '🌱', image: categoryImages['lengkuas'] } }),
    prisma.category.create({ data: { name: 'Kayu Manis', slug: 'kayu-manis', group: Group.SPICE_RUMBLING, icon: '🪵', image: categoryImages['kayu-manis'] } }),
    prisma.category.create({ data: { name: 'Pala', slug: 'pala', group: Group.SPICE_RUMBLING, icon: '🥜', image: categoryImages['pala'] } }),
    prisma.category.create({ data: { name: 'Cengkeh', slug: 'cengkeh', group: Group.SPICE_RUMBLING, icon: '🌸', image: categoryImages['cengkeh'] } }),
    prisma.category.create({ data: { name: 'Lada Hitam', slug: 'lada-hitam', group: Group.SPICE_RUMBLING, icon: '⚫', image: categoryImages['lada-hitam'] } }),
    prisma.category.create({ data: { name: 'Serai', slug: 'serai', group: Group.SPICE_RUMBLING, icon: '🌿', image: categoryImages['serai'] } }),
    prisma.category.create({ data: { name: 'Kemiri', slug: 'kemiri', group: Group.SPICE_RUMBLING, icon: '🥥', image: categoryImages['kemiri'] } }),
    prisma.category.create({ data: { name: 'Kencur', slug: 'kencur', group: Group.SPICE_RUMBLING, icon: '🌱', image: categoryImages['kencur'] } }),
  ]);

  const [cabaiRawit, cabaiKeriting, cabaiBesar, cabaiHijau, cabaiGendot,
    kakao, vanilla, kopiArabika, kopiRobusta, gulaAren,
    stroberi, blueberry, ceriTanah, murbei, ciplukan,
    jahe, kunyit, lengkuas, kayuManis, pala, cengkeh, ladaHitam, serai, kemiri, kencur] = categories;

  // ── Farmers ──────────────────────────────────────────────────
  const farmers = [
    { name: 'Pak Budi', email: 'budi@farm.id', farmName: 'Tani Makmur Jaya', location: 'Garut, Jawa Barat', bio: 'Petani cabai dan rempah turun-temurun sejak 1995. Produk berkualitas dengan harga petani langsung.', licenseInfo: 'SIUP-2024-GT-001', rating: 4.8 },
    { name: 'Bu Sari', email: 'sari@farm.id', farmName: 'Sari Bumi Lestari', location: 'Malang, Jawa Timur', bio: 'Spesialis kakao dan vanilla organik. Sertifikasi organik EU dan USDA.', licenseInfo: 'SIUP-2024-ML-002', rating: 4.9 },
    { name: 'Pak Adi', email: 'adi@farm.id', farmName: 'Adi Tani Sejahtera', location: 'Banjarmasin, Kalimantan Selatan', bio: 'Petani lada hitam dan kayu manis. Hasil bumi Kalimantan asli.', licenseInfo: 'SIUP-2024-BJM-003', rating: 4.6 },
    { name: 'Bu Dewi', email: 'dewi@farm.id', farmName: 'Dewi Agro Farm', location: 'Bandung, Jawa Barat', bio: 'Ahli stroberi dan berry dataran tinggi. Panorama perkebunan Lembang.', licenseInfo: 'SIUP-2024-BDG-004', rating: 4.7 },
    { name: 'Pak Eko', email: 'eko@farm.id', farmName: 'Eko Rempah Nusantara', location: 'Bogor, Jawa Barat', bio: 'Kolektor rempah-rempah Nusantara. Jahe, kunyit, lengkuas kualitas ekspor.', licenseInfo: 'SIUP-2024-BGR-005', rating: 4.5 },
    { name: 'Bu Fitri', email: 'fitri@farm.id', farmName: 'Fitri Organik', location: 'Yogyakarta', bio: 'Petani muda yang fokus pada produk organik bersertifikat. Kopi dan gula aren.', licenseInfo: 'SIUP-2024-JOG-006', rating: 4.9 },
    { name: 'Pak Gunawan', email: 'gunawan@farm.id', farmName: 'Gunawan Tani', location: 'Lampung', bio: 'Petani kopi robusta Lampung sejak 3 generasi. Cita rasa khas.', licenseInfo: 'SIUP-2024-LPG-007', rating: 4.4 },
    { name: 'Bu Heni', email: 'heni@farm.id', farmName: 'Heni Berry Garden', location: 'Batu, Jawa Timur', bio: 'Spesialis blueberry dan murbei. Agroedukasi dan uji petik buah.', licenseInfo: 'SIUP-2024-BTU-008', rating: 4.6 },
    { name: 'Pak Indra', email: 'indra@farm.id', farmName: 'Indra Perkasa Tani', location: 'Aceh', bio: 'Petani pala dan cengkeh. Rempah kualitas terbaik dari Aceh.', licenseInfo: 'SIUP-2024-ACH-009', rating: 4.3 },
    { name: 'Bu Juwita', email: 'juwita@farm.id', farmName: 'Juwita Lestari', location: 'Sulawesi Selatan', bio: 'Petani kakao dan vanilla. Biji kakao fermentasi penuh dengan cita rasa premium.', licenseInfo: 'SIUP-2024-SLS-010', rating: 4.7 },
    { name: 'Pak Karta', email: 'karta@farm.id', farmName: 'Karta Tani', location: 'Subang, Jawa Barat', bio: 'Petani cabai berbagai jenis. Pemasok utama rumah makan dan industri.', licenseInfo: 'SIUP-2024-SBG-011', rating: 4.2 },
    { name: 'Bu Laras', email: 'laras@farm.id', farmName: 'Laras Rempah', location: 'Padang, Sumatera Barat', bio: 'Petani jahe dan kunyit. Rempah asli dataran tinggi Minang.', licenseInfo: 'SIUP-2024-PDG-012', rating: 4.5 },
  ];

  const createdFarmers = [];
  for (let i = 0; i < farmers.length; i++) {
    const f = farmers[i];
    const avatarIndex = (i % 4) + 1;
    const user = await prisma.user.create({
      data: {
        email: f.email,
        password,
        name: f.name,
        role: Role.PETANI,
        phone: `08${Math.floor(100000000 + Math.random() * 900000000)}`,
        avatar: `/images/farmers/farmer-${avatarIndex}.jpg`,
        farmer: {
          create: {
            farmName: f.farmName,
            location: f.location,
            bio: f.bio,
            isVerified: Math.random() > 0.3,
            rating: f.rating,
            licenseInfo: f.licenseInfo,
          },
        },
      },
      include: { farmer: true },
    });
    createdFarmers.push(user.farmer!);
  }

  // ── Buyers ───────────────────────────────────────────────────
  const buyer1 = await prisma.user.create({
    data: {
      email: 'dian@email.com',
      password,
      name: 'Dian Pratama',
      role: Role.PEMBELI,
      phone: '081234567890',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Dian',
    },
  });

  const buyer2 = await prisma.user.create({
    data: {
      email: 'rudi@email.com',
      password,
      name: 'Rudi Hartono',
      role: Role.PEMBELI,
      phone: '081298765432',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rudi',
    },
  });

  // ── Products ──────────────────────────────────────────────────
  const now = new Date();
  const futureDate = (days: number) => { const d = new Date(); d.setDate(d.getDate() + days); return d; };
  const pastDate = (days: number) => { const d = new Date(); d.setDate(d.getDate() - days); return d; };

  type ProductSeed = {
    farmerIdx: number;
    categoryId: string;
    name: string;
    description: string;
    price: number;
    unit: string;
    stock: number;
    status: ProductStatus;
    harvestDate?: Date;
    images: string[];
  };

  const productImages: Record<string, string[]> = {
    'cabai-rawit-merah': ['/images/products/cinnamon-1.jpg'],
    'cabai-keriting': ['/images/products/cinnamon-1.jpg'],
    'cabai-besar': ['/images/products/cinnamon-1.jpg'],
    'cabai-hijau': ['/images/products/cinnamon-1.jpg'],
    'cabai-gendot': ['/images/products/cinnamon-1.jpg'],
    'biji-kakao': ['/images/products/cacao-1.jpg', '/images/products/cacao-2.jpg'],
    'vanilla': ['/images/products/vanilla-1.jpg', '/images/products/vanilla-2.jpg'],
    'kopi-arabika': ['/images/products/coffee-1.jpg'],
    'kopi-robusta': ['/images/products/coffee-1.jpg'],
    'gula-aren': ['/images/products/vanilla-2.jpg'],
    'stroberi': ['/images/products/cacao-2.jpg'],
    'blueberry': ['/images/products/cacao-2.jpg'],
    'ceri-tanah': ['/images/products/cacao-2.jpg'],
    'murbei': ['/images/products/cacao-2.jpg'],
    'ciplukan': ['/images/products/cacao-2.jpg'],
    'jahe': ['/images/products/cinnamon-1.jpg'],
    'kunyit': ['/images/products/cinnamon-1.jpg'],
    'lengkuas': ['/images/products/cinnamon-1.jpg'],
    'kayu-manis': ['/images/products/cinnamon-1.jpg'],
    'pala': ['/images/products/cinnamon-1.jpg'],
    'cengkeh': ['/images/products/cinnamon-1.jpg'],
    'lada-hitam': ['/images/products/cinnamon-1.jpg'],
    'serai': ['/images/products/cinnamon-1.jpg'],
    'kemiri': ['/images/products/cinnamon-1.jpg'],
    'kencur': ['/images/products/cinnamon-1.jpg'],
  };

  const productSeeds: ProductSeed[] = [
    // ── SPICY GALA ──
    { farmerIdx: 0, categoryId: cabaiRawit.id, name: 'Cabai Rawit Merah Segar', description: 'Cabai rawit merah petik pagi dari perkebunan Garut. Pedas level 9/10.', price: 45000, unit: 'kg', stock: 50, status: 'AVAILABLE', images: productImages['cabai-rawit-merah'] },
    { farmerIdx: 0, categoryId: cabaiRawit.id, name: 'Cabai Rawit Hijau', description: 'Cabai rawit hijau segar, cocok untuk sambal ijo khas Padang.', price: 42000, unit: 'kg', stock: 30, status: 'AVAILABLE', images: productImages['cabai-rawit-merah'] },
    { farmerIdx: 10, categoryId: cabaiKeriting.id, name: 'Cabai Keriting Merah Super', description: 'Cabai keriting merah kualitas super. Kulit tipis, rasa pedas merata.', price: 38000, unit: 'kg', stock: 80, status: 'AVAILABLE', images: productImages['cabai-keriting'] },
    { farmerIdx: 10, categoryId: cabaiKeriting.id, name: 'Cabai Keriting Hijau', description: 'Cabai keriting hijau untuk sayur dan sambal. Segar langsung dari Subang.', price: 35000, unit: 'kg', stock: 60, status: 'AVAILABLE', images: productImages['cabai-keriting'] },
    { farmerIdx: 0, categoryId: cabaiBesar.id, name: 'Cabai Merah Besar', description: 'Cabai merah besar kualitas ekspor. Tebal, merah merata, tidak mudah busuk.', price: 32000, unit: 'kg', stock: 40, status: 'AVAILABLE', images: productImages['cabai-besar'] },
    { farmerIdx: 10, categoryId: cabaiHijau.id, name: 'Cabai Hijau Besar', description: 'Cabai hijau besar segar untuk tumisan dan sayur lodeh.', price: 28000, unit: 'kg', stock: 45, status: 'AVAILABLE', images: productImages['cabai-hijau'] },
    { farmerIdx: 0, categoryId: cabaiGendot.id, name: 'Cabai Gendot / Cabai Plompong', description: 'Cabai gendot khas Sunda. Pedasnya unik, cocok untuk lalapan.', price: 35000, unit: 'kg', stock: 25, status: 'PRE_ORDER', harvestDate: futureDate(14), images: productImages['cabai-gendot'] },
    { farmerIdx: 10, categoryId: cabaiRawit.id, name: 'Cabai Rawit Setan', description: 'Varietas cabai rawit paling pedas di Indonesia. Untuk penggemar pedas ekstrim.', price: 55000, unit: 'kg', stock: 20, status: 'AVAILABLE', images: productImages['cabai-rawit-merah'] },

    // ── DESSERT PARTY ──
    { farmerIdx: 1, categoryId: kakao.id, name: 'Biji Kakao Fermentasi Premium', description: 'Biji kakao fermentasi penuh 7 hari. Kualitas export grade A. Citrus & fruity notes.', price: 85000, unit: 'kg', stock: 200, status: 'AVAILABLE', images: productImages['biji-kakao'] },
    { farmerIdx: 9, categoryId: kakao.id, name: 'Biji Kakao Organik Sulawesi', description: 'Kakao organik bersertifikat dari kebun rakyat Sulawesi. Full bodied.', price: 78000, unit: 'kg', stock: 150, status: 'AVAILABLE', images: productImages['biji-kakao'] },
    { farmerIdx: 1, categoryId: vanilla.id, name: 'Vanilla Asli Indonesia (Kering)', description: 'Vanilla planifolia kering kualitas premium. Aroma kuat, kadar vanilin tinggi.', price: 350000, unit: 'kg', stock: 10, status: 'AVAILABLE', images: productImages['vanilla'] },
    { farmerIdx: 9, categoryId: vanilla.id, name: 'Vanilla Basah Segar', description: 'Vanilla basah petik baru. Siap diolah. Hanya tersedia musim panen.', price: 180000, unit: 'kg', stock: 15, status: 'PRE_ORDER', harvestDate: futureDate(21), images: productImages['vanilla'] },
    { farmerIdx: 5, categoryId: kopiArabika.id, name: 'Kopi Arabika Java Preanger', description: 'Kopi arabika khas dataran tinggi Priangan. Floral, acidity medium. Limited roasting.', price: 120000, unit: 'kg', stock: 35, status: 'AVAILABLE', images: productImages['kopi-arabika'] },
    { farmerIdx: 6, categoryId: kopiRobusta.id, name: 'Kopi Robusta Lampung', description: 'Kopi robusta Lampung asli. Strong body, low acidity. Cocok untuk espresso campuran.', price: 65000, unit: 'kg', stock: 100, status: 'AVAILABLE', images: productImages['kopi-robusta'] },
    { farmerIdx: 5, categoryId: gulaAren.id, name: 'Gula Aren Cetak', description: 'Gula aren cetak asli. Manis legit, warna coklat keemasan. Tanpa campuran gula pasir.', price: 28000, unit: 'kg', stock: 80, status: 'AVAILABLE', images: productImages['gula-aren'] },
    { farmerIdx: 5, categoryId: gulaAren.id, name: 'Gula Semut Aren Premium', description: 'Gula semut aren organik. Bubuk halus, mudah larut. Cocok untuk minuman dan kue.', price: 32000, unit: 'kg', stock: 60, status: 'AVAILABLE', images: productImages['gula-aren'] },

    // ── BERRY PICNIC ──
    { farmerIdx: 3, categoryId: stroberi.id, name: 'Stroberi Segar Lembang', description: 'Stroberi segar langsung dari perkebunan Lembang. Grade A, merah merata, manis.', price: 55000, unit: 'kg', stock: 30, status: 'AVAILABLE', images: productImages['stroberi'] },
    { farmerIdx: 3, categoryId: stroberi.id, name: 'Stroberi Premium (Jumbo)', description: 'Stroberi ukuran jumbo, diameter 3cm+. Untuk gift box dan hotel.', price: 85000, unit: 'kg', stock: 15, status: 'AVAILABLE', images: productImages['stroberi'] },
    { farmerIdx: 7, categoryId: blueberry.id, name: 'Blueberry Segar Dataran Tinggi', description: 'Blueberry hasil budidaya dataran tinggi Batu Malang. Manis asam, kaya antioksidan.', price: 120000, unit: 'kg', stock: 20, status: 'AVAILABLE', images: productImages['blueberry'] },
    { farmerIdx: 7, categoryId: blueberry.id, name: 'Blueberry Beku Kualitas Ekspor', description: 'Blueberry flash frozen. Tahan 1 tahun. Cocok untuk industri jus dan bakery.', price: 95000, unit: 'kg', stock: 50, status: 'AVAILABLE', images: productImages['blueberry'] },
    { farmerIdx: 3, categoryId: ceriTanah.id, name: 'Ceri Tanah (Physalis) Segar', description: 'Ceri tanah / ground cherry segar. Manis asam unik. Kaya vitamin C.', price: 45000, unit: 'kg', stock: 15, status: 'PRE_ORDER', harvestDate: futureDate(10), images: productImages['ceri-tanah'] },
    { farmerIdx: 7, categoryId: murbei.id, name: 'Murbei Hitam Segar', description: 'Murbei hitam manis. Petik pagi, langsung dikirim. Baik untuk kesehatan.', price: 35000, unit: 'kg', stock: 25, status: 'AVAILABLE', images: productImages['murbei'] },
    { farmerIdx: 7, categoryId: ciplukan.id, name: 'Ciplukan Liar Berkhasiat', description: 'Ciplukan liar dari lereng Gunung Arjuno. Untuk herbal dan jamu.', price: 25000, unit: 'ikat', stock: 40, status: 'AVAILABLE', images: productImages['ciplukan'] },
    { farmerIdx: 7, categoryId: ciplukan.id, name: 'Ciplukan Madu', description: 'Ciplukan manis varietas unggul. Bisa langsung dimakan sebagai buah segar.', price: 30000, unit: 'kg', stock: 20, status: 'AVAILABLE', images: productImages['ciplukan'] },

    // ── SPICE RUMBLING ──
    { farmerIdx: 4, categoryId: jahe.id, name: 'Jahe Merah Segar', description: 'Jahe merah organik. Kandungan minyak atsiri tinggi. Untuk jamu dan obat herbal.', price: 22000, unit: 'kg', stock: 100, status: 'AVAILABLE', images: productImages['jahe'] },
    { farmerIdx: 11, categoryId: jahe.id, name: 'Jahe Gajah (Jahe Putih)', description: 'Jahe gajah besar segar. Cocok untuk bumbu masak dan industri minuman.', price: 15000, unit: 'kg', stock: 200, status: 'AVAILABLE', images: productImages['jahe'] },
    { farmerIdx: 4, categoryId: kunyit.id, name: 'Kunyit Merah Asli', description: 'Kunyit merah dengan kurkumin tinggi. Pewarna alami dan herbal premium.', price: 18000, unit: 'kg', stock: 80, status: 'AVAILABLE', images: productImages['kunyit'] },
    { farmerIdx: 11, categoryId: kunyit.id, name: 'Kunyit Putih (Temu Putih)', description: 'Kunyit putih untuk campuran jamu dan perawatan kecantikan alami.', price: 25000, unit: 'kg', stock: 40, status: 'AVAILABLE', images: productImages['kunyit'] },
    { farmerIdx: 4, categoryId: lengkuas.id, name: 'Lengkuas Merah Segar', description: 'Lengkuas merah segar dari Bogor. Aroma kuat, cocok untuk gulai dan rendang.', price: 15000, unit: 'kg', stock: 60, status: 'AVAILABLE', images: productImages['lengkuas'] },
    { farmerIdx: 4, categoryId: lengkuas.id, name: 'Lengkuas Putih', description: 'Lengkuas putih ukuran besar. Serbaguna untuk masakan dan jamu.', price: 12000, unit: 'kg', stock: 50, status: 'AVAILABLE', images: productImages['lengkuas'] },
    { farmerIdx: 2, categoryId: kayuManis.id, name: 'Kayu Manis Batang', description: 'Kayu manis kulit batang kering asli Kalimantan. Aroma manis pedas khas.', price: 45000, unit: 'kg', stock: 30, status: 'AVAILABLE', images: productImages['kayu-manis'] },
    { farmerIdx: 2, categoryId: kayuManis.id, name: 'Kayu Manis Bubuk Premium', description: 'Kayu manis bubuk kemasan. Kadar kumarin rendah. Untuk bakery dan minuman.', price: 55000, unit: 'kg', stock: 25, status: 'AVAILABLE', images: productImages['kayu-manis'] },
    { farmerIdx: 8, categoryId: pala.id, name: 'Biji Pala Kering Aceh', description: 'Pala kering full grade dari Aceh. Aroma kuat, minyak atsiri tinggi.', price: 65000, unit: 'kg', stock: 40, status: 'AVAILABLE', images: productImages['pala'] },
    { farmerIdx: 8, categoryId: pala.id, name: 'Bunga Pala (Full) Kering', description: 'Bunga pala / full kering. Rempah premium untuk masakan Eropa dan Timur Tengah.', price: 80000, unit: 'kg', stock: 20, status: 'AVAILABLE', images: productImages['pala'] },
    { farmerIdx: 8, categoryId: cengkeh.id, name: 'Cengkeh Kering Aceh', description: 'Cengkeh kering kualitas ekspor. Kadar minyak 20%+. Untuk rokok dan industri.', price: 75000, unit: 'kg', stock: 60, status: 'AVAILABLE', images: productImages['cengkeh'] },
    { farmerIdx: 8, categoryId: cengkeh.id, name: 'Cengkeh Tandan Basah', description: 'Cengkeh tandan segar petik baru. Untuk pengolahan minyak atsiri.', price: 35000, unit: 'kg', stock: 35, status: 'PRE_ORDER', harvestDate: futureDate(7), images: productImages['cengkeh'] },
    { farmerIdx: 2, categoryId: ladaHitam.id, name: 'Lada Hitam Butir Kering', description: 'Lada hitam butir kering asli Kalimantan. Pedas aroma kuat. Fresh crop.', price: 55000, unit: 'kg', stock: 45, status: 'AVAILABLE', images: productImages['lada-hitam'] },
    { farmerIdx: 4, categoryId: serai.id, name: 'Serai Wangi Segar', description: 'Serai wangi segar petik pagi. Untuk bumbu masak dan minyak serai.', price: 8000, unit: 'ikat', stock: 150, status: 'AVAILABLE', images: productImages['serai'] },
    { farmerIdx: 4, categoryId: kemiri.id, name: 'Kemiri Kupas Kering', description: 'Kemiri kupas kering berkualitas. Putih bersih, tidak tengik.', price: 30000, unit: 'kg', stock: 35, status: 'AVAILABLE', images: productImages['kemiri'] },
    { farmerIdx: 11, categoryId: kencur.id, name: 'Kencur Segar', description: 'Kencur segar asli Padang. Aroma khas, untuk jamu dan sambal.', price: 20000, unit: 'kg', stock: 30, status: 'AVAILABLE', images: productImages['kencur'] },
  ];

  const createdProducts = [];
  for (const p of productSeeds) {
    const product = await prisma.product.create({
      data: {
        farmerId: createdFarmers[p.farmerIdx].id,
        categoryId: p.categoryId,
        name: p.name,
        description: p.description,
        price: p.price,
        unit: p.unit,
        stock: p.stock,
        images: p.images,
        status: p.status,
        harvestDate: p.harvestDate,
        isTrending: Math.random() > 0.7,
      },
    });
    createdProducts.push(product);

    await prisma.productView.createMany({
      data: Array.from({ length: Math.floor(Math.random() * 50) + 5 }, () => ({
        productId: product.id,
        viewedAt: pastDate(Math.floor(Math.random() * 20)),
      })),
    });
  }

  // ── Transactions ──────────────────────────────────────────────
  const tx1 = await prisma.transaction.create({
    data: {
      buyerId: buyer1.id,
      productId: createdProducts[0].id,
      quantity: 2,
      totalPrice: 90000,
      status: TransactionStatus.COMPLETED,
      createdAt: pastDate(10),
    },
  });

  const tx2 = await prisma.transaction.create({
    data: {
      buyerId: buyer1.id,
      productId: createdProducts[8].id,
      quantity: 5,
      totalPrice: 425000,
      status: TransactionStatus.COMPLETED,
      createdAt: pastDate(8),
    },
  });

  const tx3 = await prisma.transaction.create({
    data: {
      buyerId: buyer2.id,
      productId: createdProducts[3].id,
      quantity: 10,
      totalPrice: 350000,
      status: TransactionStatus.CONFIRMED,
      createdAt: pastDate(3),
    },
  });

  const tx4 = await prisma.transaction.create({
    data: {
      buyerId: buyer2.id,
      productId: createdProducts[16].id,
      quantity: 3,
      totalPrice: 165000,
      status: TransactionStatus.PENDING,
      createdAt: pastDate(1),
    },
  });

  // ── Reviews ───────────────────────────────────────────────────
  await prisma.review.create({
    data: {
      transactionId: tx1.id,
      buyerId: buyer1.id,
      productId: createdProducts[0].id,
      rating: 5,
      comment: 'Cabai rawitnya segar banget, pedasnya nampol! Pengiriman cepat.',
    },
  });

  await prisma.review.create({
    data: {
      transactionId: tx2.id,
      buyerId: buyer1.id,
      productId: createdProducts[8].id,
      rating: 4,
      comment: 'Kakao fermentasinya bagus, aroma fruity. Recommended untuk bean-to-bar.',
    },
  });

  // ── Update farmer ratings ──
  for (const farmer of createdFarmers) {
    await prisma.farmer.update({
      where: { id: farmer.id },
      data: { rating: farmer.rating },
    });
  }

  console.log('✅ Seed completed!');
  console.log(`   • ${categories.length} categories`);
  console.log(`   • ${createdFarmers.length} farmers`);
  console.log(`   • ${createdProducts.length} products`);
  console.log(`   • 2 buyers`);
  console.log(`   • 4 transactions`);
  console.log(`   • 2 reviews`);
  console.log();
  console.log('📋 Login credentials:');
  console.log('   All users: password = "password123"');
  console.log('   Farmers: budi@farm.id, sari@farm.id, adi@farm.id, ...');
  console.log('   Buyers:  dian@email.com, rudi@email.com');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
