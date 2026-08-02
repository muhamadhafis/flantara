export type Locale = 'en' | 'id';

export interface NavStrings {
  home: string;
  explore: string;
  farmers: string;
  spotlights: string;
  about: string;
  login: string;
  register: string;
  farmerPortal: string;
  culinaryBuyer: string;
  farmerDashboard: string;
  farmerStory: string;
  farmerExportReadiness: string;
  buyerDashboard: string;
  buyerExplore: string;
  buyerMatcher: string;
  searchPlaceholder: string;
  searchPlaceholderFarmer: string;
  searchPlaceholderMobile: string;
  languageButton: string;
  languageSwitchAria: string;
  lookingFor: string;
}

export interface AboutStrings {
  sectionLabel: string;
  heroTitle: string;
  heroLead: string;
  heroDesc: string;
  storyLabel: string;
  storyTitle: string;
  storyText: string;
  bullets: string[];
  whatWeDoLabel: string;
  whatWeDoTitle: string;
  whatWeDoText: string;
  featureOne: string;
  featureTwo: string;
  featureThree: string;
  trustLabel: string;
  trustTitle: string;
  trustText: string;
  trustCardOneTitle: string;
  trustCardOneDesc: string;
  trustCardTwoTitle: string;
  trustCardTwoDesc: string;
  trustCardThreeTitle: string;
  trustCardThreeDesc: string;
  officeLabel: string;
  officeTitle: string;
  officeText: string;
  officeAddressLabel: string;
  officeAddressLine1: string;
  officeAddressLine2: string;
  ctaTitle: string;
  ctaText: string;
  ctaPrimary: string;
  ctaSecondary: string;
}

export interface ChatbotStrings {
  initialMessage: string;
  initialSuggestions: string[];
  defaultMessage: string;
  defaultSuggestions: string[];
  chocolateMessage: string;
  chocolateSuggestions: string[];
  vanillaMessage: string;
  vanillaSuggestions: string[];
  coffeeMessage: string;
  coffeeSuggestions: string[];
  matcherMessage: string;
  matcherSuggestions: string[];
  viewDetails: string;
  onlineStatus: string;
  resetChat: string;
  closeChat: string;
  openChatAria: string;
  closeChatAria: string;
  sendButtonAria: string;
  sendPlaceholder: string;
  previewHeadline: string;
  previewBody: string;
  poweredBy: string;
  tryFullMatcher: string;
}

export interface TranslationSet {
  nav: NavStrings;
  about: AboutStrings;
  chatbot: ChatbotStrings;
}

