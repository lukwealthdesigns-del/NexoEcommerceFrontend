

// import React, {
//   useState,
//   useEffect,
//   useCallback,
//   useRef,
// } from 'react';

// import { Link, useSearchParams } from 'react-router-dom';

// import {
//   Heart,
//   MessageCircle,
//   Filter,
//   Search,
//   Grid,
//   List,
//   ChevronDown,
//   Loader2,
//   ShoppingBag,
//   Eye,
//   User,
//   Zap,
// } from 'lucide-react';

// import { productsService } from '../../services/products';
// import { useAuthStore } from '../../store/authStore';
// import AdsCarousel from '../../components/common/AdsCarousel';
// import toast from 'react-hot-toast';

// const PAGE_SIZE = 20;

// const API_BASE_URL = (
//   import.meta.env.VITE_API_URL || 'http://localhost:8080'
// ).replace(/\/+$/, '');

// const getImageUrl = (path) => {
//   if (!path || typeof path !== 'string') return null;

//   if (/^(https?:\/\/|data:|blob:)/i.test(path)) {
//     return path;
//   }

//   if (path.startsWith('//')) {
//     return `${window.location.protocol}${path}`;
//   }

//   return `${API_BASE_URL}/${path.replace(/^\/+/, '')}`;
// };

// const extractProducts = (response) => {
//   const payload = response?.data ?? response;

//   if (Array.isArray(payload)) {
//     return {
//       products: payload,
//       total: payload.length,
//     };
//   }

//   const candidates = [
//     payload?.products,
//     payload?.items,
//     payload?.results,
//     payload?.data,
//   ];

//   const products = candidates.find(Array.isArray) || [];

//   const rawTotal =
//     payload?.total ??
//     payload?.total_count ??
//     payload?.count ??
//     payload?.meta?.total ??
//     payload?.pagination?.total ??
//     null;

//   const total =
//     rawTotal !== null &&
//     rawTotal !== undefined &&
//     rawTotal !== '' &&
//     Number.isFinite(Number(rawTotal))
//       ? Number(rawTotal)
//       : null;

//   return { products, total };
// };

// const getProductId = (product) =>
//   product?.id ?? product?.product_id;

// const getProductPrice = (product) =>
//   Number(product?.price ?? 0);

// const getDiscountedPrice = (product) =>
//   Number(product?.effective_price ?? product?.discounted_price ?? 0);

// const hasActiveDiscount = (product) => {
//   const regularPrice = Number(product?.regular_price ?? product?.price ?? 0);
//   const salePrice = getDiscountedPrice(product);
//   const discountPercent = Number(product?.discount_percent ?? 0);

//   return (
//     product?.is_promotion_active === true &&
//     regularPrice > 0 &&
//     salePrice > 0 &&
//     salePrice < regularPrice &&
//     discountPercent > 0 &&
//     discountPercent <= 99
//   );
// };

// const getComparablePrice = (product, discountedMode = false) =>
//   discountedMode && hasActiveDiscount(product)
//     ? getDiscountedPrice(product)
//     : getProductPrice(product);

// const getProductSearchText = (product) =>
//   [
//     product?.title,
//     product?.description,
//     product?.main_category,
//     product?.category,
//     product?.subcategory,
//     product?.seller_name,
//   ]
//     .filter(Boolean)
//     .join(' ')
//     .toLowerCase();


// // Relevant cover images for the main-category cards in the Shop explorer.
// const CATEGORY_IMAGES = {
//   'Electronics': 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=640&auto=format&fit=crop&q=85',
//   'Computers & Office': 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=640&auto=format&fit=crop&q=85',
//   'Fashion': 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=640&auto=format&fit=crop&q=85',
//   'Home & Furniture': 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=640&auto=format&fit=crop&q=85',
//   'Home Appliances': 'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=640&auto=format&fit=crop&q=85',
//   'Phones & Accessories': 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=640&auto=format&fit=crop&q=85',
//   'Beauty & Personal Care': 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=640&auto=format&fit=crop&q=85',
//   'Health & Wellness': 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=640&auto=format&fit=crop&q=85',
//   'Sports & Outdoors': 'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=640&auto=format&fit=crop&q=85',
//   'Automotive & Vehicles': 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=640&auto=format&fit=crop&q=85',
//   'Food & Groceries': 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=640&auto=format&fit=crop&q=85',
//   'Baby & Kids': 'https://images.unsplash.com/photo-1519689680058-324335c77eba?w=640&auto=format&fit=crop&q=85',
//   'Toys, Games & Gaming': 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=640&auto=format&fit=crop&q=85',
//   'Books, Education & Stationery': 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=640&auto=format&fit=crop&q=85',
//   'Property & Real Estate': 'https://images.unsplash.com/photo-1600598762594-4b3d1f8b6a8e?w=640&auto=format&fit=crop&q=85',
//   'Services': 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=640&auto=format&fit=crop&q=85',
//   'Garden, Tools & Industrial': 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=640&auto=format&fit=crop&q=85',
//   'Arts, Crafts & Musical Instruments': 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=640&auto=format&fit=crop&q=85',
//   'Other': 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=640&auto=format&fit=crop&q=85',
// };

// const SHOP_CATEGORY_TAXONOMY = {
//   'Electronics': {
//     icon: '📱', description: 'Phones, gadgets and everyday technology', categories: {
//       'Mobile Phones': ['Android Phones', 'iPhones', 'Basic Phones', 'Refurbished Phones', 'Phone Accessories'],
//       'Tablets & E-readers': ['Android Tablets', 'iPads', 'E-readers', 'Tablet Accessories'],
//       'Televisions': ['Smart TVs', 'LED TVs', 'OLED & QLED TVs', 'TV Accessories'],
//       'Audio & Headphones': ['Headphones', 'Earbuds', 'Speakers', 'Home Theatre', 'Microphones'],
//       'Cameras & Photography': ['Digital Cameras', 'Action Cameras', 'Lenses', 'Tripods', 'Camera Accessories'],
//       'Gaming Electronics': ['Game Consoles', 'Controllers', 'VR Headsets', 'Gaming Accessories'],
//       'Wearable Technology': ['Smart Watches', 'Fitness Trackers', 'Smart Glasses'],
//       'Electronic Accessories': ['Chargers', 'Power Banks', 'Cables', 'Adapters', 'Memory Cards'],
//       'Home Electronics': ['Projectors', 'Decoders', 'Streaming Devices', 'Remote Controls'],
//     },
//   },
//   'Computers & Office': {
//     icon: '💻', description: 'Computers, office equipment and accessories', categories: {
//       'Laptops': ['Windows Laptops', 'MacBooks', 'Chromebooks', 'Laptop Accessories'],
//       'Desktop Computers': ['Desktop PCs', 'All-in-One PCs', 'Mini PCs', 'Workstations'],
//       'Computer Components': ['Processors', 'Motherboards', 'RAM', 'Graphics Cards', 'Storage Drives', 'PC Cases'],
//       'Monitors & Displays': ['Computer Monitors', 'Gaming Monitors', 'Portable Monitors', 'Monitor Accessories'],
//       'Printers & Scanners': ['Inkjet Printers', 'Laser Printers', 'Scanners', 'Printer Ink & Toner'],
//       'Networking': ['Routers', 'Modems', 'Switches', 'Wi-Fi Extenders', 'Network Accessories'],
//       'Storage & Backup': ['External Hard Drives', 'SSDs', 'USB Flash Drives', 'NAS & Backup'],
//       'Office Equipment': ['Projectors', 'Shredders', 'Binding Machines', 'UPS & Surge Protectors'],
//       'Software': ['Operating Systems', 'Office Software', 'Security Software', 'Business Software'],
//     },
//   },
//   'Fashion': {
//     icon: '👗', description: 'Clothing, shoes, bags and accessories', categories: {
//       'Men’s Clothing': ['Shirts', 'T-Shirts & Polos', 'Trousers', 'Jeans', 'Suits & Blazers', 'Native Wear', 'Shorts', 'Jackets'],
//       'Women’s Clothing': ['Dresses', 'Tops & Blouses', 'Skirts', 'Trousers', 'Jeans', 'Native Wear', 'Jumpsuits', 'Outerwear'],
//       'Men’s Shoes': ['Sneakers', 'Formal Shoes', 'Sandals', 'Slippers', 'Boots'],
//       'Women’s Shoes': ['Heels', 'Flats', 'Sneakers', 'Sandals', 'Boots', 'Slippers'],
//       'Bags & Luggage': ['Handbags', 'Backpacks', 'Travel Bags', 'Wallets', 'Briefcases'],
//       'Watches & Jewellery': ['Wrist Watches', 'Necklaces', 'Bracelets', 'Rings', 'Earrings'],
//       'Fashion Accessories': ['Belts', 'Sunglasses', 'Hats & Caps', 'Scarves', 'Ties'],
//       'Underwear & Sleepwear': ['Underwear', 'Lingerie', 'Nightwear', 'Socks'],
//       'Traditional & Cultural Wear': ['Agbada', 'Kaftans', 'Ankara', 'Aso Oke', 'Traditional Accessories'],
//     },
//   },
//   'Home & Furniture': {
//     icon: '🛋️', description: 'Furniture, décor and household essentials', categories: {
//       'Living Room Furniture': ['Sofas', 'TV Stands', 'Coffee Tables', 'Shelves', 'Accent Chairs'],
//       'Bedroom Furniture': ['Beds', 'Wardrobes', 'Dressers', 'Bedside Tables', 'Mattresses'],
//       'Dining Furniture': ['Dining Tables', 'Dining Chairs', 'Bar Stools', 'Dining Sets'],
//       'Office Furniture': ['Office Chairs', 'Office Desks', 'Filing Cabinets', 'Meeting Tables'],
//       'Home Décor': ['Wall Art', 'Mirrors', 'Rugs', 'Curtains', 'Lighting', 'Vases'],
//       'Kitchen & Dining': ['Cookware', 'Dinnerware', 'Cutlery', 'Kitchen Storage', 'Drinkware'],
//       'Bedding & Bath': ['Bedsheets', 'Duvets', 'Pillows', 'Towels', 'Bath Mats'],
//       'Storage & Organisation': ['Storage Boxes', 'Organisers', 'Laundry Baskets', 'Shoe Racks'],
//     },
//   },
//   'Home Appliances': {
//     icon: '🧺', description: 'Appliances for your home and kitchen', categories: {
//       'Kitchen Appliances': ['Blenders', 'Microwaves', 'Air Fryers', 'Cookers', 'Toasters', 'Coffee Makers'],
//       'Refrigeration': ['Refrigerators', 'Freezers', 'Water Dispensers', 'Coolers'],
//       'Laundry Appliances': ['Washing Machines', 'Dryers', 'Irons', 'Steamers'],
//       'Climate Control': ['Air Conditioners', 'Fans', 'Heaters', 'Air Purifiers', 'Dehumidifiers'],
//       'Cleaning Appliances': ['Vacuum Cleaners', 'Pressure Washers', 'Steam Cleaners'],
//       'Power & Backup': ['Generators', 'Inverters', 'Solar Systems', 'Batteries', 'Stabilizers'],
//     },
//   },
//   'Phones & Accessories': {
//     icon: '📲', description: 'Phone add-ons, repairs and smart devices', categories: {
//       'Phone Cases & Protection': ['Phone Cases', 'Screen Protectors', 'Pouches'],
//       'Charging Accessories': ['Wall Chargers', 'Wireless Chargers', 'Car Chargers', 'Charging Cables'],
//       'Audio Accessories': ['Wireless Earbuds', 'Wired Earphones', 'Bluetooth Headsets'],
//       'Power Accessories': ['Power Banks', 'Portable Batteries', 'Solar Chargers'],
//       'Phone Parts & Repairs': ['Replacement Screens', 'Batteries', 'Repair Tools', 'Other Spare Parts'],
//       'Smart Devices': ['Smart Watches', 'Trackers', 'Smart Tags'],
//     },
//   },
//   'Beauty & Personal Care': {
//     icon: '💄', description: 'Beauty, skincare, haircare and grooming', categories: {
//       'Skincare': ['Cleansers', 'Moisturisers', 'Serums', 'Sunscreen', 'Body Creams', 'Face Masks'],
//       'Makeup': ['Foundation', 'Lipstick & Gloss', 'Powders', 'Eye Makeup', 'Makeup Tools'],
//       'Haircare': ['Shampoo & Conditioner', 'Hair Treatments', 'Wigs', 'Hair Extensions', 'Styling Tools'],
//       'Fragrance': ['Perfumes', 'Body Sprays', 'Deodorants', 'Home Fragrance'],
//       'Bath & Body': ['Body Wash', 'Body Scrubs', 'Lotions', 'Soaps'],
//       'Men’s Grooming': ['Shaving', 'Beard Care', 'Hair Clippers', 'Grooming Kits'],
//       'Beauty Tools': ['Makeup Brushes', 'Hair Dryers', 'Straighteners', 'Nail Tools'],
//     },
//   },
//   'Health & Wellness': {
//     icon: '🩺', description: 'Wellness, medical supplies and fitness care', categories: {
//       'Medical Supplies': ['First Aid Kits', 'Thermometers', 'Blood Pressure Monitors', 'Medical Equipment'],
//       'Personal Health Devices': ['Glucometers', 'Pulse Oximeters', 'Scales', 'Health Monitors'],
//       'Mobility & Support': ['Wheelchairs', 'Walking Aids', 'Braces & Supports'],
//       'Wellness & Care': ['Massage Devices', 'Hot & Cold Therapy', 'Sleep Aids'],
//       'Optical & Hearing': ['Eyeglasses', 'Contact Lens Accessories', 'Hearing Accessories'],
//     },
//   },
//   'Sports & Outdoors': {
//     icon: '⚽', description: 'Sports gear, fitness and outdoor adventure', categories: {
//       'Fitness Equipment': ['Dumbbells', 'Treadmills', 'Exercise Bikes', 'Resistance Bands', 'Yoga Mats'],
//       'Team Sports': ['Football', 'Basketball', 'Volleyball', 'Rugby', 'Sports Jerseys'],
//       'Racket Sports': ['Tennis', 'Badminton', 'Table Tennis', 'Squash'],
//       'Outdoor Recreation': ['Camping Gear', 'Hiking Gear', 'Tents', 'Backpacks', 'Outdoor Tools'],
//       'Cycling': ['Bicycles', 'Helmets', 'Cycling Clothing', 'Bike Accessories'],
//       'Swimming & Water Sports': ['Swimwear', 'Goggles', 'Swimming Accessories', 'Water Sports Gear'],
//       'Sportswear': ['Training Clothes', 'Sports Shoes', 'Gym Bags', 'Protective Gear'],
//     },
//   },
//   'Automotive & Vehicles': {
//     icon: '🚗', description: 'Cars, motorcycles, parts and accessories', categories: {
//       'Cars': ['Sedans', 'SUVs', 'Hatchbacks', 'Coupes', 'Vans & Buses', 'Trucks'],
//       'Motorcycles': ['Motorbikes', 'Scooters', 'Tricycles', 'Motorcycle Accessories'],
//       'Vehicle Parts': ['Engine Parts', 'Brakes', 'Suspension', 'Electrical Parts', 'Body Parts'],
//       'Tyres & Wheels': ['Car Tyres', 'Motorcycle Tyres', 'Rims', 'Wheel Accessories'],
//       'Car Electronics': ['Car Audio', 'Dash Cameras', 'GPS & Tracking', 'Car Alarms'],
//       'Vehicle Accessories': ['Seat Covers', 'Floor Mats', 'Car Care', 'Lighting', 'Roof Racks'],
//       'Commercial Vehicles': ['Buses', 'Trucks', 'Vans', 'Heavy Equipment'],
//     },
//   },
//   'Food & Groceries': {
//     icon: '🛒', description: 'Foodstuffs, drinks and everyday groceries', categories: {
//       'Fresh Produce': ['Fruits', 'Vegetables', 'Tubers', 'Fresh Herbs'],
//       'Meat & Seafood': ['Beef', 'Chicken', 'Goat Meat', 'Fish', 'Seafood'],
//       'Grains & Staples': ['Rice', 'Beans', 'Garri & Cassava', 'Flour', 'Pasta', 'Cereals'],
//       'Cooking Essentials': ['Oils', 'Spices', 'Seasonings', 'Tomato Products', 'Condiments'],
//       'Snacks & Confectionery': ['Biscuits', 'Chocolates', 'Sweets', 'Chips', 'Nuts'],
//       'Beverages': ['Water', 'Juices', 'Soft Drinks', 'Tea & Coffee', 'Malt Drinks'],
//       'Packaged Foods': ['Canned Foods', 'Frozen Foods', 'Ready Meals', 'Breakfast Foods'],
//       'Bakery': ['Bread', 'Cakes', 'Pastries', 'Baking Supplies'],
//     },
//   },
//   'Baby & Kids': {
//     icon: '🧸', description: 'Baby essentials, children’s clothing and care', categories: {
//       'Baby Clothing': ['Bodysuits', 'Baby Sets', 'Sleepwear', 'Shoes & Socks'],
//       'Feeding': ['Feeding Bottles', 'Breast Pumps', 'High Chairs', 'Food Storage'],
//       'Baby Gear': ['Strollers', 'Car Seats', 'Baby Carriers', 'Playpens'],
//       'Nursery': ['Cots & Cribs', 'Changing Tables', 'Baby Bedding', 'Monitors'],
//       'Baby Care': ['Diapers', 'Wipes', 'Bath Products', 'Baby Grooming'],
//       'Kids Clothing & Shoes': ['Boys Clothing', 'Girls Clothing', 'School Shoes', 'Kids Sneakers'],
//       'Kids Accessories': ['School Bags', 'Kids Watches', 'Hair Accessories'],
//     },
//   },
//   'Toys, Games & Gaming': {
//     icon: '🎮', description: 'Toys, board games and video gaming', categories: {
//       'Action Figures & Dolls': ['Action Figures', 'Dolls', 'Doll Houses', 'Collectible Figures'],
//       'Educational Toys': ['Learning Toys', 'Building Blocks', 'Science Kits', 'Puzzles'],
//       'Outdoor Toys': ['Bicycles', 'Ride-on Toys', 'Slides & Swings', 'Water Toys'],
//       'Board & Card Games': ['Board Games', 'Playing Cards', 'Strategy Games', 'Party Games'],
//       'Video Games': ['PlayStation Games', 'Xbox Games', 'Nintendo Games', 'PC Games'],
//       'Gaming Consoles & Gear': ['PlayStation', 'Xbox', 'Nintendo', 'Gaming Chairs', 'Controllers'],
//       'Hobbies & Collectibles': ['Models & Collectibles', 'Trading Cards', 'Remote Control Toys'],
//     },
//   },
//   'Books, Education & Stationery': {
//     icon: '📚', description: 'Books, learning materials and office stationery', categories: {
//       'Books': ['Fiction', 'Non-fiction', 'Children’s Books', 'Religious Books', 'Business Books'],
//       'School & Learning': ['Textbooks', 'Workbooks', 'Exam Preparation', 'Learning Aids'],
//       'Office Stationery': ['Notebooks', 'Pens & Pencils', 'Paper', 'Files & Folders', 'Desk Supplies'],
//       'Art & School Supplies': ['Drawing Materials', 'Craft Supplies', 'School Sets'],
//       'Musical Learning': ['Music Books', 'Sheet Music', 'Learning Instruments'],
//     },
//   },
//   'Property & Real Estate': {
//     icon: '🏠', description: 'Property rentals, sales and commercial spaces', categories: {
//       'Residential For Sale': ['Houses', 'Apartments', 'Duplexes', 'Land & Plots'],
//       'Residential For Rent': ['Houses for Rent', 'Apartments for Rent', 'Short Lets', 'Rooms & Shared Spaces'],
//       'Commercial Property': ['Office Spaces', 'Shops', 'Warehouses', 'Hotels & Guest Houses'],
//       'Land & Development': ['Residential Land', 'Commercial Land', 'Agricultural Land'],
//     },
//   },
//   'Services': {
//     icon: '🛠️', description: 'Professional, home and business services', categories: {
//       'Home Services': ['Cleaning', 'Plumbing', 'Electrical Repairs', 'Painting', 'Carpentry'],
//       'Professional Services': ['Legal', 'Accounting', 'Consulting', 'Recruitment'],
//       'Technology Services': ['Web Development', 'Software Development', 'IT Support', 'Graphics & Design'],
//       'Events & Photography': ['Photography', 'Videography', 'Catering', 'Event Planning'],
//       'Transport & Logistics': ['Moving Services', 'Delivery', 'Car Hire', 'Haulage'],
//       'Education & Training': ['Tutoring', 'Skills Training', 'Online Classes', 'Test Preparation'],
//       'Beauty & Lifestyle Services': ['Hair Styling', 'Makeup', 'Spa & Massage', 'Fitness Coaching'],
//     },
//   },
//   'Garden, Tools & Industrial': {
//     icon: '🌱', description: 'Tools, gardening, construction and industrial supplies', categories: {
//       'Hand & Power Tools': ['Drills', 'Grinders', 'Saws', 'Tool Sets', 'Measuring Tools'],
//       'Building Materials': ['Cement', 'Roofing', 'Tiles', 'Paint', 'Plumbing Materials'],
//       'Garden & Outdoor': ['Plants', 'Seeds', 'Planters', 'Garden Tools', 'Watering Equipment'],
//       'Safety & Workwear': ['Safety Boots', 'Helmets', 'Gloves', 'Protective Clothing'],
//       'Industrial Equipment': ['Pumps', 'Compressors', 'Welding Equipment', 'Generators'],
//       'Electrical & Solar Supplies': ['Cables', 'Switches', 'Solar Panels', 'Batteries', 'Lighting'],
//     },
//   },
//   'Arts, Crafts & Musical Instruments': {
//     icon: '🎨', description: 'Creative supplies, instruments and handmade goods', categories: {
//       'Musical Instruments': ['Keyboards & Pianos', 'Guitars', 'Drums', 'Wind Instruments', 'Traditional Instruments'],
//       'Art Supplies': ['Paints', 'Canvas', 'Drawing Tools', 'Brushes', 'Sculpting Materials'],
//       'Crafts & Handmade': ['Handmade Décor', 'Beads & Jewellery Making', 'Sewing & Fabric', 'DIY Kits'],
//       'Music Equipment': ['Amplifiers', 'Mixers', 'Studio Equipment', 'DJ Equipment', 'Instrument Accessories'],
//     },
//   },
//   'Other': {
//     icon: '✨', description: 'More products that do not fit another category', categories: {
//       'Miscellaneous': ['Collectibles', 'Gift Items', 'Unclassified Products'],
//     },
//   },
// };


