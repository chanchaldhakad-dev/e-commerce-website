import { Product } from '../types';

export const CATEGORIES = [
  'All',
  'Electronics',
  'Fashion',
  'Footwear',
  'Home & Living',
  'Sports & Outdoors'
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'prod_1',
    name: 'Pro Noise Cancelling Wireless Headphones',
    description: 'Immerse yourself directly into your music with industry-leading Active Noise Cancellation (ANC), 40-hour battery life, ultra-plush memory foam earcups, and crystal-clear microphone audio for high-fidelity audio listening and calling.',
    price: 299.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=600',
    rating: 4.8,
    numReviews: 124,
    countInStock: 15,
    isFeatured: true
  },
  {
    id: 'prod_2',
    name: 'Minimalist Premium Quartz Wristwatch',
    description: 'A timeless accessory with an elegant, ultra-thin stainless steel design, mineral sapphire glass casing, Japanese quartz movement mechanical core, and an interchangeable genuine Italian full-grain leather strap.',
    price: 189.00,
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=600',
    rating: 4.6,
    numReviews: 89,
    countInStock: 8,
    isFeatured: true
  },
  {
    id: 'prod_3',
    name: 'Ergonomic Mechanical Wireless Keyboard',
    description: 'Experience pure tactile typing joy. Features hot-swappable tactile switches, double-shot PBT keycaps, per-key RGB backlighting, tri-mode connectivity (Bluetooth, 2.4GHz, Wired USB-C), and heavy aluminium sound damping.',
    price: 149.50,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&q=80&w=600',
    rating: 4.7,
    numReviews: 53,
    countInStock: 25,
    isFeatured: true
  },
  {
    id: 'prod_4',
    name: 'All-Terrain Waterproof Trail Running Shoes',
    description: 'Built for the rugged runner. Equipped with reinforced Vibram high-grip lug soles, waterproof yet breathable Gore-Tex upper membrane protection, and highly responsive dual-density cushioning to support trails, roads, and peaks.',
    price: 135.00,
    category: 'Footwear',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=600',
    rating: 4.5,
    numReviews: 96,
    countInStock: 12,
    isFeatured: true
  },
  {
    id: 'prod_5',
    name: 'Smart Essential Air Purifier',
    description: 'Breathe cleaner air in minutes. HEPA filter capture technology traps 99.97% of airborne particulate matter, dust, allergens, and smoke. Super silent sleep mode operation, air quality monitor sensor, and smart smartphone integration.',
    price: 210.00,
    category: 'Home & Living',
    image: 'https://images.unsplash.com/photo-1585338107529-13afc5f02586?auto=format&fit=crop&q=80&w=600',
    rating: 4.4,
    numReviews: 41,
    countInStock: 6,
    isFeatured: false
  },
  {
    id: 'prod_6',
    name: 'Double-Walled Insulated Smart Thermos',
    description: 'Keep your beverages hot for up to 12 hours or ice-cold for 24 hours. Made from medical-grade 18/8 kitchen stainless steel, featuring a digital LCD touch temperature display cap and slip-free powder exterior finish.',
    price: 39.99,
    category: 'Sports & Outdoors',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&q=80&w=600',
    rating: 4.9,
    numReviews: 232,
    countInStock: 45,
    isFeatured: false
  },
  {
    id: 'prod_7',
    name: 'Solid Walnut Wood Desk Organizer Tray',
    description: 'Masterfully carved from premium American solid walnut timber and oil-finished by hand. Streamlines your workspace with partitioned compartments for pens, stationery, card slots, smartphone support, and miscellaneous desk items.',
    price: 65.00,
    category: 'Home & Living',
    image: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&q=80&w=600',
    rating: 4.3,
    numReviews: 28,
    countInStock: 14,
    isFeatured: false
  },
  {
    id: 'prod_8',
    name: 'Ultra-Lightweight Ergonomic Gaming Mouse',
    description: 'A 54g ultra-light high-precision mouse designed for supreme competitive gaming speed. Boasts a 26K state-of-the-art optical sensor, instant zero-latency wireless connectivity, and customizable side buttons.',
    price: 119.00,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&q=80&w=600',
    rating: 4.6,
    numReviews: 74,
    countInStock: 18,
    isFeatured: false
  },
  {
    id: 'prod_9',
    name: 'Premium Canvas Travel Backpack',
    description: 'Wander often with this ruggedly stylish heavy-duty waxed canvas backpack. Equipped with quick-access brass buckles, premium vintage leather straps, 15.6-inch padded laptop slot, and high-capacity storm-flap weather seals.',
    price: 95.00,
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=600',
    rating: 4.7,
    numReviews: 115,
    countInStock: 10,
    isFeatured: false
  },
  {
    id: 'prod_10',
    name: 'Acoustic Soundproofing Wall Panels Pack',
    description: 'Enhance your studio acoustics. Six-pack high-density fire-retardant dense foam panels in modern geometric 3D puzzle shapes that reduce echo, flutter, and unwanted background audio reflections.',
    price: 49.99,
    category: 'Home & Living',
    image: 'https://images.unsplash.com/photo-1634084489450-4054a8388b64?auto=format&fit=crop&q=80&w=600',
    rating: 4.2,
    numReviews: 19,
    countInStock: 30,
    isFeatured: false
  }
];
