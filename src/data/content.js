// Centralized content — swap image URLs for real restaurant photography before launch.
// Using high-res Unsplash placeholders sized appropriately per placement.

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Menu', href: '/menu' },
  { label: 'Reviews', href: '/reviews' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export const MOBILE_TABS = [
  { key: 'home', label: 'Home', href: '/#home' },
  { key: 'menu', label: 'Menu', href: '/#menu' },
  { key: 'book', label: 'Book', href: '/#reservation' },
  { key: 'order', label: 'Order', href: '/#order' },
  { key: 'more', label: 'More', href: '/#contact' },
];

export const STATS = [
  {
    value: 15,
    suffix: "+",
    label: "Years Experience",
  },
  {
    value: 40,
    suffix: "+",
    label: "Special Dishes",
  },
  {
    value: 5000,
    suffix: "+",
    label: "Happy Customers",
  },
  {
    value: 4.9,
    suffix: "★",
    label: "Google Rating",
    decimal: true,
  },
];

export const CATEGORIES = ['All', 'Pizza', 'Burger', 'Pasta', 'Dessert', 'Drinks'];

export const MENU_ITEMS = [
  {
    id: 1,
    name: 'Margherita Pizza',
    category: 'Pizza',
    price: 10.99,
    rating: 5,
    reviews: 98,
    tag: 'Bestseller',
    special: true,
    image: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 2,
    name: 'Creamy Alfredo Pasta',
    category: 'Pasta',
    price: 12.99,
    rating: 4,
        special: true,
    reviews: 120,
    image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 3,
    name: 'Classic Beef Burger',
    category: 'Burger',
    price: 9.99,
    rating: 4,
    reviews: 88,
        special: true,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 4,
    name: 'Chocolate Lava Cake',
    category: 'Dessert',
    price: 6.99,
    rating: 5,
    reviews: 75,
    image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 5,
    name: 'Truffle Mushroom Risotto',
    category: 'Pasta',
    price: 15.5,
    rating: 5,
    reviews: 64,
    special: true,
    image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 6,
    name: 'Smoked Old Fashioned',
    category: 'Drinks',
    price: 8.5,
    rating: 5,
    reviews: 41,
        special: true,
    image: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 7,
    name: 'Pepperoni Supreme',
    category: 'Pizza',
    price: 12.5,
    rating: 4,
    reviews: 110,
        special: true,
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 8,
    name: 'Tiramisu',
    category: 'Dessert',
    price: 7.5,
    rating: 5,
    reviews: 53,
    special: true,
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?q=80&w=800&auto=format&fit=crop',
  },
];

export const FEATURED_DISHES = [
  {
    id: 'f1',
    name: 'Herb-Crusted Filet Mignon',
    description:
      'Prime cut beef seared to perfection, finished with rosemary butter, roasted heirloom tomatoes, and a red wine reduction.',
    price: 34.0,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop',
  },
  {
    id: 'f2',
    name: 'Pan-Seared Atlantic Salmon',
    description:
      'Wild-caught salmon with a citrus glaze, served over saffron risotto with charred asparagus and micro greens.',
    price: 28.0,
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=1200&auto=format&fit=crop',
  },
  {
    id: 'f3',
    name: "Chef's Signature Ravioli",
    description:
      'Hand-folded pasta filled with ricotta and black truffle, tossed in sage brown butter and shaved parmesan.',
    price: 22.5,
    image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?q=80&w=1200&auto=format&fit=crop',
  },
];

export const GALLERY_IMAGES = [
  { id: 'g1', category: 'Dining', height: 420, image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800&auto=format&fit=crop' },
  { id: 'g2', category: 'Food', height: 300, image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=800&auto=format&fit=crop' },
  { id: 'g3', category: 'Chef', height: 500, image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=800&auto=format&fit=crop' },
  { id: 'g4', category: 'Kitchen', height: 340, image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=800&auto=format&fit=crop' },
  { id: 'g5', category: 'Dessert', height: 380, image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?q=80&w=800&auto=format&fit=crop' },
  { id: 'g6', category: 'Dining', height: 460, image: 'https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?q=80&w=800&auto=format&fit=crop' },
  { id: 'g7', category: 'Food', height: 320, image: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop' },
  { id: 'g8', category: 'Kitchen', height: 420, image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=800&auto=format&fit=crop' },
];

export const TESTIMONIALS = [
  {
    id: 't1',
    name: 'Anita Joseph',
    rating: 5,
    review: 'Amazing food and great ambience! The steak was cooked exactly as I asked. Will visit again for sure.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop',
  },
  {
    id: 't2',
    name: 'Rohit Sharma',
    rating: 5,
    review: "Best pasta I've ever had in town. The truffle risotto is worth every rupee. Highly recommend the chef's table.",
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop',
  },
  {
    id: 't3',
    name: 'Meera Nair',
    rating: 5,
    review: 'Perfect place for family dinners. The staff remembered our anniversary from last time — excellent service.',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop',
  },
  {
    id: 't4',
    name: 'Arjun Menon',
    rating: 5,
    review: 'Michelin-level plating without the Michelin-level wait. The lava cake alone deserves five stars.',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=200&auto=format&fit=crop',
  },
];

export const CHEF = {
  name: 'John Matthew',
  title: 'Executive Chef',
  image: 'https://images.unsplash.com/photo-1583394293214-28ded15ee548?q=80&w=1200&auto=format&fit=crop',
  awards: ['James Beard Nominee, 2022', 'Culinary Excellence Award, 2019', "Featured — Condé Nast Traveler"],
  bio: "With over 15 years in Michelin-starred kitchens across Paris and Mumbai, Chef John brings a philosophy of restraint: three or four ingredients, treated with total precision, say more than twelve treated carelessly.",
};

export const CONTACT = {
  address: '123 Food Street, Gourmet City, Delicious State 12345',
  phone: '+91 75107 95349',
  email: 'hello@savoria.com',
  hours: [
    { days: 'Monday – Friday', time: '10:00 AM – 11:00 PM' },
    { days: 'Saturday – Sunday', time: '9:00 AM – 12:00 AM' },
  ],
};
