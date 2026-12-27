/* Data, helpers and small components used by UserUploadProduct. */
import { Video } from 'lucide-react';

export const MIN_DESCRIPTION_WORDS = 20;

export const countWords = (text) =>
  text.trim().split(/\s+/).filter(Boolean).length;

export const PRODUCT_CATEGORIES = {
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

export const conditions = [
  { value: 'new', label: 'Brand New' },
  { value: 'like_new', label: 'Like New' },
  { value: 'good', label: 'Good' },
  { value: 'fair', label: 'Fair' },
];
