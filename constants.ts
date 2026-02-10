import { Product, PaymentGateway } from './types';

export const CURRENCY_SYMBOL = "R"; // ZAR

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Intshebe Beard Butter",
    price: 259,
    description: "A luxurious blend of natural butters and oils crafted to deeply moisturize, soften, and tame your beard. Infused with Shea Butter, Cocoa Butter, and Argan Oil, this premium beard butter provides all-day conditioning while promoting healthy growth. The subtle Bergamot scent leaves you feeling fresh and confident. Perfect for the modern gentleman who values quality grooming.",
    image: "/prod1.jpg",
    category: "butter",
    ingredients: ["Shea Butter", "Cocoa Butter", "Argan Oil", "Jojoba Oil", "Vitamin E", "Bergamot Essential Oil"],
    inStock: true,
    weight: "60g"
  }
];

export const PRODUCT_IMAGES = [
  "/prod1.jpg",
  "/prod2.jpg"
];

export const PAYMENT_GATEWAYS: PaymentGateway[] = [
  {
    id: 'payfast',
    name: 'PayFast',
    description: 'South Africa\'s leading payment gateway. Accepts credit cards, EFT, and instant EFT.',
    logo: '/gateways/payfast.svg',
    enabled: true,
    testMode: true,
    config: {
      merchantId: '',
      merchantKey: '',
      passphrase: ''
    }
  },
  {
    id: 'yoco',
    name: 'Yoco',
    description: 'Simple and secure payments. Perfect for small businesses.',
    logo: '/gateways/yoco.svg',
    enabled: false,
    testMode: true,
    config: {
      publicKey: '',
      secretKey: ''
    }
  },
  {
    id: 'paygate',
    name: 'PayGate',
    description: 'Comprehensive payment solution with multiple payment methods.',
    logo: '/gateways/paygate.svg',
    enabled: false,
    testMode: true,
    config: {
      payGateId: '',
      encryptionKey: ''
    }
  },
  {
    id: 'ozow',
    name: 'Ozow',
    description: 'Instant EFT payments. Fast, secure, and convenient.',
    logo: '/gateways/ozow.svg',
    enabled: false,
    testMode: true,
    config: {
      siteCode: '',
      privateKey: '',
      apiKey: ''
    }
  },
  {
    id: 'peach',
    name: 'Peach Payments',
    description: 'Enterprise-grade payment processing for South African businesses.',
    logo: '/gateways/peach.svg',
    enabled: false,
    testMode: true,
    config: {
      entityId: '',
      accessToken: ''
    }
  }
];