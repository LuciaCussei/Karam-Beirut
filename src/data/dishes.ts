export interface FeaturedDish {
  id: string;
  image: string;
  alt: string;
  objectPosition: string;
}

export interface MenuDishItem {
  id: string;
  categoryId: string;
  name: string;
  price: string;
  description: string;
  image: string;
  /** Marks entries awaiting a verified photograph from source screenshots */
  isPhotoPending?: boolean;
  /** Marks entries awaiting verified restaurant menu text & prices */
  isEditableTemplate: boolean;
}

export interface MenuCategory {
  id: string;
  label: string;
  isRtl?: boolean;
}

export interface GalleryPhoto {
  id: string;
  image: string;
  alt: string;
  caption?: string;
  isConfiguredSlot?: boolean;
}

/**
 * Exact 8 featured dish photographs from Reference Image 1 in original sequence:
 * Row 1 (left to right): dish-1 .. dish-4
 * Row 2 (left to right): dish-5 .. dish-8
 */
export const FEATURED_DISHES: FeaturedDish[] = [
  {
    id: "featured-1",
    image: "/assets/dishes/dish-1.webp",
    alt: "Karam Beirut featured grilled platter dish",
    objectPosition: "50% 50%",
  },
  {
    id: "featured-2",
    image: "/assets/dishes/dish-2.webp",
    alt: "Karam Beirut featured rice and spiced mezze bowl",
    objectPosition: "50% 50%",
  },
  {
    id: "featured-3",
    image: "/assets/dishes/dish-3.webp",
    alt: "Karam Beirut featured crispy golden rolls",
    objectPosition: "50% 50%",
  },
  {
    id: "featured-4",
    image: "/assets/dishes/dish-4.webp",
    alt: "Karam Beirut featured char-grilled sausages",
    objectPosition: "50% 50%",
  },
  {
    id: "featured-5",
    image: "/assets/dishes/dish-5.webp",
    alt: "Karam Beirut featured roasted potato bites with lemon",
    objectPosition: "50% 50%",
  },
  {
    id: "featured-6",
    image: "/assets/dishes/dish-6.webp",
    alt: "Karam Beirut featured stuffed grape leaves with pomegranate",
    objectPosition: "50% 50%",
  },
  {
    id: "featured-7",
    image: "/assets/dishes/dish-7.webp",
    alt: "Karam Beirut featured labneh and walnut specialty plate",
    objectPosition: "50% 50%",
  },
  {
    id: "featured-8",
    image: "/assets/dishes/dish-8.webp",
    alt: "Karam Beirut featured assorted pastries and kibbeh platter",
    objectPosition: "50% 50%",
  },
];

/** Exact section categories extracted from the provided Google Maps menu screenshots */
export const MENU_CATEGORIES: MenuCategory[] = [
  { id: "all", label: "All" },
  { id: "pastries", label: "المعجنات", isRtl: true },
  { id: "from-the-grill", label: "من الشواية", isRtl: true },
  { id: "cold-beverages", label: "المشروبات الباردة", isRtl: true },
  { id: "value-meals", label: "الوجبات القيمة", isRtl: true },
  { id: "kids-menu", label: "قائمة الاطفال", isRtl: true },
  { id: "soups", label: "الشوربات", isRtl: true },
  { id: "rice", label: "أرز", isRtl: true },
  { id: "desserts", label: "حلويات", isRtl: true },
  { id: "cocktails-and-juices", label: "الكوكتيلات والعصائر", isRtl: true },
  { id: "salads", label: "السلطة", isRtl: true },
  { id: "warm-mezze", label: "المزة الدافئة", isRtl: true },
  { id: "seafood-delights", label: "ديلايت المأكولات البحرية", isRtl: true },
  { id: "cold-mezze", label: "المزة الباردة", isRtl: true },
  { id: "sandwiches", label: "ساندويتشات", isRtl: true },
  { id: "manakish-wrap", label: "مناقيش و راب", isRtl: true },
  { id: "fresh-juices", label: "العصائر الطازجة", isRtl: true },
  { id: "fatteh", label: "فتة", isRtl: true },
  { id: "special-dishes", label: "أطباق خاصة", isRtl: true },
];

/**
 * Verified menu items extracted verbatim from the 70 provided Google Maps screenshots.
 * Each available photograph was individually cropped and restored/upscaled
 * from the original screenshot without altering any food content.
 */
