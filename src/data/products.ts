export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  imageAlt: string;
  description: string;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Enzo Lounge Chair",
    price: 2850,
    category: "Chairs",
    image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=80",
    imageAlt: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=800&q=80",
    description: "Hand-sculpted oak frame with Italian linen upholstery",
  },
  {
    id: "2",
    name: "Aura Sofa",
    price: 5400,
    category: "Sofas",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
    imageAlt: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=800&q=80",
    description: "Modular design in bouclé fabric with walnut legs",
  },
  {
    id: "3",
    name: "Solstice Floor Lamp",
    price: 1200,
    category: "Lamps",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057ab6fe?w=800&q=80",
    imageAlt: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=800&q=80",
    description: "Brass and marble arc lamp with linen shade",
  },
  {
    id: "4",
    name: "Mori Dining Table",
    price: 4200,
    category: "Tables",
    image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800&q=80",
    imageAlt: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80",
    description: "Solid walnut with live-edge detail, seats eight",
  },
  {
    id: "5",
    name: "Nuvola Armchair",
    price: 3100,
    category: "Chairs",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80",
    imageAlt: "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=800&q=80",
    description: "Cloud-soft cushioning in premium cashmere blend",
  },
  {
    id: "6",
    name: "Lumi Pendant",
    price: 890,
    category: "Lamps",
    image: "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=800&q=80",
    imageAlt: "https://images.unsplash.com/photo-1540932239986-30128078f3c5?w=800&q=80",
    description: "Hand-blown glass with brushed nickel suspension",
  },
];

export const categories = [
  {
    name: "Living Room",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=80",
    count: 48,
  },
  {
    name: "Bedroom",
    image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&q=80",
    count: 36,
  },
  {
    name: "Dining",
    image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800&q=80",
    count: 24,
  },
  {
    name: "Office",
    image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80",
    count: 18,
  },
];

export const testimonials = [
  {
    quote: "The craftsmanship is beyond anything I've experienced. Each piece tells a story of meticulous attention to detail.",
    author: "Alexandra Chen",
    title: "Interior Designer, Studio AC",
  },
  {
    quote: "We furnished our entire home with their collection. The warmth and quality transformed every room into a sanctuary.",
    author: "Marcus & Elena Webb",
    title: "Homeowners, Brooklyn",
  },
  {
    quote: "Working with this brand elevated our hospitality projects. Their pieces bring a quiet luxury that guests immediately feel.",
    author: "David Moreau",
    title: "Creative Director, Hôtel Maison",
  },
];

export const lookbookImages = [
  {
    src: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80",
    alt: "Modern living room with warm tones",
    hotspots: [{ x: 30, y: 60, product: "Enzo Lounge Chair" }],
  },
  {
    src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80",
    alt: "Minimalist bedroom setup",
    hotspots: [{ x: 50, y: 40, product: "Nuvola Armchair" }],
  },
  {
    src: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=80",
    alt: "Cozy reading corner",
    hotspots: [{ x: 65, y: 55, product: "Solstice Floor Lamp" }],
  },
  {
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    alt: "Open plan living dining",
    hotspots: [{ x: 40, y: 70, product: "Mori Dining Table" }],
  },
  {
    src: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800&q=80",
    alt: "Luxurious lounge area",
    hotspots: [{ x: 55, y: 45, product: "Aura Sofa" }],
  },
  {
    src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
    alt: "Elegant entryway",
    hotspots: [{ x: 35, y: 50, product: "Lumi Pendant" }],
  },
];
