import servicesData from './services.json';

export interface ServiceBrand {
  rank: number;
  slug: string;
  name: string;
  isFeatured: boolean;
  featuredLabel?: string;
  affiliateUrl: string;
  goUrl: string;
  couponCode: string | null;
  startingPrice: string;
  priceNumeric: number;
  priceTier: string;
  routeType: string;
  routeCategory: string;
  protocol: string;
  merchantDeclared: {
    startingPrice: string;
    routeType: string;
    protocol: string;
    couponCode: string | null;
  };
  verifiedStatus: string;
  targetUsers: string[];
  highlights: string[];
  considerations: string[];
  reviewSlug: string;
}

export const SERVICES: ServiceBrand[] = (servicesData as ServiceBrand[])
  .map((s) => ({
    ...s,
    goUrl: `/go.html?id=${s.slug}`,
    reviewSlug: s.reviewSlug.startsWith('brands/') ? s.reviewSlug : `brands/${s.reviewSlug}`,
  }))
  .sort((a, b) => a.rank - b.rank);

export const FEATURED_SERVICE: ServiceBrand = SERVICES.find((s) => s.isFeatured) ?? SERVICES[0];