// // Keep every category label used by the product-upload form available in Shop.
// // This also preserves older Shop labels, so existing listings remain discoverable.
// const UPLOAD_CATEGORY_TAXONOMY = {
//   'Electronics': {
//     'Televisions': ['LED TVs', 'OLED TVs', 'QLED TVs', 'Smart TVs', 'Android TVs', 'Projectors', 'TV Accessories'],
//     'Audio & Sound': ['Speakers', 'Home Theatres', 'Soundbars', 'Headphones', 'Earphones', 'Microphones', 'Amplifiers', 'Radios'],
//     'Cameras & Photography': ['Digital Cameras', 'DSLR Cameras', 'Mirrorless Cameras', 'Action Cameras', 'Security Cameras', 'Camera Lenses', 'Camera Accessories'],
//     'Video Equipment': ['Projectors', 'Video Recorders', 'Streaming Devices', 'Video Accessories'],
//     'Accessories': ['Chargers', 'Power Banks', 'Cables', 'Adapters', 'Remote Controls', 'Batteries', 'Memory Cards'],
//     'Smart Home': ['Smart Lights', 'Smart Plugs', 'Smart Speakers', 'Smart Sensors', 'Smart Doorbells', 'Home Automation'],
//     'Gaming Electronics': ['Gaming Consoles', 'Gaming Controllers', 'VR Headsets', 'Gaming Accessories'],
//     'Other Electronics': ['Other Electronic Devices', 'Electronic Parts', 'Other Accessories'],
//   },

//   'Phones & Tablets': {
//     'Mobile Phones': ['Android Phones', 'iPhones', 'Basic Phones', 'Feature Phones', 'Refurbished Phones'],
//     'Tablets': ['Android Tablets', 'iPads', 'Windows Tablets', 'Kids Tablets', 'Drawing Tablets'],
//     'Phone Accessories': ['Phone Cases', 'Screen Protectors', 'Chargers', 'Power Banks', 'Phone Holders', 'Cables', 'Phone Batteries'],
//     'Smart Watches': ['Apple Watches', 'Samsung Watches', 'Fitness Watches', 'Other Smart Watches'],
//     'Phone Parts': ['Screens', 'Batteries', 'Charging Ports', 'Cameras', 'Phone Boards', 'Other Phone Parts'],
//     'Other Mobile Devices': ['Mobile Hotspots', 'Feature Devices', 'Other Mobile Accessories'],
//   },

//   'Computers & Accessories': {
//     'Laptops': ['Windows Laptops', 'MacBooks', 'Chromebooks', 'Gaming Laptops', 'Business Laptops', 'Laptop Parts'],
//     'Desktop Computers': ['Desktop PCs', 'All-in-One Computers', 'Gaming Desktops', 'Workstations', 'Mini PCs'],
//     'Computer Accessories': ['Keyboards', 'Mice', 'Monitors', 'Webcams', 'Laptop Bags', 'Laptop Stands', 'Cooling Pads'],
//     'Computer Components': ['Processors', 'Motherboards', 'RAM', 'Graphics Cards', 'Hard Drives', 'SSDs', 'Power Supplies', 'Computer Cases'],
//     'Networking': ['Routers', 'Modems', 'Switches', 'Network Cables', 'Wi-Fi Adapters', 'Range Extenders'],
//     'Printers & Scanners': ['Inkjet Printers', 'Laser Printers', 'Photocopiers', 'Scanners', 'Printer Ink', 'Toners'],
//     'Storage Devices': ['Flash Drives', 'External Hard Drives', 'Memory Cards', 'External SSDs'],
//     'Software': ['Operating Systems', 'Business Software', 'Security Software', 'Productivity Software', 'Other Software'],
//   },

//   'Fashion & Clothing': {
//     'Men Clothing': ['Shirts', 'T-Shirts', 'Trousers', 'Jeans', 'Shorts', 'Suits', 'Traditional Wear', 'Jackets', 'Underwear', 'Sportswear'],
//     'Women Clothing': ['Dresses', 'Tops', 'Blouses', 'Skirts', 'Trousers', 'Jeans', 'Jumpsuits', 'Traditional Wear', 'Jackets', 'Lingerie'],
//     'Unisex Clothing': ['T-Shirts', 'Hoodies', 'Sweatshirts', 'Jeans', 'Jackets', 'Tracksuits'],
//     'Children Clothing': ['Baby Clothes', 'Boys Clothing', 'Girls Clothing', 'School Uniforms', 'Children Traditional Wear'],
//     'Traditional & Cultural Wear': ['Ankara', 'Agbada', 'Kaftans', 'Senator Wear', 'Boubou', 'Native Blouses', 'Traditional Accessories'],
//     'Wedding & Occasion Wear': ['Wedding Dresses', 'Bridesmaid Dresses', 'Evening Gowns', 'Party Wear', 'Ceremonial Wear'],
//     'Fabric & Textiles': ['Ankara Fabrics', 'Lace Fabrics', 'Aso Oke', 'Cotton Fabrics', 'Silk Fabrics', 'Chiffon', 'Other Fabrics'],
//   },

//   'Shoes & Footwear': {
//     'Men Shoes': ['Sneakers', 'Formal Shoes', 'Loafers', 'Sandals', 'Slippers', 'Boots', 'Sports Shoes'],
//     'Women Shoes': ['Heels', 'Flats', 'Sneakers', 'Sandals', 'Slippers', 'Boots', 'Wedges'],
//     'Children Shoes': ['Baby Shoes', 'School Shoes', 'Children Sneakers', 'Sandals', 'Slippers'],
//     'Sports Footwear': ['Running Shoes', 'Football Boots', 'Basketball Shoes', 'Training Shoes', 'Hiking Boots'],
//     'Shoe Accessories': ['Shoe Care', 'Insoles', 'Laces', 'Shoe Racks', 'Shoe Storage'],
//   },

//   'Bags, Luggage & Accessories': {
//     'Bags': ['Handbags', 'Backpacks', 'School Bags', 'Laptop Bags', 'Travel Bags', 'Crossbody Bags', 'Tote Bags', 'Wallets'],
//     'Luggage': ['Suitcases', 'Travel Boxes', 'Travel Backpacks', 'Luggage Sets'],
//     'Fashion Accessories': ['Belts', 'Caps', 'Hats', 'Scarves', 'Sunglasses', 'Gloves', 'Ties'],
//     'Jewellery': ['Necklaces', 'Bracelets', 'Rings', 'Earrings', 'Anklets', 'Watches', 'Jewellery Sets'],
//     'Watches': ['Men Watches', 'Women Watches', 'Luxury Watches', 'Digital Watches', 'Smart Watches'],
//   },

//   'Home, Furniture & Decor': {
//     'Living Room Furniture': ['Sofas', 'Chairs', 'Coffee Tables', 'TV Stands', 'Shelves', 'Side Tables'],
//     'Bedroom Furniture': ['Beds', 'Wardrobes', 'Dressers', 'Bedside Tables', 'Mattresses', 'Bedroom Sets'],
//     'Dining Furniture': ['Dining Tables', 'Dining Chairs', 'Dining Sets', 'Bar Stools'],
//     'Office Furniture': ['Office Chairs', 'Office Desks', 'Filing Cabinets', 'Bookshelves', 'Reception Furniture'],
//     'Kitchen Furniture': ['Kitchen Cabinets', 'Kitchen Shelves', 'Kitchen Tables', 'Pantry Storage'],
//     'Home Decor': ['Wall Art', 'Mirrors', 'Rugs', 'Curtains', 'Cushions', 'Vases', 'Clocks', 'Decorative Items'],
//     'Lighting': ['Ceiling Lights', 'Chandeliers', 'Table Lamps', 'Floor Lamps', 'Wall Lights', 'Outdoor Lighting'],
//     'Home Storage': ['Storage Boxes', 'Shelves', 'Cabinets', 'Organizers', 'Laundry Baskets'],
//     'Bathroom Accessories': ['Bathroom Cabinets', 'Shower Accessories', 'Bathroom Mirrors', 'Towel Racks', 'Bath Mats'],
//   },

//   'Home Appliances': {
//     'Kitchen Appliances': ['Refrigerators', 'Freezers', 'Microwaves', 'Blenders', 'Mixers', 'Air Fryers', 'Toasters', 'Rice Cookers', 'Electric Kettles', 'Cookers'],
//     'Laundry Appliances': ['Washing Machines', 'Dryers', 'Irons', 'Steamers'],
//     'Cooling Appliances': ['Air Conditioners', 'Fans', 'Air Coolers', 'Air Purifiers'],
//     'Cleaning Appliances': ['Vacuum Cleaners', 'Pressure Washers', 'Steam Cleaners', 'Floor Cleaners'],
//     'Water Appliances': ['Water Dispensers', 'Water Purifiers', 'Water Heaters', 'Pumps'],
//     'Home Appliance Accessories': ['Appliance Parts', 'Remote Controls', 'Replacement Filters', 'Other Accessories'],
//   },

//   'Beauty & Personal Care': {
//     'Skincare': ['Face Creams', 'Moisturizers', 'Cleansers', 'Serums', 'Sunscreens', 'Face Masks', 'Body Lotions'],
//     'Makeup': ['Foundation', 'Powder', 'Lipsticks', 'Lip Gloss', 'Eyeshadow', 'Mascara', 'Makeup Brushes'],
//     'Hair Care': ['Shampoos', 'Conditioners', 'Hair Oils', 'Hair Creams', 'Wigs', 'Hair Extensions', 'Hair Accessories'],
//     'Hair Styling Tools': ['Hair Dryers', 'Straighteners', 'Curling Irons', 'Clippers', 'Trimmers'],
//     'Fragrances': ['Perfumes', 'Body Sprays', 'Deodorants', 'Essential Oils'],
//     'Nail Care': ['Nail Polish', 'Artificial Nails', 'Nail Kits', 'Nail Tools'],
//     'Bath & Body': ['Bath Soaps', 'Body Wash', 'Body Scrubs', 'Bath Sets', 'Personal Hygiene'],
//     'Beauty Equipment': ['Facial Machines', 'Makeup Mirrors', 'Beauty Chairs', 'Salon Equipment'],
//   },

//   'Health & Wellness': {
//     'Health Equipment': ['Blood Pressure Monitors', 'Thermometers', 'Glucometers', 'Nebulizers', 'Medical Scales'],
//     'Mobility & Support': ['Wheelchairs', 'Walking Sticks', 'Crutches', 'Support Braces', 'Mobility Aids'],
//     'First Aid': ['First Aid Kits', 'Bandages', 'Medical Dressings', 'Safety Supplies'],
//     'Fitness & Wellness': ['Massage Equipment', 'Yoga Accessories', 'Wellness Devices', 'Recovery Equipment'],
//     'Medical Supplies': ['Medical Consumables', 'Protective Equipment', 'Clinical Supplies', 'Other Medical Supplies'],
//   },

//   'Baby, Kids & Maternity': {
//     'Baby Clothing': ['Baby Bodysuits', 'Baby Dresses', 'Baby Sets', 'Baby Sleepwear', 'Baby Shoes'],
//     'Baby Feeding': ['Baby Bottles', 'Feeding Sets', 'Breast Pumps', 'Sterilizers', 'High Chairs'],
//     'Baby Nursery': ['Baby Cots', 'Cribs', 'Bassinets', 'Baby Mattresses', 'Changing Tables'],
//     'Baby Transport': ['Baby Strollers', 'Car Seats', 'Baby Carriers', 'Travel Systems'],
//     'Baby Care': ['Diapers', 'Wipes', 'Baby Bath Products', 'Baby Monitors', 'Baby Grooming'],
//     'Maternity': ['Maternity Dresses', 'Maternity Tops', 'Maternity Trousers', 'Nursing Wear', 'Maternity Accessories'],
//     'Kids Accessories': ['School Bags', 'Kids Watches', 'Hair Accessories', 'Kids Sunglasses'],
//   },

//   'Toys, Games & Gaming': {
//     'Toys': ['Educational Toys', 'Building Blocks', 'Dolls', 'Action Figures', 'Soft Toys', 'Remote Control Toys'],
//     'Outdoor Toys': ['Bicycles', 'Scooters', 'Ride-on Toys', 'Outdoor Play Sets', 'Slides'],
//     'Board Games': ['Board Games', 'Card Games', 'Puzzles', 'Family Games'],
//     'Video Games': ['PlayStation Games', 'Xbox Games', 'Nintendo Games', 'PC Games'],
//     'Gaming Consoles': ['PlayStation', 'Xbox', 'Nintendo Switch', 'Other Consoles'],
//     'Gaming Accessories': ['Controllers', 'Gaming Headsets', 'Gaming Chairs', 'Gaming Keyboards', 'Gaming Mice'],
//     'Musical & Learning Toys': ['Musical Toys', 'Science Kits', 'Learning Tablets', 'STEM Toys'],
//   },

//   'Sports & Outdoors': {
//     'Fitness Equipment': ['Treadmills', 'Exercise Bikes', 'Dumbbells', 'Weight Plates', 'Resistance Bands', 'Gym Benches'],
//     'Team Sports': ['Football Equipment', 'Basketball Equipment', 'Volleyball Equipment', 'Rugby Equipment'],
//     'Outdoor Recreation': ['Camping Gear', 'Hiking Gear', 'Tents', 'Sleeping Bags', 'Outdoor Backpacks'],
//     'Cycling': ['Bicycles', 'Mountain Bikes', 'Road Bikes', 'Bike Accessories', 'Helmets'],
//     'Swimming': ['Swimming Goggles', 'Swimwear', 'Swimming Accessories', 'Training Equipment'],
//     'Racket Sports': ['Tennis Equipment', 'Badminton Equipment', 'Table Tennis Equipment'],
//     'Sportswear': ['Sports Jerseys', 'Tracksuits', 'Sports Shorts', 'Sports Bras', 'Sports Socks'],
//     'Sports Accessories': ['Water Bottles', 'Sports Bags', 'Protective Gear', 'Fitness Trackers'],
//   },

//   'Food & Groceries': {
//     'Food Staples': ['Rice', 'Beans', 'Garri', 'Yam', 'Flour', 'Semolina', 'Pasta', 'Noodles'],
//     'Fresh Produce': ['Fruits', 'Vegetables', 'Tubers', 'Fresh Herbs'],
//     'Meat & Poultry': ['Beef', 'Chicken', 'Turkey', 'Goat Meat', 'Pork'],
//     'Fish & Seafood': ['Fresh Fish', 'Frozen Fish', 'Dried Fish', 'Seafood'],
//     'Dairy & Eggs': ['Milk', 'Cheese', 'Yoghurt', 'Butter', 'Eggs'],
//     'Drinks & Beverages': ['Water', 'Juices', 'Soft Drinks', 'Tea', 'Coffee', 'Malt Drinks'],
//     'Snacks & Confectionery': ['Biscuits', 'Chocolates', 'Sweets', 'Chips', 'Nuts'],
//     'Cooking Ingredients': ['Spices', 'Seasonings', 'Cooking Oil', 'Sauces', 'Condiments'],
//     'Bakery': ['Bread', 'Cakes', 'Pastries', 'Doughnuts', 'Baking Supplies'],
//     'Packaged & Canned Foods': ['Canned Foods', 'Packaged Meals', 'Breakfast Foods', 'Instant Foods'],
//   },

