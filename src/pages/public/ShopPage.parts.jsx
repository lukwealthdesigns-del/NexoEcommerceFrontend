/* Data, helpers and small components used by ShopPage. */
import { API_URL } from '../../services/api';
import { Grid, Eye } from 'lucide-react';

export const PAGE_SIZE = 20;

export const API_BASE_URL = (
  API_URL
).replace(/\/+$/, '');

export const getImageUrl = (path) => {
  if (!path || typeof path !== 'string') return null;

  if (/^(https?:\/\/|data:|blob:)/i.test(path)) {
    return path;
  }

  if (path.startsWith('//')) {
    return `${window.location.protocol}${path}`;
  }

  return `${API_BASE_URL}/${path.replace(/^\/+/, '')}`;
};

export const extractProducts = (response) => {
  const payload = response?.data ?? response;

  if (Array.isArray(payload)) {
    return {
      products: payload,
      total: payload.length,
    };
  }

  const candidates = [
    payload?.products,
    payload?.items,
    payload?.results,
    payload?.data,
  ];

  const products = candidates.find(Array.isArray) || [];

  const rawTotal =
    payload?.total ??
    payload?.total_count ??
    payload?.count ??
    payload?.meta?.total ??
    payload?.pagination?.total ??
    null;

  const total =
    rawTotal !== null &&
    rawTotal !== undefined &&
    rawTotal !== '' &&
    Number.isFinite(Number(rawTotal))
      ? Number(rawTotal)
      : null;

  return { products, total };
};

export const getProductId = (product) =>
  product?.id ?? product?.product_id;

export const getProductPrice = (product) =>
  Number(product?.price ?? 0);

export const getDiscountedPrice = (product) =>
  Number(product?.effective_price ?? product?.discounted_price ?? 0);

export const hasActiveDiscount = (product) => {
  const regularPrice = Number(product?.regular_price ?? product?.price ?? 0);
  const salePrice = getDiscountedPrice(product);
  const discountPercent = Number(product?.discount_percent ?? 0);

  return (
    product?.is_promotion_active === true &&
    regularPrice > 0 &&
    salePrice > 0 &&
    salePrice < regularPrice &&
    discountPercent > 0 &&
    discountPercent <= 99
  );
};

export const getComparablePrice = (product, discountedMode = false) =>
  discountedMode && hasActiveDiscount(product)
    ? getDiscountedPrice(product)
    : getProductPrice(product);

