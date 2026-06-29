import { DataPlan, NetworkDetail, Testimonial, FAQItem } from './types';

export const NETWORKS: Record<'MTN' | 'Airtel' | 'Glo' | '9mobile', NetworkDetail> = {
  MTN: {
    name: 'MTN',
    color: '#FFCC00',
    gradient: 'from-[#FFCC00] to-[#FF9900]',
    borderColor: 'border-[#FFCC00]',
    textColor: 'text-amber-600',
    accentBg: 'bg-amber-50',
    logo: 'MTN',
    ussdCheck: '*461*4# or *312#',
    slogan: 'Everywhere you go - Cheap & Automated SME Data'
  },
  Airtel: {
    name: 'Airtel',
    color: '#FF0000',
    gradient: 'from-[#FF0000] to-[#CC0000]',
    borderColor: 'border-red-600',
    textColor: 'text-red-600',
    accentBg: 'bg-red-50',
    logo: 'Airtel',
    ussdCheck: '*140# or *312#',
    slogan: 'The Smartphone Network - Express Gifting & CG plans'
  },
  Glo: {
    name: 'Glo',
    color: '#22C55E',
    gradient: 'from-[#22C55E] to-[#15803D]',
    borderColor: 'border-green-600',
    textColor: 'text-green-600',
    accentBg: 'bg-green-50',
    logo: 'Glo',
    ussdCheck: '*127*0# or *312#',
    slogan: 'Grandmasters of Data - Heavy bundles, light prices'
  },
  '9mobile': {
    name: '9mobile',
    color: '#013A1A',
    gradient: 'from-[#013A1A] to-[#0D5C35]',
    borderColor: 'border-emerald-950',
    textColor: 'text-emerald-950',
    accentBg: 'bg-emerald-50/50',
    logo: '9mobile',
    ussdCheck: '*228# or *312#',
    slogan: 'Here for you - Seamless internet connectivity'
  }
};

