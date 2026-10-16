export type Product = {
  id: number | string;
  productName: string;
  productCode: string;
  category: string;
  description: string;
  images: string[];
  thumbnailImage?: string;
  imageCount?: number;
  colors?: string[];
  createdAt?: string;
};

export const CATEGORIES = [
  {
    name: "Sofa Sets",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
  },
  {
    name: "Beds",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&q=80",
  },
  {
    name: "Dining Tables",
    image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800&q=80",
  },
  {
    name: "Wardrobes",
    image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80",
  },
  {
    name: "Chairs",
    image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=80",
  },
  {
    name: "TV Units",
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800&q=80",
  },
  {
    name: "Office Furniture",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
  },
  {
    name: "Mattresses",
    image: "https://images.unsplash.com/photo-1631049552240-59c37f38802b?w=800&q=80",
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 1,
    productName: "Royal Sofa Set",
    productCode: "AF-001",
    category: "Sofa Sets",
    description:
      "Premium 5-seater sofa set crafted with solid wood frame and high-density foam cushioning. Upholstered in soft fabric for lasting comfort.",
    images: [
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200&q=80",
      "https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=1200&q=80",
    ],
    colors: ["Beige", "Charcoal Grey", "Navy Blue"],
  },
  {
    id: 2,
    productName: "Classic L-Shape Sofa",
    productCode: "AF-002",
    category: "Sofa Sets",
    description:
      "Spacious L-shaped sofa perfect for modern living rooms. Durable upholstery with a sturdy wooden frame.",
    images: ["https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=1200&q=80"],
    colors: ["Light Grey", "Brown"],
  },
  {
    id: 3,
    productName: "Velvet Lounge Sofa",
    productCode: "AF-003",
    category: "Sofa Sets",
    description: "Elegant velvet 3-seater with deep cushioning and tapered wooden legs.",
    images: ["https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=1200&q=80"],
    colors: ["Emerald Green", "Royal Blue", "Mustard"],
  },
  {
    id: 4,
    productName: "King Size Bed",
    productCode: "AF-101",
    category: "Beds",
    description:
      "Solid sheesham wood king-size bed with hydraulic storage. Includes a tall headboard with cushion finish.",
    images: ["https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1200&q=80"],
    colors: ["Walnut", "Teak", "Mahogany"],
  },
  {
    id: 5,
    productName: "Queen Storage Bed",
    productCode: "AF-102",
    category: "Beds",
    description:
      "Modern queen size bed with spacious under-bed storage. Premium MDF finish in walnut.",
    images: ["https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=1200&q=80"],
    colors: ["Walnut", "White"],
  },
  {
    id: 6,
    productName: "Wooden Single Bed",
    productCode: "AF-103",
    category: "Beds",
    description: "Compact single bed made from engineered wood, ideal for kids and guest rooms.",
    images: ["https://images.unsplash.com/photo-1540518614846-7eded433c457?w=1200&q=80"],
    colors: ["Natural Wood"],
  },
  {
    id: 7,
    productName: "6-Seater Dining Table",
    productCode: "AF-201",
    category: "Dining Tables",
    description:
      "Spacious 6-seater dining table with cushioned chairs. Solid wood top with premium finish.",
    images: ["https://images.unsplash.com/photo-1617806118233-18e1de247200?w=1200&q=80"],
    colors: ["Teak", "Walnut"],
  },
  {
    id: 8,
    productName: "4-Seater Dining Set",
    productCode: "AF-202",
    category: "Dining Tables",
    description: "Compact 4-seater dining set perfect for small families and apartments.",
    images: ["https://images.unsplash.com/photo-1615874959474-d609969a20ed?w=1200&q=80"],
    colors: ["Oak", "Black"],
  },
  {
    id: 9,
    productName: "3-Door Wardrobe",
    productCode: "AF-301",
    category: "Wardrobes",
    description: "Spacious 3-door wardrobe with mirror, hanging space and multiple shelves.",
    images: ["https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=1200&q=80"],
    colors: ["White", "Brown"],
  },
  {
    id: 10,
    productName: "Sliding Door Wardrobe",
    productCode: "AF-302",
    category: "Wardrobes",
    description: "Modern sliding door wardrobe with mirror and ample storage compartments.",
    images: ["https://images.unsplash.com/photo-1558997519-83ea9252edf8?w=1200&q=80"],
    colors: ["White", "Grey"],
  },
  {
    id: 11,
    productName: "Recliner Chair",
    productCode: "AF-401",
    category: "Chairs",
    description: "Single-seater recliner with manual adjustment and premium upholstery.",
    images: ["https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=1200&q=80"],
    colors: ["Brown", "Black", "Beige"],
  },
  {
    id: 12,
    productName: "Wooden Accent Chair",
    productCode: "AF-402",
    category: "Chairs",
    description: "Handcrafted wooden accent chair with cushioned seat.",
    images: ["https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=1200&q=80"],
    colors: ["Natural Wood"],
  },
  {
    id: 13,
    productName: "Modern TV Unit",
    productCode: "AF-501",
    category: "TV Units",
    description: "Wall-mounted TV unit with closed and open storage. Suits TVs up to 65 inches.",
    images: ["https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=1200&q=80"],
    colors: ["Walnut", "White", "Black"],
  },
  {
    id: 14,
    productName: "Floor TV Cabinet",
    productCode: "AF-502",
    category: "TV Units",
    description: "Sturdy floor-standing TV cabinet with drawers and shelves.",
    images: ["https://images.unsplash.com/photo-1615873968403-89e068629265?w=1200&q=80"],
    colors: ["Oak", "Brown"],
  },
  {
    id: 15,
    productName: "Executive Office Chair",
    productCode: "AF-601",
    category: "Office Furniture",
    description: "Ergonomic executive chair with lumbar support and adjustable height.",
    images: ["https://images.unsplash.com/photo-1505843490578-67d7ab1c30e7?w=1200&q=80"],
    colors: ["Black", "Grey"],
  },
  {
    id: 16,
    productName: "Study Table",
    productCode: "AF-602",
    category: "Office Furniture",
    description: "Spacious study/office desk with drawer storage.",
    images: ["https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80"],
    colors: ["Walnut", "White"],
  },
  {
    id: 17,
    productName: "Orthopedic Mattress",
    productCode: "AF-701",
    category: "Mattresses",
    description:
      "High-density orthopedic mattress for spine support. Available in all standard sizes.",
    images: ["https://images.unsplash.com/photo-1631049552240-59c37f38802b?w=1200&q=80"],
    colors: ["White"],
  },
  {
    id: 18,
    productName: "Memory Foam Mattress",
    productCode: "AF-702",
    category: "Mattresses",
    description: "Premium memory foam mattress with cooling gel layer.",
    images: ["https://images.unsplash.com/photo-1631049035182-249067d7618e?w=1200&q=80"],
    colors: ["White"],
  },
];

export const BRAND = {
  name: "Aakash Furniture",
  tagline: "Premium Furniture for Every Home",
  established: "2018",
  owner: "Rakesh Lodhi",
  address: "Shop No. 2 & 3, Near SBI Bank, Kolar Road, Bhopal, Madhya Pradesh",
  phones: ["9111092001", "9926174823"],
  whatsapp: "7869461895",
};