//   'Agriculture & Farming': {
//     'Farm Produce': ['Grains', 'Tubers', 'Vegetables', 'Fruits', 'Cash Crops'],
//     'Livestock': ['Poultry', 'Cattle', 'Goats', 'Sheep', 'Pigs', 'Fish'],
//     'Farm Equipment': ['Tractors', 'Ploughs', 'Harvesters', 'Irrigation Equipment', 'Sprayers'],
//     'Farm Tools': ['Cutlasses', 'Hoes', 'Shovels', 'Rakes', 'Pruning Tools'],
//     'Seeds & Seedlings': ['Crop Seeds', 'Vegetable Seeds', 'Fruit Seedlings', 'Tree Seedlings'],
//     'Animal Feed & Supplies': ['Poultry Feed', 'Fish Feed', 'Livestock Feed', 'Animal Housing'],
//     'Fertilizers & Soil Care': ['Organic Fertilizers', 'Chemical Fertilizers', 'Soil Enhancers', 'Compost'],
//     'Agricultural Processing': ['Grinding Machines', 'Threshers', 'Dryers', 'Processing Equipment'],
//   },

//   'Automobiles & Vehicles': {
//     'Cars': ['Sedan', 'SUV', 'Hatchback', 'Coupe', 'Wagon', 'Pickup', 'Luxury Cars'],
//     'Motorcycles': ['Motorbikes', 'Scooters', 'Tricycles', 'Electric Motorcycles'],
//     'Commercial Vehicles': ['Buses', 'Trucks', 'Vans', 'Buses & Coasters'],
//     'Vehicle Parts': ['Engine Parts', 'Body Parts', 'Suspension Parts', 'Brakes', 'Transmission Parts', 'Electrical Parts'],
//     'Car Accessories': ['Car Mats', 'Seat Covers', 'Car Cameras', 'Car Chargers', 'Car Audio', 'Car Organizers'],
//     'Tyres & Wheels': ['Car Tyres', 'Motorcycle Tyres', 'Rims', 'Alloy Wheels', 'Wheel Accessories'],
//     'Vehicle Care': ['Car Cleaning', 'Polishes', 'Car Wash Equipment', 'Vehicle Maintenance Tools'],
//     'Automotive Electronics': ['Car Stereos', 'GPS Devices', 'Dash Cameras', 'Parking Sensors', 'Car Alarms'],
//     'Vehicle Rentals': ['Car Hire', 'Bus Hire', 'Truck Hire', 'Motorcycle Hire'],
//   },

//   'Property & Real Estate': {
//     'Residential Properties': ['Houses for Sale', 'Houses for Rent', 'Apartments for Sale', 'Apartments for Rent', 'Duplexes', 'Bungalows'],
//     'Commercial Properties': ['Office Spaces', 'Shops', 'Warehouses', 'Commercial Buildings', 'Hotels'],
//     'Land & Plots': ['Residential Land', 'Commercial Land', 'Agricultural Land', 'Industrial Land'],
//     'Short Let & Vacation': ['Short Let Apartments', 'Holiday Homes', 'Serviced Apartments', 'Guest Houses'],
//     'Property Development': ['New Developments', 'Estate Projects', 'Building Projects'],
//     'Property Services': ['Property Management', 'Real Estate Consultancy', 'Property Valuation', 'Property Inspection'],
//   },

//   'Industrial & Commercial Equipment': {
//     'Industrial Machinery': ['Generators', 'Compressors', 'Welding Machines', 'CNC Machines', 'Production Machines'],
//     'Construction Equipment': ['Excavators', 'Bulldozers', 'Cranes', 'Concrete Mixers', 'Scaffolding'],
//     'Power & Electrical Equipment': ['Generators', 'Transformers', 'Inverters', 'Solar Equipment', 'Electrical Panels'],
//     'Safety Equipment': ['Safety Boots', 'Hard Hats', 'Protective Clothing', 'Safety Goggles', 'Fire Extinguishers'],
//     'Tools & Hardware': ['Power Tools', 'Hand Tools', 'Drills', 'Grinders', 'Wrenches', 'Tool Sets'],
//     'Office & Commercial Equipment': ['POS Machines', 'Cash Registers', 'Barcode Scanners', 'Office Machines'],
//     'Packaging Equipment': ['Packaging Machines', 'Sealing Machines', 'Label Printers', 'Packaging Materials'],
//     'Restaurant & Catering Equipment': ['Commercial Ovens', 'Freezers', 'Industrial Mixers', 'Kitchen Equipment'],
//   },

//   'Building, Construction & Plumbing': {
//     'Building Materials': ['Cement', 'Blocks', 'Bricks', 'Roofing Sheets', 'Tiles', 'Glass'],
//     'Plumbing': ['Pipes', 'Fittings', 'Taps', 'Water Tanks', 'Water Pumps', 'Bathroom Fixtures'],
//     'Electrical Materials': ['Cables', 'Sockets', 'Switches', 'Circuit Breakers', 'Lighting Materials'],
//     'Doors & Windows': ['Security Doors', 'Wooden Doors', 'Aluminium Windows', 'Glass Doors', 'Window Accessories'],
//     'Paints & Finishes': ['Wall Paints', 'Wood Paints', 'Primers', 'Varnishes', 'Wallpapers'],
//     'Flooring & Tiles': ['Ceramic Tiles', 'Porcelain Tiles', 'Marble', 'Vinyl Flooring', 'Wood Flooring'],
//     'Roofing & Ceiling': ['Roofing Sheets', 'Ceiling Boards', 'Roof Accessories', 'Insulation'],
//   },

//   'Books, Education & Stationery': {
//     'Books': ['Fiction', 'Non-Fiction', 'Textbooks', 'Children Books', 'Religious Books', 'Business Books'],
//     'School Supplies': ['Notebooks', 'Pens', 'Pencils', 'School Bags', 'Geometry Sets', 'Art Supplies'],
//     'Office Stationery': ['Paper', 'Files', 'Folders', 'Staplers', 'Office Organizers'],
//     'Educational Materials': ['Learning Charts', 'Teaching Aids', 'Educational Kits', 'Study Materials'],
//     'Musical Education': ['Music Books', 'Music Learning Kits', 'Sheet Music'],
//     'Professional & Exam Materials': ['Exam Preparation', 'Professional Study Guides', 'Past Questions'],
//   },

//   'Arts, Crafts & Musical Instruments': {
//     'Musical Instruments': ['Keyboards', 'Pianos', 'Guitars', 'Drums', 'Violins', 'Wind Instruments'],
//     'Studio & Music Equipment': ['Mixers', 'Audio Interfaces', 'Studio Monitors', 'Microphones', 'DJ Equipment'],
//     'Art Supplies': ['Paints', 'Brushes', 'Canvases', 'Drawing Pencils', 'Easels'],
//     'Handmade Crafts': ['Handmade Jewellery', 'Decorative Crafts', 'Wood Crafts', 'Textile Crafts'],
//     'Photography & Art': ['Art Prints', 'Photographs', 'Paintings', 'Sculptures'],
//     'Craft Materials': ['Beads', 'Threads', 'Yarns', 'Fabrics', 'Craft Tools'],
//   },

//   'Pets & Animals': {
//     'Dogs': ['Puppies', 'Adult Dogs', 'Dog Food', 'Dog Accessories', 'Dog Grooming'],
//     'Cats': ['Kittens', 'Adult Cats', 'Cat Food', 'Cat Accessories', 'Cat Litter'],
//     'Birds': ['Parrots', 'Pet Birds', 'Bird Cages', 'Bird Food'],
//     'Fish & Aquatics': ['Aquarium Fish', 'Fish Tanks', 'Aquarium Equipment', 'Fish Food'],
//     'Other Pets': ['Rabbits', 'Hamsters', 'Turtles', 'Other Small Pets'],
//     'Pet Accessories': ['Pet Beds', 'Pet Carriers', 'Leashes', 'Collars', 'Feeding Bowls'],
//     'Pet Services': ['Pet Grooming', 'Pet Boarding', 'Pet Training', 'Veterinary Services'],
//   },

//   'Services': {
//     'Home Services': ['Cleaning', 'Plumbing', 'Electrical Repairs', 'Painting', 'Carpentry', 'Gardening'],
//     'Professional Services': ['Legal Services', 'Accounting', 'Consulting', 'Business Registration', 'Tax Services'],
//     'Technology Services': ['Web Development', 'Software Development', 'IT Support', 'Cybersecurity', 'Data Services'],
//     'Design & Creative Services': ['Graphic Design', 'UI/UX Design', 'Photography', 'Video Editing', 'Animation'],
//     'Marketing & Advertising': ['Digital Marketing', 'Social Media Management', 'SEO', 'Advertising', 'Branding'],
//     'Education & Training': ['Tutoring', 'Online Courses', 'Vocational Training', 'Corporate Training'],
//     'Transport & Logistics': ['Moving Services', 'Delivery', 'Haulage', 'Courier Services'],
//     'Events & Entertainment': ['Event Planning', 'Catering', 'DJ Services', 'MC Services', 'Live Entertainment'],
//     'Beauty Services': ['Hair Styling', 'Barbing', 'Makeup', 'Nail Services', 'Spa Services'],
//     'Automotive Services': ['Car Repairs', 'Car Wash', 'Auto Electrical', 'Vehicle Inspection'],
//     'Other Services': ['General Services', 'Repairs', 'Maintenance', 'Other Professional Services'],
//   },

//   'Travel, Tourism & Hospitality': {
//     'Travel Services': ['Flight Booking', 'Travel Packages', 'Visa Assistance', 'Travel Consultancy'],
//     'Accommodation': ['Hotels', 'Guest Houses', 'Resorts', 'Lodges'],
//     'Tours & Experiences': ['City Tours', 'Adventure Tours', 'Cultural Tours', 'Excursions'],
//     'Hospitality Equipment': ['Hotel Furniture', 'Restaurant Equipment', 'Hotel Supplies'],
//   },

//   'Office & Business Supplies': {
//     'Office Furniture': ['Office Chairs', 'Office Desks', 'Cabinets', 'Conference Tables'],
//     'Office Machines': ['Printers', 'Scanners', 'Photocopiers', 'Shredders'],
//     'Business Equipment': ['POS Systems', 'Cash Registers', 'Barcode Scanners', 'Queue Systems'],
//     'Office Supplies': ['Paper', 'Files', 'Writing Materials', 'Desk Accessories'],
//     'Packaging & Shipping': ['Cartons', 'Envelopes', 'Packaging Tape', 'Shipping Bags'],
//   },

//   'Security & Safety': {
//     'Security Systems': ['CCTV Cameras', 'Alarm Systems', 'Access Control', 'Intercom Systems'],
//     'Security Accessories': ['Locks', 'Safes', 'Door Locks', 'Security Sensors'],
//     'Fire Safety': ['Fire Extinguishers', 'Smoke Detectors', 'Fire Alarms', 'Fire Blankets'],
//     'Personal Safety': ['Safety Helmets', 'Protective Clothing', 'Safety Boots', 'Safety Gloves'],
//   },

//   'Renewable Energy & Solar': {
//     'Solar Panels': ['Monocrystalline Panels', 'Polycrystalline Panels', 'Flexible Solar Panels'],
//     'Solar Inverters': ['Hybrid Inverters', 'Off-grid Inverters', 'Grid-tied Inverters'],
//     'Batteries & Storage': ['Lithium Batteries', 'Gel Batteries', 'Tubular Batteries', 'Battery Accessories'],
//     'Solar Accessories': ['Charge Controllers', 'Solar Cables', 'Mounting Structures', 'Solar Lights'],
//     'Power Backup': ['UPS Systems', 'Inverter Systems', 'Portable Power Stations'],
//   },

//   'Garden, Outdoor & Pet Supplies': {
//     'Garden Equipment': ['Lawn Mowers', 'Trimmers', 'Hoses', 'Sprinklers', 'Garden Tools'],
//     'Plants & Gardening': ['Indoor Plants', 'Outdoor Plants', 'Seeds', 'Pots', 'Planters'],
//     'Outdoor Furniture': ['Garden Chairs', 'Patio Sets', 'Outdoor Tables', 'Hammocks'],
//     'Outdoor Living': ['Barbecue Equipment', 'Outdoor Tents', 'Umbrellas', 'Outdoor Decor'],
//   },

//   'Other Products': {
//     'Collectibles': ['Antiques', 'Coins', 'Stamps', 'Memorabilia', 'Collectible Figures'],
//     'Gifts & Occasions': ['Gift Sets', 'Party Supplies', 'Greeting Cards', 'Gift Wrapping'],
//     'Religious Items': ['Religious Books', 'Decorative Items', 'Accessories', 'Other Religious Items'],
//     'Miscellaneous': ['General Items', 'Uncategorized Products', 'Other Products'],
//   },
// };

// const CATEGORY_TAXONOMY = (() => {
//   const merged = {};

//   Object.entries(SHOP_CATEGORY_TAXONOMY).forEach(([mainCategory, details]) => {
//     merged[mainCategory] = {
//       ...details,
//       categories: Object.fromEntries(
//         Object.entries(details.categories || {}).map(([category, subcategories]) => [
//           category,
//           [...subcategories],
//         ])
//       ),
//     };
//   });

//   Object.entries(UPLOAD_CATEGORY_TAXONOMY).forEach(([mainCategory, categories]) => {
//     const current = merged[mainCategory] || {
//       icon: '🛍️',
//       description: `Browse ${mainCategory.toLowerCase()}`,
//       categories: {},
//     };

//     Object.entries(categories).forEach(([category, subcategories]) => {
//       current.categories[category] = [
//         ...new Set([
//           ...(current.categories[category] || []),
//           ...subcategories,
//         ]),
//       ];
//     });

//     merged[mainCategory] = current;
//   });

//   return merged;
// })();

// const normalizeCategory = (value) => String(value || '').trim().toLowerCase();

// const ShopPage = () => {
//   const [searchParams, setSearchParams] = useSearchParams();
//   const { user } = useAuthStore();

//   const initialProductType =
//     searchParams.get('discounted') === 'true'
//       ? 'discounted'
//       : searchParams.get('promoted') === 'true' ||
//         searchParams.get('boosted') === 'true'
//         ? 'boosted'
//         : 'all';

//   const initialSearch = searchParams.get('search') || '';

//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [loadingMore, setLoadingMore] = useState(false);
//   const [initialLoading, setInitialLoading] = useState(true);
//   const [hasMore, setHasMore] = useState(false);

//   const [page, setPage] = useState(1);
//   const [viewMode, setViewMode] = useState('grid');
//   const [showFilters, setShowFilters] = useState(false);

//   const [searchQuery, setSearchQuery] = useState(initialSearch);
//   const [debouncedSearch, setDebouncedSearch] =
//     useState(initialSearch);

//   const [productType, setProductType] =
//     useState(initialProductType);

//   const [filters, setFilters] = useState({
//     mainCategory: searchParams.get('main_category') || '',
//     category: searchParams.get('category') || '',
//     subcategory: searchParams.get('subcategory') || '',
//     minPrice: '',
//     maxPrice: '',
//     condition: '',
//     sort: 'newest',
//   });

//   const [likedProducts, setLikedProducts] = useState(new Set());
//   const [imageErrors, setImageErrors] = useState({});
//   const [totalCount, setTotalCount] = useState(null);

//   const latestRequestId = useRef(0);
//   const lastQueryKey = useRef(null);

//   const [categoryLevel, setCategoryLevel] = useState(
//     searchParams.get('subcategory') && searchParams.get('main_category') && searchParams.get('category') ? 'subcategories' :
//       searchParams.get('main_category') ? (searchParams.get('category') ? 'subcategories' : 'categories') : 'main'
//   );
//   const [categorySearch, setCategorySearch] = useState('');

//   const mainCategoryNames = Object.keys(CATEGORY_TAXONOMY);
//   const selectedMain = CATEGORY_TAXONOMY[filters.mainCategory];
//   const selectedCategorySubcategories = selectedMain?.categories?.[filters.category] || [];
//   const visibleMainCategories = mainCategoryNames.filter((name) =>
//     `${name} ${CATEGORY_TAXONOMY[name].description}`.toLowerCase().includes(categorySearch.toLowerCase())
//   );
//   const visibleCategories = Object.keys(selectedMain?.categories || {}).filter((name) =>
//     name.toLowerCase().includes(categorySearch.toLowerCase())
//   );
//   const visibleSubcategories = selectedCategorySubcategories.filter((name) =>
//     name.toLowerCase().includes(categorySearch.toLowerCase())
//   );

//   const chooseMainCategory = (name) => {
//     setFilters((previous) => ({ ...previous, mainCategory: name, category: '', subcategory: '' }));
//     setCategorySearch('');
//     setCategoryLevel('categories');
//   };

//   const chooseCategory = (name) => {
//     setFilters((previous) => ({ ...previous, category: name, subcategory: '' }));
//     setCategorySearch('');
//     setCategoryLevel('subcategories');
//   };

//   const chooseSubcategory = (name) => {
//     setFilters((previous) => ({ ...previous, subcategory: name }));
//     setCategorySearch('');
//   };

//   const viewAllAtCurrentLevel = () => {
//     if (categoryLevel === 'main') {
//       setFilters((previous) => ({ ...previous, mainCategory: '', category: '', subcategory: '' }));
//     } else if (categoryLevel === 'categories') {
//       setFilters((previous) => ({ ...previous, category: '', subcategory: '' }));
//     } else {
//       setFilters((previous) => ({ ...previous, subcategory: '' }));
//     }
//   };


//   const conditions = [
//     { value: '', label: 'Any Condition' },
//     { value: 'new', label: 'Brand New' },
//     { value: 'like_new', label: 'Like New' },
//     { value: 'good', label: 'Good' },
//     { value: 'fair', label: 'Fair' },
//   ];

//   const sortOptions = [
//     { value: 'newest', label: 'Newest First' },
//     { value: 'price_asc', label: 'Price: Low to High' },
//     { value: 'price_desc', label: 'Price: High to Low' },
//     { value: 'popular', label: 'Most Popular' },
//   ];

//   // Debounce search input.
//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setDebouncedSearch(searchQuery.trim());
//     }, 500);

//     return () => clearTimeout(timer);
//   }, [searchQuery]);

//   const formatPrice = (price) => {
//     const amount = Number(price);

//     if (!Number.isFinite(amount)) {
//       return 'Price unavailable';
//     }

//     return new Intl.NumberFormat('en-NG', {
//       style: 'currency',
//       currency: 'NGN',
//       minimumFractionDigits: 0,
//       maximumFractionDigits: 0,
//     }).format(amount);
//   };

//   // ─────────────────────────────────────────────────────────────
//   // LOAD PRODUCTS
//   // ─────────────────────────────────────────────────────────────

//   const loadProducts = useCallback(async () => {
//     const requestId = ++latestRequestId.current;
//     const requestedPage = page;