export const TRANSLATIONS: Record<Locale, TranslationSet> = {
  en: {
    nav: {
      home: 'Home',
      explore: 'Explore',
      farmers: 'Farmers',
      spotlights: 'Commodities',
      about: 'About',
      login: 'Login',
      register: 'Sign Up',
      farmerPortal: 'Farmer Portal',
      culinaryBuyer: 'Culinary Buyer',
      farmerDashboard: 'Dashboard',
      farmerStory: 'Story Generator',
      farmerExportReadiness: 'Export Readiness',
      buyerDashboard: 'Dashboard',
      buyerExplore: 'Sourcing Catalog',
      buyerMatcher: 'AI Matcher',
      searchPlaceholder: "Describe the flavor you're looking for...",
      searchPlaceholderFarmer: 'Search commodities or export documents...',
      searchPlaceholderMobile: "Describe the flavor you're looking for...",
      languageButton: 'EN',
      languageSwitchAria: 'Switch language to Indonesian',
      lookingFor: 'Looking for premium ingredients?',
    },
    about: {
      sectionLabel: 'About Flantara',
      heroTitle: 'Bringing Nusantara’s richness from farm to world-class tables.',
      heroLead: 'Flantara is a B2B platform for premium Indonesian ingredients, connecting selected local farmers with chefs, boutique hotels, and international culinary businesses.',
      heroDesc: 'With strict verification and a quality-first mindset, we make every ingredient journey transparent, trusted, and easy to access — from harvest to world-class kitchens.',
      storyLabel: 'Our Story',
      storyTitle: 'From farmers in the fields to chefs at dining tables.',
      storyText: 'Flantara was born to celebrate Indonesian harvests and help global buyers discover high-quality ingredients. We support farming communities, connect traditional know-how with technology, and make Indonesian produce recognized and valued worldwide.',
      bullets: [
        'Transparent provenance with easy traceability',
        'Ingredient quality aligned with global standards',
        'Long-term partnerships with farmers and local businesses',
        'Smart matching for recipe and pairing needs',
      ],
      whatWeDoLabel: 'What we do',
      whatWeDoTitle: 'Connecting stories and flavors in every shipment.',
      whatWeDoText: 'We help source unique seasonal ingredients, manage end-to-end verification, and support local farmers so their produce is ready for the global market.',
      featureOne: 'Verified origin and traceability',
      featureTwo: 'Premium flavor matching',
      featureThree: 'Export-grade standards',
      trustLabel: 'Trust Framework',
      trustTitle: 'Transparency and certainty in every supply chain.',
      trustText: 'Our system makes sure every transaction has proven origin, farmer validation, and quality checks before ingredients move to international markets.',
      trustCardOneTitle: 'Field tracking start',
      trustCardOneDesc: 'Farmer identities are recorded and the tracking process begins right from the harvest field.',
      trustCardTwoTitle: 'Verified by Flantara',
      trustCardTwoDesc: 'Documents and transfer records are reviewed by our platform team.',
      trustCardThreeTitle: 'Third-party certified',
      trustCardThreeDesc: 'Organic, fair trade, or geographical indication certifications are confirmed.',
      officeLabel: 'Our Office',
      officeTitle: 'Flantara office in the heart of Karawang.',
      officeText: 'Visit our office to discuss partnership opportunities, export logistics, and direct support for farmers. We are located inside a connected education and agribusiness innovation hub.',
      officeAddressLabel: 'Office address:',
      officeAddressLine1: 'Universitas Singaperbangsa Karawang (UNSIKA)',
      officeAddressLine2: 'Karawang, West Java, Indonesia',
      ctaTitle: 'Ready to bring Nusantara produce to the global market?',
      ctaText: 'Contact us, become a partner, or explore exclusive ingredients that can add value to your dishes.',
      ctaPrimary: 'Create Account',
      ctaSecondary: 'Explore Ingredients',
    },
    chatbot: {
      initialMessage: 'Hello! I’m Flantara Assistant 🌿\n\nI can help you:\n• Find premium Indonesian ingredients\n• Match a flavor profile to the right product\n• Get details about our farmers and offerings\n\nAsk me anything!',
      initialSuggestions: [
        'Find ingredients for dark chocolate mousse',
        'Recommend the best vanilla',
        'Show coffee farmers from Java',
        'How does the Matcher work?',
      ],
      defaultMessage: 'I understand! Let me help you find premium ingredients from Indonesia. Can you share more about the flavor or recipe you need?',
      defaultSuggestions: ['Try AI Matcher', 'View product catalog', 'Contact a farmer directly'],
      chocolateMessage: '🍫 For a dark chocolate profile, I recommend:\n\n**Sulawesi Single-Origin Cacao (94% Match)**\n📍 South Sulawesi — Bu Sari (Sari Bumi Lestari)\nNotes: Deep cocoa, roasted, caramel, subtle spice\n\nFermented for 7 days for a perfectly rich mousse experience!',
      chocolateSuggestions: ['View product details', 'Try AI Matcher', 'Contact Bu Sari'],
      vanillaMessage: '🌿 Our premium vanilla:\n\n**East Java Premium Vanilla (95% Match)**\n📍 Malang, East Java — Bu Juwita\nNotes: Warm vanilla, floral, fruity, creamy\n\nHand-pollinated and naturally dried for 6 months. Highest vanillin quality from Indonesia!',
      vanillaSuggestions: ['Pre-order now', 'View farmer profile', 'Find another vanilla'],
      coffeeMessage: '☕ Java Arabica coffee:\n\n**Java Preanger Arabica (92% Match)**\n📍 Yogyakarta — Bu Fitri (Fitri Organik)\nNotes: Jasmine, stone fruit, bright acidity\n\nMicro-lot organic beans from the Priangan highlands. EU Organic certified!',
      coffeeSuggestions: ['View product details', 'Explore more coffee', 'Try AI Matcher'],
      matcherMessage: '✨ **How AI Matcher works:**\n\n1. Describe the dish or flavor profile you want\n2. Our AI analyzes eight sensory dimensions\n3. We match it with verified ingredients from Indonesian farmers\n4. You get compatibility scores and direct sourcing recommendations!\n\nReady to try it?',
      matcherSuggestions: ['Try AI Matcher now', 'See example matches', 'Return to home'],
      viewDetails: 'View details',
      onlineStatus: 'Online — AI Assistant',
      resetChat: 'Reset chat',
      closeChat: 'Close chat',
      openChatAria: 'Open AI chatbot',
      closeChatAria: 'Close AI chatbot',
      sendButtonAria: 'Send message',
      sendPlaceholder: 'Send a message...',
      previewHeadline: 'Looking for help?',
      previewBody: 'Find premium ingredients or ask about our farmers and sourcing process.',
      poweredBy: 'Powered by Flantara AI',
      tryFullMatcher: 'Try full AI Matcher',
    },
  },
  id: {
    nav: {
      home: 'Beranda',
      explore: 'Jelajah',
      farmers: 'Petani',
      spotlights: 'Komoditas',
      about: 'Tentang',
      login: 'Masuk',
      register: 'Daftar',
      farmerPortal: 'Farmer Portal',
      culinaryBuyer: 'Culinary Buyer',
      farmerDashboard: 'Dashboard',
      farmerStory: 'Story Generator',
      farmerExportReadiness: 'Kesiapan Ekspor',
      buyerDashboard: 'Dashboard',
      buyerExplore: 'Katalog Sourcing',
      buyerMatcher: 'AI Matcher',
      searchPlaceholder: 'Describe the flavor you’re looking for...',
      searchPlaceholderFarmer: 'Cari komoditas atau dokumen ekspor...',
      searchPlaceholderMobile: 'Describe the flavor you’re looking for...',
      languageButton: 'ID',
      languageSwitchAria: 'Ganti bahasa ke Inggris',
      lookingFor: 'Mencari bahan premium?',
    },
    about: {
      sectionLabel: 'Tentang Flantara',
      heroTitle: 'Membawa kekayaan Nusantara dari kebun ke meja-meja terbaik dunia.',
      heroLead: 'Flantara adalah platform B2B untuk bahan baku premium Indonesia, menghubungkan petani lokal terpilih dengan chef, hotel butik, dan bisnis kuliner internasional.',
      heroDesc: 'Dengan verifikasi ketat dan fokus pada kualitas, kami membuat setiap perjalanan bahan menjadi transparan, terpercaya, dan mudah diakses — dari panen hingga dapur kelas dunia.',
      storyLabel: 'Cerita Kami',
      storyTitle: 'Dari petani di sawah hingga chef di meja makan dunia.',
      storyText: 'Flantara lahir untuk merayakan hasil bumi Indonesia dan membantu pembeli global menemukan bahan berkualitas tinggi. Kami mendukung komunitas petani, menghubungkan kearifan lokal dengan teknologi, dan menjadikan produk Indonesia dikenal serta dihargai di seluruh dunia.',
      bullets: [
        'Asal-usul terbuka dengan jejak yang mudah dilacak',
        'Kualitas bahan sesuai standar global',
        'Kemitraan jangka panjang dengan petani dan pelaku lokal',
        'Kecocokan rasa berbasis kebutuhan resep',
      ],
      whatWeDoLabel: 'What we do',
      whatWeDoTitle: 'Menyatukan cerita dan rasa dalam setiap pengiriman.',
      whatWeDoText: 'Kami membantu menemukan bahan musiman yang unik, mengelola verifikasi hulu-hilir, dan mendukung petani lokal agar produknya siap memasuki pasar global.',
      featureOne: 'Asal-usul terverifikasi',
      featureTwo: 'Kecocokan rasa premium',
      featureThree: 'Standar ekspor global',
      trustLabel: 'Kerangka Kepercayaan',
      trustTitle: 'Transparansi dan keamanan dalam setiap pasokan.',
      trustText: 'Sistem kami memastikan setiap transaksi memiliki bukti asal, validasi petani, dan jaminan kualitas sebelum bahan dikirim ke pasar internasional.',
      trustCardOneTitle: 'Pelacakan dari lapangan',
      trustCardOneDesc: 'Identitas petani dicatat dan proses tracking dimulai sejak panen.',
      trustCardTwoTitle: 'Diverifikasi Flantara',
      trustCardTwoDesc: 'Dokumen dan catatan transfer diperiksa oleh tim platform kami.',
      trustCardThreeTitle: 'Tersertifikasi pihak ketiga',
      trustCardThreeDesc: 'Sertifikasi organik, fair trade, atau indikasi geografis dikonfirmasi.',
      officeLabel: 'Kantor Kami',
      officeTitle: 'Kantor Flantara di jantung Karawang.',
      officeText: 'Kunjungi kantor kami untuk berdiskusi tentang peluang kemitraan, logistik ekspor, dan dukungan langsung untuk petani. Kami hadir di lingkungan pendidikan dan inovasi agribisnis yang terhubung.',
      officeAddressLabel: 'Alamat kantor:',
      officeAddressLine1: 'Universitas Singaperbangsa Karawang (UNSIKA)',
      officeAddressLine2: 'Karawang, Jawa Barat, Indonesia',
      ctaTitle: 'Siap membawa produk Nusantara ke pasar global?',
      ctaText: 'Hubungi kami, jadi partner, atau jelajahi bahan eksklusif yang siap menambah nilai hidangan Anda.',
      ctaPrimary: 'Buat Akun',
      ctaSecondary: 'Jelajahi Bahan',
    },
    chatbot: {
      initialMessage: 'Halo! Saya Flantara Assistant 🌿\n\nSaya bisa membantu kamu:\n• Menemukan bahan Indonesia premium\n• Mencocokkan profil rasa dengan produk yang tepat\n• Mendapatkan info tentang petani dan penawaran kami\n\nTanyakan apa saja!',
      initialSuggestions: [
        'Cari bahan untuk dark chocolate mousse',
        'Rekomendasikan vanilla terbaik',
        'Tampilkan petani kopi dari Jawa',
        'Bagaimana AI Matcher bekerja?',
      ],
      defaultMessage: 'Saya mengerti! Izinkan saya membantu menemukan bahan premium dari Indonesia. Bisa ceritakan lebih detail tentang rasa atau resep yang kamu butuhkan?',
      defaultSuggestions: ['Coba AI Matcher', 'Lihat katalog produk', 'Hubungi petani langsung'],
      chocolateMessage: '🍫 Untuk profil dark chocolate, saya rekomendasikan:\n\n**Sulawesi Single-Origin Cacao (94% Match)**\n📍 Sulawesi Selatan — Bu Sari (Sari Bumi Lestari)\nNotes: Cocoa pekat, roasted, caramel, subtle spice\n\nFermentasi 7 hari untuk hasil mousse yang sempurna!',
      chocolateSuggestions: ['Lihat detail produk', 'Coba AI Matcher', 'Hubungi Bu Sari'],
      vanillaMessage: '🌿 Vanilla premium kami:\n\n**East Java Premium Vanilla (95% Match)**\n📍 Malang, Jawa Timur — Bu Juwita\nNotes: Vanilla hangat, floral, fruity, creamy\n\nHand-pollinated dan dikeringkan alami selama 6 bulan. Kandungan vanillin tinggi dari Indonesia!',
      vanillaSuggestions: ['Pre-order sekarang', 'Lihat profil petani', 'Cari vanilla lain'],
      coffeeMessage: '☕ Kopi Arabika Jawa:\n\n**Java Preanger Arabica (92% Match)**\n📍 Yogyakarta — Bu Fitri (Fitri Organik)\nNotes: Melati, buah batu, bright acidity\n\nMicro-lot organik dari dataran tinggi Priangan. Tersertifikasi EU Organic!',
      coffeeSuggestions: ['Lihat detail produk', 'Jelajahi kopi lain', 'Coba AI Matcher'],
      matcherMessage: '✨ **Cara kerja AI Matcher:**\n\n1. Deskripsikan hidangan atau profil rasa yang kamu inginkan\n2. AI kami menganalisis delapan dimensi sensorik\n3. Kami mencocokkan dengan bahan terverifikasi dari petani Indonesia\n4. Kamu mendapatkan skor kecocokan dan rekomendasi sourcing langsung!\n\nSiap mencoba?',
      matcherSuggestions: ['Coba AI Matcher sekarang', 'Lihat contoh hasil', 'Kembali ke beranda'],
      viewDetails: 'Lihat detail',
      onlineStatus: 'Online — AI Assistant',
      resetChat: 'Reset chat',
      closeChat: 'Tutup chat',
      openChatAria: 'Buka chatbot AI',
      closeChatAria: 'Tutup chatbot AI',
      sendButtonAria: 'Kirim pesan',
      sendPlaceholder: 'Kirim pesan...',
      previewHeadline: 'Butuh bantuan?',
      previewBody: 'Temukan bahan premium atau tanyakan tentang petani dan proses sourcing kami.',
      poweredBy: 'Didukung oleh Flantara AI',
      tryFullMatcher: 'Coba AI Matcher penuh',
    },
  },
};
