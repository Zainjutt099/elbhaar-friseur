export interface ServiceItem {
  id: string;
  title: string;
  category: 'damen' | 'herren' | 'farbe' | 'pflege';
  description: string;
  duration?: string;
  price: string;
  isHighlight?: boolean;
  highlightTag?: string;
}

export interface AdvantageItem {
  id: string;
  iconName: string;
  title: string;
  description: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  rating: number;
  date: string;
  text: string;
  service?: string;
  source: 'Treatwell' | 'Google';
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'salon' | 'coloring' | 'cuts' | 'before_after' | 'products' | 'team' | 'result';
  placeholderLabel: string;
  recommendedAspect: '16/9' | '4/3' | '1/1' | '3/4';
  recommendedResolution: string;
  description: string;
  defaultCaption: string;
}

export interface ImagePlaceholderSpec {
  id: string;
  label: string;
  category: string;
  dimensions: string;
  aspectRatio: '16/9' | '4/3' | '1/1' | '3/4';
  description: string;
}

export interface BusinessInfo {
  name: string;
  tagline: string;
  address: string;
  city: string;
  country: string;
  phone: string;
  phoneFormatted: string;
  bookingUrl: string;
  businessHours: string;
  email: string;
  googleMapsUrl: string;
  rating: number;
  reviewCount: number;
}
