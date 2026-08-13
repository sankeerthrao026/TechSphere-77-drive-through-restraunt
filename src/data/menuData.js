/**
 * Menu Data for SizzleDrive Express — Drive-Through Restaurant
 */

export const CATEGORIES = [
  { id: 'all', name: 'All Items', icon: '🔥' },
  { id: 'burgers', name: 'Flame Burgers', icon: '🍔' },
  { id: 'combos', name: 'Value Combos', icon: '🍟' },
  { id: 'sides', name: 'Sides & Snacks', icon: '🧅' },
  { id: 'drinks', name: 'Drinks & Shakes', icon: '🥤' },
  { id: 'desserts', name: 'Sweet Treats', icon: '🍦' }
];

export const MODIFIERS = {
  sizes: [
    { id: 'regular', name: 'Regular', price: 0 },
    { id: 'large', name: 'Large Size (+ $1.50)', price: 1.50 },
    { id: 'beast', name: 'Beast Kiosk Size (+ $2.80)', price: 2.80 }
  ],
  spiceLevels: [
    { id: 'mild', name: 'Mild & Classic' },
    { id: 'medium', name: 'Medium Zest' },
    { id: 'hot', name: 'Fiery Hot 🔥' }
  ],
  toppings: [
    { id: 'cheese', name: 'Extra Melted Cheddar', price: 1.00 },
    { id: 'bacon', name: 'Smoked Crispy Bacon', price: 1.75 },
    { id: 'jalapenos', name: 'Pickled Jalapeños', price: 0.75 },
    { id: 'onions', name: 'Caramelized Onions', price: 0.85 },
    { id: 'sauce', name: 'Secret Sizzle Sauce', price: 0.50 }
  ]
};

