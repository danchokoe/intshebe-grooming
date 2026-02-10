export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  image: string;
  category: 'oil' | 'wash' | 'balm' | 'kit' | 'tool' | 'butter';
  ingredients?: string[];
  inStock?: boolean;
  weight?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  cartTotal: number;
  itemCount: number;
  isCartOpen: boolean;
  setIsCartOpen: (isOpen: boolean) => void;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
  image?: string;
}

export interface PaymentGateway {
  id: string;
  name: string;
  description: string;
  logo: string;
  enabled: boolean;
  testMode: boolean;
  config: Record<string, string>;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  customerInfo: CustomerInfo;
  paymentGateway: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  createdAt: Date;
}

export interface CustomerInfo {
  name: string;
  email: string;
  phone: string;
  address: {
    street: string;
    city: string;
    province: string;
    postalCode: string;
  };
}