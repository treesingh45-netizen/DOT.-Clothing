export type Product = {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string;
  department: string;
  images: string[];
  sizes: string[];
  colors: string[];
};

export const products: Product[] = [
  {
    id: "dot-tshirt-01",
    name: "Round neck logo printed tshirt",
    price: 1300,
    description: "Round neck logo printed tshirt, cotton jersey fabric, regular fit.",
    category: "T-Shirts",
    department: "Men",
    images: ["https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=800&auto=format&fit=crop"],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "White", "Navy", "Grey"]
  },
  {
    id: "dot-tshirt-02",
    name: "Drop shoulder textured tshirt",
    price: 2500,
    description: "Drop shoulder textured tshirt, china stretchable textured fabric.",
    category: "T-Shirts",
    department: "Men",
    images: ["https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=800&auto=format&fit=crop"],
    sizes: ["M", "L", "XL"],
    colors: ["Beige", "Olive", "Black", "Charcoal"]
  },
  {
    id: "dot-tshirt-03",
    name: "Round neck china fabric tshirt",
    price: 2500,
    description: "Round neck slim fit tshirt, china stretchable fabric.",
    category: "T-Shirts",
    department: "Men",
    images: ["https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop"],
    sizes: ["M", "L", "XL"],
    colors: ["White", "Black", "Sky Blue", "Maroon"]
  },
  {
    id: "dot-tshirt-04",
    name: "V neck Regular fit tshirt",
    price: 1800,
    description: "V neck Regular fit tshirt, premium everyday wear.",
    category: "T-Shirts",
    department: "Men",
    images: ["https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=800&auto=format&fit=crop"],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "Grey", "Navy", "White"]
  },
  {
    id: "dot-tshirt-05",
    name: "Round neck Polo logo extra size tshirt",
    price: 1400,
    description: "Round neck Polo logo Extra size tshirt, cotton jersey fabric, regular fit.",
    category: "T-Shirts",
    department: "Men",
    images: ["https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?q=80&w=800&auto=format&fit=crop"],
    sizes: ["2XL", "3XL"],
    colors: ["Navy", "Black", "Olive", "Grey"]
  },
  {
    id: "dot-tshirt-06",
    name: "Round neck Polo logo Tshirt",
    price: 1200,
    description: "Round neck Polo logo regular fit Tshirt, cotton jersey fabric.",
    category: "T-Shirts",
    department: "Men",
    images: ["https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=800&auto=format&fit=crop"],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Blue", "Black", "White", "Red"]
  },
  {
    id: "dot-tshirt-07",
    name: "Fendi Collar Tshirt",
    price: 2800,
    description: "Fendi Collar Slim fit Tshirt, China stretchable fabric.",
    category: "T-Shirts",
    department: "Men",
    images: ["https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?q=80&w=800&auto=format&fit=crop"],
    sizes: ["M", "L", "XL"],
    colors: ["Black", "White", "Navy", "Beige"]
  },
  {
    id: "dot-tshirt-08",
    name: "Polo Panel Design Tshirt",
    price: 2800,
    description: "Polo Panel Design Tshirt.",
    category: "Polo Shirts",
    department: "Men",
    images: ["https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?q=80&w=800&auto=format&fit=crop"],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Navy/White", "Black/Red", "Grey/Black", "White/Navy"]
  },
  {
    id: "dot-tshirt-09",
    name: "Giordano Collar Tshirt",
    price: 1500,
    description: "Giordano regular fit tshirt, Cotton Pique fabric.",
    category: "Polo Shirts",
    department: "Men",
    images: ["https://images.unsplash.com/photo-1578681994506-b8f463449011?q=80&w=800&auto=format&fit=crop"],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Blue", "White", "Black", "Grey"]
  },
  {
    id: "dot-tshirt-10",
    name: "Polo Pique Front open Tshirt",
    price: 2500,
    description: "Polo Slim fit, front open cuban collar style tshirt, Cotton Pique fabric.",
    category: "Polo Shirts",
    department: "Men",
    images: ["https://cdn.shopify.com/s/files/1/0747/0950/0195/files/2504736001-PEBBLE-3_1000x1000.jpg?v=1742853073"],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Teal", "Beige", "Black", "Navy"]
  },
  {
    id: "dot-tshirt-11",
    name: "Polo Pique Printed Tshirt",
    price: 2500,
    description: "Polo Regular fit Printed Tshirt, Cotton pique fabric.",
    category: "Polo Shirts",
    department: "Men",
    images: ["https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=800&auto=format&fit=crop"],
    sizes: ["S", "M", "L", "XL"],
    colors: ["White Print", "Navy Print", "Black Print", "Grey Print"]
  },
  {
    id: "dot-tshirt-12",
    name: "Polo Pique Extra Size tshirt",
    price: 1700,
    description: "Polo Pique Regular fit Extra size tshirt, Cotton Pique Fabric.",
    category: "Polo Shirts",
    department: "Men",
    images: ["https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800&auto=format&fit=crop"],
    sizes: ["2XL", "3XL"],
    colors: ["Navy", "Black", "Grey", "Teal"]
  },
  {
    id: "dot-tshirt-13",
    name: "Polo Pique Tshirt",
    price: 1500,
    description: "Regular Fit Polo tshirt, Cotton Pique Fabric.",
    category: "Polo Shirts",
    department: "Men",
    images: ["https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=800&auto=format&fit=crop"],
    sizes: ["S", "M", "L", "XL"],
    colors: ["White", "Red", "Navy", "Black"]
  },
  {
    id: "dot-women-01",
    name: "Women's Essential Crop Tee",
    price: 1800,
    description: "Minimalist cropped tee in soft cotton blend.",
    category: "T-Shirts",
    department: "Women",
    images: ["https://images.unsplash.com/photo-1503342394128-c104d54dba01?q=80&w=800&auto=format&fit=crop"],
    sizes: ["XS", "S", "M", "L"],
    colors: ["Black", "White", "Blush Pink", "Sage Green"]
  },
  {
    id: "dot-women-02",
    name: "Women's Relaxed Fit Hoodie",
    price: 3200,
    description: "Cozy relaxed fit oversized hoodie.",
    category: "Hoodies",
    department: "Women",
    images: ["https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop"],
    sizes: ["XS", "S", "M", "L"],
    colors: ["Grey Marl", "Cream", "Black", "Lavender"]
  },
  {
    id: "dot-kids-01",
    name: "Kids DOT. Logo Tee",
    price: 1000,
    description: "Comfortable kids logo printed tee for everyday play.",
    category: "T-Shirts",
    department: "Kids",
    images: ["https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?q=80&w=800&auto=format&fit=crop"],
    sizes: ["4-5Y", "6-7Y", "8-9Y", "10-11Y"],
    colors: ["Yellow", "Red", "Blue", "White"]
  },
  {
    id: "dot-kids-02",
    name: "Kids Basic Sweatshirt",
    price: 1500,
    description: "Warm and durable kids sweatshirt.",
    category: "Sweatshirts",
    department: "Kids",
    images: ["https://media.soliver.com/i/soliver/2177981.0406_look?fmt=auto&qlt=default&scale=clamp&w=576"],
    sizes: ["4-5Y", "6-7Y", "8-9Y", "10-11Y"],
    colors: ["Navy", "Grey", "Green", "Black"]
  }
];
