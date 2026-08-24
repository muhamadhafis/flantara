// ── Enums ─────────────────────────────────────────────────────
export enum Role {
  PETANI = 'PETANI',
  PEMBELI = 'PEMBELI',
}

export enum Group {
  SPICY_GALA = 'SPICY_GALA',
  DESSERT_PARTY = 'DESSERT_PARTY',
  BERRY_PICNIC = 'BERRY_PICNIC',
  SPICE_RUMBLING = 'SPICE_RUMBLING',
}

export enum ProductStatus {
  AVAILABLE = 'AVAILABLE',
  PRE_ORDER = 'PRE_ORDER',
  SOLD_OUT = 'SOLD_OUT',
}

export enum TransactionStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  SHIPPED = 'SHIPPED',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
}

export enum TrustTier {
  IN_PROGRESS = 'IN_PROGRESS',
  VERIFIED = 'VERIFIED',
  CERTIFIED = 'CERTIFIED',
}

// ── Core Models ───────────────────────────────────────────────
export interface User {
  id: string;
  email: string;
  name: string;
  role: Role;
  phone?: string;
  avatar?: string;
  farmer?: Farmer;
  createdAt: string;
  updatedAt: string;
}

export interface Farmer {
  id: string;
  userId: string;
  user: Pick<User, 'id' | 'name' | 'avatar'>;
  farmName: string;
  location: string;
  bio?: string;
  isVerified: boolean;
  rating: number;
  licenseInfo?: string;
  products?: Product[];
  _count?: {
    products: number;
  };
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon?: string;
  image?: string;
  group: Group;
}

export interface Product {
  id: string;
  farmerId: string;
  farmer: Farmer;
  categoryId: string;
  category?: Category;
  name: string;
  slug?: string;
  description?: string;
  price: number | string;
  unit: string;
  stock: number;
  images: string[];
  status: ProductStatus;
  harvestDate?: string;
  isTrending?: boolean;
  labTestLink?: string;
  _count?: {
    reviews: number;
    views: number;
    transactions?: number;
  };
  reviews?: Review[];
  createdAt: string;
  updatedAt: string;
}

export interface Transaction {
  id: string;
  buyerId: string;
  buyer?: Pick<User, 'id' | 'name' | 'avatar'>;
  productId: string;
  product?: Product;
  quantity: number;
  totalPrice: number | string;
  status: TransactionStatus;
  review?: Review;
  createdAt: string;
  updatedAt: string;
}

export interface Review {
  id: string;
  transactionId: string;
  buyerId: string;
  buyer?: Pick<User, 'id' | 'name' | 'avatar'>;
  productId: string;
  product?: Product;
  rating: number;
  comment?: string;
  createdAt: string;
}

// ── API Response ──────────────────────────────────────────────
export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: Array<{ field?: string; message: string }>;
  meta?: PaginationMeta;
}

// ── AI / Flantara-Specific ────────────────────────────────────
export interface SensoryProfile {
  aroma: number;
  sweetness: number;
  acidity: number;
  body: number;
  roasted: number;
  spice: number;
  fruity: number;
  floral: number;
}

export interface FlavorNote {
  label: string;
  intensity?: number;
}

export interface MatchResult {
  score: number;
  product: Product;
  matchedNotes: string[];
  sensoryProfile?: SensoryProfile;
}

export interface FarmerStory {
  content: string;
  status: 'draft' | 'published' | 'needs_review';
  generatedAt: string;
  source: 'ai_generated' | 'manual';
}

export interface ExportRequirement {
  id: string;
  label: string;
  description: string;
  completed: boolean;
  action?: string;
}

export interface ExportReadiness {
  farmerId: string;
  destinationCountry: string;
  percentage: number;
  completedCount: number;
  totalCount: number;
  requirements: ExportRequirement[];
}

export interface Spotlight {
  id: string;
  slug: string;
  title: string;
  description: string;
  origin: string;
  heroImage: string;
  farmerCount: number;
  productCount: number;
  category: string;
}

export interface SearchSuggestion {
  type: 'flavor' | 'origin' | 'recipe' | 'sensory';
  label: string;
  query: string;
}

// ── Auth ──────────────────────────────────────────────────────
export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  role: Role;
  phone?: string;
}

export interface AuthResponse {
  token: string;
  user: Omit<User, 'createdAt' | 'updatedAt'>;
}

// ── Dashboard ─────────────────────────────────────────────────
export interface DashboardStat {
  label: string;
  value: string | number;
  change?: number;
  icon?: string;
}

export interface FarmerDashboard {
  activeListings: number;
  pendingOrders: number;
  exportReadiness: number;
  trustTier: TrustTier;
  products: Product[];
  recentOrders: Transaction[];
}

export interface BuyerDashboard {
  savedIngredients: number;
  activeOrders: number;
  aiMatches: number;
  recommendations: Product[];
  savedProducts: Product[];
  recentTransactions: Transaction[];
}