export const MENU_ITEMS = [
  // === BURGERS ===
  {
    id: 'b1',
    name: 'Sizzle Smash Double Cheeseburger',
    category: 'burgers',
    price: 8.99,
    calories: 780,
    rating: 4.9,
    isPopular: true,
    description: 'Two seared smashed beef patties, double American cheddar, grilled onions, pickles, and signature Sizzle sauce on a toasted brioche bun.',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
    availableCustomizations: ['sizes', 'toppings', 'spiceLevels']
  },
  {
    id: 'b2',
    name: 'Bacon Beast Triple Stacker',
    category: 'burgers',
    price: 11.49,
    calories: 1050,
    rating: 4.8,
    isPopular: true,
    description: 'Three juicy beef patties layered with crispy hardwood smoked bacon, triple cheddar, smoky BBQ drizzle, and crispy onion straws.',
    image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=800&q=80',
    availableCustomizations: ['sizes', 'toppings', 'spiceLevels']
  },
  {
    id: 'b3',
    name: 'Spicy Crunchy Chicken Crunch',
    category: 'burgers',
    price: 7.99,
    calories: 690,
    rating: 4.7,
    isPopular: false,
    description: 'Crispy hand-breaded spicy chicken breast, spicy jalapeño slaw, dill pickles, and spicy chipotle mayo on a toasted sesame bun.',
    image: 'https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?auto=format&fit=crop&w=800&q=80',
    availableCustomizations: ['sizes', 'toppings', 'spiceLevels']
  },
  {
    id: 'b4',
    name: 'Mushroom Swiss Melt',
    category: 'burgers',
    price: 8.79,
    calories: 720,
    rating: 4.6,
    isPopular: false,
    description: 'Flame-grilled 100% Angus beef patty topped with garlic butter sauteed mushrooms, melted Swiss cheese, and garlic aioli.',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80',
    availableCustomizations: ['sizes', 'toppings']
  },

  // === COMBOS ===
  {
    id: 'c1',
    name: 'Ultimate Sizzle Smash Combo',
    category: 'combos',
    price: 12.99,
    calories: 1250,
    rating: 5.0,
    isPopular: true,
    description: 'Sizzle Smash Double Cheeseburger + Large Golden Seasoned Fries + 32oz Fountain Soda of your choice.',
    image: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&w=800&q=80',
    availableCustomizations: ['sizes', 'toppings', 'spiceLevels']
  },
  {
    id: 'c2',
    name: 'Spicy Chicken Box Meal',
    category: 'combos',
    price: 11.99,
    calories: 1180,
    rating: 4.8,
    isPopular: false,
    description: 'Spicy Crunchy Chicken Crunch Burger + 4pc Tender Nuggets + Seasoned Waffle Fries + Fountain Drink.',
    image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=800&q=80',
    availableCustomizations: ['sizes', 'toppings', 'spiceLevels']
  },
  {
    id: 'c3',
    name: 'Drive-Thru Family Feast',
    category: 'combos',
    price: 29.99,
    calories: 2800,
    rating: 4.9,
    isPopular: true,
    description: '2 Sizzle Smash Burgers, 2 Crispy Chicken Burgers, 2 Large Fries, 12 Tenders, and 4 Fountain Drinks.',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
    availableCustomizations: ['toppings']
  },

  // === SIDES ===
  {
    id: 's1',
    name: 'Crispy Cajun Seasoned Fries',
    category: 'sides',
    price: 3.49,
    calories: 410,
    rating: 4.8,
    isPopular: true,
    description: 'Skin-on golden potatoes tossed in spicy Cajun herbs and paprika spice blend.',
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80',
    availableCustomizations: ['sizes']
  },
  {
    id: 's2',
    name: 'Loaded Bacon Cheese Fries',
    category: 'sides',
    price: 5.29,
    calories: 680,
    rating: 4.9,
    isPopular: true,
    description: 'Hot golden fries smothered in warm cheddar cheese sauce, bacon crumbles, and chopped green onions.',
    image: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=800&q=80',
    availableCustomizations: ['toppings']
  },
  {
    id: 's3',
    name: 'Beer-Battered Onion Rings',
    category: 'sides',
    price: 4.19,
    calories: 450,
    rating: 4.6,
    isPopular: false,
    description: 'Thick cut sweet white onions dipped in craft beer batter, fried till super crunchy.',
    image: 'https://images.unsplash.com/photo-1639024471283-03518883512d?auto=format&fit=crop&w=800&q=80',
    availableCustomizations: ['sizes']
  },
  {
    id: 's4',
    name: 'Mozzarella Cheese Sticks (6pc)',
    category: 'sides',
    price: 4.89,
    calories: 520,
    rating: 4.7,
    isPopular: false,
    description: 'Golden fried mozzarella cheese sticks served with hot marinara dipping sauce.',
    image: 'https://images.unsplash.com/photo-1531749668029-2db88e4276c7?auto=format&fit=crop&w=800&q=80',
    availableCustomizations: []
  },

  // === DRINKS ===
  {
    id: 'd1',
    name: 'Classic Chocolate Fudge Shake',
    category: 'drinks',
    price: 4.49,
    calories: 590,
    rating: 4.9,
    isPopular: true,
    description: 'Hand-spun premium vanilla ice cream blended with dark chocolate fudge syrup, topped with whipped cream.',
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=80',
    availableCustomizations: ['sizes']
  },
  {
    id: 'd2',
    name: 'Real Strawberry Milkshake',
    category: 'drinks',
    price: 4.49,
    calories: 540,
    rating: 4.8,
    isPopular: false,
    description: 'Blended with real fresh strawberries, whole milk, and ice cream, finished with strawberry drizzle.',
    image: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=800&q=80',
    availableCustomizations: ['sizes']
  },
  {
    id: 'd3',
    name: 'Iced Vanilla Cold Brew Coffee',
    category: 'drinks',
    price: 3.89,
    calories: 190,
    rating: 4.6,
    isPopular: false,
    description: 'Slow-steeped cold brew coffee sweetened with Madagascar vanilla syrup and sweet cream.',
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=80',
    availableCustomizations: ['sizes']
  },
  {
    id: 'd4',
    name: 'Fountain Soda (Refillable)',
    category: 'drinks',
    price: 2.49,
    calories: 220,
    rating: 4.5,
    isPopular: false,
    description: 'Choice of Coca-Cola, Diet Coke, Sprite, Dr Pepper, Fanta Orange, or Lemonade.',
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=800&q=80',
    availableCustomizations: ['sizes']
  },

  // === DESSERTS ===
  {
    id: 'dt1',
    name: 'Hot Caramel Apple Pie Slice',
    category: 'desserts',
    price: 3.29,
    calories: 380,
    rating: 4.7,
    isPopular: false,
    description: 'Flaky pastry crust filled with cinnamon spiced apples and warm sea-salt caramel.',
    image: 'https://images.unsplash.com/photo-1568571780765-9276ac8b75a2?auto=format&fit=crop&w=800&q=80',
    availableCustomizations: []
  },
  {
    id: 'dt2',
    name: 'Warm Chocolate Chip Cookie (3pc)',
    category: 'desserts',
    price: 2.99,
    calories: 420,
    rating: 4.9,
    isPopular: true,
    description: 'Freshly baked soft-batch cookies packed with melted milk chocolate chips.',
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=800&q=80',
    availableCustomizations: []
  }
];

export const PICKUP_SLOTS = [
  { id: 'asap', label: 'ASAP (Drive-Thru Lane 1)', estimate: '5–8 mins', window: 'Window 1' },
  { id: 'slot15', label: 'In 15 Minutes', estimate: '15 mins', window: 'Window 2' },
  { id: 'slot30', label: 'In 30 Minutes', estimate: '30 mins', window: 'Express Bay A' }
];
