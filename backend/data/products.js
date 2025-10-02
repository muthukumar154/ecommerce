
// http://ecom.com/api/products

// GET, POST, DELETE, UPDATE


const products = [
  {
    name: 'Modern Leather Sofa',
    image: '/images/sofa.jpeg',
    description:
      'Upgrade your living room with this sleek and comfortable modern leather sofa. Perfect for relaxation and entertainment.',
    brand: 'Furniture World',
    category: 'Furniture',
    price: 899.99,
    countInStock: 15,
    rating: 4.8,
    numReviews: 10,
  },
  {
    name: 'Wooden Dining Table Set',
    image: '/images/wooden-dining.jpeg',
    description:
      'Gather your family and friends around this elegant wooden dining table set. Crafted with high-quality materials for durability and style.',
    brand: 'Home Harmony',
    category: 'Furniture',
    price: 549.99,
    countInStock: 8,
    rating: 4.5,
    numReviews: 6,
  },
  {
    name: 'Vintage Bookshelf',
    image: '/images/vintage-bookshelf.jpeg',
    description:
      'Add a touch of nostalgia to your home with this vintage bookshelf. Ample storage space for books, decor, and more.',
    brand: 'Antique Designs',
    category: 'Furniture',
    price: 349.99,
    countInStock: 12,
    rating: 4.2,
    numReviews: 8,
  },
  {
    name: 'Contemporary Coffee Table',
    image: '/images/coffee-table.jpeg',
    description:
      'Enhance your living space with this stylish contemporary coffee table. Features a minimalist design with a functional storage shelf.',
    brand: 'Modern Living',
    category: 'Furniture',
    price: 199.99,
    countInStock: 0,
    rating: 4.6,
    numReviews: 15,
  },
  {
    name: 'Comfortable Recliner Chair',
    image: '/images/recliner-chair.jpeg',
    description:
      'Relax in ultimate comfort with this plush recliner chair. Perfect for lounging after a long day.',
    brand: 'Cozy Home',
    category: 'Furniture',
    price: 299.99,
    countInStock: 0,
    rating: 4.0,
    numReviews: 4,
  },
  {
    name: 'Rustic Bedroom Dresser',
    image: '/images/bedroom-dresser.jpeg',
    description:
      'Complete your bedroom decor with this charming rustic dresser. Ample storage space for clothing and accessories.',
    brand: 'Country Living',
    category: 'Furniture',
    price: 449.99,
    countInStock: 22,
    rating: 4.4,
    numReviews: 7,
  },
  {
    name: "Snitch Men's Beige Trousers",
    image: '/images/beige-trousers.webp',
    description:
      "Snitch Men's Beige Slim Fit Stretch Trousers Slim Fit Poly Blend",
    brand: 'Snitch',
    category: "clothes",
    price: 890.99,
    countInStock: 22,
    rating: 4,
    numReviews: 7,
  },
  {
    name: "Snitch Men's Black Trousers",
    image: '/images/shopping.webp',
    description:
      "Snitch Men's Black Slim Fit Trousers Slim Fit Poly Blend",
    brand: 'Snitch',
    category: "clothes",
    price: 950.99,
    countInStock: 22,
    rating: 4,
    numReviews: 10,
  },
  {
    name: "Snitch Men's Black Shirt",
    image: '/images/blackshirt.webp',
    description:
      "Men Relaxed Fit Fit Self Design Spread Collar Casual Shirt",
    brand: 'Snitch',
    category: "clothes",
    price: 950.99,
    countInStock: 22,
    rating: 4,
    numReviews: 10,
  },
  {
    name: "Snitch",
    image: '/images/maroonshirt.webp',
    description:
      "Men Slim Fit Solid Mandarin Collar Casual Shirt",
    brand: 'Snitch',
    category: "clothes",
    price: 750.99,
    countInStock: 22,
    rating: 4,
    numReviews: 10,
  },
  {
    name: "Snitch",
    image: '/images/blueshirt.webp',
    description:
      "Men Slim Fit Self Design Spread Collar Casual Shirt",
    brand: 'Snitch',
    category: "clothes",
    price: 750.99,
    countInStock: 22,
    rating: 4,
    numReviews: 10,
  },
  {
    name: "NeeraFarm Coconut oil",
    image: '/images/oil.webp',
    description:
      "NeeraFarm Wood Pressed|100%Pure Coconut Oil – Cooking, Hair & Skin Care|Cold pressed| Coconut Oil Glass Bottle  (100 ml)",
    brand: 'NeeraFarm',
    category: "grocery",
    price: 193,
    countInStock: 22,
    rating: 4,
    numReviews: 10,
  },
  {
    name: "FORTUNE Chana Dal",
    image: '/images/dhal.webp',
    description:
      "FORTUNE Chana Dal (Split)  (500 g)",
    brand: 'FORTUNE',
    category: "grocery",
    price: 93,
    countInStock: 22,
    rating: 4,
    numReviews: 10,
  },
  {
    name: "Iba Makeup Set",
    image: '/images/makeup.webp',
    description:
      "Iba MUST HAVE Makeup Set (Fair)  (6 Items in the set)",
    brand: 'iba',
    category: "beauty",
    price: 1993,
    countInStock: 22,
    rating: 4,
    numReviews: 10,
  },
  {
    name: "Orgatre Strobe Cream Pink",
    image: '/images/glow.webp',
    description:
      "Orgatre Strobe Cream Pink - Instant Glow Highlighter, Primer & Moisturizer Makeup Finish Highlighter  (Pink Shade)",
    brand: 'Orgatre',
    category: "beauty",
    price: 1993,
    countInStock: 22,
    rating: 4,
    numReviews: 10,
  },
  {
    name: "Apple iPhone 15",
    image: '/images/phone.webp',
    description:
      "Apple iPhone 15|128 GB ROM|15.49 cm (6.1 inch) Super Retina XDR Display|A16 Bionic Chip, 6 Core Processor Processor",
    brand: 'Orgatre',
    category: "electronic",
    price: 89345,
    countInStock: 22,
    rating: 4,
    numReviews: 10,
  },
];

export default products;