//     if (requestedPage === 1) {
//       setLoading(true);
//       setLoadingMore(false);
//     } else {
//       setLoadingMore(true);
//     }

//     try {
//       let fetchedProducts = [];
//       let total = null;

//       if (productType === 'discounted') {
//         // Discount mode: load public products, then retain active deals.
//         const response = await productsService.getProducts({ sort: 'newest' });
//         const extracted = extractProducts(response);
//         let filteredProducts = extracted.products.filter(hasActiveDiscount);

//         // Apply all three levels of the category hierarchy.
//         if (filters.mainCategory) {
//           filteredProducts = filteredProducts.filter((product) =>
//             normalizeCategory(product.main_category || product.category) === normalizeCategory(filters.mainCategory)
//           );
//         }
//         if (filters.category) {
//           filteredProducts = filteredProducts.filter((product) =>
//             normalizeCategory(product.category) === normalizeCategory(filters.category)
//           );
//         }
//         if (filters.subcategory) {
//           filteredProducts = filteredProducts.filter((product) =>
//             normalizeCategory(product.subcategory) === normalizeCategory(filters.subcategory)
//           );
//         }

//         // Search filter.
//         if (debouncedSearch) {
//           filteredProducts = filteredProducts.filter((product) =>
//             getProductSearchText(product).includes(debouncedSearch.toLowerCase())
//           );
//         }

//         // Price filters use the discounted price in deals mode.
//         if (filters.minPrice !== '') {
//           filteredProducts = filteredProducts.filter(
//             (product) => getComparablePrice(product, true) >= Number(filters.minPrice)
//           );
//         }

//         if (filters.maxPrice !== '') {
//           filteredProducts = filteredProducts.filter(
//             (product) => getComparablePrice(product, true) <= Number(filters.maxPrice)
//           );
//         }

//         // Condition filter.
//         if (filters.condition) {
//           filteredProducts = filteredProducts.filter(
//             (product) =>
//               String(product.condition || '').toLowerCase() ===
//               filters.condition.toLowerCase()
//           );
//         }

//         // Sorting for discounted listings.
//         if (filters.sort === 'price_asc') {
//           filteredProducts.sort(
//             (a, b) => getComparablePrice(a, true) - getComparablePrice(b, true)
//           );
//         } else if (filters.sort === 'price_desc') {
//           filteredProducts.sort(
//             (a, b) => getComparablePrice(b, true) - getComparablePrice(a, true)
//           );
//         } else if (filters.sort === 'popular') {
//           filteredProducts.sort((a, b) => {
//             const popularityA = Number(a.views || 0) + Number(a.likes_count || 0) * 10;
//             const popularityB = Number(b.views || 0) + Number(b.likes_count || 0) * 10;
//             return popularityB - popularityA;
//           });
//         } else {
//           filteredProducts.sort((a, b) =>
//             new Date(b.created_at || 0).getTime() -
//             new Date(a.created_at || 0).getTime()
//           );
//         }

//         total = filteredProducts.length;
//         const start = (requestedPage - 1) * PAGE_SIZE;
//         fetchedProducts = filteredProducts.slice(start, start + PAGE_SIZE);

//         if (requestId !== latestRequestId.current) return;
//         setHasMore(start + fetchedProducts.length < total);
//       } else if (productType === 'boosted') {
//         // Load boosted products from the dedicated premium endpoint.
//         const response =
//           await productsService.getBoostedProducts();

//         const extracted = extractProducts(response);

//         let filteredProducts = extracted.products;

//         // Remove duplicates.
//         const uniqueProducts = [];
//         const seenIds = new Set();

//         for (const product of filteredProducts) {
//           const id = getProductId(product);

//           if (id !== undefined && id !== null) {
//             const key = String(id);

//             if (seenIds.has(key)) continue;

//             seenIds.add(key);
//           }

//           uniqueProducts.push(product);
//         }

//         filteredProducts = uniqueProducts;

//         // Apply all three levels of the category hierarchy.
//         if (filters.mainCategory) {
//           filteredProducts = filteredProducts.filter((product) =>
//             normalizeCategory(product.main_category || product.category) === normalizeCategory(filters.mainCategory)
//           );
//         }
//         if (filters.category) {
//           filteredProducts = filteredProducts.filter((product) =>
//             normalizeCategory(product.category) === normalizeCategory(filters.category)
//           );
//         }
//         if (filters.subcategory) {
//           filteredProducts = filteredProducts.filter((product) =>
//             normalizeCategory(product.subcategory) === normalizeCategory(filters.subcategory)
//           );
//         }

//         // Search filter.
//         if (debouncedSearch) {
//           filteredProducts = filteredProducts.filter((product) =>
//             getProductSearchText(product).includes(
//               debouncedSearch.toLowerCase()
//             )
//           );
//         }

//         // Minimum price.
//         if (filters.minPrice !== '') {
//           filteredProducts = filteredProducts.filter(
//             (product) =>
//               getProductPrice(product) >=
//               Number(filters.minPrice)
//           );
//         }

//         // Maximum price.
//         if (filters.maxPrice !== '') {
//           filteredProducts = filteredProducts.filter(
//             (product) =>
//               getProductPrice(product) <=
//               Number(filters.maxPrice)
//           );
//         }

//         // Condition.
//         if (filters.condition) {
//           filteredProducts = filteredProducts.filter(
//             (product) =>
//               String(product.condition || '').toLowerCase() ===
//               filters.condition.toLowerCase()
//           );
//         }

//         // Sort boosted listings.
//         if (filters.sort === 'price_asc') {
//           filteredProducts.sort(
//             (a, b) =>
//               getProductPrice(a) - getProductPrice(b)
//           );
//         } else if (filters.sort === 'price_desc') {
//           filteredProducts.sort(
//             (a, b) =>
//               getProductPrice(b) - getProductPrice(a)
//           );
//         } else if (filters.sort === 'popular') {
//           filteredProducts.sort((a, b) => {
//             const popularityA =
//               Number(a.views || 0) +
//               Number(a.likes_count || 0) * 10;

//             const popularityB =
//               Number(b.views || 0) +
//               Number(b.likes_count || 0) * 10;

//             return popularityB - popularityA;
//           });
//         } else {
//           filteredProducts.sort((a, b) => {
//             const dateA = new Date(
//               a.boosted_at || a.created_at || 0
//             ).getTime();

//             const dateB = new Date(
//               b.boosted_at || b.created_at || 0
//             ).getTime();

//             return dateB - dateA;
//           });
//         }

//         total = filteredProducts.length;

//         // Boosted endpoint returns the available boosted list;
//         // paginate that list locally.
//         const start = (requestedPage - 1) * PAGE_SIZE;

//         fetchedProducts = filteredProducts.slice(
//           start,
//           start + PAGE_SIZE
//         );

//         if (requestId !== latestRequestId.current) return;

//         setHasMore(start + fetchedProducts.length < total);
//       } else {
//         /*
//          * NORMAL SHOP:
//          * Do not send limit: 20.
//          * Backend returns all matching approved products when limit omitted.
//          */
//         const params = {
//           sort: filters.sort,
//         };

//         if (filters.mainCategory) {
//           params.main_category = filters.mainCategory;
//         }

//         if (filters.category) {
//           params.category = filters.category;
//         }

//         if (filters.subcategory) {
//           params.subcategory = filters.subcategory;
//         }

//         if (filters.minPrice !== '') {
//           params.min_price = filters.minPrice;
//         }

//         if (filters.maxPrice !== '') {
//           params.max_price = filters.maxPrice;
//         }

//         if (filters.condition) {
//           params.condition = filters.condition;
//         }

//         if (debouncedSearch) {
//           params.search = debouncedSearch;
//         }

//         const response =
//           await productsService.getProducts(params);

//         const extracted = extractProducts(response);

//         fetchedProducts = extracted.products;

//         total =
//           extracted.total !== null
//             ? extracted.total
//             : fetchedProducts.length;

//         if (requestId !== latestRequestId.current) return;

//         // Normal Shop loaded the complete matching response.
//         setHasMore(false);
//       }

//       if (requestId !== latestRequestId.current) return;

//       // Deduplicate and replace or append products.
//       setProducts((previous) => {
//         const base =
//           requestedPage === 1 ? [] : previous;

//         const existingIds = new Set(
//           base
//             .map(getProductId)
//             .filter((id) => id !== undefined && id !== null)
//             .map(String)
//         );

//         const uniqueNewProducts = fetchedProducts.filter(
//           (product) => {
//             const id = getProductId(product);

//             if (id === undefined || id === null) {
//               return true;
//             }

//             const key = String(id);

//             if (existingIds.has(key)) return false;

//             existingIds.add(key);
//             return true;
//           }
//         );

//         return [...base, ...uniqueNewProducts];
//       });

//       setTotalCount(total);
//     } catch (error) {
//       if (requestId !== latestRequestId.current) return;

//       console.error('Failed to load products:', error);

//       toast.error(
//         error?.response?.data?.detail ||
//           'Failed to load products'
//       );
//     } finally {
//       if (requestId === latestRequestId.current) {
//         setLoading(false);
//         setLoadingMore(false);
//         setInitialLoading(false);
//       }
//     }
//   }, [page, filters, debouncedSearch, productType]);

//   // Reset pagination and reload when filters change.
//   useEffect(() => {
//     const queryKey = JSON.stringify({
//       search: debouncedSearch,
//       filters,
//       productType,
//     });

//     if (lastQueryKey.current !== queryKey) {
//       lastQueryKey.current = queryKey;

//       if (page !== 1) {
//         setPage(1);
//         return;
//       }
//     }

//     loadProducts();
//   }, [
//     page,
//     filters,
//     debouncedSearch,
//     productType,
//     loadProducts,
//   ]);

//   // ─────────────────────────────────────────────────────────────
//   // LIKE PRODUCTS
//   // ─────────────────────────────────────────────────────────────

//   const handleLike = async (productId) => {
//     if (!user) {
//       toast.error('Please log in to like products');
//       return;
//     }

//     const alreadyLiked = likedProducts.has(productId);

//     try {
//       if (alreadyLiked) {
//         await productsService.unlikeProduct(productId);

//         setLikedProducts((previous) => {
//           const updated = new Set(previous);
//           updated.delete(productId);
//           return updated;
//         });

//         setProducts((previous) =>
//           previous.map((product) =>
//             getProductId(product) === productId
//               ? {
//                   ...product,
//                   likes_count: Math.max(
//                     0,
//                     Number(product.likes_count || 0) - 1
//                   ),
//                 }
//               : product
//           )
//         );
//       } else {
//         await productsService.likeProduct(productId);

//         setLikedProducts((previous) =>
//           new Set([...previous, productId])
//         );

//         setProducts((previous) =>
//           previous.map((product) =>
//             getProductId(product) === productId
//               ? {
//                   ...product,
//                   likes_count:
//                     Number(product.likes_count || 0) + 1,
//                 }
//               : product
//           )
//         );
//       }
//     } catch (error) {
//       console.error('Failed to like or unlike product:', error);

//       toast.error(
//         error?.response?.data?.detail || 'Action failed'
//       );
//     }
//   };

//   const handleImageError = (productId) => {
//     setImageErrors((previous) => ({
//       ...previous,
//       [productId]: true,
//     }));
//   };

//   // ─────────────────────────────────────────────────────────────
//   // FILTERS
//   // ─────────────────────────────────────────────────────────────

//   const resetFilters = () => {
//     setFilters({
//       mainCategory: '',
//       category: '',
//       subcategory: '',
//       minPrice: '',
//       maxPrice: '',
//       condition: '',
//       sort: 'newest',
//     });

//     setSearchQuery('');
//     setDebouncedSearch('');
//     setCategorySearch('');
//     setCategoryLevel('main');
//     setProductType((previous) =>
//       previous === 'discounted' ? 'discounted' : 'all'
//     );
//   };

//   const updateFilter = (key, value) => {
//     setFilters((previous) => ({
//       ...previous,
//       [key]: value,
//     }));
//   };

//   // Keep category selections shareable through the Shop URL.
//   useEffect(() => {
//     setSearchParams((previous) => {
//       const next = new URLSearchParams(previous);
//       const categoryParams = {
//         main_category: filters.mainCategory,
//         category: filters.category,
//         subcategory: filters.subcategory,
//       };

//       Object.entries(categoryParams).forEach(([key, value]) => {
//         if (value) next.set(key, value);
//         else next.delete(key);
//       });

//       return next;
//     }, { replace: true });
//   }, [filters.mainCategory, filters.category, filters.subcategory, setSearchParams]);

//   const applyFilters = () => {
//     if (
//       filters.minPrice !== '' &&
//       Number(filters.minPrice) < 0
//     ) {
//       toast.error('Minimum price cannot be negative');
//       return;
//     }

//     if (
//       filters.maxPrice !== '' &&
//       Number(filters.maxPrice) < 0
//     ) {
//       toast.error('Maximum price cannot be negative');
//       return;
//     }

//     if (
//       filters.minPrice !== '' &&
//       filters.maxPrice !== '' &&
//       Number(filters.minPrice) > Number(filters.maxPrice)
//     ) {
//       toast.error('Minimum price cannot exceed maximum price');
//       return;
//     }

//     setShowFilters(false);
//   };

//   // Infinite scroll is used for boosted and discounted listings.
//   const handleScroll = useCallback(() => {
//     if (
//       (productType !== 'boosted' && productType !== 'discounted') ||
//       loading ||
//       loadingMore ||
//       !hasMore
//     ) {
//       return;
//     }

//     const scrollTop =
//       window.scrollY || document.documentElement.scrollTop;

//     const scrollHeight =
//       document.documentElement.scrollHeight;

//     const clientHeight = window.innerHeight;

//     if (scrollTop + clientHeight >= scrollHeight - 500) {
//       setPage((previous) => previous + 1);
//     }
//   }, [productType, loading, loadingMore, hasMore]);

//   useEffect(() => {
//     window.addEventListener('scroll', handleScroll, {
//       passive: true,
//     });

//     return () => {
//       window.removeEventListener('scroll', handleScroll);
//     };
//   }, [handleScroll]);

//   // ─────────────────────────────────────────────────────────────
//   // INITIAL LOADING
//   // ─────────────────────────────────────────────────────────────

//   if (initialLoading) {
//     return (
//       <div className="flex min-h-[60vh] items-center justify-center bg-white dark:bg-black transition-colors">
//         <Loader2 className="h-12 w-12 animate-spin text-brand-orange" />
//       </div>
//     );
//   }

//   // ─────────────────────────────────────────────────────────────
//   // SHOP PAGE
//   // ─────────────────────────────────────────────────────────────

//   return (
//     <div className="min-h-screen bg-white text-gray-900 dark:bg-black dark:text-white transition-colors duration-300">
//       <header className="sticky top-0 z-40 border-b border-gray-200 dark:border-gray-800 bg-white/95 dark:bg-black/95 backdrop-blur-sm transition-colors">
//         <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
//           <div className="flex flex-col items-center justify-between gap-4 lg:flex-row">
//             <div className="flex w-full items-center space-x-3 lg:w-auto">
//               <h1 className="whitespace-nowrap bg-gradient-to-r from-brand-orange to-orange-500 bg-clip-text text-2xl font-bold text-transparent">
//                 {productType === 'discounted' ? 'Discount Deals' : 'Shop'}
//               </h1>

//               <button
//                 type="button"
//                 aria-label="Grid view"
//                 aria-pressed={viewMode === 'grid'}
//                 onClick={() => setViewMode('grid')}
//                 className={`rounded-lg p-2 transition ${
//                   viewMode === 'grid'
//                     ? 'bg-brand-orange text-white'
//                     : 'text-gray-500 dark:text-gray-400 hover:text-brand-orange'
//                 }`}
//               >
//                 <Grid className="h-5 w-5" />
//               </button>

//               <button
//                 type="button"
//                 aria-label="List view"
//                 aria-pressed={viewMode === 'list'}
//                 onClick={() => setViewMode('list')}
//                 className={`rounded-lg p-2 transition ${
//                   viewMode === 'list'
//                     ? 'bg-brand-orange text-white'
//                     : 'text-gray-500 dark:text-gray-400 hover:text-brand-orange'
//                 }`}
//               >
//                 <List className="h-5 w-5" />
//               </button>
//             </div>

//             <div className="w-full flex-1 lg:max-w-md">
//               <div className="relative">
//                 <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400 dark:text-gray-500" />

//                 <input
//                   type="search"
//                   value={searchQuery}
//                   onChange={(event) =>
//                     setSearchQuery(event.target.value)
//                   }
//                   onKeyDown={(event) => {
//                     if (event.key === 'Enter') {
//                       setDebouncedSearch(searchQuery.trim());
//                     }
//                   }}
//                   placeholder="Search products..."
//                   aria-label="Search products"
//                   className="w-full rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 py-2 pl-10 pr-10 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:border-brand-orange focus:outline-none transition-colors"
//                 />

//                 {searchQuery.trim() !== debouncedSearch && (
//                   <Loader2 className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 animate-spin text-gray-400 dark:text-gray-500" />
//                 )}
//               </div>
//             </div>

//             <button
//               type="button"
//               onClick={() =>
//                 setShowFilters((previous) => !previous)
//               }
//               aria-expanded={showFilters}
//               className="flex w-full items-center justify-center space-x-2 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-100 dark:bg-gray-900 px-4 py-2 text-gray-700 dark:text-gray-200 transition hover:bg-gray-200 dark:hover:bg-gray-800 lg:w-auto"
//             >
//               <Filter className="h-5 w-5 text-brand-orange" />
//               <span>Filters</span>
//               <ChevronDown
//                 className={`h-4 w-4 transition-transform ${
//                   showFilters ? 'rotate-180' : ''
//                 }`}
//               />
//             </button>
//           </div>

//           {showFilters && (
//             <div className="mt-4 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 p-4 transition-colors">
//               <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
//                 <div>
//                   <label className="mb-2 block text-sm text-gray-600 dark:text-gray-400">
//                     Product Type
//                   </label>

//                   <select
//                     value={productType}
//                     onChange={(event) =>
//                       setProductType(event.target.value)
//                     }
//                     className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-gray-900 dark:text-white focus:border-brand-orange focus:outline-none transition-colors"
//                   >
//                     <option value="all">All Products</option>
//                     <option value="discounted">Discount Deals Only</option>
//                     <option value="boosted">
//                       Boosted Products Only
//                     </option>
//                   </select>
//                 </div>

//                 <div>
//                   <label className="mb-2 block text-sm text-gray-600 dark:text-gray-400">Main Category</label>
//                   <select value={filters.mainCategory} onChange={(event) => setFilters((p) => ({ ...p, mainCategory: event.target.value, category: '', subcategory: '' }))} className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-gray-900 dark:text-white focus:border-brand-orange focus:outline-none transition-colors">
//                     <option value="">All main categories</option>
//                     {mainCategoryNames.map((name) => <option key={name} value={name}>{name}</option>)}
//                   </select>
//                 </div>

