export type Currency = 'USD' | 'PKR';

export interface PackageOption {
  id: 'option-1' | 'option-2' | 'option-3';
  label: string;
  title: string;
  prices: Record<Currency, string>;
  delivery: string;
}

export const PROFILE = {
  initials: 'HM',
  name: 'Mohammad Hamza Murtaza',
  role: 'AI Mobile App & 3D Web Developer',
  location: 'Islamabad, Pakistan',
  instagramHandle: '@hamzamurtaza.aiapps',
  instagramUrl: 'https://instagram.com/hamzamurtaza.aiapps',
  portfolioLabel: 'hamza-ai-mobile-app-portfolio.vercel.app',
  portfolioUrl: 'https://hamza-ai-mobile-app-portfolio.vercel.app',
  // Leave empty to open WhatsApp's recipient picker with pre-filled text,
  // or insert country-coded digits (e.g. '923001234567') to route directly.
  whatsappNumber: '',
};

export const PACKAGE_OPTIONS: PackageOption[] = [
  {
    id: 'option-1',
    label: 'Option 1',
    title: 'Simple Modern Website / Redesign',
    prices: {
      USD: '$150',
      PKR: 'PKR 35,000',
    },
    delivery: '3–4 Days Delivery',
  },
  {
    id: 'option-2',
    label: 'Option 2',
    title: '3D Web App + 24/7 AI Booking',
    prices: {
      USD: '$250',
      PKR: 'PKR 65,000',
    },
    delivery: '5–7 Days Delivery',
  },
  {
    id: 'option-3',
    label: 'Option 3',
    title: 'Full Automation + Custom Domain',
    prices: {
      USD: '$380',
      PKR: 'PKR 95,000',
    },
    delivery: '7–10 Days Delivery',
  },
];

export const DEFAULT_PACKAGE_ID: PackageOption['id'] = 'option-2';

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  if (PROFILE.whatsappNumber) {
    return `https://wa.me/${PROFILE.whatsappNumber}?text=${encoded}`;
  }
  return `https://wa.me/?text=${encoded}`;
}

export function buildInquiryMessage(
  pkg: PackageOption,
  currency: Currency,
  businessType: string
): string {
  const trimmed = businessType.trim();
  const price = pkg.prices[currency];
  const base = `Hi Mohammad Hamza, I'd like to inquire about ${pkg.label}: ${pkg.title} (${price}, ${pkg.delivery}).`;
  if (trimmed) {
    return `${base}\nBusiness Type / Problem: ${trimmed}`;
  }
  return base;
}
