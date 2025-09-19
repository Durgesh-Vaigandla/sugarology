export interface Product {
  slug: string;
  name: string;
  price: string;
  priceValue: number;
  category: string;
  image: string;
  description: string;
  minOrder?: number;
}

export const products: Product[] = [
  // Brownies
  {
    slug: "crinkle-top-brownies-3",
    name: "Crinkle Top Brownies (Box of 3 pcs)",
    price: "₹220",
    priceValue: 220,
    category: "Brownies",
    image: "/assets/Crinckle top brownie.jpg",
    description:
      "Rich, fudgy brownies with the signature crinkle top that gives the perfect crackle with every bite. Dense, chocolatey, and indulgent – a treat for true brownie lovers.",
  },
  {
    slug: "cake-brownies-9",
    name: "Cakey Brownies (Box of 9 pcs)",
    price: "₹450",
    priceValue: 450,
    category: "Brownies",
    image: "/assets/cake brownie.jpeg",
    description:
      "Soft and airy brownies with a cake-like texture. Perfect for those who love their brownies lighter but still rich in chocolate flavor. Comes in a box of 9 pieces.",
  },

  // Cookies – sweet
  {
    slug: "biscoff-cookies",
    name: "Biscoff Cookies",
    price: "₹75 each (min 6)",
    priceValue: 75,
    category: "Cookies",
    image: "/assets/Biscof Cookies.jpg",
    description:
      "Buttery, crisp cookies infused with the irresistible caramelized flavor of Biscoff. Sweet, spiced, and utterly addictive. Minimum 6 per order.",
    minOrder: 6,
  },
  {
    slug: "chocolate-chip-cookies",
    name: "Chocolate Chip Cookies",
    price: "₹75 each (min 6)",
    priceValue: 75,
    category: "Cookies",
    image: "/assets/Choclate chip cookies.jpg",
    description:
      "The timeless classic! Soft on the inside, golden on the edges, and loaded with melty chocolate chips. Perfect for dunking in milk or enjoying warm. Minimum 6 per order.",
    minOrder: 6,
  },
  {
    slug: "nutella-cookies",
    name: "Nutella Cookies",
    price: "₹75 each (min 6)",
    priceValue: 75,
    category: "Cookies",
    image: "/assets/Nutella  cookies.jpg",
    description:
      "Thick, chewy cookies stuffed with gooey Nutella in every bite. Crispy edges with a soft, molten center — the dream cookie for chocolate lovers. Minimum 6 per order.",
    minOrder: 6,
  },
  {
    slug: "red-velvet-cookies",
    name: "Red Velvet Cookies",
    price: "₹75 each (min 6)",
    priceValue: 75,
    category: "Cookies",
    image: "/assets/red-velvet-cookies-FI-2.jpg",
    description:
      "Soft, velvety, and oh-so-decadent! With a hint of cocoa and a striking red hue, these cookies are studded with white chocolate chips for the perfect blend of elegance and indulgence. Minimum 6 per order.",
    minOrder: 6,
  },

  // Cookies – savory
  {
    slug: "oats-ajwain-cookies",
    name: "Oats & Ajwain Cookies",
    price: "₹55 each (min 6)",
    priceValue: 55,
    category: "Salted Cookies",
    image: "/assets/Oats and ajwain  cookies.jpg",
    description:
      "A hearty blend of wholesome oats and aromatic ajwain seeds. Crispy, savory, and perfect as a tea-time snack. Minimum 6 per order.",
    minOrder: 6,
  },
  {
    slug: "jeera-cookies",
    name: "Jeera Cookies",
    price: "₹55 each (min 6)",
    priceValue: 55,
    category: "Salted Cookies",
    image: "/assets/Jeera Cookies.png",
    description:
      "Light, crunchy cookies flavored with roasted cumin seeds. The perfect balance of salty and savory, loved with chai. Minimum 6 per order.",
    minOrder: 6,
  },
  {
    slug: "coriander-cookies",
    name: "Coriander Cookies",
    price: "₹55 each (min 6)",
    priceValue: 55,
    category: "Salted Cookies",
    image: "/assets/Coriander Cookies.png",
    description:
      "Unique and flavorful cookies with the earthy, citrusy notes of coriander seeds. A savory twist on traditional cookies. Minimum 6 per order.",
    minOrder: 6,
  },

  // Classic Desserts
  {
    slug: "classic-cheesecake",
    name: "Classic Cheesecake",
    price: "₹560 (400–500 g)",
    priceValue: 560,
    category: "Classic Desserts",
    image: "/assets/Cheese cake.png",
    description:
      "Creamy, rich, and smooth baked cheesecake on a buttery biscuit base. A timeless dessert that's always a showstopper. (400–500 g, made on request).",
  },
  {
    slug: "opera-cake",
    name: "Opera Cake",
    price: "₹740 (400–500 g)",
    priceValue: 740,
    category: "Classic Desserts",
    image: "/assets/opera cake.png",
    description:
      "Elegant French dessert with delicate almond sponge, coffee syrup, and layers of ganache and buttercream. Luxurious and sophisticated. (400–500 g, made on request).",
  },
  {
    slug: "tiramisu",
    name: "Tiramisu",
    price: "₹680 (400–500 g)",
    priceValue: 680,
    category: "Classic Desserts",
    image: "/assets/Tiramisu.png",
    description:
      "Italy's most famous dessert! Layers of coffee-soaked sponge with mascarpone cream, dusted with cocoa for a dreamy finish. (400–500 g, made on request).",
  },
  {
    slug: "tres-leches",
    name: "Tres Leches",
    price: "₹425 (400–500 g)",
    priceValue: 425,
    category: "Classic Desserts",
    image: "/assets/Tresleches.png",
    description:
      "A Latin American classic — soft sponge soaked in three types of milk, topped with whipped cream. Moist, sweet, and refreshing. (400–500 g, made on request).",
  },
  {
    slug: "mud-cake",
    name: "Mud Cake",
    price: "₹420 (400–500 g)",
    priceValue: 420,
    category: "Classic Desserts",
    image: "/assets/Mudcake.png",
    description:
      "Dense, moist, and ultra-chocolatey cake with an intense cocoa punch. The ultimate indulgence for chocoholics. (400–500 g, made on request).",
  },

  // Tea Cakes
  {
    slug: "marbled-cake-300g",
    name: "Marbled Cake (300 g)",
    price: "₹229 (300 g)",
    priceValue: 229,
    category: "Tea Cakes",
    image: "/assets/Marbled cake.png",
    description:
      "A beautiful swirl of vanilla and chocolate cake, baked together for a stunning marbled effect. Moist, fluffy, and perfect with tea. (~300 g).",
  },
  {
    slug: "dense-chocolate-cake-300g",
    name: "Dense Chocolate Cake (300 g)",
    price: "₹260 (300 g)",
    priceValue: 260,
    category: "Tea Cakes",
    image: "/assets/Choclate Dense Cake.jpg",
    description:
      "Rich and moist chocolate cake with a dense, melt-in-your-mouth crumb. A delightful everyday indulgence. (~300 g).",
  },
  {
    slug: "banana-cake-300g",
    name: "Banana Cake (300 g)",
    price: "₹325 (300 g)",
    priceValue: 325,
    category: "Tea Cakes",
    image: "/assets/Banana Cake.png",
    description:
      "Moist, soft banana cake made with ripe bananas. Sweet, fragrant, and wholesome, baked fresh to order. (~300 g).",
  },

  // Bespoke Cakes
  {
    slug: "vanilla-blueberry-cake",
    name: "Vanilla Blueberry Cake",
    price: "Starting at ₹500",
    priceValue: 500,
    category: "Cakes",
    image: "/assets/Vanilla blueberry.jpg",
    description:
      "Light vanilla sponge layered with fresh blueberry compote and cream. Sweet, fruity, and elegant. Pricing varies by size and design.",
  },
  {
    slug: "vanilla-chocolate-cake",
    name: "Vanilla Chocolate Cake",
    price: "Starting at ₹500",
    priceValue: 500,
    category: "Cakes",
    image: "/assets/Vanilla chocolate cake.png",
    description:
      "A delightful combination of moist vanilla and rich chocolate cake, layered with creamy frosting. A classic favorite for all occasions. Pricing varies by size and design.",
  },
  {
    slug: "chilli-cheese-cookies",
    name: "Chilli Cheese Cookies",
    price: "Starting at ₹500",
    priceValue: 500,
    category: "Cookies",
    image: "/assets/Chilli-Chese-Cakes.jpg",
    description:
      "A bold fusion cake — creamy cheesecake with a spicy chilli twist. A one-of-a-kind adventurous treat. Pricing varies by size and design.",
  },
  {
    slug: "biscoff-cake",
    name: "Biscoff Cake",
    price: "Starting at ₹500",
    priceValue: 500,
    category: "Cakes",
    image: "/assets/Biscoff Cake.jpg",
    description:
      "Layers of moist cake paired with luscious Biscoff spread and cream. Sweet, spiced, and irresistible. Pricing varies by size and design.",
  },
];

export const CATEGORIES = [
  "All",
  "Brownies",
  "Cookies",
  "Salted Cookies",
  "Classic Desserts",
  "Tea Cakes",
  "Cakes",
];

// Featured products for homepage
export const getFeaturedProducts = () => {
  return products.slice(0, 6);
};
