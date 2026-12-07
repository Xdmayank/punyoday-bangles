export const BUSINESS_INFO = {
  brandName: 'PUNYODAY BANGLES',
  shortName: 'Punyoday',
  tagline: 'Tradition in Every Bangle, Elegance in Every Design.',
  subTagline: 'Discover Beautiful Bangle Collections Crafted for Every Occasion.',
  location: 'Industrial Area, Phase II, Pali, Rajasthan - 306401, India',
  city: 'Pali, Rajasthan',
  phoneDisplay: '+91 63785 42123',
  phoneRaw: '916378542123',
  whatsappNumber: '916378542123',
  email: 'wholesale@punyodaybangles.com',
  hours: 'Mon – Sat: 9:30 AM – 7:30 PM IST',
  gstin: '08AABCP9421K1Z8',
  yearsExperience: '22+',
  retailPartners: '1,400+',
  designsCount: '850+',
  statesServed: '24+',
};

export function buildWhatsAppUrl(message) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encoded}`;
}

export const WHY_CHOOSE_US = [
  {
    id: 'direct-manufacturer',
    title: 'Direct Factory Pricing',
    description:
      'Manufactured in-house at our Pali, Rajasthan facility—giving wholesalers, distributors, and retailers maximum margin with zero middlemen.',
    metric: '100% In-House',
  },
  {
    id: 'unmatched-quality',
    title: 'Crack-Resistant & Gloss Finish',
    description:
      'Virgin-grade polymer, authentic Rajasthani lac, and anti-tarnish gold plating tested for durability, shine, and skin comfort.',
    metric: '3-Stage QC',
  },
  {
    id: 'pan-india-dispatch',
    title: 'Pan-India Bulk Dispatch',
    description:
      'Safe corrugated master-carton packaging with reliable transport & courier tie-ups across 24+ Indian states within 48 hours.',
    metric: '48-Hr Dispatch',
  },
  {
    id: 'custom-assortment',
    title: 'Flexible Wholesale MOQ & Sets',
    description:
      'Order by box, dozen, or custom festival assortments with all standard Indian sizes (2.2 to 2.10) tailored to your regional demand.',
    metric: '850+ Designs',
  },
];
