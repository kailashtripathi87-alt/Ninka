import { Product, UserProfile } from './types';
import { PlaceHolderImages } from './placeholder-images';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'AcousticZen Wireless',
    description: 'Experience pure sound with industry-leading noise cancellation technology. Designed for comfort and durability.',
    price: 299.99,
    category: 'Audio',
    images: [PlaceHolderImages[0].imageUrl],
    stock: 15,
    features: ['Active Noise Cancelling', '40h Battery Life', 'High-Res Audio'],
    specs: { 'Weight': '250g', 'Bluetooth': '5.2', 'Driver': '40mm' }
  },
  {
    id: 'p2',
    name: 'Titan Pro Laptop',
    description: 'The ultimate portable powerhouse for creators and professionals. Featuring the latest M-series processing.',
    price: 1899.00,
    category: 'Computers',
    images: [PlaceHolderImages[1].imageUrl],
    stock: 8,
    features: ['Liquid Retina Display', '32GB RAM', '1TB SSD'],
    specs: { 'Screen': '14-inch', 'Battery': '20 hours', 'OS': 'macOS' }
  },
  {
    id: 'p3',
    name: 'Lumix Classic C1',
    description: 'Capture life in stunning detail with this full-frame mirrorless camera designed for travel and street photography.',
    price: 1249.99,
    category: 'Photography',
    images: [PlaceHolderImages[2].imageUrl],
    stock: 5,
    features: ['4K Video', '24.2 MP Sensor', 'Compact Design'],
    specs: { 'Lens Mount': 'L-Mount', 'ISO Range': '100-51200', 'Weight': '450g' }
  },
  {
    id: 'p4',
    name: 'Nexus SmartWatch Series 5',
    description: 'Your health, your style, your connectivity. A watch that keeps up with your active lifestyle.',
    price: 349.99,
    category: 'Wearables',
    images: [PlaceHolderImages[3].imageUrl],
    stock: 25,
    features: ['Heart Rate Monitor', 'GPS Built-in', 'Water Resistant'],
    specs: { 'Display': 'OLED Always-On', 'Connectivity': 'WiFi/LTE', 'Compatibility': 'iOS/Android' }
  },
  {
    id: 'p5',
    name: 'ClickPro Mechanical K1',
    description: 'Low-profile mechanical keys for faster typing and superior gaming performance. Customizable lighting.',
    price: 149.00,
    category: 'Accessories',
    images: [PlaceHolderImages[4].imageUrl],
    stock: 12,
    features: ['Blue Switches', 'Aluminium Base', 'Per-key RGB'],
    specs: { 'Keys': '87 TKL', 'Interface': 'USB-C', 'Polling Rate': '1000Hz' }
  },
  {
    id: 'p6',
    name: 'SonicBoom Portable',
    description: 'Small size, massive sound. Waterproof and drop-tested for all your outdoor adventures.',
    price: 89.99,
    category: 'Audio',
    images: [PlaceHolderImages[5].imageUrl],
    stock: 30,
    features: ['IPX7 Waterproof', 'PartyLink Sync', 'Deep Bass'],
    specs: { 'Output': '20W', 'Battery': '12h', 'Range': '30m' }
  }
];

export const MOCK_USER: UserProfile = {
  name: 'Alex Johnson',
  email: 'alex.j@example.com',
  address: '123 Tech Lane, Silicon Valley, CA 94025',
  joined: '2023-01-15'
};