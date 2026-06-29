export type ThemeType = 'fintech' | 'vibrant' | 'neobrutalist' | 'bento';

export interface DataPlan {
  id: string;
  network: 'MTN' | 'Airtel' | 'Glo' | '9mobile';
  size: string;
  price: number;
  originalPrice: number;
  validity: string;
  type: 'SME' | 'Gifting' | 'Corporate';
  ussdCode: string;
  isPopular?: boolean;
}

export interface NetworkDetail {
  name: 'MTN' | 'Airtel' | 'Glo' | '9mobile';
  color: string;
  gradient: string;
  borderColor: string;
  textColor: string;
  accentBg: string;
  logo: string;
  ussdCheck: string;
  slogan: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  content: string;
  avatarUrl: string;
  rating: number;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}
