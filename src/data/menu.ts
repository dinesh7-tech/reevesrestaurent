export interface MenuItem {
  name: string;
  price: number;
}

export interface MenuSubSection {
  name: string;
  items: MenuItem[];
}

export interface MenuCategory {
  id: string;
  name: string;
  tagline: string;
  items?: MenuItem[];
  subsections?: MenuSubSection[];
}

export const ZOMATO_ORDER_URL = "https://www.zomato.com/kakinada/reeves-kakinada-locality/order";

export const GOOGLE_MAPS_URL = "https://maps.app.goo.gl/pjQhkKFwYWSBMzdv8";

export const MENU_DATA: MenuCategory[] = [
  {
    id: "chapter-1-biryani",
    name: "Chapter 1 — Biryani",
    tagline: "Slow-cooked premium basmati rice creations layered with delicate flavors.",
    items: [
      { name: "Paneer Konaseema Biryani", price: 309 },
      { name: "Mixed Veg Biryani", price: 319 },
      { name: "Chicken Fry Bit Biryani", price: 319 },
      { name: "Corn Cashew Biryani", price: 329 },
      { name: "Special Veg Biryani", price: 349 },
      { name: "Mushroom Cashew Biryani", price: 355 },
      { name: "Fish Biryani", price: 360 },
      { name: "Paneer Cashew Biryani", price: 379 },
      { name: "Konaseema Chicken Biryani", price: 449 },
      { name: "Mughlai Chicken Biryani", price: 460 },
      { name: "Tikka Biryani (5 Pieces)", price: 470 },
      { name: "Prawn Biryani", price: 470 },
      { name: "Kadai Murgh Biryani", price: 475 },
      { name: "Konaseema Prawn Biryani", price: 479 },
      { name: "Mixed Non Veg Biryani", price: 499 },
      { name: "Chettinad Tangdi Biryani (2 Pcs)", price: 549 },
      { name: "Tangdi Chicken Biryani (2 Pcs)", price: 549 },
      { name: "Chicken Fry Biryani Family Pack", price: 649 },
      { name: "Chicken Biryani Family Pack", price: 699 },
    ],
  },
  {
    id: "chapter-2-non-veg-fried-rice",
    name: "Chapter 2 — Non Veg Fried Rice",
    tagline: "Stir-fried premium rice tossed with proteins, fresh veggies, and light soy.",
    items: [
      { name: "Egg Fried Rice", price: 279 },
      { name: "Chicken Fried Rice", price: 309 },
      { name: "Prawns Fried Rice", price: 349 },
      { name: "Mixed Non Veg Fried Rice", price: 359 },
      { name: "Special Chicken Fried Rice", price: 359 },
      { name: "Chicken Schezwan Fried Rice", price: 369 },
      { name: "Special Prawns Fried Rice", price: 389 },
    ],
  },
  {
    id: "chapter-3-non-veg-noodles",
    name: "Chapter 3 — Non Veg Noodles",
    tagline: "Wok-tossed soft noodles with rich meats, prawns, and classic sauces.",
    items: [
      { name: "Chicken Soft Noodles", price: 299 },
      { name: "Prawn Noodles", price: 320 },
      { name: "Chicken Schezwan Noodles", price: 359 },
      { name: "Mixed Non Veg Noodles", price: 359 },
      { name: "Schezwan Mixed Non Veg Noodles", price: 389 },
    ],
  },
  {
    id: "chapter-4-veg-fried-rice",
    name: "Chapter 4 — Veg Fried Rice",
    tagline: "Delicately stir-fried basmati tossed with fresh garden vegetables and cashews.",
    items: [
      { name: "Chilli Garlic Fried Rice", price: 289 },
      { name: "Corn Fried Rice", price: 289 },
      { name: "Veg Fried Rice", price: 299 },
      { name: "Cashew Fried Rice", price: 320 },
      { name: "Special Veg Fried Rice", price: 329 },
      { name: "Schezwan Veg Fried Rice", price: 339 },
      { name: "Special Paneer Fried Rice", price: 349 },
    ],
  },
  {
    id: "chapter-5-veg-noodles",
    name: "Chapter 5 — Veg Noodles",
    tagline: "Perfectly seasoned noodles tossed in high wok-heat with crisp garden veggies.",
    items: [
      { name: "Chilli Garlic Noodles", price: 260 },
      { name: "Veg Noodles", price: 289 },
      { name: "Schezwan Veg Noodles", price: 309 },
    ],
  },
  {
    id: "chapter-6-starters",
    name: "Chapter 6 — Starters",
    tagline: "Tandoori kebab specials and crisp, wok-tossed appetizers to kick off your feast.",
    subsections: [
      {
        name: "Non Veg Tandoori",
        items: [
          { name: "Tangdi Kebab", price: 349 },
          { name: "Chicken Tikka (6 Pieces)", price: 379 },
          { name: "Tandoori Chicken", price: 424 },
        ],
      },
      {
        name: "Veg Starters",
        items: [
          { name: "Chilli Mushroom", price: 259 },
          { name: "Mushroom Manchurian", price: 259 },
          { name: "Chili Paneer", price: 279 },
          { name: "Mushroom Manchurian (Olive Oil)", price: 279 },
          { name: "Paneer 65", price: 279 },
          { name: "Paneer Manchurian", price: 279 },
          { name: "Veg Manchurian", price: 279 },
          { name: "Chili Paneer (Olive Oil)", price: 299 },
        ],
      },
      {
        name: "Non Veg Starters",
        items: [
          { name: "Chilli Chicken", price: 339 },
          { name: "Schezwan Chicken", price: 350 },
          { name: "Apollo Fish", price: 359 },
          { name: "Chicken Lollipop", price: 369 },
          { name: "Chicken Manchurian Dry", price: 369 },
          { name: "Malaysian Chicken", price: 369 },
          { name: "Red Light Chicken", price: 369 },
          { name: "Salt & Pepper Prawns", price: 379 },
          { name: "Chicken Winglets", price: 389 },
          { name: "Chilli Fish", price: 389 },
          { name: "Chilli Prawns", price: 389 },
          { name: "Pepper Chicken", price: 389 },
          { name: "Spicy Fried Chicken", price: 389 },
          { name: "Apollo Fish (Olive Oil)", price: 399 },
          { name: "Chilli Chicken (Olive Oil)", price: 429 },
        ],
      },
    ],
  },
  {
    id: "chapter-7-main-course",
    name: "Chapter 7 — Main Course",
    tagline: "Rich heritage curries and aromatic gravies cooked in authentic regional styles.",
    subsections: [
      {
        name: "Fries",
        items: [
          { name: "Chicken Fry (Half)", price: 279 },
        ],
      },
      {
        name: "Veg Main Course",
        items: [
          { name: "Veg Kolhapuri", price: 180 },
          { name: "Corn Cashew Curry", price: 240 },
          { name: "Paneer Corn Curry", price: 250 },
          { name: "Kadai Veg", price: 279 },
          { name: "Methi Chaman", price: 299 },
          { name: "Mushroom Matar Masala", price: 299 },
          { name: "Paneer Butter Masala", price: 299 },
          { name: "Paneer Cashew Curry", price: 339 },
          { name: "Tomato Cashew Curry", price: 339 },
        ],
      },
      {
        name: "Non Veg Main Course",
        items: [
          { name: "Egg Bhurji", price: 180 },
          { name: "Punjabi Egg Curry", price: 230 },
          { name: "Chettinadu Egg Curry", price: 235 },
          { name: "Crab Fry", price: 240 },
          { name: "Andhra Chicken Curry", price: 285 },
          { name: "Cashew Chicken Masala", price: 335 },
          { name: "Kadai Chicken", price: 349 },
          { name: "Prawns Curry", price: 349 },
          { name: "Chicken Maharani", price: 355 },
          { name: "Chicken Mughlai Curry", price: 355 },
          { name: "Butter Chicken", price: 385 },
        ],
      },
    ],
  },
  {
    id: "chapter-8-breads",
    name: "Chapter-8 — Breads",
    tagline: "Freshly baked tandoori Indian breads to accompany your main courses.",
    items: [
      { name: "Plain Roti", price: 70 },
      { name: "Plain Naan", price: 75 },
      { name: "Butter Roti", price: 99 },
      { name: "Butter Naan", price: 109 },
      { name: "Cheese Naan", price: 110 },
      { name: "Garlic Naan", price: 125 },
    ],
  },
  {
    id: "chapter-9-drinks-beverages",
    name: "Chapter 9 — Drinks (Beverages)",
    tagline: "Refreshing citrus sodas to pair perfectly with rich, spicy cuisines.",
    items: [
      { name: "Fresh Lime Soda Sweet", price: 99 },
      { name: "Fresh Lime Soda Salt", price: 99 },
    ],
  },
  {
    id: "chapter-10-soups",
    name: "Chapter 10 — Soups",
    tagline: "Warm, nourishing broths prepared fresh with vegetables or tender shredded chicken.",
    items: [
      { name: "Veg Dragon Soup", price: 129 },
      { name: "Veg Manchow Soup", price: 129 },
      { name: "Veg Sweet Corn Soup", price: 129 },
      { name: "Chicken Dragon Soup", price: 149 },
      { name: "Chicken Manchow Soup", price: 149 },
    ],
  },
];
