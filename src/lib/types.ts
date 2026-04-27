export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  images: string[];
  stock: number;
  features: string[];
  specs: Record<string, string>;
};

export type CartItem = {
  productId: string;
  productName: string;
  price: number;
  quantity: number;
  image: string;
};

export type Order = {
  id: string;
  date: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'shipped' | 'delivered';
  address: string;
};

export type UserProfile = {
  name: string;
  email: string;
  address: string;
  joined: string;
};