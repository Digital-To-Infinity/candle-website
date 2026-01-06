import candleRose from '@/assets/candle-rose.jpg';
import candleVanilla from '@/assets/candle-vanilla.jpg';
import candleLavender from '@/assets/candle-lavender.jpg';
import candleHoney from '@/assets/candle-honey.jpg';

export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  description: string;
  scent: string;
  size: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Rose Petal Dreams",
    price: 34.99,
    image: candleRose,
    category: "Floral",
    description: "A romantic blend of fresh rose petals with hints of warm amber. Perfect for creating intimate Valentine's moments.",
    scent: "Rose & Amber",
    size: "8 oz"
  },
  {
    id: 2,
    name: "Vanilla Love",
    price: 29.99,
    image: candleVanilla,
    category: "Sweet",
    description: "Warm, creamy vanilla with subtle notes of caramel. Creates a cozy, loving atmosphere.",
    scent: "Vanilla & Caramel",
    size: "6 oz"
  },
  {
    id: 3,
    name: "Lavender Serenity",
    price: 32.99,
    image: candleLavender,
    category: "Calming",
    description: "Soothing lavender fields with a touch of chamomile. For peaceful, romantic evenings together.",
    scent: "Lavender & Chamomile",
    size: "8 oz"
  },
  {
    id: 4,
    name: "Honey Amber Bliss",
    price: 36.99,
    image: candleHoney,
    category: "Warm",
    description: "Sweet honey infused with warm amber and sandalwood. A luxurious scent for special occasions.",
    scent: "Honey & Sandalwood",
    size: "10 oz"
  },
  {
    id: 5,
    name: "Midnight Romance",
    price: 38.99,
    image: candleRose,
    category: "Floral",
    description: "Deep, sensual rose with exotic jasmine and musk. For passionate Valentine's celebrations.",
    scent: "Rose & Jasmine",
    size: "10 oz"
  },
  {
    id: 6,
    name: "Sweet Embrace",
    price: 28.99,
    image: candleVanilla,
    category: "Sweet",
    description: "Delicate blend of vanilla bean and soft coconut. Warm and inviting for cozy dates.",
    scent: "Vanilla & Coconut",
    size: "6 oz"
  },
  {
    id: 7,
    name: "Garden of Love",
    price: 35.99,
    image: candleLavender,
    category: "Floral",
    description: "A beautiful bouquet of spring flowers with hints of fresh greens. Romance in bloom.",
    scent: "Mixed Florals",
    size: "8 oz"
  },
  {
    id: 8,
    name: "Golden Sunset",
    price: 42.99,
    image: candleHoney,
    category: "Warm",
    description: "Luxurious amber with notes of honey, vanilla, and warm spices. For magical evening moments.",
    scent: "Amber & Spices",
    size: "12 oz"
  }
];
