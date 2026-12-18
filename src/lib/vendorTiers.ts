import { Vendor } from '@/types';

export const VENDOR_TIER_PRICES: Record<string, number> = {
  standard: 400,
  premium: 700,
  catwalk: 350,
  executive: 1500,
};

export const VENDOR_TIER_LABELS: Record<string, string> = {
  standard: 'Exhibitor Stand',
  premium: 'Designer Catwalk & Stand',
  catwalk: 'Fashion Runway',
  executive: 'Executive Feature',
};

/**
 * Returns the human-readable package title for a vendor payment tier.
 */
export function getVendorTierLabel(tier?: string): string {
  const key = (tier || 'standard').toLowerCase().trim();
  return VENDOR_TIER_LABELS[key] || tier || 'Exhibitor Stand';
}

/**
 * Extracts explicit numeric payment fee stored on a vendor record, if present.
 */
export function extractExplicitVendorFee(vendor: Vendor): number | null {
  const anyV = vendor as any;
  const explicit =
    anyV.pricePaid ??
    anyV.amountPaid ??
    anyV.amount ??
    anyV.fee ??
    anyV.standPrice ??
    anyV.standFee;

  if (explicit !== undefined && explicit !== null && explicit !== '') {
    const parsed =
      typeof explicit === 'number'
        ? explicit
        : parseFloat(String(explicit).replace(/[^0-9.-]/g, ''));
    if (!isNaN(parsed) && parsed > 0) return parsed;
  }

  return null;
}

/**
 * Returns the tier fallback fee in GBP when no explicit paid amount is recorded.
 */
export function getFallbackTierFee(tier?: string): number {
  const key = (tier || 'standard').toLowerCase().trim();
  return VENDOR_TIER_PRICES[key] ?? VENDOR_TIER_PRICES.standard;
}