export const getProductSearchText = (product) =>
  [
    product?.title,
    product?.description,
    product?.main_category,
    product?.category,
    product?.subcategory,
    product?.seller_name,
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();

export const CATEGORY_IMAGES = {
  'Electronics': 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=900&auto=format&fit=crop&q=85',
  'Phones & Accessories': 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=900&auto=format&fit=crop&q=85',
  'Phones & Tablets': 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=900&auto=format&fit=crop&q=85',
  'Computers & Office': 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=900&auto=format&fit=crop&q=85',
  'Computers & Accessories': 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=900&auto=format&fit=crop&q=85',
  'Fashion': 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900&auto=format&fit=crop&q=85',
  'Fashion & Clothing': 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900&auto=format&fit=crop&q=85',
  'Shoes & Footwear': 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900&auto=format&fit=crop&q=85',
  'Bags, Luggage & Accessories': 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=900&auto=format&fit=crop&q=85',
  'Home & Furniture': 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900&auto=format&fit=crop&q=85',
  'Home, Furniture & Decor': 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900&auto=format&fit=crop&q=85',
  'Home Appliances': 'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=900&auto=format&fit=crop&q=85',
  'Beauty & Personal Care': 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=900&auto=format&fit=crop&q=85',
  'Health & Wellness': 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=900&auto=format&fit=crop&q=85',
  'Sports & Outdoors': 'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=900&auto=format&fit=crop&q=85',
  'Automotive & Vehicles': 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=900&auto=format&fit=crop&q=85',
  'Automobiles & Vehicles': 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=900&auto=format&fit=crop&q=85',
  'Food & Groceries': 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=900&auto=format&fit=crop&q=85',
  'Baby & Kids': 'https://images.unsplash.com/photo-1519689680058-324335c77eba?w=900&auto=format&fit=crop&q=85',
  'Baby, Kids & Maternity': 'https://images.unsplash.com/photo-1519689680058-324335c77eba?w=900&auto=format&fit=crop&q=85',
  'Toys, Games & Gaming': 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=900&auto=format&fit=crop&q=85',
  'Books, Education & Stationery': 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=900&auto=format&fit=crop&q=85',
  'Property & Real Estate': 'https://images.unsplash.com/photo-1600598762594-4b3d1f8b6a8e?w=900&auto=format&fit=crop&q=85',
  'Services': 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=900&auto=format&fit=crop&q=85',
  'Garden, Tools & Industrial': 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=900&auto=format&fit=crop&q=85',
  'Garden, Outdoor & Pet Supplies': 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=900&auto=format&fit=crop&q=85',
  'Agriculture & Farming': 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=900&auto=format&fit=crop&q=85',
  'Industrial & Commercial Equipment': 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=900&auto=format&fit=crop&q=85',
  'Building, Construction & Plumbing': 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=900&auto=format&fit=crop&q=85',
  'Arts, Crafts & Musical Instruments': 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=900&auto=format&fit=crop&q=85',
  'Pets & Animals': 'https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=900&auto=format&fit=crop&q=85',
  'Travel, Tourism & Hospitality': 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=900&auto=format&fit=crop&q=85',
  'Office & Business Supplies': 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900&auto=format&fit=crop&q=85',
  'Security & Safety': 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=900&auto=format&fit=crop&q=85',
  'Renewable Energy & Solar': 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=900&auto=format&fit=crop&q=85',
  'Other': 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=900&auto=format&fit=crop&q=85',
  'Other Products': 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=900&auto=format&fit=crop&q=85',
};

export const getCategoryImage = (categoryName) =>
  CATEGORY_IMAGES[categoryName] || CATEGORY_IMAGES['Other'];

export const SHOP_CATEGORY_TAXONOMY = {
  'Electronics': {
    icon: '📱', description: 'Phones, gadgets and everyday technology', categories: {
      'Mobile Phones': ['Android Phones', 'iPhones', 'Basic Phones', 'Refurbished Phones', 'Phone Accessories'],
      'Tablets & E-readers': ['Android Tablets', 'iPads', 'E-readers', 'Tablet Accessories'],
      'Televisions': ['Smart TVs', 'LED TVs', 'OLED & QLED TVs', 'TV Accessories'],
      'Audio & Headphones': ['Headphones', 'Earbuds', 'Speakers', 'Home Theatre', 'Microphones'],
      'Cameras & Photography': ['Digital Cameras', 'Action Cameras', 'Lenses', 'Tripods', 'Camera Accessories'],
      'Gaming Electronics': ['Game Consoles', 'Controllers', 'VR Headsets', 'Gaming Accessories'],
      'Wearable Technology': ['Smart Watches', 'Fitness Trackers', 'Smart Glasses'],
      'Electronic Accessories': ['Chargers', 'Power Banks', 'Cables', 'Adapters', 'Memory Cards'],
      'Home Electronics': ['Projectors', 'Decoders', 'Streaming Devices', 'Remote Controls'],
    },
  },
  'Computers & Office': {
    icon: '💻', description: 'Computers, office equipment and accessories', categories: {
      'Laptops': ['Windows Laptops', 'MacBooks', 'Chromebooks', 'Laptop Accessories'],
      'Desktop Computers': ['Desktop PCs', 'All-in-One PCs', 'Mini PCs', 'Workstations'],
      'Computer Components': ['Processors', 'Motherboards', 'RAM', 'Graphics Cards', 'Storage Drives', 'PC Cases'],
      'Monitors & Displays': ['Computer Monitors', 'Gaming Monitors', 'Portable Monitors', 'Monitor Accessories'],
      'Printers & Scanners': ['Inkjet Printers', 'Laser Printers', 'Scanners', 'Printer Ink & Toner'],
      'Networking': ['Routers', 'Modems', 'Switches', 'Wi-Fi Extenders', 'Network Accessories'],
      'Storage & Backup': ['External Hard Drives', 'SSDs', 'USB Flash Drives', 'NAS & Backup'],
      'Office Equipment': ['Projectors', 'Shredders', 'Binding Machines', 'UPS & Surge Protectors'],
      'Software': ['Operating Systems', 'Office Software', 'Security Software', 'Business Software'],
    },
  },
  'Fashion': {
    icon: '👗', description: 'Clothing, shoes, bags and accessories', categories: {
      'Men’s Clothing': ['Shirts', 'T-Shirts & Polos', 'Trousers', 'Jeans', 'Suits & Blazers', 'Native Wear', 'Shorts', 'Jackets'],
      'Women’s Clothing': ['Dresses', 'Tops & Blouses', 'Skirts', 'Trousers', 'Jeans', 'Native Wear', 'Jumpsuits', 'Outerwear'],
      'Men’s Shoes': ['Sneakers', 'Formal Shoes', 'Sandals', 'Slippers', 'Boots'],
      'Women’s Shoes': ['Heels', 'Flats', 'Sneakers', 'Sandals', 'Boots', 'Slippers'],
      'Bags & Luggage': ['Handbags', 'Backpacks', 'Travel Bags', 'Wallets', 'Briefcases'],
      'Watches & Jewellery': ['Wrist Watches', 'Necklaces', 'Bracelets', 'Rings', 'Earrings'],
      'Fashion Accessories': ['Belts', 'Sunglasses', 'Hats & Caps', 'Scarves', 'Ties'],
      'Underwear & Sleepwear': ['Underwear', 'Lingerie', 'Nightwear', 'Socks'],
      'Traditional & Cultural Wear': ['Agbada', 'Kaftans', 'Ankara', 'Aso Oke', 'Traditional Accessories'],
    },
  },
  'Home & Furniture': {
    icon: '🛋️', description: 'Furniture, décor and household essentials', categories: {
      'Living Room Furniture': ['Sofas', 'TV Stands', 'Coffee Tables', 'Shelves', 'Accent Chairs'],
      'Bedroom Furniture': ['Beds', 'Wardrobes', 'Dressers', 'Bedside Tables', 'Mattresses'],
      'Dining Furniture': ['Dining Tables', 'Dining Chairs', 'Bar Stools', 'Dining Sets'],
      'Office Furniture': ['Office Chairs', 'Office Desks', 'Filing Cabinets', 'Meeting Tables'],
      'Home Décor': ['Wall Art', 'Mirrors', 'Rugs', 'Curtains', 'Lighting', 'Vases'],
      'Kitchen & Dining': ['Cookware', 'Dinnerware', 'Cutlery', 'Kitchen Storage', 'Drinkware'],
      'Bedding & Bath': ['Bedsheets', 'Duvets', 'Pillows', 'Towels', 'Bath Mats'],
      'Storage & Organisation': ['Storage Boxes', 'Organisers', 'Laundry Baskets', 'Shoe Racks'],
    },
  },
  'Home Appliances': {
    icon: '🧺', description: 'Appliances for your home and kitchen', categories: {
      'Kitchen Appliances': ['Blenders', 'Microwaves', 'Air Fryers', 'Cookers', 'Toasters', 'Coffee Makers'],
      'Refrigeration': ['Refrigerators', 'Freezers', 'Water Dispensers', 'Coolers'],
      'Laundry Appliances': ['Washing Machines', 'Dryers', 'Irons', 'Steamers'],
      'Climate Control': ['Air Conditioners', 'Fans', 'Heaters', 'Air Purifiers', 'Dehumidifiers'],
      'Cleaning Appliances': ['Vacuum Cleaners', 'Pressure Washers', 'Steam Cleaners'],
      'Power & Backup': ['Generators', 'Inverters', 'Solar Systems', 'Batteries', 'Stabilizers'],
    },
  },
  'Phones & Accessories': {
    icon: '📲', description: 'Phone add-ons, repairs and smart devices', categories: {
      'Phone Cases & Protection': ['Phone Cases', 'Screen Protectors', 'Pouches'],
      'Charging Accessories': ['Wall Chargers', 'Wireless Chargers', 'Car Chargers', 'Charging Cables'],
      'Audio Accessories': ['Wireless Earbuds', 'Wired Earphones', 'Bluetooth Headsets'],
      'Power Accessories': ['Power Banks', 'Portable Batteries', 'Solar Chargers'],
      'Phone Parts & Repairs': ['Replacement Screens', 'Batteries', 'Repair Tools', 'Other Spare Parts'],
      'Smart Devices': ['Smart Watches', 'Trackers', 'Smart Tags'],
    },
  },
  'Beauty & Personal Care': {
    icon: '💄', description: 'Beauty, skincare, haircare and grooming', categories: {
      'Skincare': ['Cleansers', 'Moisturisers', 'Serums', 'Sunscreen', 'Body Creams', 'Face Masks'],
      'Makeup': ['Foundation', 'Lipstick & Gloss', 'Powders', 'Eye Makeup', 'Makeup Tools'],
      'Haircare': ['Shampoo & Conditioner', 'Hair Treatments', 'Wigs', 'Hair Extensions', 'Styling Tools'],
      'Fragrance': ['Perfumes', 'Body Sprays', 'Deodorants', 'Home Fragrance'],
      'Bath & Body': ['Body Wash', 'Body Scrubs', 'Lotions', 'Soaps'],
      'Men’s Grooming': ['Shaving', 'Beard Care', 'Hair Clippers', 'Grooming Kits'],
      'Beauty Tools': ['Makeup Brushes', 'Hair Dryers', 'Straighteners', 'Nail Tools'],
    },
  },
  'Health & Wellness': {
    icon: '🩺', description: 'Wellness, medical supplies and fitness care', categories: {
      'Medical Supplies': ['First Aid Kits', 'Thermometers', 'Blood Pressure Monitors', 'Medical Equipment'],
      'Personal Health Devices': ['Glucometers', 'Pulse Oximeters', 'Scales', 'Health Monitors'],
      'Mobility & Support': ['Wheelchairs', 'Walking Aids', 'Braces & Supports'],
      'Wellness & Care': ['Massage Devices', 'Hot & Cold Therapy', 'Sleep Aids'],
      'Optical & Hearing': ['Eyeglasses', 'Contact Lens Accessories', 'Hearing Accessories'],
    },
  },
  'Sports & Outdoors': {
    icon: '⚽', description: 'Sports gear, fitness and outdoor adventure', categories: {
      'Fitness Equipment': ['Dumbbells', 'Treadmills', 'Exercise Bikes', 'Resistance Bands', 'Yoga Mats'],
      'Team Sports': ['Football', 'Basketball', 'Volleyball', 'Rugby', 'Sports Jerseys'],
      'Racket Sports': ['Tennis', 'Badminton', 'Table Tennis', 'Squash'],
      'Outdoor Recreation': ['Camping Gear', 'Hiking Gear', 'Tents', 'Backpacks', 'Outdoor Tools'],
      'Cycling': ['Bicycles', 'Helmets', 'Cycling Clothing', 'Bike Accessories'],
      'Swimming & Water Sports': ['Swimwear', 'Goggles', 'Swimming Accessories', 'Water Sports Gear'],
      'Sportswear': ['Training Clothes', 'Sports Shoes', 'Gym Bags', 'Protective Gear'],
    },
  },
  'Automotive & Vehicles': {
    icon: '🚗', description: 'Cars, motorcycles, parts and accessories', categories: {
      'Cars': ['Sedans', 'SUVs', 'Hatchbacks', 'Coupes', 'Vans & Buses', 'Trucks'],
      'Motorcycles': ['Motorbikes', 'Scooters', 'Tricycles', 'Motorcycle Accessories'],
      'Vehicle Parts': ['Engine Parts', 'Brakes', 'Suspension', 'Electrical Parts', 'Body Parts'],
      'Tyres & Wheels': ['Car Tyres', 'Motorcycle Tyres', 'Rims', 'Wheel Accessories'],
      'Car Electronics': ['Car Audio', 'Dash Cameras', 'GPS & Tracking', 'Car Alarms'],
      'Vehicle Accessories': ['Seat Covers', 'Floor Mats', 'Car Care', 'Lighting', 'Roof Racks'],
      'Commercial Vehicles': ['Buses', 'Trucks', 'Vans', 'Heavy Equipment'],
    },
  },
  'Food & Groceries': {
    icon: '🛒', description: 'Foodstuffs, drinks and everyday groceries', categories: {
      'Fresh Produce': ['Fruits', 'Vegetables', 'Tubers', 'Fresh Herbs'],
      'Meat & Seafood': ['Beef', 'Chicken', 'Goat Meat', 'Fish', 'Seafood'],
      'Grains & Staples': ['Rice', 'Beans', 'Garri & Cassava', 'Flour', 'Pasta', 'Cereals'],
      'Cooking Essentials': ['Oils', 'Spices', 'Seasonings', 'Tomato Products', 'Condiments'],
      'Snacks & Confectionery': ['Biscuits', 'Chocolates', 'Sweets', 'Chips', 'Nuts'],
      'Beverages': ['Water', 'Juices', 'Soft Drinks', 'Tea & Coffee', 'Malt Drinks'],
      'Packaged Foods': ['Canned Foods', 'Frozen Foods', 'Ready Meals', 'Breakfast Foods'],
      'Bakery': ['Bread', 'Cakes', 'Pastries', 'Baking Supplies'],
    },
  },
  'Baby & Kids': {
    icon: '🧸', description: 'Baby essentials, children’s clothing and care', categories: {
      'Baby Clothing': ['Bodysuits', 'Baby Sets', 'Sleepwear', 'Shoes & Socks'],
      'Feeding': ['Feeding Bottles', 'Breast Pumps', 'High Chairs', 'Food Storage'],
      'Baby Gear': ['Strollers', 'Car Seats', 'Baby Carriers', 'Playpens'],
      'Nursery': ['Cots & Cribs', 'Changing Tables', 'Baby Bedding', 'Monitors'],
      'Baby Care': ['Diapers', 'Wipes', 'Bath Products', 'Baby Grooming'],
      'Kids Clothing & Shoes': ['Boys Clothing', 'Girls Clothing', 'School Shoes', 'Kids Sneakers'],
      'Kids Accessories': ['School Bags', 'Kids Watches', 'Hair Accessories'],
    },
  },
  'Toys, Games & Gaming': {
    icon: '🎮', description: 'Toys, board games and video gaming', categories: {
      'Action Figures & Dolls': ['Action Figures', 'Dolls', 'Doll Houses', 'Collectible Figures'],
      'Educational Toys': ['Learning Toys', 'Building Blocks', 'Science Kits', 'Puzzles'],
      'Outdoor Toys': ['Bicycles', 'Ride-on Toys', 'Slides & Swings', 'Water Toys'],
      'Board & Card Games': ['Board Games', 'Playing Cards', 'Strategy Games', 'Party Games'],
      'Video Games': ['PlayStation Games', 'Xbox Games', 'Nintendo Games', 'PC Games'],
      'Gaming Consoles & Gear': ['PlayStation', 'Xbox', 'Nintendo', 'Gaming Chairs', 'Controllers'],
      'Hobbies & Collectibles': ['Models & Collectibles', 'Trading Cards', 'Remote Control Toys'],
    },
  },
  'Books, Education & Stationery': {
    icon: '📚', description: 'Books, learning materials and office stationery', categories: {
      'Books': ['Fiction', 'Non-fiction', 'Children’s Books', 'Religious Books', 'Business Books'],
      'School & Learning': ['Textbooks', 'Workbooks', 'Exam Preparation', 'Learning Aids'],
      'Office Stationery': ['Notebooks', 'Pens & Pencils', 'Paper', 'Files & Folders', 'Desk Supplies'],
      'Art & School Supplies': ['Drawing Materials', 'Craft Supplies', 'School Sets'],
      'Musical Learning': ['Music Books', 'Sheet Music', 'Learning Instruments'],
    },
  },
  'Property & Real Estate': {
    icon: '🏠', description: 'Property rentals, sales and commercial spaces', categories: {
      'Residential For Sale': ['Houses', 'Apartments', 'Duplexes', 'Land & Plots'],
      'Residential For Rent': ['Houses for Rent', 'Apartments for Rent', 'Short Lets', 'Rooms & Shared Spaces'],
      'Commercial Property': ['Office Spaces', 'Shops', 'Warehouses', 'Hotels & Guest Houses'],
      'Land & Development': ['Residential Land', 'Commercial Land', 'Agricultural Land'],
    },
  },
  'Services': {
    icon: '🛠️', description: 'Professional, home and business services', categories: {
      'Home Services': ['Cleaning', 'Plumbing', 'Electrical Repairs', 'Painting', 'Carpentry'],
      'Professional Services': ['Legal', 'Accounting', 'Consulting', 'Recruitment'],
      'Technology Services': ['Web Development', 'Software Development', 'IT Support', 'Graphics & Design'],
      'Events & Photography': ['Photography', 'Videography', 'Catering', 'Event Planning'],
      'Transport & Logistics': ['Moving Services', 'Delivery', 'Car Hire', 'Haulage'],
      'Education & Training': ['Tutoring', 'Skills Training', 'Online Classes', 'Test Preparation'],
      'Beauty & Lifestyle Services': ['Hair Styling', 'Makeup', 'Spa & Massage', 'Fitness Coaching'],
    },
  },
  'Garden, Tools & Industrial': {
    icon: '🌱', description: 'Tools, gardening, construction and industrial supplies', categories: {
      'Hand & Power Tools': ['Drills', 'Grinders', 'Saws', 'Tool Sets', 'Measuring Tools'],
      'Building Materials': ['Cement', 'Roofing', 'Tiles', 'Paint', 'Plumbing Materials'],
      'Garden & Outdoor': ['Plants', 'Seeds', 'Planters', 'Garden Tools', 'Watering Equipment'],
      'Safety & Workwear': ['Safety Boots', 'Helmets', 'Gloves', 'Protective Clothing'],
      'Industrial Equipment': ['Pumps', 'Compressors', 'Welding Equipment', 'Generators'],
      'Electrical & Solar Supplies': ['Cables', 'Switches', 'Solar Panels', 'Batteries', 'Lighting'],
    },
  },
  'Arts, Crafts & Musical Instruments': {
    icon: '🎨', description: 'Creative supplies, instruments and handmade goods', categories: {
      'Musical Instruments': ['Keyboards & Pianos', 'Guitars', 'Drums', 'Wind Instruments', 'Traditional Instruments'],
      'Art Supplies': ['Paints', 'Canvas', 'Drawing Tools', 'Brushes', 'Sculpting Materials'],
      'Crafts & Handmade': ['Handmade Décor', 'Beads & Jewellery Making', 'Sewing & Fabric', 'DIY Kits'],
      'Music Equipment': ['Amplifiers', 'Mixers', 'Studio Equipment', 'DJ Equipment', 'Instrument Accessories'],
    },
  },
  'Other': {
    icon: '✨', description: 'More products that do not fit another category', categories: {
      'Miscellaneous': ['Collectibles', 'Gift Items', 'Unclassified Products'],
    },
  },
};

export const UPLOAD_CATEGORY_TAXONOMY = {
  'Electronics': {
    'Televisions': ['LED TVs', 'OLED TVs', 'QLED TVs', 'Smart TVs', 'Android TVs', 'Projectors', 'TV Accessories'],
    'Audio & Sound': ['Speakers', 'Home Theatres', 'Soundbars', 'Headphones', 'Earphones', 'Microphones', 'Amplifiers', 'Radios'],
    'Cameras & Photography': ['Digital Cameras', 'DSLR Cameras', 'Mirrorless Cameras', 'Action Cameras', 'Security Cameras', 'Camera Lenses', 'Camera Accessories'],
    'Video Equipment': ['Projectors', 'Video Recorders', 'Streaming Devices', 'Video Accessories'],
    'Accessories': ['Chargers', 'Power Banks', 'Cables', 'Adapters', 'Remote Controls', 'Batteries', 'Memory Cards'],
    'Smart Home': ['Smart Lights', 'Smart Plugs', 'Smart Speakers', 'Smart Sensors', 'Smart Doorbells', 'Home Automation'],
    'Gaming Electronics': ['Gaming Consoles', 'Gaming Controllers', 'VR Headsets', 'Gaming Accessories'],
    'Other Electronics': ['Other Electronic Devices', 'Electronic Parts', 'Other Accessories'],
  },

  'Phones & Tablets': {
    'Mobile Phones': ['Android Phones', 'iPhones', 'Basic Phones', 'Feature Phones', 'Refurbished Phones'],
    'Tablets': ['Android Tablets', 'iPads', 'Windows Tablets', 'Kids Tablets', 'Drawing Tablets'],
    'Phone Accessories': ['Phone Cases', 'Screen Protectors', 'Chargers', 'Power Banks', 'Phone Holders', 'Cables', 'Phone Batteries'],
    'Smart Watches': ['Apple Watches', 'Samsung Watches', 'Fitness Watches', 'Other Smart Watches'],
    'Phone Parts': ['Screens', 'Batteries', 'Charging Ports', 'Cameras', 'Phone Boards', 'Other Phone Parts'],
    'Other Mobile Devices': ['Mobile Hotspots', 'Feature Devices', 'Other Mobile Accessories'],
  },

  'Computers & Accessories': {
    'Laptops': ['Windows Laptops', 'MacBooks', 'Chromebooks', 'Gaming Laptops', 'Business Laptops', 'Laptop Parts'],
    'Desktop Computers': ['Desktop PCs', 'All-in-One Computers', 'Gaming Desktops', 'Workstations', 'Mini PCs'],
    'Computer Accessories': ['Keyboards', 'Mice', 'Monitors', 'Webcams', 'Laptop Bags', 'Laptop Stands', 'Cooling Pads'],
    'Computer Components': ['Processors', 'Motherboards', 'RAM', 'Graphics Cards', 'Hard Drives', 'SSDs', 'Power Supplies', 'Computer Cases'],
    'Networking': ['Routers', 'Modems', 'Switches', 'Network Cables', 'Wi-Fi Adapters', 'Range Extenders'],
    'Printers & Scanners': ['Inkjet Printers', 'Laser Printers', 'Photocopiers', 'Scanners', 'Printer Ink', 'Toners'],
    'Storage Devices': ['Flash Drives', 'External Hard Drives', 'Memory Cards', 'External SSDs'],
    'Software': ['Operating Systems', 'Business Software', 'Security Software', 'Productivity Software', 'Other Software'],
  },

  'Fashion & Clothing': {
    'Men Clothing': ['Shirts', 'T-Shirts', 'Trousers', 'Jeans', 'Shorts', 'Suits', 'Traditional Wear', 'Jackets', 'Underwear', 'Sportswear'],
    'Women Clothing': ['Dresses', 'Tops', 'Blouses', 'Skirts', 'Trousers', 'Jeans', 'Jumpsuits', 'Traditional Wear', 'Jackets', 'Lingerie'],
    'Unisex Clothing': ['T-Shirts', 'Hoodies', 'Sweatshirts', 'Jeans', 'Jackets', 'Tracksuits'],
    'Children Clothing': ['Baby Clothes', 'Boys Clothing', 'Girls Clothing', 'School Uniforms', 'Children Traditional Wear'],
    'Traditional & Cultural Wear': ['Ankara', 'Agbada', 'Kaftans', 'Senator Wear', 'Boubou', 'Native Blouses', 'Traditional Accessories'],
    'Wedding & Occasion Wear': ['Wedding Dresses', 'Bridesmaid Dresses', 'Evening Gowns', 'Party Wear', 'Ceremonial Wear'],
    'Fabric & Textiles': ['Ankara Fabrics', 'Lace Fabrics', 'Aso Oke', 'Cotton Fabrics', 'Silk Fabrics', 'Chiffon', 'Other Fabrics'],
  },

  'Shoes & Footwear': {
    'Men Shoes': ['Sneakers', 'Formal Shoes', 'Loafers', 'Sandals', 'Slippers', 'Boots', 'Sports Shoes'],
    'Women Shoes': ['Heels', 'Flats', 'Sneakers', 'Sandals', 'Slippers', 'Boots', 'Wedges'],
    'Children Shoes': ['Baby Shoes', 'School Shoes', 'Children Sneakers', 'Sandals', 'Slippers'],
    'Sports Footwear': ['Running Shoes', 'Football Boots', 'Basketball Shoes', 'Training Shoes', 'Hiking Boots'],
    'Shoe Accessories': ['Shoe Care', 'Insoles', 'Laces', 'Shoe Racks', 'Shoe Storage'],
  },

  'Bags, Luggage & Accessories': {
    'Bags': ['Handbags', 'Backpacks', 'School Bags', 'Laptop Bags', 'Travel Bags', 'Crossbody Bags', 'Tote Bags', 'Wallets'],
    'Luggage': ['Suitcases', 'Travel Boxes', 'Travel Backpacks', 'Luggage Sets'],
    'Fashion Accessories': ['Belts', 'Caps', 'Hats', 'Scarves', 'Sunglasses', 'Gloves', 'Ties'],
    'Jewellery': ['Necklaces', 'Bracelets', 'Rings', 'Earrings', 'Anklets', 'Watches', 'Jewellery Sets'],
    'Watches': ['Men Watches', 'Women Watches', 'Luxury Watches', 'Digital Watches', 'Smart Watches'],
  },

  'Home, Furniture & Decor': {
    'Living Room Furniture': ['Sofas', 'Chairs', 'Coffee Tables', 'TV Stands', 'Shelves', 'Side Tables'],
    'Bedroom Furniture': ['Beds', 'Wardrobes', 'Dressers', 'Bedside Tables', 'Mattresses', 'Bedroom Sets'],
    'Dining Furniture': ['Dining Tables', 'Dining Chairs', 'Dining Sets', 'Bar Stools'],
    'Office Furniture': ['Office Chairs', 'Office Desks', 'Filing Cabinets', 'Bookshelves', 'Reception Furniture'],
    'Kitchen Furniture': ['Kitchen Cabinets', 'Kitchen Shelves', 'Kitchen Tables', 'Pantry Storage'],
    'Home Decor': ['Wall Art', 'Mirrors', 'Rugs', 'Curtains', 'Cushions', 'Vases', 'Clocks', 'Decorative Items'],
    'Lighting': ['Ceiling Lights', 'Chandeliers', 'Table Lamps', 'Floor Lamps', 'Wall Lights', 'Outdoor Lighting'],
    'Home Storage': ['Storage Boxes', 'Shelves', 'Cabinets', 'Organizers', 'Laundry Baskets'],
    'Bathroom Accessories': ['Bathroom Cabinets', 'Shower Accessories', 'Bathroom Mirrors', 'Towel Racks', 'Bath Mats'],
  },

  'Home Appliances': {
    'Kitchen Appliances': ['Refrigerators', 'Freezers', 'Microwaves', 'Blenders', 'Mixers', 'Air Fryers', 'Toasters', 'Rice Cookers', 'Electric Kettles', 'Cookers'],
    'Laundry Appliances': ['Washing Machines', 'Dryers', 'Irons', 'Steamers'],
    'Cooling Appliances': ['Air Conditioners', 'Fans', 'Air Coolers', 'Air Purifiers'],
    'Cleaning Appliances': ['Vacuum Cleaners', 'Pressure Washers', 'Steam Cleaners', 'Floor Cleaners'],
    'Water Appliances': ['Water Dispensers', 'Water Purifiers', 'Water Heaters', 'Pumps'],
    'Home Appliance Accessories': ['Appliance Parts', 'Remote Controls', 'Replacement Filters', 'Other Accessories'],
  },

  'Beauty & Personal Care': {
    'Skincare': ['Face Creams', 'Moisturizers', 'Cleansers', 'Serums', 'Sunscreens', 'Face Masks', 'Body Lotions'],
    'Makeup': ['Foundation', 'Powder', 'Lipsticks', 'Lip Gloss', 'Eyeshadow', 'Mascara', 'Makeup Brushes'],
    'Hair Care': ['Shampoos', 'Conditioners', 'Hair Oils', 'Hair Creams', 'Wigs', 'Hair Extensions', 'Hair Accessories'],
    'Hair Styling Tools': ['Hair Dryers', 'Straighteners', 'Curling Irons', 'Clippers', 'Trimmers'],
    'Fragrances': ['Perfumes', 'Body Sprays', 'Deodorants', 'Essential Oils'],
    'Nail Care': ['Nail Polish', 'Artificial Nails', 'Nail Kits', 'Nail Tools'],
    'Bath & Body': ['Bath Soaps', 'Body Wash', 'Body Scrubs', 'Bath Sets', 'Personal Hygiene'],
    'Beauty Equipment': ['Facial Machines', 'Makeup Mirrors', 'Beauty Chairs', 'Salon Equipment'],
  },

  'Health & Wellness': {
    'Health Equipment': ['Blood Pressure Monitors', 'Thermometers', 'Glucometers', 'Nebulizers', 'Medical Scales'],
    'Mobility & Support': ['Wheelchairs', 'Walking Sticks', 'Crutches', 'Support Braces', 'Mobility Aids'],
    'First Aid': ['First Aid Kits', 'Bandages', 'Medical Dressings', 'Safety Supplies'],
    'Fitness & Wellness': ['Massage Equipment', 'Yoga Accessories', 'Wellness Devices', 'Recovery Equipment'],
    'Medical Supplies': ['Medical Consumables', 'Protective Equipment', 'Clinical Supplies', 'Other Medical Supplies'],
  },

  'Baby, Kids & Maternity': {
    'Baby Clothing': ['Baby Bodysuits', 'Baby Dresses', 'Baby Sets', 'Baby Sleepwear', 'Baby Shoes'],
    'Baby Feeding': ['Baby Bottles', 'Feeding Sets', 'Breast Pumps', 'Sterilizers', 'High Chairs'],
    'Baby Nursery': ['Baby Cots', 'Cribs', 'Bassinets', 'Baby Mattresses', 'Changing Tables'],
    'Baby Transport': ['Baby Strollers', 'Car Seats', 'Baby Carriers', 'Travel Systems'],
    'Baby Care': ['Diapers', 'Wipes', 'Baby Bath Products', 'Baby Monitors', 'Baby Grooming'],
    'Maternity': ['Maternity Dresses', 'Maternity Tops', 'Maternity Trousers', 'Nursing Wear', 'Maternity Accessories'],
    'Kids Accessories': ['School Bags', 'Kids Watches', 'Hair Accessories', 'Kids Sunglasses'],
  },

  'Toys, Games & Gaming': {
    'Toys': ['Educational Toys', 'Building Blocks', 'Dolls', 'Action Figures', 'Soft Toys', 'Remote Control Toys'],
    'Outdoor Toys': ['Bicycles', 'Scooters', 'Ride-on Toys', 'Outdoor Play Sets', 'Slides'],
    'Board Games': ['Board Games', 'Card Games', 'Puzzles', 'Family Games'],
    'Video Games': ['PlayStation Games', 'Xbox Games', 'Nintendo Games', 'PC Games'],
    'Gaming Consoles': ['PlayStation', 'Xbox', 'Nintendo Switch', 'Other Consoles'],
    'Gaming Accessories': ['Controllers', 'Gaming Headsets', 'Gaming Chairs', 'Gaming Keyboards', 'Gaming Mice'],
    'Musical & Learning Toys': ['Musical Toys', 'Science Kits', 'Learning Tablets', 'STEM Toys'],
  },

  'Sports & Outdoors': {
    'Fitness Equipment': ['Treadmills', 'Exercise Bikes', 'Dumbbells', 'Weight Plates', 'Resistance Bands', 'Gym Benches'],
    'Team Sports': ['Football Equipment', 'Basketball Equipment', 'Volleyball Equipment', 'Rugby Equipment'],
    'Outdoor Recreation': ['Camping Gear', 'Hiking Gear', 'Tents', 'Sleeping Bags', 'Outdoor Backpacks'],
    'Cycling': ['Bicycles', 'Mountain Bikes', 'Road Bikes', 'Bike Accessories', 'Helmets'],
    'Swimming': ['Swimming Goggles', 'Swimwear', 'Swimming Accessories', 'Training Equipment'],
    'Racket Sports': ['Tennis Equipment', 'Badminton Equipment', 'Table Tennis Equipment'],
    'Sportswear': ['Sports Jerseys', 'Tracksuits', 'Sports Shorts', 'Sports Bras', 'Sports Socks'],
    'Sports Accessories': ['Water Bottles', 'Sports Bags', 'Protective Gear', 'Fitness Trackers'],
  },

  'Food & Groceries': {
    'Food Staples': ['Rice', 'Beans', 'Garri', 'Yam', 'Flour', 'Semolina', 'Pasta', 'Noodles'],
    'Fresh Produce': ['Fruits', 'Vegetables', 'Tubers', 'Fresh Herbs'],
    'Meat & Poultry': ['Beef', 'Chicken', 'Turkey', 'Goat Meat', 'Pork'],
    'Fish & Seafood': ['Fresh Fish', 'Frozen Fish', 'Dried Fish', 'Seafood'],
    'Dairy & Eggs': ['Milk', 'Cheese', 'Yoghurt', 'Butter', 'Eggs'],
    'Drinks & Beverages': ['Water', 'Juices', 'Soft Drinks', 'Tea', 'Coffee', 'Malt Drinks'],
    'Snacks & Confectionery': ['Biscuits', 'Chocolates', 'Sweets', 'Chips', 'Nuts'],
    'Cooking Ingredients': ['Spices', 'Seasonings', 'Cooking Oil', 'Sauces', 'Condiments'],
    'Bakery': ['Bread', 'Cakes', 'Pastries', 'Doughnuts', 'Baking Supplies'],
    'Packaged & Canned Foods': ['Canned Foods', 'Packaged Meals', 'Breakfast Foods', 'Instant Foods'],
  },

  'Agriculture & Farming': {
    'Farm Produce': ['Grains', 'Tubers', 'Vegetables', 'Fruits', 'Cash Crops'],
    'Livestock': ['Poultry', 'Cattle', 'Goats', 'Sheep', 'Pigs', 'Fish'],
    'Farm Equipment': ['Tractors', 'Ploughs', 'Harvesters', 'Irrigation Equipment', 'Sprayers'],
    'Farm Tools': ['Cutlasses', 'Hoes', 'Shovels', 'Rakes', 'Pruning Tools'],
    'Seeds & Seedlings': ['Crop Seeds', 'Vegetable Seeds', 'Fruit Seedlings', 'Tree Seedlings'],
    'Animal Feed & Supplies': ['Poultry Feed', 'Fish Feed', 'Livestock Feed', 'Animal Housing'],
    'Fertilizers & Soil Care': ['Organic Fertilizers', 'Chemical Fertilizers', 'Soil Enhancers', 'Compost'],
    'Agricultural Processing': ['Grinding Machines', 'Threshers', 'Dryers', 'Processing Equipment'],
  },

  'Automobiles & Vehicles': {
    'Cars': ['Sedan', 'SUV', 'Hatchback', 'Coupe', 'Wagon', 'Pickup', 'Luxury Cars'],
    'Motorcycles': ['Motorbikes', 'Scooters', 'Tricycles', 'Electric Motorcycles'],
    'Commercial Vehicles': ['Buses', 'Trucks', 'Vans', 'Buses & Coasters'],
    'Vehicle Parts': ['Engine Parts', 'Body Parts', 'Suspension Parts', 'Brakes', 'Transmission Parts', 'Electrical Parts'],
    'Car Accessories': ['Car Mats', 'Seat Covers', 'Car Cameras', 'Car Chargers', 'Car Audio', 'Car Organizers'],
    'Tyres & Wheels': ['Car Tyres', 'Motorcycle Tyres', 'Rims', 'Alloy Wheels', 'Wheel Accessories'],
    'Vehicle Care': ['Car Cleaning', 'Polishes', 'Car Wash Equipment', 'Vehicle Maintenance Tools'],
    'Automotive Electronics': ['Car Stereos', 'GPS Devices', 'Dash Cameras', 'Parking Sensors', 'Car Alarms'],
    'Vehicle Rentals': ['Car Hire', 'Bus Hire', 'Truck Hire', 'Motorcycle Hire'],
  },

  'Property & Real Estate': {
    'Residential Properties': ['Houses for Sale', 'Houses for Rent', 'Apartments for Sale', 'Apartments for Rent', 'Duplexes', 'Bungalows'],
    'Commercial Properties': ['Office Spaces', 'Shops', 'Warehouses', 'Commercial Buildings', 'Hotels'],
    'Land & Plots': ['Residential Land', 'Commercial Land', 'Agricultural Land', 'Industrial Land'],
    'Short Let & Vacation': ['Short Let Apartments', 'Holiday Homes', 'Serviced Apartments', 'Guest Houses'],
    'Property Development': ['New Developments', 'Estate Projects', 'Building Projects'],
    'Property Services': ['Property Management', 'Real Estate Consultancy', 'Property Valuation', 'Property Inspection'],
  },

  'Industrial & Commercial Equipment': {
    'Industrial Machinery': ['Generators', 'Compressors', 'Welding Machines', 'CNC Machines', 'Production Machines'],
    'Construction Equipment': ['Excavators', 'Bulldozers', 'Cranes', 'Concrete Mixers', 'Scaffolding'],
    'Power & Electrical Equipment': ['Generators', 'Transformers', 'Inverters', 'Solar Equipment', 'Electrical Panels'],
    'Safety Equipment': ['Safety Boots', 'Hard Hats', 'Protective Clothing', 'Safety Goggles', 'Fire Extinguishers'],
    'Tools & Hardware': ['Power Tools', 'Hand Tools', 'Drills', 'Grinders', 'Wrenches', 'Tool Sets'],
    'Office & Commercial Equipment': ['POS Machines', 'Cash Registers', 'Barcode Scanners', 'Office Machines'],
    'Packaging Equipment': ['Packaging Machines', 'Sealing Machines', 'Label Printers', 'Packaging Materials'],
    'Restaurant & Catering Equipment': ['Commercial Ovens', 'Freezers', 'Industrial Mixers', 'Kitchen Equipment'],
  },

  'Building, Construction & Plumbing': {
    'Building Materials': ['Cement', 'Blocks', 'Bricks', 'Roofing Sheets', 'Tiles', 'Glass'],
    'Plumbing': ['Pipes', 'Fittings', 'Taps', 'Water Tanks', 'Water Pumps', 'Bathroom Fixtures'],
    'Electrical Materials': ['Cables', 'Sockets', 'Switches', 'Circuit Breakers', 'Lighting Materials'],
    'Doors & Windows': ['Security Doors', 'Wooden Doors', 'Aluminium Windows', 'Glass Doors', 'Window Accessories'],
    'Paints & Finishes': ['Wall Paints', 'Wood Paints', 'Primers', 'Varnishes', 'Wallpapers'],
    'Flooring & Tiles': ['Ceramic Tiles', 'Porcelain Tiles', 'Marble', 'Vinyl Flooring', 'Wood Flooring'],
    'Roofing & Ceiling': ['Roofing Sheets', 'Ceiling Boards', 'Roof Accessories', 'Insulation'],
  },

  'Books, Education & Stationery': {
    'Books': ['Fiction', 'Non-Fiction', 'Textbooks', 'Children Books', 'Religious Books', 'Business Books'],
    'School Supplies': ['Notebooks', 'Pens', 'Pencils', 'School Bags', 'Geometry Sets', 'Art Supplies'],
    'Office Stationery': ['Paper', 'Files', 'Folders', 'Staplers', 'Office Organizers'],
    'Educational Materials': ['Learning Charts', 'Teaching Aids', 'Educational Kits', 'Study Materials'],
    'Musical Education': ['Music Books', 'Music Learning Kits', 'Sheet Music'],
    'Professional & Exam Materials': ['Exam Preparation', 'Professional Study Guides', 'Past Questions'],
  },

  'Arts, Crafts & Musical Instruments': {
    'Musical Instruments': ['Keyboards', 'Pianos', 'Guitars', 'Drums', 'Violins', 'Wind Instruments'],
    'Studio & Music Equipment': ['Mixers', 'Audio Interfaces', 'Studio Monitors', 'Microphones', 'DJ Equipment'],
    'Art Supplies': ['Paints', 'Brushes', 'Canvases', 'Drawing Pencils', 'Easels'],
    'Handmade Crafts': ['Handmade Jewellery', 'Decorative Crafts', 'Wood Crafts', 'Textile Crafts'],
    'Photography & Art': ['Art Prints', 'Photographs', 'Paintings', 'Sculptures'],
    'Craft Materials': ['Beads', 'Threads', 'Yarns', 'Fabrics', 'Craft Tools'],
  },

  'Pets & Animals': {
    'Dogs': ['Puppies', 'Adult Dogs', 'Dog Food', 'Dog Accessories', 'Dog Grooming'],
    'Cats': ['Kittens', 'Adult Cats', 'Cat Food', 'Cat Accessories', 'Cat Litter'],
    'Birds': ['Parrots', 'Pet Birds', 'Bird Cages', 'Bird Food'],
    'Fish & Aquatics': ['Aquarium Fish', 'Fish Tanks', 'Aquarium Equipment', 'Fish Food'],
    'Other Pets': ['Rabbits', 'Hamsters', 'Turtles', 'Other Small Pets'],
    'Pet Accessories': ['Pet Beds', 'Pet Carriers', 'Leashes', 'Collars', 'Feeding Bowls'],
    'Pet Services': ['Pet Grooming', 'Pet Boarding', 'Pet Training', 'Veterinary Services'],
  },

  'Services': {
    'Home Services': ['Cleaning', 'Plumbing', 'Electrical Repairs', 'Painting', 'Carpentry', 'Gardening'],
    'Professional Services': ['Legal Services', 'Accounting', 'Consulting', 'Business Registration', 'Tax Services'],
    'Technology Services': ['Web Development', 'Software Development', 'IT Support', 'Cybersecurity', 'Data Services'],
    'Design & Creative Services': ['Graphic Design', 'UI/UX Design', 'Photography', 'Video Editing', 'Animation'],
    'Marketing & Advertising': ['Digital Marketing', 'Social Media Management', 'SEO', 'Advertising', 'Branding'],
    'Education & Training': ['Tutoring', 'Online Courses', 'Vocational Training', 'Corporate Training'],
    'Transport & Logistics': ['Moving Services', 'Delivery', 'Haulage', 'Courier Services'],
    'Events & Entertainment': ['Event Planning', 'Catering', 'DJ Services', 'MC Services', 'Live Entertainment'],
    'Beauty Services': ['Hair Styling', 'Barbing', 'Makeup', 'Nail Services', 'Spa Services'],
    'Automotive Services': ['Car Repairs', 'Car Wash', 'Auto Electrical', 'Vehicle Inspection'],
    'Other Services': ['General Services', 'Repairs', 'Maintenance', 'Other Professional Services'],
  },

  'Travel, Tourism & Hospitality': {
    'Travel Services': ['Flight Booking', 'Travel Packages', 'Visa Assistance', 'Travel Consultancy'],
    'Accommodation': ['Hotels', 'Guest Houses', 'Resorts', 'Lodges'],
    'Tours & Experiences': ['City Tours', 'Adventure Tours', 'Cultural Tours', 'Excursions'],
    'Hospitality Equipment': ['Hotel Furniture', 'Restaurant Equipment', 'Hotel Supplies'],
  },

  'Office & Business Supplies': {
    'Office Furniture': ['Office Chairs', 'Office Desks', 'Cabinets', 'Conference Tables'],
    'Office Machines': ['Printers', 'Scanners', 'Photocopiers', 'Shredders'],
    'Business Equipment': ['POS Systems', 'Cash Registers', 'Barcode Scanners', 'Queue Systems'],
    'Office Supplies': ['Paper', 'Files', 'Writing Materials', 'Desk Accessories'],
    'Packaging & Shipping': ['Cartons', 'Envelopes', 'Packaging Tape', 'Shipping Bags'],
  },

  'Security & Safety': {
    'Security Systems': ['CCTV Cameras', 'Alarm Systems', 'Access Control', 'Intercom Systems'],
    'Security Accessories': ['Locks', 'Safes', 'Door Locks', 'Security Sensors'],
    'Fire Safety': ['Fire Extinguishers', 'Smoke Detectors', 'Fire Alarms', 'Fire Blankets'],
    'Personal Safety': ['Safety Helmets', 'Protective Clothing', 'Safety Boots', 'Safety Gloves'],
  },

  'Renewable Energy & Solar': {
    'Solar Panels': ['Monocrystalline Panels', 'Polycrystalline Panels', 'Flexible Solar Panels'],
    'Solar Inverters': ['Hybrid Inverters', 'Off-grid Inverters', 'Grid-tied Inverters'],
    'Batteries & Storage': ['Lithium Batteries', 'Gel Batteries', 'Tubular Batteries', 'Battery Accessories'],
    'Solar Accessories': ['Charge Controllers', 'Solar Cables', 'Mounting Structures', 'Solar Lights'],
    'Power Backup': ['UPS Systems', 'Inverter Systems', 'Portable Power Stations'],
  },

  'Garden, Outdoor & Pet Supplies': {
    'Garden Equipment': ['Lawn Mowers', 'Trimmers', 'Hoses', 'Sprinklers', 'Garden Tools'],
    'Plants & Gardening': ['Indoor Plants', 'Outdoor Plants', 'Seeds', 'Pots', 'Planters'],
    'Outdoor Furniture': ['Garden Chairs', 'Patio Sets', 'Outdoor Tables', 'Hammocks'],
    'Outdoor Living': ['Barbecue Equipment', 'Outdoor Tents', 'Umbrellas', 'Outdoor Decor'],
  },

  'Other Products': {
    'Collectibles': ['Antiques', 'Coins', 'Stamps', 'Memorabilia', 'Collectible Figures'],
    'Gifts & Occasions': ['Gift Sets', 'Party Supplies', 'Greeting Cards', 'Gift Wrapping'],
    'Religious Items': ['Religious Books', 'Decorative Items', 'Accessories', 'Other Religious Items'],
    'Miscellaneous': ['General Items', 'Uncategorized Products', 'Other Products'],
  },
};

export const CATEGORY_TAXONOMY = (() => {
  const merged = {};

  Object.entries(SHOP_CATEGORY_TAXONOMY).forEach(([mainCategory, details]) => {
    merged[mainCategory] = {
      ...details,
      categories: Object.fromEntries(
        Object.entries(details.categories || {}).map(([category, subcategories]) => [
          category,
          [...subcategories],
        ])
      ),
    };
  });

  Object.entries(UPLOAD_CATEGORY_TAXONOMY).forEach(([mainCategory, categories]) => {
    const current = merged[mainCategory] || {
      icon: '🛍️',
      description: `Browse ${mainCategory.toLowerCase()}`,
      categories: {},
    };

    Object.entries(categories).forEach(([category, subcategories]) => {
      current.categories[category] = [
        ...new Set([
          ...(current.categories[category] || []),
          ...subcategories,
        ]),
      ];
    });

    merged[mainCategory] = current;
  });

  return merged;
})();

export const MAIN_CATEGORY_ALIAS_GROUPS = [
  ['Computers & Office', 'Computers & Accessories'],
  ['Fashion', 'Fashion & Clothing'],
  ['Home & Furniture', 'Home, Furniture & Decor'],
  ['Phones & Accessories', 'Phones & Tablets'],
  ['Automotive & Vehicles', 'Automobiles & Vehicles'],
  ['Baby & Kids', 'Baby, Kids & Maternity'],
  ['Garden, Tools & Industrial', 'Garden, Outdoor & Pet Supplies'],
  ['Other', 'Other Products'],
];

export const canonicalMainCategory = (value) => {
  const normalized = String(value || '').trim().toLowerCase();
  for (const group of MAIN_CATEGORY_ALIAS_GROUPS) {
    if (group.some((label) => label.toLowerCase() === normalized)) {
      return group[0].toLowerCase();
    }
  }
  return normalized;
};

export const normalizeCategory = (value) => String(value || '').trim().toLowerCase();

export const mainCategoryMatches = (product, selectedMainCategory) => {
  const savedMain = product?.main_category || product?.category;
  return canonicalMainCategory(savedMain) === canonicalMainCategory(selectedMainCategory);
};

export const conditions = [
    { value: '', label: 'Any Condition' },
    { value: 'new', label: 'Brand New' },
    { value: 'like_new', label: 'Like New' },
    { value: 'good', label: 'Good' },
    { value: 'fair', label: 'Fair' },
  ];