//                 <div>
//                   <label className="mb-2 block text-sm text-gray-600 dark:text-gray-400">Category</label>
//                   <select value={filters.category} disabled={!filters.mainCategory} onChange={(event) => setFilters((p) => ({ ...p, category: event.target.value, subcategory: '' }))} className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-gray-900 dark:text-white focus:border-brand-orange focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 transition-colors">
//                     <option value="">All categories</option>
//                     {Object.keys(selectedMain?.categories || {}).map((name) => <option key={name} value={name}>{name}</option>)}
//                   </select>
//                 </div>

//                 <div>
//                   <label className="mb-2 block text-sm text-gray-600 dark:text-gray-400">Subcategory</label>
//                   <select value={filters.subcategory} disabled={!filters.category} onChange={(event) => updateFilter('subcategory', event.target.value)} className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-gray-900 dark:text-white focus:border-brand-orange focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 transition-colors">
//                     <option value="">All subcategories</option>
//                     {selectedCategorySubcategories.map((name) => <option key={name} value={name}>{name}</option>)}
//                   </select>
//                 </div>

//                 <div>
//                   <label className="mb-2 block text-sm text-gray-600 dark:text-gray-400">
//                     Condition
//                   </label>

//                   <select
//                     value={filters.condition}
//                     onChange={(event) =>
//                       updateFilter('condition', event.target.value)
//                     }
//                     className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-gray-900 dark:text-white focus:border-brand-orange focus:outline-none transition-colors"
//                   >
//                     {conditions.map((condition) => (
//                       <option
//                         key={condition.value}
//                         value={condition.value}
//                       >
//                         {condition.label}
//                       </option>
//                     ))}
//                   </select>
//                 </div>

//                 <div>
//                   <label className="mb-2 block text-sm text-gray-600 dark:text-gray-400">
//                     Minimum Price (₦)
//                   </label>

//                   <input
//                     type="number"
//                     min="0"
//                     value={filters.minPrice}
//                     onChange={(event) =>
//                       updateFilter('minPrice', event.target.value)
//                     }
//                     placeholder="0"
//                     className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-gray-900 dark:text-white placeholder-gray-400 focus:border-brand-orange focus:outline-none transition-colors"
//                   />
//                 </div>

//                 <div>
//                   <label className="mb-2 block text-sm text-gray-600 dark:text-gray-400">
//                     Maximum Price (₦)
//                   </label>

//                   <input
//                     type="number"
//                     min="0"
//                     value={filters.maxPrice}
//                     onChange={(event) =>
//                       updateFilter('maxPrice', event.target.value)
//                     }
//                     placeholder="Any"
//                     className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-gray-900 dark:text-white placeholder-gray-400 focus:border-brand-orange focus:outline-none transition-colors"
//                   />
//                 </div>

//                 <div>
//                   <label className="mb-2 block text-sm text-gray-600 dark:text-gray-400">
//                     Sort By
//                   </label>

//                   <select
//                     value={filters.sort}
//                     onChange={(event) =>
//                       updateFilter('sort', event.target.value)
//                     }
//                     className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-gray-900 dark:text-white focus:border-brand-orange focus:outline-none transition-colors"
//                   >
//                     {sortOptions.map((option) => (
//                       <option
//                         key={option.value}
//                         value={option.value}
//                       >
//                         {option.label}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//               </div>

//               <div className="mt-4 flex justify-end space-x-3">
//                 <button
//                   type="button"
//                   onClick={resetFilters}
//                   className="px-4 py-2 text-gray-500 dark:text-gray-400 transition hover:text-gray-900 dark:hover:text-white"
//                 >
//                   Reset All
//                 </button>

//                 <button
//                   type="button"
//                   onClick={applyFilters}
//                   className="rounded-lg bg-brand-orange px-6 py-2 text-white transition hover:bg-orange-600"
//                 >
//                   Apply Filters
//                 </button>
//               </div>
//             </div>
//           )}
//         </div>
//       </header>

//       <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
//         <AdsCarousel />
//       </div>

//       {/* Three-level category explorer with animated slide navigation. */}
//       <section className="mx-auto max-w-7xl px-4 pb-3 sm:px-6 lg:px-8">
//         <div className="overflow-hidden rounded-2xl border border-gray-200 bg-gradient-to-br from-orange-50 via-white to-blue-50 p-4 shadow-sm dark:border-gray-800 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 sm:p-6">
//           <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
//             <div>
//               <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-orange">Explore the marketplace</p>
//               <h2 className="mt-1 text-xl font-bold text-gray-900 dark:text-white sm:text-2xl">Shop by category</h2>
//               <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Explore main categories, choose a category, then narrow down to exactly what you need.</p>
//             </div>
//             <button type="button" onClick={viewAllAtCurrentLevel} className="self-start rounded-full border border-brand-orange/40 px-4 py-2 text-sm font-semibold text-brand-orange transition hover:bg-brand-orange hover:text-white sm:self-auto">View all products</button>
//           </div>

//           <div className="mb-4 flex flex-wrap items-center gap-2 text-sm">
//             <button type="button" onClick={() => { setCategoryLevel('main'); setCategorySearch(''); }} className={`rounded-full px-3 py-1.5 font-medium transition ${categoryLevel === 'main' ? 'bg-brand-orange text-white' : 'bg-white text-gray-600 hover:text-brand-orange dark:bg-gray-800 dark:text-gray-300'}`}>All categories</button>
//             {filters.mainCategory && <>
//               <span className="text-gray-400">/</span>
//               <button type="button" onClick={() => { setCategoryLevel('categories'); setCategorySearch(''); setFilters((p) => ({ ...p, category: '', subcategory: '' })); }} className={`rounded-full px-3 py-1.5 font-medium transition ${categoryLevel === 'categories' ? 'bg-brand-orange text-white' : 'bg-white text-gray-600 hover:text-brand-orange dark:bg-gray-800 dark:text-gray-300'}`}>{filters.mainCategory}</button>
//             </>}
//             {filters.category && <>
//               <span className="text-gray-400">/</span>
//               <button type="button" onClick={() => { setCategoryLevel('subcategories'); setCategorySearch(''); setFilters((p) => ({ ...p, subcategory: '' })); }} className={`rounded-full px-3 py-1.5 font-medium transition ${categoryLevel === 'subcategories' ? 'bg-brand-orange text-white' : 'bg-white text-gray-600 hover:text-brand-orange dark:bg-gray-800 dark:text-gray-300'}`}>{filters.category}</button>
//             </>}
//             {filters.subcategory && <><span className="text-gray-400">/</span><span className="rounded-full bg-orange-100 px-3 py-1.5 font-semibold text-orange-700 dark:bg-orange-500/15 dark:text-orange-300">{filters.subcategory}</span></>}
//           </div>

//           <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
//             <div className="relative w-full sm:max-w-sm">
//               <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
//               <input value={categorySearch} onChange={(event) => setCategorySearch(event.target.value)} placeholder="Find a category..." aria-label="Find a category" className="w-full rounded-xl border border-gray-200 bg-white py-2.5 pl-9 pr-3 text-sm text-gray-900 outline-none transition focus:border-brand-orange dark:border-gray-700 dark:bg-gray-800 dark:text-white" />
//             </div>
//             <div className="flex items-center gap-2">
//               {categoryLevel !== 'main' && <button type="button" onClick={() => { setCategorySearch(''); if (categoryLevel === 'subcategories') { setCategoryLevel('categories'); setFilters((p) => ({ ...p, category: '', subcategory: '' })); } else { setCategoryLevel('main'); setFilters((p) => ({ ...p, mainCategory: '', category: '', subcategory: '' })); } }} className="rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-600 transition hover:border-brand-orange hover:text-brand-orange dark:border-gray-700 dark:text-gray-300">← Back</button>}
//               <span className="text-xs font-medium text-gray-500 dark:text-gray-400">{categoryLevel === 'main' ? `${mainCategoryNames.length} main categories` : categoryLevel === 'categories' ? `${visibleCategories.length} categories` : `${visibleSubcategories.length} subcategories`}</span>
//             </div>
//           </div>

//           <div key={`${categoryLevel}-${filters.mainCategory}-${filters.category}`} className="animate-category-slide">
//             {categoryLevel === 'main' && <div className="category-horizontal-scroll grid grid-cols-4 gap-2 px-1 pb-4 sm:flex sm:snap-x sm:snap-mandatory sm:gap-4 sm:overflow-x-auto">
//               {visibleMainCategories.map((name, index) => <button
//                 key={name}
//                 type="button"
//                 onClick={() => chooseMainCategory(name)}
//                 style={{ animationDelay: `${(index % 6) * 90}ms` }}
//                 className="group category-bounce-card relative h-32 w-full min-w-0 overflow-hidden rounded-xl border border-gray-200 bg-gray-200 text-left shadow-sm transition duration-300 hover:-translate-y-2 hover:border-brand-orange hover:shadow-xl dark:border-gray-700 sm:h-52 sm:w-44 sm:shrink-0 sm:snap-start sm:rounded-2xl"
//               >
//                 <img
//                   src={CATEGORY_IMAGES[name] || CATEGORY_IMAGES['Other']}
//                   alt={`${name} category`}
//                   loading="lazy"
//                   className="category-bounce-image absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-110"
//                   onError={(event) => { event.currentTarget.style.display = 'none'; }}
//                 />
//                 <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />
//                 <span className="absolute left-1.5 top-1.5 flex h-7 w-7 items-center justify-center rounded-lg border border-white/30 bg-black/35 text-lg shadow-lg backdrop-blur-sm sm:left-3 sm:top-3 sm:h-10 sm:w-10 sm:rounded-xl sm:text-2xl">{CATEGORY_TAXONOMY[name].icon}</span>
//                 <span className="absolute inset-x-1 bottom-2 text-left sm:inset-x-3 sm:bottom-3">
//                   <span className="block text-[10px] font-bold leading-tight text-white drop-shadow sm:text-base sm:leading-snug">{name}</span>
//                   <span className="mt-1 hidden line-clamp-2 text-[11px] leading-snug text-white/80 sm:block">{CATEGORY_TAXONOMY[name].description}</span>
//                   <span className="mt-2 hidden items-center gap-1 text-xs font-semibold text-white sm:inline-flex">Explore <ChevronDown className="h-3 w-3 -rotate-90" /></span>
//                 </span>
//               </button>)}
//             </div>}

//             {categoryLevel === 'categories' && <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
//               {visibleCategories.map((name) => <button key={name} type="button" onClick={() => chooseCategory(name)} className="group flex min-h-[76px] items-center justify-between rounded-xl border border-gray-200 bg-white p-4 text-left transition duration-300 hover:-translate-y-1 hover:border-brand-orange hover:shadow-md dark:border-gray-800 dark:bg-gray-900 dark:hover:border-brand-orange"><span className="text-sm font-semibold text-gray-800 transition group-hover:text-brand-orange dark:text-gray-100">{name}</span><ChevronDown className="h-4 w-4 -rotate-90 text-gray-400 transition group-hover:translate-x-1 group-hover:text-brand-orange" /></button>)}
//             </div>}

//             {categoryLevel === 'subcategories' && <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
//               {visibleSubcategories.map((name) => <button key={name} type="button" onClick={() => chooseSubcategory(name)} className={`rounded-xl border px-3 py-3 text-left text-sm font-medium transition duration-200 hover:-translate-y-0.5 hover:border-brand-orange hover:shadow-sm ${filters.subcategory === name ? 'border-brand-orange bg-orange-50 text-brand-orange dark:bg-orange-500/10' : 'border-gray-200 bg-white text-gray-700 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-200'}`}>{name}</button>)}
//             </div>}

//             {((categoryLevel === 'main' && visibleMainCategories.length === 0) || (categoryLevel === 'categories' && visibleCategories.length === 0) || (categoryLevel === 'subcategories' && visibleSubcategories.length === 0)) && <p className="rounded-xl bg-white/70 py-8 text-center text-sm text-gray-500 dark:bg-gray-900/70 dark:text-gray-400">No matching categories found. Try another search.</p>}
//           </div>

//           {(filters.mainCategory || filters.category || filters.subcategory) && <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-gray-200 pt-4 dark:border-gray-800">
//             <p className="text-sm text-gray-600 dark:text-gray-400">Filtering by <span className="font-semibold text-gray-900 dark:text-white">{[filters.mainCategory, filters.category, filters.subcategory].filter(Boolean).join('  ›  ')}</span></p>
//             <button type="button" onClick={() => { setFilters((p) => ({ ...p, mainCategory: '', category: '', subcategory: '' })); setCategoryLevel('main'); setCategorySearch(''); }} className="text-sm font-semibold text-brand-orange hover:underline">Clear category</button>
//           </div>}
//         </div>
//         <style>{`
//           @keyframes categorySlide {
//             from { opacity: 0; transform: translateX(24px); }
//             to { opacity: 1; transform: translateX(0); }
//           }
//           @keyframes categoryBounce {
//             0%, 100% { transform: translateY(0); }
//             50% { transform: translateY(-7px); }
//           }
//           .animate-category-slide { animation: categorySlide .32s ease both; }
//           .category-horizontal-scroll { scrollbar-width: thin; scrollbar-color: #f97316 transparent; }
//           .category-horizontal-scroll::-webkit-scrollbar { height: 6px; }
//           .category-horizontal-scroll::-webkit-scrollbar-thumb { background: #f97316; border-radius: 999px; }
//           .category-bounce-card { animation: categoryBounce 3s ease-in-out infinite; }
//           .category-bounce-card:nth-child(even) { animation-delay: .45s; }
//           .category-bounce-card:hover { animation-play-state: paused; }
//           @media (prefers-reduced-motion: reduce) {
//             .animate-category-slide, .category-bounce-card { animation: none; }
//           }
//         `}</style>
//       </section>

//       <main className="relative mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
//         {productType === 'discounted' && (
//           <div className="mb-6 flex items-center gap-3 rounded-xl border border-red-500/30 bg-red-50 dark:bg-red-500/10 p-4 transition-colors">
//             <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-100 dark:bg-red-500/15 text-red-500 font-bold">
//               %
//             </div>
//             <div>
//               <h2 className="font-semibold text-gray-900 dark:text-white">
//                 Discount Deals
//               </h2>
//               <p className="text-sm text-gray-600 dark:text-gray-300">
//                 Shop products with promotions that are active right now.
//               </p>
//             </div>
//           </div>
//         )}

//         {productType === 'boosted' && (
//           <div className="mb-6 flex items-center gap-3 rounded-xl border border-orange-500/30 bg-orange-50 dark:bg-orange-500/10 p-4 transition-colors">
//             <Zap className="h-6 w-6 shrink-0 text-brand-orange" />

//             <div>
//               <h2 className="font-semibold text-gray-900 dark:text-white">
//                 Boosted Products
//               </h2>

//               <p className="text-sm text-gray-600 dark:text-gray-300">
//                 Browse currently available boosted listings.
//               </p>
//             </div>
//           </div>
//         )}

//         {loading && products.length > 0 && (
//           <div className="absolute inset-0 z-10 flex items-start justify-center bg-white/60 dark:bg-black/40 backdrop-blur-[2px] pt-16">
//             <Loader2 className="h-8 w-8 animate-spin text-brand-orange" />
//           </div>
//         )}

//         {loading && products.length === 0 ? (
//           <div className="flex justify-center py-20">
//             <Loader2 className="h-10 w-10 animate-spin text-brand-orange" />
//           </div>
//         ) : products.length === 0 ? (
//           <div className="py-20 text-center">
//             <ShoppingBag className="mx-auto mb-4 h-16 w-16 text-gray-400 dark:text-gray-600" />

//             <h3 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">
//               {productType === 'discounted'
//                 ? 'No active discount deals found'
//                 : productType === 'boosted'
//                   ? 'No boosted products found'
//                   : 'No products found'}
//             </h3>

//             <p className="text-gray-500 dark:text-gray-400">
//               {productType === 'discounted'
//                 ? 'There are no currently active discounts matching your filters.'
//                 : productType === 'boosted'
//                   ? 'No boosted products match your current filters.'
//                   : 'Try another search term or adjust your filters.'}
//             </p>

//             <button
//               type="button"
//               onClick={resetFilters}
//               className="mt-4 rounded-lg bg-brand-orange px-5 py-2 text-white hover:bg-orange-600 transition"
//             >
//               Clear Filters
//             </button>
//           </div>
//         ) : (
//           <>
//             <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
//               Showing {products.length} of{' '}
//               {totalCount ?? products.length} products
//             </p>

//             <div
//               className={
//                 viewMode === 'grid'
//                   ? 'grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5'
//                   : 'space-y-4'
//               }
//             >
//               {products.map((product) => {
//                 const productId = getProductId(product);

//                 const imagePath = Array.isArray(product.images)
//                   ? product.images[0]
//                   : product.image_url || product.image || null;

//                 const displayImage = imageErrors[productId]
//                   ? null
//                   : getImageUrl(imagePath);

//                 const sellerName =
//                   product.seller_name || 'Seller';

//                 const sellerId = product.seller_id;

//                 return (
//                   <article
//                     key={productId}
//                     className="group min-w-0"
//                   >
//                     {viewMode === 'grid' ? (
//                       <div className="relative aspect-[3/4] cursor-pointer overflow-hidden rounded-xl bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-sm transition-colors">
//                         <Link
//                           to={`/product/${productId}`}
//                           className="block h-full w-full"
//                         >
//                           {displayImage ? (
//                             <img
//                               src={displayImage}
//                               alt={product.title || 'Product'}
//                               className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
//                               loading="lazy"
//                               onError={() =>
//                                 handleImageError(productId)
//                               }
//                             />
//                           ) : (
//                             <div className="flex h-full flex-col items-center justify-center text-gray-500 dark:text-gray-400">
//                               <ShoppingBag className="mb-2 h-10 w-10" />
//                               <span className="text-xs">
//                                 No image available
//                               </span>
//                             </div>
//                           )}
//                         </Link>

//                         <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-100 transition-opacity duration-300 sm:opacity-0 sm:group-hover:opacity-100">
//                           <div className="absolute bottom-0 left-0 right-0 p-3">
//                             <Link
//                               to={`/product/${productId}`}
//                               className="pointer-events-auto"
//                             >
//                               <h3 className="mb-1 line-clamp-2 text-sm font-semibold text-white">
//                                 {product.title}
//                               </h3>

//                               {productType === 'discounted' && hasActiveDiscount(product) ? (
//                                 <div className="flex flex-wrap items-baseline gap-2">
//                                   <p className="text-sm font-bold text-brand-orange">
//                                     {formatPrice(getDiscountedPrice(product))}
//                                   </p>
//                                   <p className="text-xs text-gray-300 line-through">
//                                     {formatPrice(product.regular_price ?? product.price)}
//                                   </p>
//                                   <span className="rounded-full bg-red-500 px-1.5 py-0.5 text-[10px] font-bold text-white">
//                                     {product.discount_percent}% OFF
//                                   </span>
//                                 </div>
//                               ) : (
//                                 <p className="text-sm font-bold text-brand-orange">
//                                   {formatPrice(product.price)}
//                                 </p>
//                               )}
//                             </Link>

