export const categories = [
  {
    id: 1,
    name: "Fashion",
    image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=800",
  },
  {
    id: 2,
    name: "Shoes",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
  },
  {
    id: 3,
    name: "Accessories",
    image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800",
  },
  {
    id: 4,
    name: "Electronics",
    image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800",
  },
];

export const products = [
  {
    id: 1,
    title: "Premium Running Shoes",
    category: "Shoes",
    price: 129.99,
    oldPrice: 159.99,
    rating: 4.8,
    reviews: 124,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900",
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=900",
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=900",
    ],
    description:
      "Lightweight premium running shoes designed for everyday comfort, training and active lifestyles.",
    sizes: ["7", "8", "9", "10", "11"],
    colors: ["Black", "White", "Red"],
    stock: 18,
    featured: true,
  },
  {
    id: 2,
    title: "Minimal Black Watch",
    category: "Accessories",
    price: 189.99,
    oldPrice: 229.99,
    rating: 4.9,
    reviews: 89,
    image:
      "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=900",
    images: [
      "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=900",
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900",
    ],
    description:
      "A clean minimalist watch with a premium stainless steel case and comfortable everyday strap.",
    sizes: [],
    colors: ["Black", "Silver"],
    stock: 12,
    featured: true,
  },
  {
    id: 3,
    title: "Classic Denim Jacket",
    category: "Fashion",
    price: 89.99,
    oldPrice: 119.99,
    rating: 4.7,
    reviews: 56,
    image:
      "https://images.unsplash.com/photo-1523205565295-f8e91625443b?w=900",
    images: [
      "https://images.unsplash.com/photo-1523205565295-f8e91625443b?w=900",
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=900",
    ],
    description:
      "A timeless denim jacket with a modern fit, durable construction and versatile styling.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Blue", "Black"],
    stock: 25,
    featured: true,
  },
  {
    id: 4,
    title: "Wireless Headphones",
    category: "Electronics",
    price: 149.99,
    oldPrice: 199.99,
    rating: 4.8,
    reviews: 201,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900",
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=900",
    ],
    description:
      "Immersive wireless headphones with rich audio, active noise cancellation and long battery life.",
    sizes: [],
    colors: ["Black", "White"],
    stock: 20,
    featured: true,
  },
  {
    id: 5,
    title: "Oversized Cotton T-Shirt",
    category: "Fashion",
    price: 39.99,
    oldPrice: 49.99,
    rating: 4.6,
    reviews: 72,
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=900",
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=900",
    ],
    description:
      "Soft heavyweight cotton t-shirt with an oversized modern silhouette.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["White", "Black", "Gray"],
    stock: 40,
    featured: false,
  },
  {
    id: 6,
    title: "Leather Backpack",
    category: "Accessories",
    price: 119.99,
    oldPrice: 149.99,
    rating: 4.8,
    reviews: 64,
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=900",
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=900",
    ],
    description:
      "Premium everyday backpack with a spacious interior and durable leather construction.",
    sizes: [],
    colors: ["Brown", "Black"],
    stock: 14,
    featured: true,
  },
  {
    id: 7,
    title: "Modern Sunglasses",
    category: "Accessories",
    price: 59.99,
    oldPrice: 79.99,
    rating: 4.5,
    reviews: 41,
    image:
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=900",
    images: [
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=900",
    ],
    description:
      "Modern sunglasses featuring UV protection and a lightweight frame.",
    sizes: [],
    colors: ["Black", "Brown"],
    stock: 30,
    featured: false,
  },
  {
    id: 8,
    title: "Smart Fitness Watch",
    category: "Electronics",
    price: 219.99,
    oldPrice: 259.99,
    rating: 4.7,
    reviews: 112,
    image:
      "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=900",
    images: [
      "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=900",
    ],
    description:
      "Track workouts, activity, notifications and daily goals with this smart fitness watch.",
    sizes: [],
    colors: ["Black", "Silver"],
    stock: 10,
    featured: true,
  },

  {
    id: 9,
    title: "Smart Phones",
    category: "Electronics",
    price: 200.99,
    oldPrice: 559.99,
    rating: 4.9,
    reviews: 112,
    image:
      "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600",
    images: [
      "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600",
    ],
    description:
      "",
    sizes: [],
    colors: ["Black", "Silver"],
    stock: 10,
    featured: true,
  },

  {
    id: 10,
    title: "Laptop",
    category: "Electronics",
    price: 619.99,
    oldPrice: 259.99,
    rating: 4.8,
    reviews: 112,
    image:
      "https://images.unsplash.com/photo-1629131726692-1accd0c53ce0?w=600",
    images: [
      "https://images.unsplash.com/photo-1629131726692-1accd0c53ce0?w=600",
    ],
   
    sizes: [],
    colors: ["Black", "Silver"],
    stock: 10,
    featured: true,
  },

  {
    id: 11,
    title: "Sneakers",
    category: "Shoes",
    price: 319.99,
    oldPrice: 459.99,
    rating: 4.7,
    reviews: 112,
    image:
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600",
    images: [
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600",
    ],
   
    description:
      "Lightweight premium sneakers designed for everyday comfort, training and active lifestyles.",
    sizes: ["7", "8", "9", "10", "11"],
    colors: ["white", "Grey"],
    stock: 12,
    featured: true,
  },

  {
    id: 12,
    title: "trousers",
    category: "Fashion",
    price: 150.99,
    oldPrice: 259.99,
    rating: 4.6,
    reviews: 118,
    image:
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600",
    images: [
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600",
    ],
    description:
      "Fashion , trendy jeans",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "Silver"],
    stock: 10,
    featured: true,
  },

   {
    id: 13,
    title: "boot",
    category: "Shoe",
    price: 100.99,
    oldPrice: 200.99,
    rating: 4.8,
    reviews: 119,
    image:
      "https://images.unsplash.com/photo-1605732440685-d0654d81aa30?w=600",
    images: [
      "https://images.unsplash.com/photo-1605732440685-d0654d81aa30?w=600",
    ],
    description:
      "Lightweight premium boots designed for everyday comfort and active lifestyles.",
   sizes: ["7", "8", "9", "10", "11"],
    colors: ["Black"],
    stock: 10,
    featured: true,
  },
];