export const MENU_ITEMS: MenuDishItem[] = [
  // المعجنات
  {
    id: "spinach-fatayer",
    categoryId: "pastries",
    name: "Spinach Fatayer",
    description: "Pastry Triangles Filled With A Tangy Spinach - Onion Mix",
    price: "32,00 AED",
    image: "/assets/menu-real/spinach-fatayer.webp",
    isEditableTemplate: false,
  },
  {
    id: "cheese-rolls",
    categoryId: "pastries",
    name: "Cheese Rolls",
    description:
      "White Cheese With A Touch Of Parsley Wrapped In Thin Dough And Fried To Perfection",
    price: "34,00 AED",
    image: "/assets/menu-real/cheese-rolls.webp",
    isEditableTemplate: false,
  },
  {
    id: "sambousek",
    categoryId: "pastries",
    name: "Sambousek",
    description: "Savory Pies Stuffed With Minced Meat",
    price: "34,00 AED",
    image: "/assets/menu-real/sambousek.webp",
    isEditableTemplate: false,
  },
  {
    id: "fried-kibbeh",
    categoryId: "pastries",
    name: "Fried Kibbeh",
    description:
      "Crispy Meat And Bulgur Shell Stuffed With A Delicious Filling Of Minced Meat And Pine Nuts",
    price: "36,00 AED",
    image: "/assets/menu-real/fried-kibbeh.webp",
    isEditableTemplate: false,
  },
  {
    id: "mix-pastries",
    categoryId: "pastries",
    name: "Mix Pastries",
    description:
      "2 Spinach Fatayer, 2 Cheese Rolls, 2 Sambousek And 2 Fried Kibbeh",
    price: "58,00 AED",
    image: "/assets/menu-real/mix-pastries.webp",
    isEditableTemplate: false,
  },

  // من الشواية
  {
    id: "shish-tawook",
    categoryId: "from-the-grill",
    name: "Shish Tawook",
    description:
      "2 Skewers Of Grilled Chicken Breast Marinated Served With French Fries A Side And Garlic Sauce",
    price: "67,00 AED",
    image: "/assets/menu-real/shish-tawook.webp",
    isEditableTemplate: false,
  },
  {
    id: "half-kg-shish-tawook",
    categoryId: "from-the-grill",
    name: "1/2 Kg Shish Tawook",
    description:
      "3 Skewers Of Grilled Chicken Breast Marinated Served With French Fries Aside And Garlic Sauce",
    price: "85,00 AED",
    image: "/assets/menu-real/shish-tawook.webp",
    isEditableTemplate: false,
  },
  {
    id: "one-kg-shish-tawook",
    categoryId: "from-the-grill",
    name: "1 Kg Shish Tawook",
    description:
      "6 Skewers Of Grilled Chicken Breast Marinated Served With French Fries A Side And Garlic Sauce",
    price: "150,00 AED",
    image: "/assets/menu-real/shish-tawook.webp",
    isEditableTemplate: false,
  },
  {
    id: "grilled-meat-cubes",
    categoryId: "from-the-grill",
    name: "Grilled Meat Cubes",
    description: "2 Skewers Of Tender Meat Served With Biwaz Bread",
    price: "82,00 AED",
    image: "",
    isPhotoPending: true,
    isEditableTemplate: false,
  },
  {
    id: "half-kg-grilled-meat-cubes",
    categoryId: "from-the-grill",
    name: "1/2 Kg Grilled Meat Cubes",
    description: "4 Skewers Of Tender Meat Served With Biwaz Bread",
    price: "100,00 AED",
    image: "/assets/menu-real/grilled-meat-cubes.webp",
    isEditableTemplate: false,
  },
  {
    id: "one-kg-grilled-meat-cubes",
    categoryId: "from-the-grill",
    name: "1 Kg Grilled Meat Cubes",
    description: "8 Skewers Of Tender Meat Served With Biwaz Bread",
    price: "190,00 AED",
    image: "/assets/menu-real/grilled-meat-cubes.webp",
    isEditableTemplate: false,
  },
  {
    id: "karam-grilled-meat",
    categoryId: "from-the-grill",
    name: "Karam Grilled Meat",
    description:
      "2 Skewers Of Grilled Lamb Cubes Of Tender Meat Served With Biwaz Bread",
    price: "85,00 AED",
    image: "/assets/menu-real/grilled-meat-cubes.webp",
    isEditableTemplate: false,
  },
  {
    id: "half-kg-karam-grilled-meat",
    categoryId: "from-the-grill",
    name: "1/2 Kg Karam Grilled Meat",
    description:
      "4 Skewers Of Grilled Lamb Cubes Of Tender Meat Served With Biwaz Bread",
    price: "104,00 AED",
    image: "",
    isPhotoPending: true,
    isEditableTemplate: false,
  },
  {
    id: "one-kg-karam-grilled-meat",
    categoryId: "from-the-grill",
    name: "1 Kg Karam Grilled Meat",
    description:
      "8 Skewers Of Grilled Lamb Cubes Of Tender Meat Served With Biwaz Bread",
    price: "198,00 AED",
    image: "",
    isPhotoPending: true,
    isEditableTemplate: false,
  },
  {
    id: "chicken-kebab",
    categoryId: "from-the-grill",
    name: "Chicken Kebab",
    description:
      "4 Skewers Of Minced Chicken Breast With Special Herbs. Served With French Fries A Side And Garlic Sauce",
    price: "62,00 AED",
    image: "/assets/menu-real/chicken-kebab.webp",
    isEditableTemplate: false,
  },
  {
    id: "half-kg-chicken-kabab",
    categoryId: "from-the-grill",
    name: "1/2 Kg Chicken Kabab",
    description:
      "7 Skewers Of Minced Chicken Breast With Special Herbs. Served With French Fries A Side And Garlic Sauce",
    price: "85,00 AED",
    image: "/assets/menu-real/chicken-kebab.webp",
    isEditableTemplate: false,
  },
  {
    id: "one-kg-chicken-kabab",
    categoryId: "from-the-grill",
    name: "1 Kg Chicken Kabab",
    description:
      "14 Skewers Of Minced Chicken Breast With Special Herbs. Served With French Fries And Garlic Sauce",
    price: "142,00 AED",
    image: "/assets/menu-real/chicken-kebab.webp",
    isEditableTemplate: false,
  },
  {
    id: "meat-kebab",
    categoryId: "from-the-grill",
    name: "Meat Kebab",
    description: "4 Skewers Of Grilled Lamb Mince Served With Biwaz Bread",
    price: "75,00 AED",
    image: "/assets/menu-real/meat-kebab.webp",
    isEditableTemplate: false,
  },
  {
    id: "half-kg-meat-kabab",
    categoryId: "from-the-grill",
    name: "1/2 Kg Meat Kabab",
    description: "7 Skewers Of Grilled Lamb Mince Served With Biwaz Bread",
    price: "100,00 AED",
    image: "/assets/menu-real/meat-kebab.webp",
    isEditableTemplate: false,
  },
  {
    id: "one-kg-meat-kabab",
    categoryId: "from-the-grill",
    name: "1 Kg Meat Kabab",
    description: "14 Skewers Of Grilled Lamb Mince Served With Biwaz Bread",
    price: "175,00 AED",
    image: "/assets/menu-real/meat-kebab.webp",
    isEditableTemplate: false,
  },
  {
    id: "khashkhash-kebab",
    categoryId: "from-the-grill",
    name: "Khashkhash Kebab",
    description:
      "3 Skewers Of Delicately Spiced Lamb Minced With A Hint Of Garlic In A Spicy Tomato Sauce Served With Biwaz Bread",
    price: "79,00 AED",
    image: "/assets/menu-real/khashkhash-kebab.webp",
    isEditableTemplate: false,
  },
  {
    id: "half-kg-khashkhash-kebab",
    categoryId: "from-the-grill",
    name: "1/2 Kg Khashkhash Kebab",
    description:
      "7 Skewers Of Delicately Spiced Lamb Minced With A Hint Of Garlic In A Spicy Tomato Sauce Served Biwaz Bread",
    price: "95,00 AED",
    image: "/assets/menu-real/khashkhash-kebab.webp",
    isEditableTemplate: false,
  },
  {
    id: "one-kg-khashkhash-kebab",
    categoryId: "from-the-grill",
    name: "1Kg Khashkhash Kebab",
    description:
      "14 Skewers Of Delicately Spiced Lamb Minced With A Hint Of Garlic In A Spicy Tomato Sauce Served With Biwaz Bread",
    price: "160,00 AED",
    image: "/assets/menu-real/khashkhash-kebab.webp",
    isEditableTemplate: false,
  },
  {
    id: "eggplant-kebab",
    categoryId: "from-the-grill",
    name: "Eggplant Kebab",
    description:
      "2 Skewers Of A Delicious Combination Of Meat And Eggplant And Capsicum, Onion And Tomato",
    price: "75,00 AED",
    image: "/assets/menu-real/eggplant-kebab.webp",
    isEditableTemplate: false,
  },
  {
    id: "half-kg-eggplant-kabab",
    categoryId: "from-the-grill",
    name: "1/2 Kg Eggplant Kabab",
    description:
      "3 Skewers Of Delicious Combination Of Meat And Eggplant And Capsicum, Onion And Tomato",
    price: "85,00 AED",
    image: "/assets/menu-real/eggplant-kebab.webp",
    isEditableTemplate: false,
  },
  {
    id: "one-kg-eggplant-kabab",
    categoryId: "from-the-grill",
    name: "1 Kg Eggplant Kabab",
    description:
      "6 Skewers Of Delicious Combination Of Meat And Eggplant And Capsicum, Onion And Tomato",
    price: "160,00 AED",
    image: "/assets/menu-real/eggplant-kebab.webp",
    isEditableTemplate: false,
  },
  {
    id: "karam-kebab",
    categoryId: "from-the-grill",
    name: "Karam Kebab",
    description:
      "4 Skewers Exclusive To Karam's, Made With Pistachio Nuts And Cheese According To An Ancient Lebanese Recipe",
    price: "79,00 AED",
    image: "/assets/menu-real/karam-kebab.webp",
    isEditableTemplate: false,
  },
  {
    id: "half-kg-karam-kabab",
    categoryId: "from-the-grill",
    name: "1/2 Kg Karam Kabab",
    description:
      "7 Skewers Exclusive To Karam's, Made With Pistachio Nuts And Cheese According To An Ancient Lebanese Recipe",
    price: "105,00 AED",
    image: "/assets/menu-real/karam-kebab.webp",
    isEditableTemplate: false,
  },
  {
    id: "one-kg-karam-kabab",
    categoryId: "from-the-grill",
    name: "1 Kg Karam Kabab",
    description:
      "14 Skewers Exclusive To Karam's, Made With Pistachio Nuts And Cheese According To An Ancient Lebanese Recipe",
    price: "190,00 AED",
    image: "/assets/menu-real/karam-kebab.webp",
    isEditableTemplate: false,
  },
  {
    id: "grilled-chicken-half",
    categoryId: "from-the-grill",
    name: "Grilled Chicken Half",
    description:
      "Grilled Chicken Prepared In A Way To Seal All The Flavors Inside. Served With French Fries A Side And Garlic Sauce",
    price: "69,00 AED",
    image: "/assets/menu-real/grilled-chicken-half.webp",
    isEditableTemplate: false,
  },
  {
    id: "lamb-cutlets",
    categoryId: "from-the-grill",
    name: "Lamb Cutlets",
    description: "4 Grilled Delicate Lamb Cutlets With Biwaz Bread",
    price: "105,00 AED",
    image: "/assets/menu-real/lamb-cutlets.webp",
    isEditableTemplate: false,
  },
  {
    id: "arayes",
    categoryId: "from-the-grill",
    name: "Arayes",
    description:
      "Crispy Buttered Pita Stuffed And Baked With Minced Meat And Parsley",
    price: "62,00 AED",
    image: "/assets/menu-real/arayes.webp",
    isEditableTemplate: false,
  },
  {
    id: "mix-grill",
    categoryId: "from-the-grill",
    name: "Mix Grill",
    description:
      "1 Grilled Meat Skewer, 1 Shish Tawook Skewer, And 2 Meat Kebab Skewers Served With French Fries, Biwaz Bread And Garlic Sauce",
    price: "99,00 AED",
    image: "/assets/menu-real/mix-grill.webp",
    isEditableTemplate: false,
  },
  {
    id: "kibbeh-of-the-cedars",
    categoryId: "from-the-grill",
    name: "Kibbeh Of The Cedars",
    description:
      "The Famous Zgharta Style Kibbeh With Molasses Sauce On The Top And Pomegranate Seeds",
    price: "70,00 AED",
    image: "/assets/menu-real/kibbeh-of-the-cedars.webp",
    isEditableTemplate: false,
  },

  // المشروبات الباردة
  {
    id: "soft-drinks",
    categoryId: "cold-beverages",
    name: "Soft Drinks",
    description: "",
    price: "18,00 AED",
    image: "/assets/menu-real/soft-drinks.webp?v=4",
    isEditableTemplate: false,
  },
  {
    id: "small-mineral-water",
    categoryId: "cold-beverages",
    name: "Small Mineral Water",
    description: "",
    price: "12,00 AED",
    image: "",
    isPhotoPending: true,
    isEditableTemplate: false,
  },
  {
    id: "big-mineral-water",
    categoryId: "cold-beverages",
    name: "Big Mineral Water",
    description: "",
    price: "19,00 AED",
    image: "",
    isPhotoPending: true,
    isEditableTemplate: false,
  },
  {
    id: "sparkling-water",
    categoryId: "cold-beverages",
    name: "Sparkling Water",
    description: "",
    price: "29,00 AED",
    image: "/assets/menu-real/sparkling-water.webp?v=4",
    isEditableTemplate: false,
  },
  {
    id: "sparkling-water-half",
    categoryId: "cold-beverages",
    name: "Sparkling Water 1/2",
    description: "",
    price: "17,00 AED",
    image: "",
    isPhotoPending: true,
    isEditableTemplate: false,
  },
  {
    id: "energy-drink-red-bull",
    categoryId: "cold-beverages",
    name: "Energy Drink (Red Bull)",
    description: "",
    price: "42,00 AED",
    image: "",
    isPhotoPending: true,
    isEditableTemplate: false,
  },
  {
    id: "non-alcoholic-beer",
    categoryId: "cold-beverages",
    name: "Non-Alcoholic Beer",
    description: "",
    price: "31,00 AED",
    image: "/assets/menu-real/non-alcoholic-beer.webp?v=4",
    isEditableTemplate: false,
  },

  // الوجبات القيمة
  {
    id: "combo-tawook",
    categoryId: "value-meals",
    name: "Combo Tawook",
    description:
      "2 Shish Tawook Skewers, A Choice Of Tabbouleh Or Fattoush, Pickles, French Fries, Garlic Sauce, Soft Drink, And Homemade Dessert",
    price: "72,00 AED",
    image: "/assets/menu-real/combo-tawook.webp",
    isEditableTemplate: false,
  },
  {
    id: "combo-half-grilled-chicken",
    categoryId: "value-meals",
    name: "Combo Half-Grilled Chicken",
    description:
      "Half Grilled Chicken, A Choice Of Tabbouleh Or Fattoush, Pickles, French Fries, Garlic Sauce, Soft Drink, And Homemade Dessert",
    price: "77,00 AED",
    image: "",
    isPhotoPending: true,
    isEditableTemplate: false,
  },
  {
    id: "combo-chicken-kebab",
    categoryId: "value-meals",
    name: "Combo Chicken Kebab",
    description:
      "4 Skewers Of Chicken Kebab, A Choice Of Tabouleh Or Fattoush, Pickles, French Fries, Biwaz Bread, Soft Drink, And Homemade Dessert",
    price: "70,00 AED",
    image: "",
    isPhotoPending: true,
    isEditableTemplate: false,
  },
  {
    id: "combo-meat-kebab",
    categoryId: "value-meals",
    name: "Combo Meat Kebab",
    description:
      "4 Skewers Of Meat Kebab, A Choice Of Tabouleh Or Fattoush, Pickles, French Fries, Garlic Sauce, Soft Drink, And Homemade Dessert",
    price: "82,00 AED",
    image: "",
    isPhotoPending: true,
    isEditableTemplate: false,
  },
  {
    id: "combo-grilled-meat",
    categoryId: "value-meals",
    name: "Combo Grilled Meat",
    description:
      "2 Skewers Of Tender Meat, A Choice Of Tabbouleh Or Fattoush, Pickles, French Fries, Biwaz Bread, Soft Drink, And Homemade Dessert",
    price: "73,00 AED",
    image: "",
    isPhotoPending: true,
    isEditableTemplate: false,
  },
  {
    id: "combo-mix-grill",
    categoryId: "value-meals",
    name: "Combo Mix Grill",
    description:
      "1 Grilled Meat Skewer, 1 Shish Tawook Skewer, 1 Meat Kebab Skewers Served With French Fries, Biwaz Bread And Garlic Sauce, Soft Drink, And Homemade Dessert",
    price: "95,00 AED",
    image: "",
    isPhotoPending: true,
    isEditableTemplate: false,
  },

  // قائمة الاطفال
  {
    id: "kids-pasta",
    categoryId: "kids-menu",
    name: "Kids Pasta",
    description:
      "Spaghetti Pasta Served With A Side Of French Fries, A Cup Of Ketchup, And A Choice Of Your Favorite Fresh Juices",
    price: "40,00 AED",
    image: "/assets/menu-real/kids-pasta.webp",
    isEditableTemplate: false,
  },
  {
    id: "kids-nuggets",
    categoryId: "kids-menu",
    name: "Kids Nuggets",
    description:
      "Deep-fried Nuggets Served With A Side Of French Fries, A Cup Of Ketchup, And A Choice Of Your Favorite Fresh Juices",
    price: "40,00 AED",
    image: "/assets/menu-real/kids-nuggets.webp",
    isEditableTemplate: false,
  },
  {
    id: "kids-crispy-tawook",
    categoryId: "kids-menu",
    name: "Kids Crispy Tawook",
    description:
      "Fried Breaded Tawook Served With A Side Of French Fries, A Cup Of Ketchup, And A Choice Of Your Favorite Fresh Juices",
    price: "40,00 AED",
    image: "/assets/menu-real/kids-crispy-tawook.webp",
    isEditableTemplate: false,
  },
  {
    id: "kids-pizza",
    categoryId: "kids-menu",
    name: "Kids Pizza",
    description:
      "Plain Pizza Served With A Side Of French Fries, A Cup Of Ketchup, And A Choice Of Your Favorite Fresh Juices",
    price: "40,00 AED",
    image: "/assets/menu-real/kids-pizza.webp",
    isEditableTemplate: false,
  },

  // الشوربات
  {
    id: "lentil-soup",
    categoryId: "soups",
    name: "Lentil Soup",
    description: "",
    price: "29,00 AED",
    image: "/assets/menu-real/lentil-soup.webp",
    isEditableTemplate: false,
  },
  {
    id: "vegetable-soup",
    categoryId: "soups",
    name: "Vegetable Soup",
    description: "",
    price: "29,00 AED",
    image: "/assets/menu-real/vegetable-soup.webp",
    isEditableTemplate: false,
  },
  {
    id: "mushroom-soup",
    categoryId: "soups",
    name: "Mushroom Soup",
    description: "",
    price: "30,00 AED",
    image: "/assets/menu-real/mushroom-soup.webp",
    isEditableTemplate: false,
  },
  {
    id: "chicken-mushroom-soup",
    categoryId: "soups",
    name: "Chicken-Mushroom Soup",
    description: "",
    price: "32,00 AED",
    image: "/assets/menu-real/chicken-mushroom-soup.webp",
    isEditableTemplate: false,
  },

  // أرز
  {
    id: "white-rice",
    categoryId: "rice",
    name: "White Rice",
    description: "Boiled Basmati Rice With Butter And Salt",
    price: "25,00 AED",
    image: "",
    isPhotoPending: true,
    isEditableTemplate: false,
  },
  {
    id: "vermicelli-rice",
    categoryId: "rice",
    name: "Vermicelli Rice",
    description: "Boiled Basmati Mixed With Vermicelli",
    price: "26,00 AED",
    image: "/assets/menu-real/vermicelli-rice.webp",
    isEditableTemplate: false,
  },

  // حلويات
  {
    id: "ashta-with-honey",
    categoryId: "desserts",
    name: "Ashta With Honey",
    description:
      "Lebanese-style Clotted Cream Topped With Honey, Banana, Almonds And Pistachios",
    price: "40,00 AED",
    image: "/assets/menu-real/ashta-with-honey.webp?v=3",
    isEditableTemplate: false,
  },
  {
    id: "halawet-el-jibn",
    categoryId: "desserts",
    name: "Halawet El Jibn",
    description:
      "Lebanese Style Dessert Of Clotted Cream Wrapped In Sweet Cheese And Semolina Dough",
    price: "40,00 AED",
    image: "/assets/menu-real/halawet-el-jibn.webp?v=3",
    isEditableTemplate: false,
  },
  {
    id: "mouhalabieh",
    categoryId: "desserts",
    name: "Mouhalabieh",
    description:
      "Velvety Milk Pudding With A Hint Of Rosewater Decorated With Pistachios",
    price: "34,00 AED",
    image: "/assets/menu-real/mouhalabieh.webp?v=3",
    isEditableTemplate: false,
  },
  {
    id: "baklava",
    categoryId: "desserts",
    name: "Baklava",
    description:
      "Assorted Plate Of Baklava Made With Paper-thin Dough And Various Fine Nuts",
    price: "38,00 AED",
    image: "/assets/menu-real/baklava.webp",
    isEditableTemplate: false,
  },
  {
    id: "namoura",
    categoryId: "desserts",
    name: "Namoura",
    description: "Assorted Plate Of Namoura Made With Various Fine Nuts",
    price: "31,00 AED",
    image: "",
    isPhotoPending: true,
    isEditableTemplate: false,
  },
  {
    id: "kunafa",
    categoryId: "desserts",
    name: "Kunafa",
    description: "",
    price: "40,00 AED",
    image: "/assets/menu-real/kunafa.webp?v=3",
    isEditableTemplate: false,
  },
  {
    id: "osmaliyeh",
    categoryId: "desserts",
    name: "Osmaliyeh",
    description:
      "Crunchy Vermicelli Bite With Ashta And Topped With Pistachios",
    price: "40,00 AED",
    image: "",
    isPhotoPending: true,
    isEditableTemplate: false,
  },
  {
    id: "mafroukeh",
    categoryId: "desserts",
    name: "Mafroukeh",
    description: "Mafroukeh Dough Topped With Achta, Almonds And Honey",
    price: "38,00 AED",
    image: "/assets/menu-real/mafroukeh.webp?v=3",
    isEditableTemplate: false,
  },
  {
    id: "om-ali",
    categoryId: "desserts",
    name: "Om Ali",
    description: "Sweet Made Of Puff Pastry, Milk And Nuts",
    price: "42,00 AED",
    image: "/assets/menu-real/om-ali.webp?v=3",
    isEditableTemplate: false,
  },

  // الكوكتيلات والعصائر
  {
    id: "tropical-fruit",
    categoryId: "cocktails-and-juices",
    name: "Tropical Fruit",
    description: "Mango, Strawberry And Banana",
    price: "34,00 AED",
    image: "/assets/menu-real/tropical-fruit.webp?v=5",
    isEditableTemplate: false,
  },
  {
    id: "yellow-moon",
    categoryId: "cocktails-and-juices",
    name: "Yellow Moon",
    description: "Mango, Melon And Banana",
    price: "34,00 AED",
    image: "",
    isPhotoPending: true,
    isEditableTemplate: false,
  },
  {
    id: "summer-punch",
    categoryId: "cocktails-and-juices",
    name: "Summer Punch",
    description: "Peach, Mango And Apple",
    price: "34,00 AED",
    image: "",
    isPhotoPending: true,
    isEditableTemplate: false,
  },
  {
    id: "karam-freeze",
    categoryId: "cocktails-and-juices",
    name: "Karam Freeze",
    description: "Cranberry, Apple And Passion Fruit",
    price: "34,00 AED",
    image: "",
    isPhotoPending: true,
    isEditableTemplate: false,
  },
  {
    id: "raspberry-mojito",
    categoryId: "cocktails-and-juices",
    name: "Raspberry Mojito",
    description: "Raspberry, Lime And Mint",
    price: "34,00 AED",
    image: "/assets/menu-real/raspberry-mojito.webp?v=5",
    isEditableTemplate: false,
  },

  // السلطة
  {
    id: "tabbouleh",
    categoryId: "salads",
    name: "Tabbouleh",
    description:
      "Traditional Lebanese Salad Made Of Chopped Parsley With Fresh Tomatoes, Onions, Mint, Cracked Wheat, Olive Oil And Lemon Juice",
    price: "36,00 AED",
    image: "/assets/menu-real/tabbouleh.webp?v=5",
    isEditableTemplate: false,
  },
  {
    id: "fattoush",
    categoryId: "salads",
    name: "Fattoush",
    description:
      "A Refreshing Mix Of Greens, Radishes, Fresh Tomatoes, Cucumber, Lettuce, Sumac, Toasted Pita Croutons, And Pomegranate Molasses With Olive Oil And Lemon Juice",
    price: "36,00 AED",
    image: "/assets/menu-real/fattoush.webp?v=5",
    isEditableTemplate: false,
  },
  {
    id: "rocket-salad",
    categoryId: "salads",
    name: "Rocket Salad",
    description:
      "Rocket Leaves, Zaatar And Bakleh, Onions, Cherry Tomato, Sumac With Olive Oil And Lemon Juice",
    price: "32,00 AED",
    image: "/assets/menu-real/rocket-salad.webp?v=5",
    isEditableTemplate: false,
  },
  {
    id: "beetroot-salad",
    categoryId: "salads",
    name: "Beetroot Salad",
    description:
      "Fresh Beetroot Mixed With Rocket And Radish, Onions, Cherry Tomato, Fresh Mushroom, Pomegranate Seeds, Walnuts, Dry Apricot And Sumac Topped With Sesame Seeds, Pomegranate Molasses Sauce, Olive Oil And Lemon Juice",
    price: "34,00 AED",
    image: "/assets/menu-real/beetroot-salad.webp?v=5",
    isEditableTemplate: false,
  },
  {
    id: "chopped-green-salad",
    categoryId: "salads",
    name: "Chopped Green Salad",
    description:
      "Romaine Lettuce, Cucumber, Bakleh, Parsley, Zaatar, Mint Leaves, Rocket, And Spring Onions Served With Lemon Oil Dressing",
    price: "30,00 AED",
    image: "",
    isPhotoPending: true,
    isEditableTemplate: false,
  },

  // المزة الدافئة
  {
    id: "ras-asfour-bel-habaa",
    categoryId: "warm-mezze",
    name: "Ras Asfour Bel Habaa",
    description:
      "Tenderloin Cubes Sautéed With Pesto Sauce, Sliced Garlic, Cherry Tomato, Onions, Fresh Mushroom, Fresh Cream, And Pine Nuts",
    price: "60,00 AED",
    image: "/assets/menu-real/ras-asfour-bel-habaa.webp?v=5",
    isEditableTemplate: false,
  },
  {
    id: "grilled-halloumi-cheese",
    categoryId: "warm-mezze",
    name: "Grilled Halloumi Cheese",
    description: "Savory White Cheese Grilled To Perfection",
    price: "42,00 AED",
    image: "/assets/menu-real/grilled-halloumi-cheese.webp?v=5",
    isEditableTemplate: false,
  },
  {
    id: "birds-6-pieces",
    categoryId: "warm-mezze",
    name: "Birds (6 Pieces)",
    description: "Pan Fried Clean Birds, Served In Molasses Sauce",
    price: "105,00 AED",
    image: "/assets/menu-real/birds-6-pieces.webp?v=5",
    isEditableTemplate: false,
  },
  {
    id: "lambs-brain",
    categoryId: "warm-mezze",
    name: "Lamb's Brain",
    description: "Stewed And Marinated In Olive Oil, Coriander, And Lemon Juice",
    price: "36,00 AED",
    image: "/assets/menu-real/lambs-brain.webp?v=5",
    isEditableTemplate: false,
  },
  {
    id: "lambs-tongue",
    categoryId: "warm-mezze",
    name: "Lamb's Tongue",
    description:
      "Lamb’s Tongue Cooked And Marinated In Olive Oil, Coriander And Lemon Juice",
    price: "40,00 AED",
    image: "/assets/menu-real/lambs-tongue.webp?v=5",
    isEditableTemplate: false,
  },
  {
    id: "falafel-6-pieces",
    categoryId: "warm-mezze",
    name: "Falafel (6 Pieces)",
    description:
      "Deep-fried Balls Made From Chickpeas Fava Beans, And Sesame Seeds With Our Special Herbs And Spices Served With Pickles And Tahini Sauce",
    price: "36,00 AED",
    image: "/assets/menu-real/falafel-6-pieces.webp?v=5",
    isEditableTemplate: false,
  },

  // ديلايت المأكولات البحرية
  {
    id: "hamour-fish-fillet",
    categoryId: "seafood-delights",
    name: "Hamour Fish Fillet",
    description:
      "Grilled Fish Fillet Served With Sautéed Vegetables And Lemon Oil Sauce",
    price: "78,00 AED",
    image: "",
    isPhotoPending: true,
    isEditableTemplate: false,
  },
  {
    id: "grilled-shrimp",
    categoryId: "seafood-delights",
    name: "Grilled Shrimp",
    description: "Large Shrimp Grilled And Served With A Cocktail Sauce",
    price: "105,00 AED",
    image: "/assets/menu-real/grilled-shrimp.webp?v=5",
    isEditableTemplate: false,
  },
  {
    id: "seabass",
    categoryId: "seafood-delights",
    name: "Seabass",
    description:
      "Char-grilled Seabass Topped With Our Special Homemade Sauce And Pine Nuts And Served With Tahina And Lemon Oil Sauce",
    price: "110,00 AED",
    image: "/assets/menu-real/seabass.webp?v=5",
    isEditableTemplate: false,
  },
  {
    id: "grilled-salmon",
    categoryId: "seafood-delights",
    name: "Grilled Salmon",
    description:
      "Grilled Fresh Salmon Fillet Served With Sautéed Vegetables And Special Spinach Lemon Sauce",
    price: "135,00 AED",
    image: "/assets/menu-real/grilled-salmon.webp?v=5",
    isEditableTemplate: false,
  },

  // المزة الباردة
  {
    id: "various-pickles",
    categoryId: "cold-mezze",
    name: "Various Pickles",
    description: "A Selection Of Homemade Pickles",
    price: "29,00 AED",
    image: "/assets/menu-real/various-pickles.webp?v=5",
    isEditableTemplate: false,
  },
  {
    id: "makdous",
    categoryId: "cold-mezze",
    name: "Makdous",
    description: "Baby Pickled Eggplant Stuffed With A Piquant Walnut Mixture",
    price: "30,00 AED",
    image: "/assets/menu-real/makdous.webp?v=5",
    isEditableTemplate: false,
  },
  {
    id: "hummus-traditional",
    categoryId: "cold-mezze",
    name: "Hummus Traditional",
    description: "The Traditional Hummus Dip With Sesame Paste And Olive Oil",
    price: "34,00 AED",
    image: "/assets/menu-real/hummus-traditional.webp?v=5",
    isEditableTemplate: false,
  },
  {
    id: "hummus-beiruti",
    categoryId: "cold-mezze",
    name: "Hummus Beiruti",
    description:
      "The Traditional Hummus Dip With Turnip And Cucumber Pickles, Garlic, Parsley, Mint Leaves, Fava Beans, Almond And Olive Oil",
    price: "36,00 AED",
    image: "/assets/menu-real/hummus-beiruti.webp?v=5",
    isEditableTemplate: false,
  },
  {
    id: "hummus-bel-habaa",
    categoryId: "cold-mezze",
    name: "Hummus Bel Habaa",
    description:
      "The Traditional Hummus Mixed With Fresh Basil, Garlic, Pine Nuts, Pistachios And Olive Oil",
    price: "40,00 AED",
    image: "/assets/menu-real/hummus-bel-habaa.webp?v=5",
    isEditableTemplate: false,
  },
  {
    id: "hummus-beetroot",
    categoryId: "cold-mezze",
    name: "Hummus Beetroot",
    description:
      "The Traditional Hummus Mixed With Beetroot, Fresh Thyme, Pistachios, Garlic And Olive Oil",
    price: "36,00 AED",
    image: "/assets/menu-real/hummus-beetroot.webp?v=5",
    isEditableTemplate: false,
  },
  {
    id: "hummus-muhammara",
    categoryId: "cold-mezze",
    name: "Hummus Muhammara",
    description:
      "The Traditional Hummus Mixed With Muhammara, Fresh Thyme, Pistachios, Walnut And Olive Oil",
    price: "36,00 AED",
    image: "/assets/menu-real/hummus-muhammara.webp?v=5",
    isEditableTemplate: false,
  },
  {
    id: "hummus-makdous",
    categoryId: "cold-mezze",
    name: "Hummus Makdous",
    description:
      "The Traditional Hommos Mixed With Makdous, Fresh Thyme, Pistachios, And Walnuts",
    price: "36,00 AED",
    image: "/assets/menu-real/hummus-makdous.webp?v=5",
    isEditableTemplate: false,
  },
  {
    id: "mutabal",
    categoryId: "cold-mezze",
    name: "Mutabal",
    description:
      "Eggplant 'Baba Ghanouj' Dip With Sesame Paste, Radish, And Olive Oil Topped With Pomegranate Seeds",
    price: "34,00 AED",
    image: "/assets/menu-real/mutabal.webp?v=5",
    isEditableTemplate: false,
  },
  {
    id: "stuffed-vine-leaves",
    categoryId: "cold-mezze",
    name: "Stuffed Vine Leaves",
    description: "Fresh Grape Leaves Filled With A Tangy Rice Mixture",
    price: "36,00 AED",
    image: "/assets/menu-real/stuffed-vine-leaves.webp?v=5",
    isEditableTemplate: false,
  },
  {
    id: "hindbeh",
    categoryId: "cold-mezze",
    name: "Hindbeh",
    description:
      "Cooked Dandelion Greens, Topped With Caramelized Onion Served With Lemon Wedges",
    price: "32,00 AED",
    image: "/assets/menu-real/hindbeh.webp?v=5",
    isEditableTemplate: false,
  },
  {
    id: "shanklish",
    categoryId: "cold-mezze",
    name: "Shanklish",
    description:
      "Sharp Goat's Cheese Served With Onion, Tomato, Green And Red Pepper, Radish, Parsley, Mint Leaves, And Olive Oil",
    price: "36,00 AED",
    image: "/assets/menu-real/shanklish.webp?v=5",
    isEditableTemplate: false,
  },
  {
    id: "labneh",
    categoryId: "cold-mezze",
    name: "Labneh",
    description:
      "Tangy Strained Yoghurt Mixed With Mint Herbs Topped With Olive Oil",
    price: "32,00 AED",
    image: "/assets/menu-real/labneh.webp?v=5",
    isEditableTemplate: false,
  },
  {
    id: "labneh-with-garlic",
    categoryId: "cold-mezze",
    name: "Labneh With Garlic",
    description:
      "Tangy Strained Yoghurt With A Hint Of Garlic Topped With Olive Oil",
    price: "34,00 AED",
    image: "/assets/menu-real/labneh-with-garlic.webp?v=5",
    isEditableTemplate: false,
  },
  {
    id: "raheb-baba-ghanouj",
    categoryId: "cold-mezze",
    name: "Raheb Baba Ghanouj",
    description:
      "Roasted Eggplant Mixed With Radish, Tomato, Chopped Parsley, Pomegranate Seeds, Fresh Mint, Spring Onion, Green And Red Pepper With Olive Oil And Lemon Juice",
    price: "34,00 AED",
    image: "/assets/menu-real/raheb-baba-ghanouj.webp?v=5",
    isEditableTemplate: false,
  },
  {
    id: "green-beans",
    categoryId: "cold-mezze",
    name: "Green Beans",
    description: "Served In A Tasty Tomato-onion Sauce",
    price: "32,00 AED",
    image: "/assets/menu-real/green-beans.webp?v=5",
    isEditableTemplate: false,
  },
  {
    id: "eggplant-musaqaa",
    categoryId: "cold-mezze",
    name: "Eggplant Musaqa'a",
    description:
      "A Ratatouille Of Eggplant, Tomato, Whole Chickpeas And Olive Oil",
    price: "32,00 AED",
    image: "/assets/menu-real/eggplant-musaqaa.webp?v=5",
    isEditableTemplate: false,
  },
  {
    id: "muhammara",
    categoryId: "cold-mezze",
    name: "Muhammara",
    description:
      "A Dip Made With Bread Crumbs, Hot Peppers, Sweet Peppers, Walnuts, And Pistachio Crumbs Mixed With Molasses Sauce And Olive Oil",
    price: "36,00 AED",
    image: "/assets/menu-real/muhammara.webp?v=5",
    isEditableTemplate: false,
  },
  {
    id: "batrakh",
    categoryId: "cold-mezze",
    name: "Batrakh",
    description:
      "A Delicacy Of Salted, Cured, Thin Slices Of Dried Fish With Chopped Garlic, Olive Oil And Fresh Thyme",
    price: "95,00 AED",
    image: "/assets/menu-real/batrakh.webp?v=5",
    isEditableTemplate: false,
  },
  {
    id: "fish-tajin",
    categoryId: "cold-mezze",
    name: "Fish Tajin",
    description:
      "Grilled Fish Filet Mixed With Special Tahina Sauce Served With Pine Nuts, Walnuts, Almonds, Pistachios, And Grilled Arabic Bread",
    price: "62,00 AED",
    image: "/assets/menu-real/fish-tajin.webp?v=5",
    isEditableTemplate: false,
  },
  {
    id: "samke-harra",
    categoryId: "cold-mezze",
    name: "Samke Harra",
    description:
      "Grilled Fish Filet Mixed With Special Tahini And Chili Paste Sauce With Pine Nuts, Walnuts, Almonds, Pistachios And Grilled Arabic Bread",
    price: "65,00 AED",
    image: "/assets/menu-real/samke-harra.webp?v=5",
    isEditableTemplate: false,
  },

  // ساندويتشات
  {
    id: "tawook-sandwich",
    categoryId: "sandwiches",
    name: "Tawook Sandwich",
    description:
      "Grilled Chicken Tawook With Garlic, French Fries, Pickles And Lettuce",
    price: "30,00 AED",
    image: "",
    isPhotoPending: true,
    isEditableTemplate: false,
  },
  {
    id: "grilled-meat-sandwich",
    categoryId: "sandwiches",
    name: "Grilled Meat Sandwich",
    description:
      "Grilled Meat With Hummus, Parsley, Onion, And Grilled Tomato",
    price: "36,00 AED",
    image: "",
    isPhotoPending: true,
    isEditableTemplate: false,
  },
  {
    id: "meat-kebab-sandwich",
    categoryId: "sandwiches",
    name: "Meat Kebab Sandwich",
    description:
      "Grilled Meat Kebab With Hummus, Parsley, Onion And Grilled Tomato",
    price: "32,00 AED",
    image: "",
    isPhotoPending: true,
    isEditableTemplate: false,
  },
  {
    id: "chicken-kebab-sandwich",
    categoryId: "sandwiches",
    name: "Chicken Kebab Sandwich",
    description:
      "Grilled Chicken Kebab With Garlic, French Fries, Pickles And Lettuce",
    price: "30,00 AED",
    image: "",
    isPhotoPending: true,
    isEditableTemplate: false,
  },
  {
    id: "kebab-khashkhash-sandwich",
    categoryId: "sandwiches",
    name: "Kebab Khashkhash Sandwich",
    description:
      "Grilled Meat Khashkhash With Hummus, Chili Paste Parsley, Onion And Grilled Tomato",
    price: "32,00 AED",
    image: "",
    isPhotoPending: true,
    isEditableTemplate: false,
  },
  {
    id: "makanek-sandwich",
    categoryId: "sandwiches",
    name: "Makanek Sandwich",
    description: "Grilled Makanek With Hummus, Tomato, Pickles And Lettuce",
    price: "30,00 AED",
    image: "",
    isPhotoPending: true,
    isEditableTemplate: false,
  },
  {
    id: "sujuk-sandwich",
    categoryId: "sandwiches",
    name: "Sujuk Sandwich",
    description:
      "Grilled Sujuk With Hummus, Chili Paste, Tomato, Pickles And Lettuce",
    price: "30,00 AED",
    image: "",
    isPhotoPending: true,
    isEditableTemplate: false,
  },
  {
    id: "chicken-liver-sandwich",
    categoryId: "sandwiches",
    name: "Chicken Liver Sandwich",
    description:
      "Grilled Chicken Livers With Garlic, Pickles, Tomato And Lettuce",
    price: "30,00 AED",
    image: "",
    isPhotoPending: true,
    isEditableTemplate: false,
  },
  {
    id: "falafel-sandwich",
    categoryId: "sandwiches",
    name: "Falafel Sandwich",
    description:
      "Fried Falafel With Tartar Sauce, Tomato, Radish, Pickles, Lettuce, Parsley And Mint",
    price: "15,00 AED",
    image: "",
    isPhotoPending: true,
    isEditableTemplate: false,
  },
  {
    id: "fish-sandwich",
    categoryId: "sandwiches",
    name: "Fish Sandwich",
    description:
      "Grilled Hamour With Tartar Sauce, Lettuce, Pickles And French Fries",
    price: "30,00 AED",
    image: "",
    isPhotoPending: true,
    isEditableTemplate: false,
  },

  // مناقيش و راب
  {
    id: "thyme-manoucheh",
    categoryId: "manakish-wrap",
    name: "Thyme Manoucheh",
    description:
      "Savor The Earthy And Aromatic Flavors Of Our Thyme Manoucheh, A Flatbread Topped With Fragrant Thyme, Olive Oil And A Sprinkle Of Sesame Seeds",
    price: "15,00 AED",
    image: "/assets/menu-real/thyme-manoucheh.webp?v=5",
    isEditableTemplate: false,
  },
  {
    id: "cheese-akawi",
    categoryId: "manakish-wrap",
    name: "Cheese Akawi",
    description: "A Flatbread Topped With Melted Akawi Cheese",
    price: "20,00 AED",
    image: "/assets/menu-real/cheese-akawi.webp?v=5",
    isEditableTemplate: false,
  },
  {
    id: "shanklish-vegetable-manoucheh",
    categoryId: "manakish-wrap",
    name: "Shanklish With Vegetable Manoucheh",
    description: "",
    price: "35,00 AED",
    image: "/assets/menu-real/shanklish-vegetable-manoucheh.webp?v=5",
    isEditableTemplate: false,
  },
  {
    id: "labneh-vegetable-wrap",
    categoryId: "manakish-wrap",
    name: "Labneh With Vegetable Wrap",
    description:
      "Flatbread Topped With Creamy Labneh And A Variety Of Fresh Vegetables",
    price: "18,00 AED",
    image: "",
    isPhotoPending: true,
    isEditableTemplate: false,
  },
  {
    id: "turkey-cheese",
    categoryId: "manakish-wrap",
    name: "Turkey Cheese",
    description: "A Flatbread Topped With Turkey And Mozzarella Cheese",
    price: "35,00 AED",
    image: "/assets/menu-real/turkey-cheese.webp?v=5",
    isEditableTemplate: false,
  },
  {
    id: "pepperoni-cheese",
    categoryId: "manakish-wrap",
    name: "Pepperoni Cheese",
    description: "A Flatbread Topped With Beef Pepperoni And Mozzarella Cheese",
    price: "38,00 AED",
    image: "/assets/menu-real/pepperoni-cheese.webp?v=5",
    isEditableTemplate: false,
  },
  {
    id: "lahm-bi-ajin",
    categoryId: "manakish-wrap",
    name: "Lahm Bi Ajin",
    description: "Traditional Lebanese Flatbread Topped With Seasoned Minced Meat",
    price: "30,00 AED",
    image: "/assets/menu-real/lahm-bi-ajin.webp?v=5",
    isEditableTemplate: false,
  },
  {
    id: "chocolate-banana-wrap",
    categoryId: "manakish-wrap",
    name: "Chocolate And Banana Wrap",
    description: "A Flatbread Served With Chocolate Strawberry And Banana",
    price: "28,00 AED",
    image: "/assets/menu-real/chocolate-banana-wrap.webp?v=5",
    isEditableTemplate: false,
  },

  // العصائر الطازجة
  {
    id: "orange-juice",
    categoryId: "fresh-juices",
    name: "Orange",
    description: "",
    price: "33,00 AED",
    image: "/assets/menu-real/orange-juice.webp?v=5",
    isEditableTemplate: false,
  },
  {
    id: "apple-juice",
    categoryId: "fresh-juices",
    name: "Apple",
    description: "",
    price: "33,00 AED",
    image: "/assets/menu-real/apple-juice.webp?v=5",
    isEditableTemplate: false,
  },
  {
    id: "banana-juice",
    categoryId: "fresh-juices",
    name: "Banana",
    description: "",
    price: "30,00 AED",
    image: "/assets/menu-real/banana-juice.webp?v=5",
    isEditableTemplate: false,
  },
  {
    id: "watermelon-juice",
    categoryId: "fresh-juices",
    name: "Watermelon",
    description: "",
    price: "33,00 AED",
    image: "/assets/menu-real/watermelon-juice.webp?v=5",
    isEditableTemplate: false,
  },
  {
    id: "lemon-mint-juice",
    categoryId: "fresh-juices",
    name: "Lemon Mint",
    description: "",
    price: "32,00 AED",
    image: "/assets/menu-real/lemon-mint-juice.webp?v=5",
    isEditableTemplate: false,
  },
  {
    id: "pineapple-juice",
    categoryId: "fresh-juices",
    name: "Pineapple",
    description: "",
    price: "33,00 AED",
    image: "",
    isPhotoPending: true,
    isEditableTemplate: false,
  },
  {
    id: "strawberry-juice",
    categoryId: "fresh-juices",
    name: "Strawberry",
    description: "",
    price: "33,00 AED",
    image: "/assets/menu-real/strawberry-juice.webp?v=5",
    isEditableTemplate: false,
  },
  {
    id: "mango-juice",
    categoryId: "fresh-juices",
    name: "Mango",
    description: "",
    price: "33,00 AED",
    image: "/assets/menu-real/mango-juice.webp?v=5",
    isEditableTemplate: false,
  },
  {
    id: "carrot-juice",
    categoryId: "fresh-juices",
    name: "Carrot",
    description: "",
    price: "32,00 AED",
    image: "/assets/menu-real/carrot-juice.webp?v=5",
    isEditableTemplate: false,
  },
  {
    id: "pomegranate-juice",
    categoryId: "fresh-juices",
    name: "Pomegranate",
    description: "",
    price: "35,00 AED",
    image: "/assets/menu-real/pomegranate-juice.webp?v=5",
    isEditableTemplate: false,
  },

  // فتة
  {
    id: "hummus-fatteh",
    categoryId: "fatteh",
    name: "Hummus Fatteh",
    description:
      "Chickpeas-yoghurt Dish With Authentic Pita Bread Croutons Sautéed Pine Nuts And A Hint Of Garlic",
    price: "40,00 AED",
    image: "/assets/menu-real/hummus-fatteh.webp?v=5",
    isEditableTemplate: false,
  },
  {
    id: "eggplant-fatteh",
    categoryId: "fatteh",
    name: "Eggplant Fatteh",
    description:
      "Chickpeas, Eggplant With Pita Croutons In Yoghurt, And A Bit Of Garlic Topped With Pine Nuts",
    price: "42,00 AED",
    image: "/assets/menu-real/eggplant-fatteh.webp?v=5",
    isEditableTemplate: false,
  },
  {
    id: "shrimp-fatteh",
    categoryId: "fatteh",
    name: "Shrimp Fatteh",
    description:
      "Shrimps Sautéed With Fresh Coriander And Garlic, Fried Eggplant With Pita Croutons In Yoghurt And A Bit Of Garlic Topped With Pine Nuts",
    price: "54,00 AED",
    image: "/assets/menu-real/shrimp-fatteh.webp?v=5",
    isEditableTemplate: false,
  },
  {
    id: "beetroot-fatteh",
    categoryId: "fatteh",
    name: "Beetroot Fatteh",
    description:
      "Chickpeas, Boiled Beetroot, Meat Ras Asfour With Pita Croutons In Yoghurt And A Bit Of Garlic Topped With Pine Nuts",
    price: "58,00 AED",
    image: "/assets/menu-real/beetroot-fatteh.webp?v=5",
    isEditableTemplate: false,
  },
  {
    id: "chicken-fatteh",
    categoryId: "fatteh",
    name: "Chicken Fatteh",
    description:
      "Chickpeas, Grilled Breast Chicken With Pita Croutons In Yoghurt And A Bit Of Garlic And Coriander Topped With Pine Nuts",
    price: "50,00 AED",
    image: "/assets/menu-real/chicken-fatteh.webp?v=5",
    isEditableTemplate: false,
  },

  // أطباق خاصة
  {
    id: "kibbeh-bi-laban",
    categoryId: "special-dishes",
    name: "Kibbeh Bi Laban",
    description:
      "Fried Kibbeh Mixed Our Special Homemade Yoghurt Sauce With Coriander, Garlic And Olive Oil Served With Rice On The Side",
    price: "49,00 AED",
    image: "/assets/menu-real/kibbeh-bi-laban.webp?v=5",
    isEditableTemplate: false,
  },
  {
    id: "kebab-yoghurt",
    categoryId: "special-dishes",
    name: "Kebab Yoghurt",
    description:
      "Grilled Kebab Mixed Our Special Homemade Yoghurt Sauce, Garlic, Mint Herbs, And Olive Oil Served With Rice On The Side",
    price: "62,00 AED",
    image: "/assets/menu-real/kebab-yoghurt.webp?v=5",
    isEditableTemplate: false,
  },
  {
    id: "kafta-tomato",
    categoryId: "special-dishes",
    name: "Kafta Tomato",
    description:
      "Grilled Kafta, Potato, Tomato, Capsicum Mixed With Our Homemade Tomato Sauce Served With Rice On The Side And Topped With Pine Nuts",
    price: "58,00 AED",
    image: "/assets/menu-real/kafta-tomato.webp?v=5",
    isEditableTemplate: false,
  },
  {
    id: "kafta-tahini",
    categoryId: "special-dishes",
    name: "Kafta Tahini",
    description:
      "Grilled Kafta, Potato, Mixed With Our Homemade Tahini Sauce Served With Rice On The Side And Topped With Pine Nuts",
    price: "58,00 AED",
    image: "/assets/menu-real/kafta-tahini.webp?v=5",
    isEditableTemplate: false,
  },
  {
    id: "shish-barak",
    categoryId: "special-dishes",
    name: "Shish Barak",
    description:
      "Small Dumplings Dough Stuffed With Seasoned Ground Meat And Cooked In Yogurt And Dry Mint Served With Rice On The Side",
    price: "55,00 AED",
    image: "/assets/menu-real/shish-barak.webp?v=5",
    isEditableTemplate: false,
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "gallery-gen-1",
    image: "/assets/optimized/gallery/gallery-gen-1.webp",
    alt: "Karam Beirut culinary reference photo 1",
  },
  {
    id: "gallery-gen-2",
    image: "/assets/optimized/gallery/gallery-gen-2.webp",
    alt: "Karam Beirut culinary reference photo 2",
  },
  {
    id: "gallery-gen-3",
    image: "/assets/optimized/gallery/gallery-gen-3.webp",
    alt: "Karam Beirut culinary reference photo 3",
  },
  {
    id: "gallery-gen-4",
    image: "/assets/optimized/gallery/gallery-gen-4.webp",
    alt: "Karam Beirut culinary reference photo 4",
  },
  {
    id: "gallery-gen-5",
    image: "/assets/optimized/gallery/gallery-gen-5.webp",
    alt: "Karam Beirut culinary reference photo 5",
  },
  {
    id: "gallery-gen-6",
    image: "/assets/optimized/gallery/gallery-gen-6.webp",
    alt: "Karam Beirut culinary reference photo 6",
  },
  {
    id: "gallery-menu-1",
    image: "/assets/menu-real/shish-tawook.webp",
    alt: "Karam Beirut culinary reference photo 7",
  },
  {
    id: "gallery-menu-2",
    image: "/assets/menu-real/lamb-cutlets.webp",
    alt: "Karam Beirut culinary reference photo 8",
  },
  {
    id: "gallery-menu-3",
    image: "/assets/menu-real/khashkhash-kebab.webp",
    alt: "Karam Beirut culinary reference photo 9",
  },
  {
    id: "gallery-menu-4",
    image: "/assets/menu-real/eggplant-kebab.webp",
    alt: "Karam Beirut culinary reference photo 10",
  },
  {
    id: "gallery-menu-5",
    image: "/assets/menu-real/arayes.webp",
    alt: "Karam Beirut culinary reference photo 11",
  },
  {
    id: "gallery-menu-6",
    image: "/assets/menu-real/grilled-salmon.webp?v=5",
    alt: "Karam Beirut culinary reference photo 12",
  },
  {
    id: "gallery-menu-7",
    image: "/assets/menu-real/fish-tajin.webp?v=5",
    alt: "Karam Beirut culinary reference photo 13",
  },
  {
    id: "gallery-menu-8",
    image: "/assets/menu-real/stuffed-vine-leaves.webp?v=5",
    alt: "Karam Beirut culinary reference photo 14",
  },
  {
    id: "gallery-menu-9",
    image: "/assets/menu-real/grilled-halloumi-cheese.webp?v=5",
    alt: "Karam Beirut culinary reference photo 15",
  },
  {
    id: "gallery-menu-10",
    image: "/assets/menu-real/falafel-6-pieces.webp?v=5",
    alt: "Karam Beirut culinary reference photo 16",
  },
  {
    id: "gallery-menu-11",
    image: "/assets/menu-real/hummus-bel-habaa.webp?v=5",
    alt: "Karam Beirut culinary reference photo 17",
  },
  {
    id: "gallery-menu-12",
    image: "/assets/menu-real/shanklish.webp?v=5",
    alt: "Karam Beirut culinary reference photo 18",
  },
  {
    id: "gallery-menu-13",
    image: "/assets/menu-real/chicken-fatteh.webp?v=5",
    alt: "Karam Beirut culinary reference photo 19",
  },
  {
    id: "gallery-menu-14",
    image: "/assets/menu-real/eggplant-fatteh.webp?v=5",
    alt: "Karam Beirut culinary reference photo 20",
  },
  {
    id: "gallery-menu-15",
    image: "/assets/menu-real/kibbeh-bi-laban.webp?v=5",
    alt: "Karam Beirut culinary reference photo 21",
  },
  {
    id: "gallery-menu-16",
    image: "/assets/menu-real/shish-barak.webp?v=5",
    alt: "Karam Beirut culinary reference photo 22",
  },
  {
    id: "gallery-menu-17",
    image: "/assets/menu-real/baklava.webp",
    alt: "Karam Beirut culinary reference photo 23",
  },
  {
    id: "gallery-menu-18",
    image: "/assets/menu-real/mafroukeh.webp?v=3",
    alt: "Karam Beirut culinary reference photo 24",
  },
];