//                             <div className="pointer-events-auto mt-2 flex items-center space-x-3">
//                               <button
//                                 type="button"
//                                 onClick={() =>
//                                   handleLike(productId)
//                                 }
//                                 aria-label="Like product"
//                                 className="flex items-center space-x-1 text-white transition hover:text-red-500"
//                               >
//                                 <Heart
//                                   className={`h-4 w-4 ${
//                                     likedProducts.has(productId)
//                                       ? 'fill-red-500 text-red-500'
//                                       : ''
//                                   }`}
//                                 />

//                                 <span className="text-xs">
//                                   {product.likes_count || 0}
//                                 </span>
//                               </button>

//                               <Link
//                                 to={`/product/${productId}#comments`}
//                                 className="flex items-center space-x-1 text-white transition hover:text-brand-orange"
//                               >
//                                 <MessageCircle className="h-4 w-4" />

//                                 <span className="text-xs">
//                                   {product.comments_count || 0}
//                                 </span>
//                               </Link>
//                             </div>
//                           </div>
//                         </div>

//                         {productType === 'boosted' && (
//                           <span className="absolute left-2 top-2 flex items-center gap-1 rounded-full bg-brand-orange px-2 py-1 text-xs font-semibold text-white shadow-sm">
//                             <Zap className="h-3 w-3" />
//                             Boosted
//                           </span>
//                         )}

//                         {sellerId && (
//                           <Link
//                             to={`/profile/${sellerId}`}
//                             className="absolute right-2 top-2 flex max-w-[85%] items-center space-x-1 truncate rounded-full bg-black/60 px-2 py-1 backdrop-blur-sm"
//                           >
//                             <User className="h-3 w-3 shrink-0 text-white" />

//                             <span className="truncate text-xs text-white">
//                               {sellerName}
//                             </span>
//                           </Link>
//                         )}

//                         {product.condition &&
//                           product.condition !== 'new' && (
//                             <div className="absolute bottom-2 left-2 rounded-full bg-black/60 px-2 py-1">
//                               <span className="text-xs capitalize text-white">
//                                 {product.condition.replace('_', ' ')}
//                               </span>
//                             </div>
//                           )}
//                       </div>
//                     ) : (
//                       <div className="flex gap-4 overflow-hidden rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4 shadow-sm transition hover:bg-gray-50 dark:hover:bg-gray-800">
//                         <Link
//                           to={`/product/${productId}`}
//                           className="h-24 w-24 shrink-0 sm:h-32 sm:w-32"
//                         >
//                           {displayImage ? (
//                             <img
//                               src={displayImage}
//                               alt={product.title || 'Product'}
//                               className="h-full w-full rounded-lg object-cover"
//                               loading="lazy"
//                               onError={() =>
//                                 handleImageError(productId)
//                               }
//                             />
//                           ) : (
//                             <div className="flex h-full items-center justify-center rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-500">
//                               <ShoppingBag className="h-8 w-8" />
//                             </div>
//                           )}
//                         </Link>

//                         <div className="min-w-0 flex-1">
//                           <Link to={`/product/${productId}`}>
//                             <h3 className="font-semibold text-gray-900 dark:text-white">
//                               {product.title}
//                             </h3>

//                             {productType === 'discounted' && hasActiveDiscount(product) ? (
//                               <div className="mt-1 flex flex-wrap items-baseline gap-2">
//                                 <p className="font-bold text-brand-orange">
//                                   {formatPrice(getDiscountedPrice(product))}
//                                 </p>
//                                 <p className="text-xs text-gray-500 dark:text-gray-400 line-through">
//                                   {formatPrice(product.regular_price ?? product.price)}
//                                 </p>
//                                 <span className="rounded-full bg-red-500 px-1.5 py-0.5 text-[10px] font-bold text-white">
//                                   {product.discount_percent}% OFF
//                                 </span>
//                               </div>
//                             ) : (
//                               <p className="mt-1 font-bold text-brand-orange">
//                                 {formatPrice(product.price)}
//                               </p>
//                             )}
//                           </Link>

//                           {productType === 'boosted' && (
//                             <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-orange-100 dark:bg-orange-500/15 px-2 py-1 text-xs text-brand-orange">
//                               <Zap className="h-3 w-3" />
//                               Boosted
//                             </span>
//                           )}

//                           <p className="mt-1 line-clamp-2 text-sm text-gray-600 dark:text-gray-400">
//                             {product.description || ''}
//                           </p>

//                           <div className="mt-2 flex flex-wrap items-center gap-4 text-gray-500 dark:text-gray-400">
//                             <button
//                               type="button"
//                               onClick={() =>
//                                 handleLike(productId)
//                               }
//                               className="flex items-center gap-1 hover:text-red-500"
//                             >
//                               <Heart
//                                 className={`h-3 w-3 ${
//                                   likedProducts.has(productId)
//                                     ? 'fill-red-500 text-red-500'
//                                     : ''
//                                 }`}
//                               />

//                               <span className="text-xs">
//                                 {product.likes_count || 0}
//                               </span>
//                             </button>

//                             <Link
//                               to={`/product/${productId}#comments`}
//                               className="flex items-center gap-1 hover:text-brand-orange"
//                             >
//                               <MessageCircle className="h-3 w-3" />

//                               <span className="text-xs">
//                                 {product.comments_count || 0}
//                               </span>
//                             </Link>

//                             <span className="flex items-center gap-1">
//                               <Eye className="h-3 w-3" />

//                               <span className="text-xs">
//                                 {product.views || 0}
//                               </span>
//                             </span>
//                           </div>

//                           <div className="mt-2 flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
//                             <User className="h-3 w-3" />
//                             <span>By {sellerName}</span>
//                           </div>
//                         </div>
//                       </div>
//                     )}
//                   </article>
//                 );
//               })}
//             </div>
//           </>
//         )}

//         {loadingMore && (
//           <div className="flex justify-center py-8">
//             <Loader2 className="h-8 w-8 animate-spin text-brand-orange" />
//           </div>
//         )}

//         {!hasMore && products.length > 0 && !loading && (
//           <div className="py-8 text-center text-sm text-gray-500 dark:text-gray-400">
//             You've reached the end
//           </div>
//         )}
//       </main>
//     </div>
//   );
// };

// export default ShopPage;


 

import React, {
  useState,
  useEffect,
  useCallback,
  useRef,
} from 'react';

import { Link, useSearchParams } from 'react-router-dom';

import {
  Heart,
  MessageCircle,
  Filter,
  Search,
  Grid,
  List,
  ChevronDown,
  Loader2,
  ShoppingBag,
  Eye,
  User,
  Zap,
} from 'lucide-react';

import { productsService } from '../../services/products';
import { useAuthStore } from '../../store/authStore';
import AdsCarousel from '../../components/common/AdsCarousel';
import toast from 'react-hot-toast';

const PAGE_SIZE = 20;

const API_BASE_URL = (
  import.meta.env.VITE_API_URL || 'http://localhost:8080'
).replace(/\/+$/, '');

const getImageUrl = (path) => {
  if (!path || typeof path !== 'string') return null;

  if (/^(https?:\/\/|data:|blob:)/i.test(path)) {
    return path;
  }

  if (path.startsWith('//')) {
    return `${window.location.protocol}${path}`;
  }

  return `${API_BASE_URL}/${path.replace(/^\/+/, '')}`;
};

