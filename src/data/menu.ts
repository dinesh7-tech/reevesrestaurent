export interface MenuItem {
  name: string;
  price: number;
  isVeg?: boolean;
}

export interface MenuCategory {
  id: string;
  name: string;
  tagline: string;
  items: MenuItem[];
}

export const SWIGGY_ORDER_URL = "https://www.swiggy.com/city/kakinada/reeves-royale-restaurant-bhanugudi-main-road-rest691297?utm_source=GooglePlaceOrder&utm_campaign=GoogleMap&is_retargeting=true&media_source=GooglePlaceOrder";

export const GOOGLE_MAPS_URL = "https://www.google.com/maps/place/Reeves+Royale+Restaurant/@16.9577092,82.2362229,834m/data=!3m1!1e3!4m15!1m8!3m7!1s0x3a3829ed958fc9a1:0x2673f9436a83e75c!2sReeves+Royale+Restaurant!8m2!3d16.9577092!4d82.2362229!10e9!16s%2Fg%2F11k4jf1myw!3m5!1s0x3a3829ed958fc9a1:0x2673f9436a83e75c!8m2!3d16.9577092!4d82.2362229!16s%2Fg%2F11k4jf1myw?entry=ttu&g_ep=EgoyMDI2MDYxMC4wIKXMDSoASAFQAw%3D%3D";

export const MENU_DATA: MenuCategory[] = [
  {
    id: "biryanis",
    name: "Biryani Royale",
    tagline: "Basmati rice creations, slow-cooked in handis.",
    items: [
      { name: "Chicken Dum Biryani", price: 449 },
      { name: "Chicken Durn Jumbo Biryani", price: 499 },
      { name: "Special Chicken Biryani", price: 475 },
      { name: "Chicken 65 Biryani", price: 449 },
      { name: "Mughalai Chicken Biryani (Boneless)", price: 449 },
      { name: "Kadai Chicken Biryani", price: 439 },
      { name: "Boneless Chicken Fry Biryani", price: 449 },
      { name: "Rayalaseema Chicken Biryani", price: 449 },
      { name: "Cashew Chicken Biryani", price: 449 },
      { name: "Butter Chicken Biryani", price: 479 },
      { name: "Chicken Fry Family Biryani", price: 699 },
      { name: "Bismil Chicken Biryani", price: 449 },
      { name: "Chicken Fry Biryani", price: 449 },
      { name: "Konaseema Chicken Biryani", price: 449 },
      { name: "Chicken Shahi Biryani", price: 650 },
      { name: "Prawn Fry Biryani", price: 469 },
      { name: "Konaseema Prawn Biryani", price: 479 },
      { name: "Special Prawn Biryani", price: 469 },
      { name: "Fish Biryani", price: 360 },
    ],
  },
  {
    id: "starters",
    name: "Royale Starters",
    tagline: "Tandoori, Indian Special, and Coastal appetizers.",
    items: [
      { name: "Red Light Chicken", price: 369 },
      { name: "Chicken Manchurian", price: 359 },
      { name: "Chicken 555", price: 359 },
      { name: "Chicken Chilli", price: 359 },
      { name: "Chicken 65", price: 359 },
      { name: "Lemon Chicken", price: 369 },
      { name: "Chicken Majestic", price: 389 },
      { name: "Chicken Lolly Pop", price: 339 },
      { name: "Talk Of The Town Chicken", price: 399 },
      { name: "Garlic Schezwan Chicken", price: 369 },
      { name: "Malaysian Chicken", price: 379 },
      { name: "Loose Prawns", price: 389 },
      { name: "Butter Garlic Prawns", price: 399 },
      { name: "Garlic Schezwan Prawns", price: 379 },
      { name: "Malaysian Prawns", price: 379 },
      { name: "Red Light Prawns", price: 389 },
      { name: "Chilli Fish", price: 359 },
      { name: "Apollo Fish", price: 359 },
    ],
  },
  {
    id: "mains_combos",
    name: "Mains & Combos",
    tagline: "Recommended packs, curries, and fried rice.",
    items: [
      { name: "Chicken Fry Biryani (Pack of 2)", price: 798 },
      { name: "Mughalai Chicken Biryani (Boneless) (Pack of 2)", price: 798 },
      { name: "Bismil Chicken Biryani (Pack of 2)", price: 820 },
      { name: "Chicken Lolly Pop (Pack of 2)", price: 678 },
      { name: "Chicken Manchurian (Pack of 2)", price: 678 },
      { name: "Chicken Maharani", price: 355 },
      { name: "Chicken Mughalai", price: 329 },
      { name: "Butter Chicken", price: 385 },
      { name: "Kadai Chicken", price: 349 },
      { name: "Chicken Kheerna Masala", price: 388 },
      { name: "Creamy Butter Chicken", price: 388 },
      { name: "Tandoori Chicken", price: 579 },
      { name: "Chicken Soft Noodles", price: 299 },
      { name: "Chicken Schezwan Noodles", price: 329 },
      { name: "Chicken Fried Rice", price: 309 },
      { name: "Chicken Schezwan Fried Rice", price: 339 },
      { name: "Special Chicken Fried Rice", price: 359 },
      { name: "Chicken Manchow Soup", price: 149 },
      { name: "Chicken Hot & Sour Soup", price: 149 },
      { name: "Chicken Dragon Soup", price: 149 },
      { name: "Chicken Sweet Corn Soup", price: 149 },
      { name: "Chicken Noodles Soup", price: 149 },
    ],
  },
];