export const DATA_PLANS: DataPlan[] = [
  // MTN Plans
  {
    id: 'mtn-sme-1',
    network: 'MTN',
    size: '500MB',
    price: 135,
    originalPrice: 180,
    validity: '30 Days',
    type: 'SME',
    ussdCode: '*461*4#',
  },
  {
    id: 'mtn-sme-2',
    network: 'MTN',
    size: '1.0GB',
    price: 245,
    originalPrice: 320,
    validity: '30 Days',
    type: 'SME',
    ussdCode: '*461*4#',
    isPopular: true
  },
  {
    id: 'mtn-sme-3',
    network: 'MTN',
    size: '2.0GB',
    price: 490,
    originalPrice: 640,
    validity: '30 Days',
    type: 'SME',
    ussdCode: '*461*4#',
  },
  {
    id: 'mtn-sme-4',
    network: 'MTN',
    size: '5.0GB',
    price: 1225,
    originalPrice: 1600,
    validity: '30 Days',
    type: 'SME',
    ussdCode: '*461*4#',
  },
  {
    id: 'mtn-cg-1',
    network: 'MTN',
    size: '10GB',
    price: 2480,
    originalPrice: 3200,
    validity: '30 Days',
    type: 'Corporate',
    ussdCode: '*461*4#',
  },

  // Airtel Plans
  {
    id: 'airtel-cg-1',
    network: 'Airtel',
    size: '1.0GB',
    price: 255,
    originalPrice: 350,
    validity: '30 Days',
    type: 'Corporate',
    ussdCode: '*140#',
    isPopular: true
  },
  {
    id: 'airtel-cg-2',
    network: 'Airtel',
    size: '2.0GB',
    price: 510,
    originalPrice: 700,
    validity: '30 Days',
    type: 'Corporate',
    ussdCode: '*140#',
  },
  {
    id: 'airtel-cg-3',
    network: 'Airtel',
    size: '5.0GB',
    price: 1275,
    originalPrice: 1750,
    validity: '30 Days',
    type: 'Corporate',
    ussdCode: '*140#',
  },
  {
    id: 'airtel-gift-1',
    network: 'Airtel',
    size: '10GB',
    price: 2550,
    originalPrice: 3500,
    validity: '30 Days',
    type: 'Gifting',
    ussdCode: '*140#',
  },

  // Glo Plans
  {
    id: 'glo-cg-1',
    network: 'Glo',
    size: '1.0GB',
    price: 230,
    originalPrice: 300,
    validity: '30 Days',
    type: 'Corporate',
    ussdCode: '*127*0#',
  },
  {
    id: 'glo-cg-2',
    network: 'Glo',
    size: '3.0GB',
    price: 690,
    originalPrice: 900,
    validity: '30 Days',
    type: 'Corporate',
    ussdCode: '*127*0#',
    isPopular: true
  },
  {
    id: 'glo-cg-3',
    network: 'Glo',
    size: '5.0GB',
    price: 1150,
    originalPrice: 1500,
    validity: '30 Days',
    type: 'Corporate',
    ussdCode: '*127*0#',
  },
  {
    id: 'glo-gift-1',
    network: 'Glo',
    size: '10GB',
    price: 2290,
    originalPrice: 3000,
    validity: '30 Days',
    type: 'Gifting',
    ussdCode: '*127*0#',
  },

  // 9mobile Plans
  {
    id: '9mob-cg-1',
    network: '9mobile',
    size: '1.0GB',
    price: 180,
    originalPrice: 250,
    validity: '30 Days',
    type: 'Corporate',
    ussdCode: '*228#',
  },
  {
    id: '9mob-cg-2',
    network: '9mobile',
    size: '2.0GB',
    price: 360,
    originalPrice: 500,
    validity: '30 Days',
    type: 'Corporate',
    ussdCode: '*228#',
    isPopular: true
  },
  {
    id: '9mob-cg-3',
    network: '9mobile',
    size: '5.0GB',
    price: 900,
    originalPrice: 1250,
    validity: '30 Days',
    type: 'Corporate',
    ussdCode: '*228#',
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    name: 'Chinedu Okeke',
    role: 'Full-time Data Reseller',
    location: 'Lagos Island, Lagos',
    content: 'Using this platform\'s API, I have automated my top-up business completely. My clients receive their SME data within 5 seconds of paying. The uptime is fantastic!',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    rating: 5
  },
  {
    id: 't-2',
    name: 'Aisha Bello',
    role: 'Cyber Café Owner',
    location: 'Zaria, Kaduna',
    content: 'The rates here are hands-down the cheapest in Nigeria. I buy MTN 1GB at ₦245 and resell to my students at ₦350. The profit adds up really fast! Highly recommended.',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150',
    rating: 5
  },
  {
    id: 't-3',
    name: 'Oluwaseun Adewale',
    role: 'Student & Side Hustler',
    location: 'Ibadan, Oyo State',
    content: 'Customer service is 10/10. Whenever there\'s a rare MTN network delay, they notify us immediately on WhatsApp and refund if failed. Best VTU partner ever.',
    avatarUrl: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=150',
    rating: 5
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'How fast is the data delivery?',
    answer: 'Our service is 100% automated. Once your transaction is confirmed, the data is delivered directly to the designated phone number within 5 to 30 seconds.'
  },
  {
    id: 'faq-2',
    question: 'What is the difference between SME, Gifting, and Corporate Gifting?',
    answer: 'SME data is shared business data primarily for MTN (most economical). Corporate Gifting (CG) works across MTN, Airtel, and Glo using high-speed business server allocations. Gifting is regular network transfer. All work perfectly on all internet-enabled devices.'
  },
  {
    id: 'faq-3',
    question: 'How do I check my remaining data balance?',
    answer: 'You can check your balance using the official USSD codes: MTN: *461*4# or *312#, Airtel: *140#, Glo: *127*0# or *312#, 9mobile: *228#. We also display these on your dashboard receipt!'
  },
  {
    id: 'faq-4',
    question: 'Do I need to register or log in to buy data?',
    answer: 'Absolutely not! We designed this platform for maximum speed and simplicity. You do not need to register, remember passwords, or verify email addresses. Simply select the data bundle you want, enter the phone number, pay securely, and get credited instantly.'
  },
  {
    id: 'faq-5',
    question: 'How do I pay without an account?',
    answer: 'When you select a data bundle, a checkout form will appear. You simply choose between Instant Bank Transfer (assigned dedicated dynamic account number) or Card Payment. Once paid, our server automatically detects the payment and dispatches the data bundle in less than 15 seconds!'
  }
];