const extractProducts = (response) => {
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

const getProductId = (product) =>
  product?.id ?? product?.product_id;

const getProductPrice = (product) =>
  Number(product?.price ?? 0);

const getDiscountedPrice = (product) =>
  Number(product?.effective_price ?? product?.discounted_price ?? 0);

const hasActiveDiscount = (product) => {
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

const getComparablePrice = (product, discountedMode = false) =>
  discountedMode && hasActiveDiscount(product)
    ? getDiscountedPrice(product)
    : getProductPrice(product);

const getProductSearchText = (product) =>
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


// Relevant cover images for the main-category cards in the Shop explorer.
const CATEGORY_IMAGES = {
  // Images are keyed by the exact main-category labels used by both Shop and upload.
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

const getCategoryImage = (categoryName) =>
  CATEGORY_IMAGES[categoryName] || CATEGORY_IMAGES['Other'];

const SHOP_CATEGORY_TAXONOMY = {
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


// Keep every category label used by the product-upload form available in Shop.
// This also preserves older Shop labels, so existing listings remain discoverable.
const UPLOAD_CATEGORY_TAXONOMY = {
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

const CATEGORY_TAXONOMY = (() => {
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

// Treat older and newer main-category labels as the same marketplace category.
// Keep the labels visible in the UI; this mapping is only for matching/filtering.
const MAIN_CATEGORY_ALIAS_GROUPS = [
  ['Computers & Office', 'Computers & Accessories'],
  ['Fashion', 'Fashion & Clothing'],
  ['Home & Furniture', 'Home, Furniture & Decor'],
  ['Phones & Accessories', 'Phones & Tablets'],
  ['Automotive & Vehicles', 'Automobiles & Vehicles'],
  ['Baby & Kids', 'Baby, Kids & Maternity'],
  ['Garden, Tools & Industrial', 'Garden, Outdoor & Pet Supplies'],
  ['Other', 'Other Products'],
];

const canonicalMainCategory = (value) => {
  const normalized = String(value || '').trim().toLowerCase();
  for (const group of MAIN_CATEGORY_ALIAS_GROUPS) {
    if (group.some((label) => label.toLowerCase() === normalized)) {
      return group[0].toLowerCase();
    }
  }
  return normalized;
};

const normalizeCategory = (value) => String(value || '').trim().toLowerCase();

const mainCategoryMatches = (product, selectedMainCategory) => {
  const savedMain = product?.main_category || product?.category;
  return canonicalMainCategory(savedMain) === canonicalMainCategory(selectedMainCategory);
};

const ShopPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { user } = useAuthStore();

  const initialProductType =
    searchParams.get('discounted') === 'true'
      ? 'discounted'
      : searchParams.get('promoted') === 'true' ||
        searchParams.get('boosted') === 'true'
        ? 'boosted'
        : 'all';

  const initialSearch = searchParams.get('search') || '';

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [hasMore, setHasMore] = useState(false);

  const [page, setPage] = useState(1);
  const [viewMode, setViewMode] = useState('grid');
  const [showFilters, setShowFilters] = useState(false);

  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [debouncedSearch, setDebouncedSearch] =
    useState(initialSearch);

  const [productType, setProductType] =
    useState(initialProductType);

  const [filters, setFilters] = useState({
    mainCategory: searchParams.get('main_category') || '',
    category: searchParams.get('category') || '',
    subcategory: searchParams.get('subcategory') || '',
    minPrice: '',
    maxPrice: '',
    condition: '',
    sort: 'newest',
  });

  const [likedProducts, setLikedProducts] = useState(new Set());
  const [imageErrors, setImageErrors] = useState({});
  const [totalCount, setTotalCount] = useState(null);

  const latestRequestId = useRef(0);
  const lastQueryKey = useRef(null);

  const [categoryLevel, setCategoryLevel] = useState(
    searchParams.get('subcategory') && searchParams.get('main_category') && searchParams.get('category') ? 'subcategories' :
      searchParams.get('main_category') ? (searchParams.get('category') ? 'subcategories' : 'categories') : 'main'
  );
  const [categorySearch, setCategorySearch] = useState('');
  const categoryCarouselRef = useRef(null);
  const categoryCarouselPaused = useRef(false);
  const categoryDrag = useRef({ active: false, startX: 0, startScrollLeft: 0, moved: false });

  // Keep the main-category cards moving gently; pause while hovered or touched.
  useEffect(() => {
    if (categoryLevel !== 'main' || categorySearch) return undefined;
    const element = categoryCarouselRef.current;
    if (!element) return undefined;
    let frameId;
    let previousTime = 0;
    const speed = 72; // pixels per second; visible but comfortable continuous movement
    const animate = (time) => {
      if (!previousTime) previousTime = time;
      const elapsed = Math.min((time - previousTime) / 1000, 0.05);
      previousTime = time;
      if (!categoryCarouselPaused.current && !categoryDrag.current.active) {
        const halfway = element.scrollWidth / 2;
        if (halfway > 0) {
          element.scrollLeft += speed * elapsed;
          if (element.scrollLeft >= halfway) element.scrollLeft -= halfway;
        }
      }
      frameId = window.requestAnimationFrame(animate);
    };
    frameId = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(frameId);
  }, [categoryLevel, categorySearch]);

  // Re-trigger the bounce each time a category card enters the visible carousel area.
  useEffect(() => {
    if (categoryLevel !== 'main' || categorySearch) return undefined;
    const element = categoryCarouselRef.current;
    if (!element || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.remove('is-entering');
          // Force a reflow so the entrance animation can replay on every re-entry.
          void entry.target.offsetWidth;
          entry.target.classList.add('is-entering');
        } else {
          entry.target.classList.remove('is-entering');
        }
      });
    }, { root: element, threshold: 0.2 });

    element.querySelectorAll('[data-category-card="true"]').forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, [categoryLevel, categorySearch]);

  const mainCategoryNames = Object.keys(CATEGORY_TAXONOMY);
  const selectedMain = CATEGORY_TAXONOMY[filters.mainCategory];
  const selectedCategorySubcategories = selectedMain?.categories?.[filters.category] || [];
  const visibleMainCategories = mainCategoryNames.filter((name) =>
    `${name} ${CATEGORY_TAXONOMY[name].description}`.toLowerCase().includes(categorySearch.toLowerCase())
  );
  const visibleCategories = Object.keys(selectedMain?.categories || {}).filter((name) =>
    name.toLowerCase().includes(categorySearch.toLowerCase())
  );
  const visibleSubcategories = selectedCategorySubcategories.filter((name) =>
    name.toLowerCase().includes(categorySearch.toLowerCase())
  );

  const chooseMainCategory = (name) => {
    setFilters((previous) => ({ ...previous, mainCategory: name, category: '', subcategory: '' }));
    setCategorySearch('');
    setCategoryLevel('categories');
  };

  const chooseCategory = (name) => {
    setFilters((previous) => ({ ...previous, category: name, subcategory: '' }));
    setCategorySearch('');
    setCategoryLevel('subcategories');
  };

  const chooseSubcategory = (name) => {
    setFilters((previous) => ({ ...previous, subcategory: name }));
    setCategorySearch('');
  };

  const viewAllAtCurrentLevel = () => {
    if (categoryLevel === 'main') {
      setFilters((previous) => ({ ...previous, mainCategory: '', category: '', subcategory: '' }));
    } else if (categoryLevel === 'categories') {
      setFilters((previous) => ({ ...previous, category: '', subcategory: '' }));
    } else {
      setFilters((previous) => ({ ...previous, subcategory: '' }));
    }
  };


  const conditions = [
    { value: '', label: 'Any Condition' },
    { value: 'new', label: 'Brand New' },
    { value: 'like_new', label: 'Like New' },
    { value: 'good', label: 'Good' },
    { value: 'fair', label: 'Fair' },
  ];

  const sortOptions = [
    { value: 'newest', label: 'Newest First' },
    { value: 'price_asc', label: 'Price: Low to High' },
    { value: 'price_desc', label: 'Price: High to Low' },
    { value: 'popular', label: 'Most Popular' },
  ];

  // Debounce search input.
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery.trim());
    }, 500);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const formatPrice = (price) => {
    const amount = Number(price);

    if (!Number.isFinite(amount)) {
      return 'Price unavailable';
    }

    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  // ─────────────────────────────────────────────────────────────
  // LOAD PRODUCTS
  // ─────────────────────────────────────────────────────────────

  const loadProducts = useCallback(async () => {
    const requestId = ++latestRequestId.current;
    const requestedPage = page;

    if (requestedPage === 1) {
      setLoading(true);
      setLoadingMore(false);
    } else {
      setLoadingMore(true);
    }

    try {
      let fetchedProducts = [];
      let total = null;

      if (productType === 'discounted') {
        // Discount mode: load public products, then retain active deals.
        const response = await productsService.getProducts({ sort: 'newest' });
        const extracted = extractProducts(response);
        let filteredProducts = extracted.products.filter(hasActiveDiscount);

        // Apply all three levels of the category hierarchy.
        if (filters.mainCategory) {
          filteredProducts = filteredProducts.filter((product) =>
            mainCategoryMatches(product, filters.mainCategory)
          );
        }
        if (filters.category) {
          filteredProducts = filteredProducts.filter((product) =>
            normalizeCategory(product.category) === normalizeCategory(filters.category)
          );
        }
        if (filters.subcategory) {
          filteredProducts = filteredProducts.filter((product) =>
            normalizeCategory(product.subcategory) === normalizeCategory(filters.subcategory)
          );
        }

        // Search filter.
        if (debouncedSearch) {
          filteredProducts = filteredProducts.filter((product) =>
            getProductSearchText(product).includes(debouncedSearch.toLowerCase())
          );
        }

        // Price filters use the discounted price in deals mode.
        if (filters.minPrice !== '') {
          filteredProducts = filteredProducts.filter(
            (product) => getComparablePrice(product, true) >= Number(filters.minPrice)
          );
        }

        if (filters.maxPrice !== '') {
          filteredProducts = filteredProducts.filter(
            (product) => getComparablePrice(product, true) <= Number(filters.maxPrice)
          );
        }

        // Condition filter.
        if (filters.condition) {
          filteredProducts = filteredProducts.filter(
            (product) =>
              String(product.condition || '').toLowerCase() ===
              filters.condition.toLowerCase()
          );
        }

        // Sorting for discounted listings.
        if (filters.sort === 'price_asc') {
          filteredProducts.sort(
            (a, b) => getComparablePrice(a, true) - getComparablePrice(b, true)
          );
        } else if (filters.sort === 'price_desc') {
          filteredProducts.sort(
            (a, b) => getComparablePrice(b, true) - getComparablePrice(a, true)
          );
        } else if (filters.sort === 'popular') {
          filteredProducts.sort((a, b) => {
            const popularityA = Number(a.views || 0) + Number(a.likes_count || 0) * 10;
            const popularityB = Number(b.views || 0) + Number(b.likes_count || 0) * 10;
            return popularityB - popularityA;
          });
        } else {
          filteredProducts.sort((a, b) =>
            new Date(b.created_at || 0).getTime() -
            new Date(a.created_at || 0).getTime()
          );
        }

        total = filteredProducts.length;
        const start = (requestedPage - 1) * PAGE_SIZE;
        fetchedProducts = filteredProducts.slice(start, start + PAGE_SIZE);

        if (requestId !== latestRequestId.current) return;
        setHasMore(start + fetchedProducts.length < total);
      } else if (productType === 'boosted') {
        // Load boosted products from the dedicated premium endpoint.
        const response =
          await productsService.getBoostedProducts();

        const extracted = extractProducts(response);

        let filteredProducts = extracted.products;

        // Remove duplicates.
        const uniqueProducts = [];
        const seenIds = new Set();

        for (const product of filteredProducts) {
          const id = getProductId(product);

          if (id !== undefined && id !== null) {
            const key = String(id);

            if (seenIds.has(key)) continue;

            seenIds.add(key);
          }

          uniqueProducts.push(product);
        }

        filteredProducts = uniqueProducts;

        // Apply all three levels of the category hierarchy.
        if (filters.mainCategory) {
          filteredProducts = filteredProducts.filter((product) =>
            mainCategoryMatches(product, filters.mainCategory)
          );
        }
        if (filters.category) {
          filteredProducts = filteredProducts.filter((product) =>
            normalizeCategory(product.category) === normalizeCategory(filters.category)
          );
        }
        if (filters.subcategory) {
          filteredProducts = filteredProducts.filter((product) =>
            normalizeCategory(product.subcategory) === normalizeCategory(filters.subcategory)
          );
        }

        // Search filter.
        if (debouncedSearch) {
          filteredProducts = filteredProducts.filter((product) =>
            getProductSearchText(product).includes(
              debouncedSearch.toLowerCase()
            )
          );
        }

        // Minimum price.
        if (filters.minPrice !== '') {
          filteredProducts = filteredProducts.filter(
            (product) =>
              getProductPrice(product) >=
              Number(filters.minPrice)
          );
        }

        // Maximum price.
        if (filters.maxPrice !== '') {
          filteredProducts = filteredProducts.filter(
            (product) =>
              getProductPrice(product) <=
              Number(filters.maxPrice)
          );
        }

        // Condition.
        if (filters.condition) {
          filteredProducts = filteredProducts.filter(
            (product) =>
              String(product.condition || '').toLowerCase() ===
              filters.condition.toLowerCase()
          );
        }

        // Sort boosted listings.
        if (filters.sort === 'price_asc') {
          filteredProducts.sort(
            (a, b) =>
              getProductPrice(a) - getProductPrice(b)
          );
        } else if (filters.sort === 'price_desc') {
          filteredProducts.sort(
            (a, b) =>
              getProductPrice(b) - getProductPrice(a)
          );
        } else if (filters.sort === 'popular') {
          filteredProducts.sort((a, b) => {
            const popularityA =
              Number(a.views || 0) +
              Number(a.likes_count || 0) * 10;

            const popularityB =
              Number(b.views || 0) +
              Number(b.likes_count || 0) * 10;

            return popularityB - popularityA;
          });
        } else {
          filteredProducts.sort((a, b) => {
            const dateA = new Date(
              a.boosted_at || a.created_at || 0
            ).getTime();

            const dateB = new Date(
              b.boosted_at || b.created_at || 0
            ).getTime();

            return dateB - dateA;
          });
        }

        total = filteredProducts.length;

        // Boosted endpoint returns the available boosted list;
        // paginate that list locally.
        const start = (requestedPage - 1) * PAGE_SIZE;

        fetchedProducts = filteredProducts.slice(
          start,
          start + PAGE_SIZE
        );

        if (requestId !== latestRequestId.current) return;

        setHasMore(start + fetchedProducts.length < total);
      } else {
        /*
         * NORMAL SHOP:
         * Do not send limit: 20.
         * Backend returns all matching approved products when limit omitted.
         */
        const params = {
          sort: filters.sort,
        };

        if (filters.mainCategory) {
          params.main_category = filters.mainCategory;
        }

        if (filters.category) {
          params.category = filters.category;
        }

        if (filters.subcategory) {
          params.subcategory = filters.subcategory;
        }

        if (filters.minPrice !== '') {
          params.min_price = filters.minPrice;
        }

        if (filters.maxPrice !== '') {
          params.max_price = filters.maxPrice;
        }

        if (filters.condition) {
          params.condition = filters.condition;
        }

        if (debouncedSearch) {
          params.search = debouncedSearch;
        }

        const response =
          await productsService.getProducts(params);

        const extracted = extractProducts(response);

        fetchedProducts = extracted.products;

        total =
          extracted.total !== null
            ? extracted.total
            : fetchedProducts.length;

        if (requestId !== latestRequestId.current) return;

        // Normal Shop loaded the complete matching response.
        setHasMore(false);
      }

      if (requestId !== latestRequestId.current) return;

      // Deduplicate and replace or append products.
      setProducts((previous) => {
        const base =
          requestedPage === 1 ? [] : previous;

        const existingIds = new Set(
          base
            .map(getProductId)
            .filter((id) => id !== undefined && id !== null)
            .map(String)
        );

        const uniqueNewProducts = fetchedProducts.filter(
          (product) => {
            const id = getProductId(product);

            if (id === undefined || id === null) {
              return true;
            }

            const key = String(id);

            if (existingIds.has(key)) return false;

            existingIds.add(key);
            return true;
          }
        );

        return [...base, ...uniqueNewProducts];
      });

      setTotalCount(total);
    } catch (error) {
      if (requestId !== latestRequestId.current) return;

      console.error('Failed to load products:', error);

      toast.error(
        error?.response?.data?.detail ||
          'Failed to load products'
      );
    } finally {
      if (requestId === latestRequestId.current) {
        setLoading(false);
        setLoadingMore(false);
        setInitialLoading(false);
      }
    }
  }, [page, filters, debouncedSearch, productType]);

  // Reset pagination and reload when filters change.
  useEffect(() => {
    const queryKey = JSON.stringify({
      search: debouncedSearch,
      filters,
      productType,
    });

    if (lastQueryKey.current !== queryKey) {
      lastQueryKey.current = queryKey;

      if (page !== 1) {
        setPage(1);
        return;
      }
    }

    loadProducts();
  }, [
    page,
    filters,
    debouncedSearch,
    productType,
    loadProducts,
  ]);

  // ─────────────────────────────────────────────────────────────
  // LIKE PRODUCTS
  // ─────────────────────────────────────────────────────────────

  const handleLike = async (productId) => {
    if (!user) {
      toast.error('Please log in to like products');
      return;
    }

    const alreadyLiked = likedProducts.has(productId);

    try {
      if (alreadyLiked) {
        await productsService.unlikeProduct(productId);

        setLikedProducts((previous) => {
          const updated = new Set(previous);
          updated.delete(productId);
          return updated;
        });

        setProducts((previous) =>
          previous.map((product) =>
            getProductId(product) === productId
              ? {
                  ...product,
                  likes_count: Math.max(
                    0,
                    Number(product.likes_count || 0) - 1
                  ),
                }
              : product
          )
        );
      } else {
        await productsService.likeProduct(productId);

        setLikedProducts((previous) =>
          new Set([...previous, productId])
        );

        setProducts((previous) =>
          previous.map((product) =>
            getProductId(product) === productId
              ? {
                  ...product,
                  likes_count:
                    Number(product.likes_count || 0) + 1,
                }
              : product
          )
        );
      }
    } catch (error) {
      console.error('Failed to like or unlike product:', error);

      toast.error(
        error?.response?.data?.detail || 'Action failed'
      );
    }
  };

  const handleImageError = (productId) => {
    setImageErrors((previous) => ({
      ...previous,
      [productId]: true,
    }));
  };

  // ─────────────────────────────────────────────────────────────
  // FILTERS
  // ─────────────────────────────────────────────────────────────

  const resetFilters = () => {
    setFilters({
      mainCategory: '',
      category: '',
      subcategory: '',
      minPrice: '',
      maxPrice: '',
      condition: '',
      sort: 'newest',
    });

    setSearchQuery('');
    setDebouncedSearch('');
    setCategorySearch('');
    setCategoryLevel('main');
    setProductType((previous) =>
      previous === 'discounted' ? 'discounted' : 'all'
    );
  };

  const updateFilter = (key, value) => {
    setFilters((previous) => ({
      ...previous,
      [key]: value,
    }));
  };

  // Keep category selections shareable through the Shop URL.
  useEffect(() => {
    setSearchParams((previous) => {
      const next = new URLSearchParams(previous);
      const categoryParams = {
        main_category: filters.mainCategory,
        category: filters.category,
        subcategory: filters.subcategory,
      };

      Object.entries(categoryParams).forEach(([key, value]) => {
        if (value) next.set(key, value);
        else next.delete(key);
      });

      return next;
    }, { replace: true });
  }, [filters.mainCategory, filters.category, filters.subcategory, setSearchParams]);

  const applyFilters = () => {
    if (
      filters.minPrice !== '' &&
      Number(filters.minPrice) < 0
    ) {
      toast.error('Minimum price cannot be negative');
      return;
    }

    if (
      filters.maxPrice !== '' &&
      Number(filters.maxPrice) < 0
    ) {
      toast.error('Maximum price cannot be negative');
      return;
    }

    if (
      filters.minPrice !== '' &&
      filters.maxPrice !== '' &&
      Number(filters.minPrice) > Number(filters.maxPrice)
    ) {
      toast.error('Minimum price cannot exceed maximum price');
      return;
    }

    setShowFilters(false);
  };

  // Infinite scroll is used for boosted and discounted listings.
  const handleScroll = useCallback(() => {
    if (
      (productType !== 'boosted' && productType !== 'discounted') ||
      loading ||
      loadingMore ||
      !hasMore
    ) {
      return;
    }

    const scrollTop =
      window.scrollY || document.documentElement.scrollTop;

    const scrollHeight =
      document.documentElement.scrollHeight;

    const clientHeight = window.innerHeight;

    if (scrollTop + clientHeight >= scrollHeight - 500) {
      setPage((previous) => previous + 1);
    }
  }, [productType, loading, loadingMore, hasMore]);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [handleScroll]);

  // ─────────────────────────────────────────────────────────────
  // INITIAL LOADING
  // ─────────────────────────────────────────────────────────────

  if (initialLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-white dark:bg-black transition-colors">
        <Loader2 className="h-12 w-12 animate-spin text-brand-orange" />
      </div>
    );
  }

  // ─────────────────────────────────────────────────────────────
  // SHOP PAGE
  // ─────────────────────────────────────────────────────────────

  return (
    <div className="min-h-screen bg-white text-gray-900 dark:bg-black dark:text-white transition-colors duration-300">
      <header className="sticky top-0 z-40 border-b border-gray-200 dark:border-gray-800 bg-white/95 dark:bg-black/95 backdrop-blur-sm transition-colors">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 lg:flex-row">
            <div className="flex w-full items-center space-x-3 lg:w-auto">
              <h1 className="whitespace-nowrap bg-gradient-to-r from-brand-orange to-orange-500 bg-clip-text text-2xl font-bold text-transparent">
                {productType === 'discounted' ? 'Discount Deals' : 'Shop'}
              </h1>

              <button
                type="button"
                aria-label="Grid view"
                aria-pressed={viewMode === 'grid'}
                onClick={() => setViewMode('grid')}
                className={`rounded-lg p-2 transition ${
                  viewMode === 'grid'
                    ? 'bg-brand-orange text-white'
                    : 'text-gray-500 dark:text-gray-400 hover:text-brand-orange'
                }`}
              >
                <Grid className="h-5 w-5" />
              </button>

              <button
                type="button"
                aria-label="List view"
                aria-pressed={viewMode === 'list'}
                onClick={() => setViewMode('list')}
                className={`rounded-lg p-2 transition ${
                  viewMode === 'list'
                    ? 'bg-brand-orange text-white'
                    : 'text-gray-500 dark:text-gray-400 hover:text-brand-orange'
                }`}
              >
                <List className="h-5 w-5" />
              </button>
            </div>

            <div className="w-full flex-1 lg:max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400 dark:text-gray-500" />

                <input
                  type="search"
                  value={searchQuery}
                  onChange={(event) =>
                    setSearchQuery(event.target.value)
                  }
                  onKeyDown={(event) => {
                    if (event.key === 'Enter') {
                      setDebouncedSearch(searchQuery.trim());
                    }
                  }}
                  placeholder="Search products..."
                  aria-label="Search products"
                  className="w-full rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 py-2 pl-10 pr-10 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:border-brand-orange focus:outline-none transition-colors"
                />

                {searchQuery.trim() !== debouncedSearch && (
                  <Loader2 className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 animate-spin text-gray-400 dark:text-gray-500" />
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                setShowFilters((previous) => !previous)
              }
              aria-expanded={showFilters}
              className="flex w-full items-center justify-center space-x-2 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-100 dark:bg-gray-900 px-4 py-2 text-gray-700 dark:text-gray-200 transition hover:bg-gray-200 dark:hover:bg-gray-800 lg:w-auto"
            >
              <Filter className="h-5 w-5 text-brand-orange" />
              <span>Filters</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  showFilters ? 'rotate-180' : ''
                }`}
              />
            </button>
          </div>

          {showFilters && (
            <div className="mt-4 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 p-4 transition-colors">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                <div>
                  <label className="mb-2 block text-sm text-gray-600 dark:text-gray-400">
                    Product Type
                  </label>

                  <select
                    value={productType}
                    onChange={(event) =>
                      setProductType(event.target.value)
                    }
                    className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-gray-900 dark:text-white focus:border-brand-orange focus:outline-none transition-colors"
                  >
                    <option value="all">All Products</option>
                    <option value="discounted">Discount Deals Only</option>
                    <option value="boosted">
                      Boosted Products Only
                    </option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm text-gray-600 dark:text-gray-400">Main Category</label>
                  <select value={filters.mainCategory} onChange={(event) => setFilters((p) => ({ ...p, mainCategory: event.target.value, category: '', subcategory: '' }))} className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-gray-900 dark:text-white focus:border-brand-orange focus:outline-none transition-colors">
                    <option value="">All main categories</option>
                    {mainCategoryNames.map((name) => <option key={name} value={name}>{name}</option>)}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm text-gray-600 dark:text-gray-400">Category</label>
                  <select value={filters.category} disabled={!filters.mainCategory} onChange={(event) => setFilters((p) => ({ ...p, category: event.target.value, subcategory: '' }))} className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-gray-900 dark:text-white focus:border-brand-orange focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 transition-colors">
                    <option value="">All categories</option>
                    {Object.keys(selectedMain?.categories || {}).map((name) => <option key={name} value={name}>{name}</option>)}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm text-gray-600 dark:text-gray-400">Subcategory</label>
                  <select value={filters.subcategory} disabled={!filters.category} onChange={(event) => updateFilter('subcategory', event.target.value)} className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-gray-900 dark:text-white focus:border-brand-orange focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 transition-colors">
                    <option value="">All subcategories</option>
                    {selectedCategorySubcategories.map((name) => <option key={name} value={name}>{name}</option>)}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm text-gray-600 dark:text-gray-400">
                    Condition
                  </label>

                  <select
                    value={filters.condition}
                    onChange={(event) =>
                      updateFilter('condition', event.target.value)
                    }
                    className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-gray-900 dark:text-white focus:border-brand-orange focus:outline-none transition-colors"
                  >
                    {conditions.map((condition) => (
                      <option
                        key={condition.value}
                        value={condition.value}
                      >
                        {condition.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm text-gray-600 dark:text-gray-400">
                    Minimum Price (₦)
                  </label>

                  <input
                    type="number"
                    min="0"
                    value={filters.minPrice}
                    onChange={(event) =>
                      updateFilter('minPrice', event.target.value)
                    }
                    placeholder="0"
                    className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-gray-900 dark:text-white placeholder-gray-400 focus:border-brand-orange focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-gray-600 dark:text-gray-400">
                    Maximum Price (₦)
                  </label>

                  <input
                    type="number"
                    min="0"
                    value={filters.maxPrice}
                    onChange={(event) =>
                      updateFilter('maxPrice', event.target.value)
                    }
                    placeholder="Any"
                    className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-gray-900 dark:text-white placeholder-gray-400 focus:border-brand-orange focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-gray-600 dark:text-gray-400">
                    Sort By
                  </label>

                  <select
                    value={filters.sort}
                    onChange={(event) =>
                      updateFilter('sort', event.target.value)
                    }
                    className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-gray-900 dark:text-white focus:border-brand-orange focus:outline-none transition-colors"
                  >
                    {sortOptions.map((option) => (
                      <option
                        key={option.value}
                        value={option.value}
                      >
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-4 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-4 py-2 text-gray-500 dark:text-gray-400 transition hover:text-gray-900 dark:hover:text-white"
                >
                  Reset All
                </button>

                <button
                  type="button"
                  onClick={applyFilters}
                  className="rounded-lg bg-brand-orange px-6 py-2 text-white transition hover:bg-orange-600"
                >
                  Apply Filters
                </button>
              </div>
            </div>
          )}
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <AdsCarousel />
      </div>

      {/* Three-level category explorer with animated slide navigation. */}
      <section className="mx-auto max-w-7xl px-4 pb-3 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-gradient-to-br from-orange-50 via-white to-blue-50 p-4 shadow-sm dark:border-gray-800 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 sm:p-6">
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-orange">Explore the marketplace</p>
              <h2 className="mt-1 text-xl font-bold text-gray-900 dark:text-white sm:text-2xl">Shop by category</h2>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Explore main categories, choose a category, then narrow down to exactly what you need.</p>
            </div>
            <button type="button" onClick={viewAllAtCurrentLevel} className="self-start rounded-full border border-brand-orange/40 px-4 py-2 text-sm font-semibold text-brand-orange transition hover:bg-brand-orange hover:text-white sm:self-auto">View all products</button>
          </div>

          <div className="mb-4 flex flex-wrap items-center gap-2 text-sm">
            <button type="button" onClick={() => { setCategoryLevel('main'); setCategorySearch(''); }} className={`rounded-full px-3 py-1.5 font-medium transition ${categoryLevel === 'main' ? 'bg-brand-orange text-white' : 'bg-white text-gray-600 hover:text-brand-orange dark:bg-gray-800 dark:text-gray-300'}`}>All categories</button>
            {filters.mainCategory && <>
              <span className="text-gray-400">/</span>
              <button type="button" onClick={() => { setCategoryLevel('categories'); setCategorySearch(''); setFilters((p) => ({ ...p, category: '', subcategory: '' })); }} className={`rounded-full px-3 py-1.5 font-medium transition ${categoryLevel === 'categories' ? 'bg-brand-orange text-white' : 'bg-white text-gray-600 hover:text-brand-orange dark:bg-gray-800 dark:text-gray-300'}`}>{filters.mainCategory}</button>
            </>}
            {filters.category && <>
              <span className="text-gray-400">/</span>
              <button type="button" onClick={() => { setCategoryLevel('subcategories'); setCategorySearch(''); setFilters((p) => ({ ...p, subcategory: '' })); }} className={`rounded-full px-3 py-1.5 font-medium transition ${categoryLevel === 'subcategories' ? 'bg-brand-orange text-white' : 'bg-white text-gray-600 hover:text-brand-orange dark:bg-gray-800 dark:text-gray-300'}`}>{filters.category}</button>
            </>}
            {filters.subcategory && <><span className="text-gray-400">/</span><span className="rounded-full bg-orange-100 px-3 py-1.5 font-semibold text-orange-700 dark:bg-orange-500/15 dark:text-orange-300">{filters.subcategory}</span></>}
          </div>

          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-sm">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input value={categorySearch} onChange={(event) => setCategorySearch(event.target.value)} placeholder="Find a category..." aria-label="Find a category" className="w-full rounded-xl border border-gray-200 bg-white py-2.5 pl-9 pr-3 text-sm text-gray-900 outline-none transition focus:border-brand-orange dark:border-gray-700 dark:bg-gray-800 dark:text-white" />
            </div>
            <div className="flex items-center gap-2">
              {categoryLevel !== 'main' && <button type="button" onClick={() => { setCategorySearch(''); if (categoryLevel === 'subcategories') { setCategoryLevel('categories'); setFilters((p) => ({ ...p, category: '', subcategory: '' })); } else { setCategoryLevel('main'); setFilters((p) => ({ ...p, mainCategory: '', category: '', subcategory: '' })); } }} className="rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-600 transition hover:border-brand-orange hover:text-brand-orange dark:border-gray-700 dark:text-gray-300">← Back</button>}
              <span className="text-xs font-medium text-gray-500 dark:text-gray-400">{categoryLevel === 'main' ? `${mainCategoryNames.length} main categories` : categoryLevel === 'categories' ? `${visibleCategories.length} categories` : `${visibleSubcategories.length} subcategories`}</span>
            </div>
          </div>

          <div key={`${categoryLevel}-${filters.mainCategory}-${filters.category}`} className="animate-category-slide">
            {categoryLevel === 'main' && <div
              ref={categoryCarouselRef}
              className="category-horizontal-scroll flex touch-pan-x select-none gap-3 overflow-x-auto px-1 pb-4 sm:gap-4"
              onMouseEnter={() => { categoryCarouselPaused.current = true; }}
              onMouseLeave={() => { categoryCarouselPaused.current = false; categoryDrag.current.active = false; }}
              onTouchStart={() => { categoryCarouselPaused.current = true; }}
              onTouchEnd={() => { categoryCarouselPaused.current = false; }}
              onPointerDown={(event) => { if (event.pointerType === 'mouse') { categoryDrag.current = { active: true, startX: event.clientX, startScrollLeft: event.currentTarget.scrollLeft, moved: false }; } }}
              onPointerMove={(event) => { const drag = categoryDrag.current; if (!drag.active || event.pointerType !== 'mouse') return; const distance = event.clientX - drag.startX; if (Math.abs(distance) > 4) drag.moved = true; event.currentTarget.scrollLeft = drag.startScrollLeft - distance; }}
              onPointerUp={() => { categoryDrag.current.active = false; window.setTimeout(() => { categoryDrag.current.moved = false; }, 0); }}
              onPointerCancel={() => { categoryDrag.current.active = false; }}
              onClickCapture={(event) => { if (categoryDrag.current.moved) { event.preventDefault(); event.stopPropagation(); categoryDrag.current.moved = false; } }}
            >
              {[...visibleMainCategories, ...visibleMainCategories].map((name, index) => <button
                key={`${name}-${index}`}
                data-category-card="true"
                type="button"
                onClick={() => chooseMainCategory(name)}
                style={{ animationDelay: `${(index % Math.max(visibleMainCategories.length, 1)) * 100}ms` }}
                className="group category-bounce-card relative h-36 w-[min(42vw,220px)] min-w-[150px] shrink-0 snap-start overflow-hidden rounded-xl border border-gray-200 bg-gray-200 text-left shadow-md transition duration-300 hover:-translate-y-2 hover:border-brand-orange hover:shadow-xl dark:border-gray-700 sm:h-52 sm:w-52 sm:rounded-2xl"
              >
                <img
                  src={getCategoryImage(name)}
                  alt={`${name} category`}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = CATEGORY_IMAGES['Other']; }}
                />
                <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />
                <span className="absolute left-2 top-2 flex h-8 w-8 items-center justify-center rounded-lg border border-white/30 bg-black/35 text-lg shadow-lg backdrop-blur-sm sm:left-3 sm:top-3 sm:h-10 sm:w-10 sm:rounded-xl sm:text-2xl">{CATEGORY_TAXONOMY[name].icon}</span>
                <span className="absolute inset-x-2 bottom-2 text-left sm:inset-x-3 sm:bottom-3">
                  <span className="block text-xs font-bold leading-tight text-white drop-shadow sm:text-base sm:leading-snug">{name}</span>
                  <span className="mt-1 line-clamp-2 text-[10px] leading-snug text-white/85 sm:text-[11px]">{CATEGORY_TAXONOMY[name].description}</span>
                  <span className="mt-2 inline-flex items-center gap-1 text-[10px] font-semibold text-white sm:text-xs">Explore <ChevronDown className="h-3 w-3 -rotate-90" /></span>
                </span>
              </button>)}
            </div>}

            {categoryLevel === 'categories' && <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {visibleCategories.map((name) => <button key={name} type="button" onClick={() => chooseCategory(name)} className="group flex min-h-[76px] items-center justify-between rounded-xl border border-gray-200 bg-white p-4 text-left transition duration-300 hover:-translate-y-1 hover:border-brand-orange hover:shadow-md dark:border-gray-800 dark:bg-gray-900 dark:hover:border-brand-orange"><span className="text-sm font-semibold text-gray-800 transition group-hover:text-brand-orange dark:text-gray-100">{name}</span><ChevronDown className="h-4 w-4 -rotate-90 text-gray-400 transition group-hover:translate-x-1 group-hover:text-brand-orange" /></button>)}
            </div>}

            {categoryLevel === 'subcategories' && <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {visibleSubcategories.map((name) => <button key={name} type="button" onClick={() => chooseSubcategory(name)} className={`rounded-xl border px-3 py-3 text-left text-sm font-medium transition duration-200 hover:-translate-y-0.5 hover:border-brand-orange hover:shadow-sm ${filters.subcategory === name ? 'border-brand-orange bg-orange-50 text-brand-orange dark:bg-orange-500/10' : 'border-gray-200 bg-white text-gray-700 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-200'}`}>{name}</button>)}
            </div>}

            {((categoryLevel === 'main' && visibleMainCategories.length === 0) || (categoryLevel === 'categories' && visibleCategories.length === 0) || (categoryLevel === 'subcategories' && visibleSubcategories.length === 0)) && <p className="rounded-xl bg-white/70 py-8 text-center text-sm text-gray-500 dark:bg-gray-900/70 dark:text-gray-400">No matching categories found. Try another search.</p>}
          </div>

          {(filters.mainCategory || filters.category || filters.subcategory) && <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-gray-200 pt-4 dark:border-gray-800">
            <p className="text-sm text-gray-600 dark:text-gray-400">Filtering by <span className="font-semibold text-gray-900 dark:text-white">{[filters.mainCategory, filters.category, filters.subcategory].filter(Boolean).join('  ›  ')}</span></p>
            <button type="button" onClick={() => { setFilters((p) => ({ ...p, mainCategory: '', category: '', subcategory: '' })); setCategoryLevel('main'); setCategorySearch(''); }} className="text-sm font-semibold text-brand-orange hover:underline">Clear category</button>
          </div>}
        </div>
        <style>{`
          @keyframes categorySlide {
            from { opacity: 0; transform: translateX(24px); }
            to { opacity: 1; transform: translateX(0); }
          }
          @keyframes categoryBounce {
            0% { opacity: 0; transform: translateY(22px) scale(.94); }
            65% { opacity: 1; transform: translateY(-7px) scale(1.02); }
            82% { transform: translateY(3px) scale(.995); }
            100% { opacity: 1; transform: translateY(0) scale(1); }
          }
          .animate-category-slide { animation: categorySlide .32s ease both; }
          .category-horizontal-scroll { scrollbar-width: thin; scrollbar-color: #f97316 transparent; cursor: grab; -webkit-overflow-scrolling: touch; }
          .category-horizontal-scroll:active { cursor: grabbing; }
          .category-horizontal-scroll::-webkit-scrollbar { height: 6px; }
          .category-horizontal-scroll::-webkit-scrollbar-thumb { background: #f97316; border-radius: 999px; }
          .category-bounce-card { opacity: 1; }
          .category-bounce-card.is-entering { animation: categoryBounce .75s cubic-bezier(.2,.8,.25,1) both; }
          .category-bounce-card:nth-child(2n).is-entering { animation-delay: .08s; }
          .category-bounce-card:nth-child(3n).is-entering { animation-delay: .16s; }
          .category-bounce-card:nth-child(4n).is-entering { animation-delay: .24s; }
          @media (prefers-reduced-motion: reduce) {
            .animate-category-slide, .category-bounce-card { animation: none; }
          }
        `}</style>
      </section>

      <main className="relative mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {productType === 'discounted' && (
          <div className="mb-6 flex items-center gap-3 rounded-xl border border-red-500/30 bg-red-50 dark:bg-red-500/10 p-4 transition-colors">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-100 dark:bg-red-500/15 text-red-500 font-bold">
              %
            </div>
            <div>
              <h2 className="font-semibold text-gray-900 dark:text-white">
                Discount Deals
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Shop products with promotions that are active right now.
              </p>
            </div>
          </div>
        )}

        {productType === 'boosted' && (
          <div className="mb-6 flex items-center gap-3 rounded-xl border border-orange-500/30 bg-orange-50 dark:bg-orange-500/10 p-4 transition-colors">
            <Zap className="h-6 w-6 shrink-0 text-brand-orange" />

            <div>
              <h2 className="font-semibold text-gray-900 dark:text-white">
                Boosted Products
              </h2>

              <p className="text-sm text-gray-600 dark:text-gray-300">
                Browse currently available boosted listings.
              </p>
            </div>
          </div>
        )}

        {loading && products.length > 0 && (
          <div className="absolute inset-0 z-10 flex items-start justify-center bg-white/60 dark:bg-black/40 backdrop-blur-[2px] pt-16">
            <Loader2 className="h-8 w-8 animate-spin text-brand-orange" />
          </div>
        )}

        {loading && products.length === 0 ? (
          <div className="flex justify-center py-20">
            <Loader2 className="h-10 w-10 animate-spin text-brand-orange" />
          </div>
        ) : products.length === 0 ? (
          <div className="py-20 text-center">
            <ShoppingBag className="mx-auto mb-4 h-16 w-16 text-gray-400 dark:text-gray-600" />

            <h3 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">
              {productType === 'discounted'
                ? 'No active discount deals found'
                : productType === 'boosted'
                  ? 'No boosted products found'
                  : 'No products found'}
            </h3>

            <p className="text-gray-500 dark:text-gray-400">
              {productType === 'discounted'
                ? 'There are no currently active discounts matching your filters.'
                : productType === 'boosted'
                  ? 'No boosted products match your current filters.'
                  : 'Try another search term or adjust your filters.'}
            </p>

            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 rounded-lg bg-brand-orange px-5 py-2 text-white hover:bg-orange-600 transition"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <>
            <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
              Showing {products.length} of{' '}
              {totalCount ?? products.length} products
            </p>

            <div
              className={
                viewMode === 'grid'
                  ? 'grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5'
                  : 'space-y-4'
              }
            >
              {products.map((product) => {
                const productId = getProductId(product);

                const imagePath = Array.isArray(product.images)
                  ? product.images[0]
                  : product.image_url || product.image || null;

                const displayImage = imageErrors[productId]
                  ? null
                  : getImageUrl(imagePath);

                const sellerName =
                  product.seller_name || 'Seller';

                const sellerId = product.seller_id;

                return (
                  <article
                    key={productId}
                    className="group min-w-0"
                  >
                    {viewMode === 'grid' ? (
                      <div className="relative aspect-[3/4] cursor-pointer overflow-hidden rounded-xl bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-sm transition-colors">
                        <Link
                          to={`/product/${productId}`}
                          className="block h-full w-full"
                        >
                          {displayImage ? (
                            <img
                              src={displayImage}
                              alt={product.title || 'Product'}
                              className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                              loading="lazy"
                              onError={() =>
                                handleImageError(productId)
                              }
                            />
                          ) : (
                            <div className="flex h-full flex-col items-center justify-center text-gray-500 dark:text-gray-400">
                              <ShoppingBag className="mb-2 h-10 w-10" />
                              <span className="text-xs">
                                No image available
                              </span>
                            </div>
                          )}
                        </Link>

                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-100 transition-opacity duration-300 sm:opacity-0 sm:group-hover:opacity-100">
                          <div className="absolute bottom-0 left-0 right-0 p-3">
                            <Link
                              to={`/product/${productId}`}
                              className="pointer-events-auto"
                            >
                              <h3 className="mb-1 line-clamp-2 text-sm font-semibold text-white">
                                {product.title}
                              </h3>

                              {productType === 'discounted' && hasActiveDiscount(product) ? (
                                <div className="flex flex-wrap items-baseline gap-2">
                                  <p className="text-sm font-bold text-brand-orange">
                                    {formatPrice(getDiscountedPrice(product))}
                                  </p>
                                  <p className="text-xs text-gray-300 line-through">
                                    {formatPrice(product.regular_price ?? product.price)}
                                  </p>
                                  <span className="rounded-full bg-red-500 px-1.5 py-0.5 text-[10px] font-bold text-white">
                                    {product.discount_percent}% OFF
                                  </span>
                                </div>
                              ) : (
                                <p className="text-sm font-bold text-brand-orange">
                                  {formatPrice(product.price)}
                                </p>
                              )}
                            </Link>

                            <div className="pointer-events-auto mt-2 flex items-center space-x-3">
                              <button
                                type="button"
                                onClick={() =>
                                  handleLike(productId)
                                }
                                aria-label="Like product"
                                className="flex items-center space-x-1 text-white transition hover:text-red-500"
                              >
                                <Heart
                                  className={`h-4 w-4 ${
                                    likedProducts.has(productId)
                                      ? 'fill-red-500 text-red-500'
                                      : ''
                                  }`}
                                />

                                <span className="text-xs">
                                  {product.likes_count || 0}
                                </span>
                              </button>

                              <Link
                                to={`/product/${productId}#comments`}
                                className="flex items-center space-x-1 text-white transition hover:text-brand-orange"
                              >
                                <MessageCircle className="h-4 w-4" />

                                <span className="text-xs">
                                  {product.comments_count || 0}
                                </span>
                              </Link>
                            </div>
                          </div>
                        </div>

                        {productType === 'boosted' && (
                          <span className="absolute left-2 top-2 flex items-center gap-1 rounded-full bg-brand-orange px-2 py-1 text-xs font-semibold text-white shadow-sm">
                            <Zap className="h-3 w-3" />
                            Boosted
                          </span>
                        )}

                        {sellerId && (
                          <Link
                            to={`/profile/${sellerId}`}
                            className="absolute right-2 top-2 flex max-w-[85%] items-center space-x-1 truncate rounded-full bg-black/60 px-2 py-1 backdrop-blur-sm"
                          >
                            <User className="h-3 w-3 shrink-0 text-white" />

                            <span className="truncate text-xs text-white">
                              {sellerName}
                            </span>
                          </Link>
                        )}

                        {product.condition &&
                          product.condition !== 'new' && (
                            <div className="absolute bottom-2 left-2 rounded-full bg-black/60 px-2 py-1">
                              <span className="text-xs capitalize text-white">
                                {product.condition.replace('_', ' ')}
                              </span>
                            </div>
                          )}
                      </div>
                    ) : (
                      <div className="flex gap-4 overflow-hidden rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4 shadow-sm transition hover:bg-gray-50 dark:hover:bg-gray-800">
                        <Link
                          to={`/product/${productId}`}
                          className="h-24 w-24 shrink-0 sm:h-32 sm:w-32"
                        >
                          {displayImage ? (
                            <img
                              src={displayImage}
                              alt={product.title || 'Product'}
                              className="h-full w-full rounded-lg object-cover"
                              loading="lazy"
                              onError={() =>
                                handleImageError(productId)
                              }
                            />
                          ) : (
                            <div className="flex h-full items-center justify-center rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-500">
                              <ShoppingBag className="h-8 w-8" />
                            </div>
                          )}
                        </Link>

                        <div className="min-w-0 flex-1">
                          <Link to={`/product/${productId}`}>
                            <h3 className="font-semibold text-gray-900 dark:text-white">
                              {product.title}
                            </h3>

                            {productType === 'discounted' && hasActiveDiscount(product) ? (
                              <div className="mt-1 flex flex-wrap items-baseline gap-2">
                                <p className="font-bold text-brand-orange">
                                  {formatPrice(getDiscountedPrice(product))}
                                </p>
                                <p className="text-xs text-gray-500 dark:text-gray-400 line-through">
                                  {formatPrice(product.regular_price ?? product.price)}
                                </p>
                                <span className="rounded-full bg-red-500 px-1.5 py-0.5 text-[10px] font-bold text-white">
                                  {product.discount_percent}% OFF
                                </span>
                              </div>
                            ) : (
                              <p className="mt-1 font-bold text-brand-orange">
                                {formatPrice(product.price)}
                              </p>
                            )}
                          </Link>

                          {productType === 'boosted' && (
                            <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-orange-100 dark:bg-orange-500/15 px-2 py-1 text-xs text-brand-orange">
                              <Zap className="h-3 w-3" />
                              Boosted
                            </span>
                          )}

                          <p className="mt-1 line-clamp-2 text-sm text-gray-600 dark:text-gray-400">
                            {product.description || ''}
                          </p>

                          <div className="mt-2 flex flex-wrap items-center gap-4 text-gray-500 dark:text-gray-400">
                            <button
                              type="button"
                              onClick={() =>
                                handleLike(productId)
                              }
                              className="flex items-center gap-1 hover:text-red-500"
                            >
                              <Heart
                                className={`h-3 w-3 ${
                                  likedProducts.has(productId)
                                    ? 'fill-red-500 text-red-500'
                                    : ''
                                }`}
                              />

                              <span className="text-xs">
                                {product.likes_count || 0}
                              </span>
                            </button>

                            <Link
                              to={`/product/${productId}#comments`}
                              className="flex items-center gap-1 hover:text-brand-orange"
                            >
                              <MessageCircle className="h-3 w-3" />

                              <span className="text-xs">
                                {product.comments_count || 0}
                              </span>
                            </Link>

                            <span className="flex items-center gap-1">
                              <Eye className="h-3 w-3" />

                              <span className="text-xs">
                                {product.views || 0}
                              </span>
                            </span>
                          </div>

                          <div className="mt-2 flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                            <User className="h-3 w-3" />
                            <span>By {sellerName}</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </>
        )}

        {loadingMore && (
          <div className="flex justify-center py-8">
            <Loader2 className="h-8 w-8 animate-spin text-brand-orange" />
          </div>
        )}

        {!hasMore && products.length > 0 && !loading && (
          <div className="py-8 text-center text-sm text-gray-500 dark:text-gray-400">
            You've reached the end
          </div>
        )}
      </main>
    </div>
  );
};

export default ShopPage;
