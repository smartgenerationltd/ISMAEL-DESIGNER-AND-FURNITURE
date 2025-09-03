
import { Product } from './types';

export const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'Products', path: '/products' },
  { name: 'AI Designer', path: '/ai-designer' },
];

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Velvet Dreams Sofa',
    category: 'Living Room',
    price: 1299.99,
    description: 'A luxurious deep green velvet sofa that combines comfort with sophisticated style.',
    imageUrls: ['https://picsum.photos/seed/sofa1/800/600', 'https://picsum.photos/seed/sofa2/800/600', 'https://picsum.photos/seed/sofa3/800/600'],
    details: ['Hand-tufted velvet upholstery', 'Solid oak wood frame', 'Seats three comfortably', 'Includes two matching throw pillows']
  },
  {
    id: 2,
    name: 'Nordic Oak Dining Table',
    category: 'Dining',
    price: 799.00,
    description: 'Minimalist dining table crafted from solid oak, perfect for modern family meals.',
    imageUrls: ['https://picsum.photos/seed/table1/800/600', 'https://picsum.photos/seed/table2/800/600'],
    details: ['Seats up to six people', 'Natural oak finish', 'Easy to assemble', 'Wipe-clean surface']
  },
  {
    id: 3,
    name: 'Artisan Bookshelf',
    category: 'Storage',
    price: 450.50,
    description: 'An industrial-style bookshelf with reclaimed wood shelves and a matte black iron frame.',
    imageUrls: ['https://picsum.photos/seed/bookshelf1/800/600'],
    details: ['Five spacious shelves', 'Durable iron construction', 'Each piece has unique wood grain', 'Adds character to any room']
  },
  {
    id: 4,
    name: 'Celestial Pendant Light',
    category: 'Lighting',
    price: 250.00,
    description: 'A stunning brass pendant light with a geometric design that casts beautiful shadows.',
    imageUrls: ['https://picsum.photos/seed/light1/800/600', 'https://picsum.photos/seed/light2/800/600'],
    details: ['Brushed brass finish', 'Adjustable cord length', 'Requires one E26 bulb (not included)', 'UL listed']
  },
  {
    id: 5,
    name: 'Serenity Platform Bed',
    category: 'Bedroom',
    price: 950.00,
    description: 'A low-profile platform bed with a woven cane headboard for a touch of bohemian elegance.',
    imageUrls: ['https://picsum.photos/seed/bed1/800/600', 'https://picsum.photos/seed/bed2/800/600', 'https://picsum.photos/seed/bed3/800/600'],
    details: ['Solid acacia wood frame', 'Natural cane headboard', 'Slatted base, no box spring needed', 'Fits a standard queen mattress']
  },
  {
    id: 6,
    name: 'Marble & Gold Coffee Table',
    category: 'Living Room',
    price: 550.00,
    description: 'An elegant statement piece featuring a genuine marble top and a gilded iron base.',
    imageUrls: ['https://picsum.photos/seed/coffeetable1/800/600'],
    details: ['Genuine Carrara marble top', 'Polished gold-finished base', 'Round shape encourages conversation', 'Protective pads on feet']
  },
  {
    id: 7,
    name: 'Eames-Style Lounge Chair',
    category: 'Chairs',
    price: 899.00,
    description: 'A timeless mid-century modern lounge chair and ottoman set in genuine leather.',
    imageUrls: ['https://picsum.photos/seed/chair1/800/600', 'https://picsum.photos/seed/chair2/800/600'],
    details: ['Top-grain leather upholstery', 'Bent plywood shells', 'Swiveling base', 'Includes matching ottoman']
  },
  {
    id: 8,
    name: 'Minimalist Floor Lamp',
    category: 'Lighting',
    price: 180.00,
    description: 'Sleek and simple floor lamp with a slim profile and a warm, diffused light.',
    imageUrls: ['https://picsum.photos/seed/floorlamp1/800/600'],
    details: ['Matte black finish', 'Linen drum shade', 'Foot switch for easy operation', 'Perfect for reading nooks']
  },
];
