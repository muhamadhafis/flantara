import { TrustTier, type Farmer } from '@/types';

// Pure helper — stays on frontend, derived from DB fields isVerified + licenseInfo
export function getFarmerTrustTier(farmer: Farmer): TrustTier {
  if (farmer.licenseInfo && farmer.isVerified) return TrustTier.CERTIFIED;
  if (farmer.isVerified) return TrustTier.VERIFIED;
  return TrustTier.IN_PROGRESS;
}

export function getImageUrl(path: string | undefined | null): string | null {
  if (!path) return null;
  // If already absolute URL (from cloud storage / dicebear), return as-is
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  // Otherwise treat as relative (legacy mock images)
  return path;
}
