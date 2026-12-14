const products = [
  // =============== SALWAR SUIT (5) ===============
  {
    name: "Elegant Pista Green Anarkali Suit",
    description: "Beautiful pista green Anarkali suit with elegant embroidery. Perfect for festive occasions and family functions.",
    price: 2499,
    category: "Salwar Suit",
    images: [{ url: "/images/Pistachio_Anarkali_in_Bloom.jpg", filename: "Pistachio_Anarkali_in_Bloom.jpg" }],
    sizes: ["S", "M", "L", "XL"],
    stock: true,
    isFeatured: true,
    isActive: true
  },
  {
    name: "Classic White Embroidered Suit",
    description: "Elegant white suit with beautiful embroidery and a graceful traditional look.",
    price: 1999,
    category: "Salwar Suit",
    images: [{ url: "/images/Classic_White_Embroidered_Anarkali.jpg", filename: "Classic_White_Embroidered_Anarkali.jpg" }],
    sizes: ["S", "M", "L", "XL"],
    stock: true,
    isFeatured: true,
    isActive: true
  },
  {
    name: "Maroon Festive Suit",
    description: "Traditional maroon suit with rich detailing for weddings and family functions.",
    price: 2799,
    category: "Salwar Suit",
    images: [{ url: "/images/Maroon_Festive_Suit.jpg", filename: "Maroon_Festive_Suit.jpg" }],
    sizes: ["M", "L", "XL"],
    stock: true,
    isFeatured: false,
    isActive: true
  },
  {
    name: "Lavender Straight Suit",
    description: "Stylish lavender straight suit with delicate detailing for casual and festive wear.",
    price: 1899,
    category: "Salwar Suit",
    images: [{ url: "/images/Lavender_Straight_Suit.jpg", filename: "Lavender_Straight_Suit.jpg" }],
    sizes: ["S", "M", "L"],
    stock: false,
    isFeatured: false,
    isActive: true
  },
  {
    name: "Black Pakistani Suit",
    description: "Elegant black Pakistani style suit with beautiful neckline and sleeve detailing.",
    price: 2999,
    category: "Salwar Suit",
    images: [{ url: "/images/Black_Pakistani_Suit.jpg", filename: "Black_Pakistani_Suit.jpg" }],
    sizes: ["M", "L", "XL"],
    stock: true,
    isFeatured: true,
    isActive: true
  },

  // =============== FARSHI (5) ===============
  {
    name: "Royal Blue Farshi Suit",
    description: "Royal blue farshi suit with traditional detailing and elegant styling.",
    price: 3499,
    category: "Farshi",
    images: [{ url: "/images/Royal_Blue_Farshi_Suit.jpg", filename: "Royal_Blue_Farshi_Suit.jpg" }],
    sizes: ["S", "M", "L", "XL"],
    stock: true,
    isFeatured: true,
    isActive: true
  },
  {
    name: "Black Embroidered Farshi",
    description: "Beautiful black farshi outfit with intricate embroidery for special occasions.",
    price: 3999,
    category: "Farshi",
    images: [{ url: "/images/Black_Embroidered_Farshi.jpg", filename: "Black_Embroidered_Farshi.jpg" }],
    sizes: ["M", "L", "XL"],
    stock: false,
    isFeatured: false,
    isActive: true
  },
  {
    name: "Pastel Pink Farshi Suit",
    description: "Soft pastel pink farshi suit for weddings and festive celebrations.",
    price: 3699,
    category: "Farshi",
    images: [{ url: "/images/Pastel_Pink_Farshi_Suit.jpg", filename: "Pastel_Pink_Farshi_Suit.jpg" }],
    sizes: ["S", "M", "L"],
    stock: false,
    isFeatured: false,
    isActive: true
  },
  {
    name: "Emerald Green Farshi",
    description: "Premium emerald green farshi suit with graceful traditional detailing.",
    price: 4299,
    category: "Farshi",
    images: [{ url: "/images/Emerald_Green_Farshi.jpg", filename: "Emerald_Green_Farshi.jpg" }],
    sizes: ["M", "L", "XL"],
    stock: true,
    isFeatured: true,
    isActive: true
  },
  {
    name: "Wine Colour Farshi",
    description: "Rich wine colour farshi suit designed for weddings and evening functions.",
    price: 3899,
    category: "Farshi",
    images: [{ url: "/images/Wine_Colour_Farshi.jpg", filename: "Wine_Colour_Farshi.jpg" }],
    sizes: ["S", "M", "L", "XL"],
    stock: false,
    isFeatured: false,
    isActive: true
  },

  // =============== LEHENGA (5) ===============
  {
    name: "Wine Bridal Lehenga",
    description: "Beautiful wine colour lehenga with traditional festive detailing.",
    price: 5999,
    category: "Lehenga",
    images: [{ url: "/images/Wine_Bridal_Lehenga.jpg", filename: "Wine_Bridal_Lehenga.jpg" }],
    sizes: ["S", "M", "L", "XL"],
    stock: true,
    isFeatured: true,
    isActive: true
  },
  {
    name: "Peach Party Wear Lehenga",
    description: "Elegant peach lehenga designed for parties and wedding functions.",
    price: 4599,
    category: "Lehenga",
    images: [{ url: "/images/Peach_Party_Wear_Lehenga.jpg", filename: "Peach_Party_Wear_Lehenga.jpg" }],
    sizes: ["S", "M", "L"],
    stock: true,
    isFeatured: false,
    isActive: true
  },
  {
    name: "Bottle Green Lehenga",
    description: "Rich bottle green lehenga with a graceful traditional look.",
    price: 5299,
    category: "Lehenga",
    images: [{ url: "/images/Bottle_Green_Lehenga.jpg", filename: "Bottle_Green_Lehenga.jpg" }],
    sizes: ["M", "L", "XL"],
    stock: true,
    isFeatured: false,
    isActive: true
  },
  {
    name: "Pink Floral Lehenga",
    description: "Beautiful pink floral lehenga for daytime celebrations and parties.",
    price: 4299,
    category: "Lehenga",
    images: [{ url: "/images/Pink_Floral_Lehenga.jpg", filename: "Pink_Floral_Lehenga.jpg" }],
    sizes: ["S", "M", "L", "XL"],
    stock: true,
    isFeatured: true,
    isActive: true
  },
  {
    name: "Black Sequin Lehenga",
    description: "Stylish black sequin lehenga with a glamorous party wear look.",
    price: 6499,
    category: "Lehenga",
    images: [{ url: "/images/Black_Sequin_Lehenga.jpg", filename: "Black_Sequin_Lehenga.jpg" }],
    sizes: ["S", "M", "L"],
    stock: false,
    isFeatured: false,
    isActive: true
  },

  // =============== GARARA (5) ===============
  {
    name: "Ivory Embroidered Garara",
    description: "Elegant ivory garara set with delicate embroidery for festive occasions.",
    price: 3299,
    category: "Garara",
    images: [{ url: "/images/Ivory_Embroidered_Garara.jpg", filename: "Ivory_Embroidered_Garara.jpg" }],
    sizes: ["S", "M", "L", "XL"],
    stock: true,
    isFeatured: true,
    isActive: true
  },
  {
    name: "Mustard Yellow Garara",
    description: "Beautiful mustard yellow garara set for traditional celebrations.",
    price: 2899,
    category: "Garara",
    images: [{ url: "/images/Mustard_Yellow_Garara.jpg", filename: "Mustard_Yellow_Garara.jpg" }],
    sizes: ["S", "M", "L"],
    stock: true,
    isFeatured: false,
    isActive: true
  },
  {
    name: "Lavender Party Wear Garara",
    description: "Stylish lavender garara set with a graceful festive appearance.",
    price: 3599,
    category: "Garara",
    images: [{ url: "/images/Lavender_Party_Wear_Garara.jpg", filename: "Lavender_Party_Wear_Garara.jpg" }],
    sizes: ["M", "L", "XL"],
    stock: true,
    isFeatured: false,
    isActive: true
  },
  {
    name: "Red Traditional Garara",
    description: "Traditional red garara set with elegant detailing for wedding functions.",
    price: 3799,
    category: "Garara",
    images: [{ url: "/images/Red_Traditional_Garara.jpg", filename: "Red_Traditional_Garara.jpg" }],
    sizes: ["S", "M", "L", "XL"],
    stock: true,
    isFeatured: true,
    isActive: true
  },
  {
    name: "Pastel Green Garara",
    description: "Soft pastel green garara outfit with a fresh and elegant festive look.",
    
    price: 3199,
    category: "Garara",
    images: [{ url: "/images/Pastel_Green_Garara.jpg", filename: "Pastel_Green_Garara.jpg" }],
    sizes: ["S", "M", "L"],
    stock: false,
    isFeatured: false,
    isActive: true
  }
];

module.exports = {data : products};