




// import React, { useState, useRef, useEffect } from 'react';
// import { useNavigate, useParams } from 'react-router-dom';
// import { productsService } from '../../services/products';
// import {
//   Upload,
//   X,
//   Video,
//   Image,
//   Loader2,
//   Plus,
//   Tag,
//   Calendar,
//   Percent,
// } from 'lucide-react';
// import toast from 'react-hot-toast';

// const MIN_DESCRIPTION_WORDS = 20;

// const countWords = (text) =>
//   text.trim().split(/\s+/).filter(Boolean).length;

// // Comprehensive marketplace taxonomy:
// // Main category -> Category -> Subcategory
// const PRODUCT_CATEGORIES = {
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

// const conditions = [
//   { value: 'new', label: 'Brand New' },
//   { value: 'like_new', label: 'Like New' },
//   { value: 'good', label: 'Good' },
//   { value: 'fair', label: 'Fair' },
// ];

// const UserUploadProduct = () => {
//   const navigate = useNavigate();
//   const { id: productId } = useParams();
//   const isEditMode = Boolean(productId);
//   const [loadingProduct, setLoadingProduct] = useState(Boolean(productId));
//   const [existingImages, setExistingImages] = useState([]);
//   const [removeExistingVideo, setRemoveExistingVideo] = useState(false);

//   const [loading, setLoading] = useState(false);
//   const [title, setTitle] = useState('');
//   const [description, setDescription] = useState('');
//   const [descriptionError, setDescriptionError] = useState('');
//   const [price, setPrice] = useState('');

//   const [mainCategory, setMainCategory] = useState('');
//   const [category, setCategory] = useState('');
//   const [subcategory, setSubcategory] = useState('');
//   const [categoryError, setCategoryError] = useState('');

//   const [condition, setCondition] = useState('new');
//   const [stockQty, setStockQty] = useState(1);
//   const [brand, setBrand] = useState('');
//   const [images, setImages] = useState([]);
//   const [video, setVideo] = useState(null);
//   const [imagePreviews, setImagePreviews] = useState([]);
//   const [videoPreview, setVideoPreview] = useState(null);
//   const [uploadType, setUploadType] = useState('photo');

//   // Promotion fields
//   const [promotionEnabled, setPromotionEnabled] = useState(false);
//   const [promotionName, setPromotionName] = useState('');
//   const [discountPercent, setDiscountPercent] = useState('');
//   const [promotionStartAt, setPromotionStartAt] = useState('');
//   const [promotionEndAt, setPromotionEndAt] = useState('');

//   const videoInputRef = useRef(null);
//   const imageInputRef = useRef(null);
//   const mainCategoryInputRef = useRef(null);
//   const categoryInputRef = useRef(null);
//   const subcategoryInputRef = useRef(null);
//   const descriptionInputRef = useRef(null);

//   useEffect(() => {
//     if (!productId) return undefined;

//     let cancelled = false;

//     const toDateTimeLocal = (value) => {
//       if (!value) return '';
//       const date = new Date(value);
//       if (Number.isNaN(date.getTime())) return '';
//       const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
//       return local.toISOString().slice(0, 16);
//     };

//     const loadProduct = async () => {
//       setLoadingProduct(true);
//       try {
//         const response = await productsService.getProduct(productId);
//         const product = response?.product || response?.data || response;
//         if (!product || !product.id) throw new Error('Product details could not be loaded.');
//         if (cancelled) return;

//         setTitle(product.title || '');
//         setDescription(product.description || '');
//         setPrice(String(product.price ?? ''));
//         setMainCategory(product.main_category || '');
//         setCategory(product.category || '');
//         setSubcategory(product.subcategory || '');
//         setCondition(product.condition || 'new');
//         setStockQty(product.stock_qty ?? 1);
//         setBrand(product.brand || '');

//         const savedImages = Array.isArray(product.images)
//           ? product.images.filter((url) => typeof url === 'string' && url.trim())
//           : [];
//         setExistingImages(savedImages);

//         const savedVideos = Array.isArray(product.videos) ? product.videos : [];
//         const savedVideo = savedVideos.find((item) => typeof item === 'string' && item.trim());
//         if (savedVideo) {
//           setVideoPreview(savedVideo);
//           setUploadType('video');
//         } else {
//           setVideoPreview(null);
//           setUploadType('photo');
//         }

//         const promotionActive = Boolean(product.promotion_is_active);
//         setPromotionEnabled(promotionActive);
//         setPromotionName(product.promotion_name || '');
//         setDiscountPercent(product.discount_percent != null ? String(product.discount_percent) : '');
//         setPromotionStartAt(toDateTimeLocal(product.promotion_start_at));
//         setPromotionEndAt(toDateTimeLocal(product.promotion_end_at));
//       } catch (error) {
//         console.error('Load product error:', error);
//         toast.error(error?.response?.data?.detail || error.message || 'Unable to load this product.');
//         navigate('/dashboard/listings');
//       } finally {
//         if (!cancelled) setLoadingProduct(false);
//       }
//     };

//     loadProduct();
//     return () => { cancelled = true; };
//   }, [productId, navigate]);

//   useEffect(() => () => {
//     imagePreviews.forEach((preview) => URL.revokeObjectURL(preview));
//     if (videoPreview && videoPreview.startsWith('blob:')) URL.revokeObjectURL(videoPreview);
//   }, []);

//   const availableCategories = mainCategory
//     ? Object.keys(PRODUCT_CATEGORIES[mainCategory] || {})
//     : [];

//   const availableSubcategories =
//     mainCategory && category
//       ? PRODUCT_CATEGORIES[mainCategory]?.[category] || []
//       : [];

//   const wordCount = countWords(description);
//   const descriptionLongEnough = wordCount >= MIN_DESCRIPTION_WORDS;

//   const numericPrice = Number(price);
//   const numericDiscount = Number(discountPercent);

//   const validDiscount =
//     Number.isInteger(numericDiscount) &&
//     numericDiscount >= 1 &&
//     numericDiscount <= 99;

//   const estimatedDiscountedPrice =
//     Number.isFinite(numericPrice) &&
//     numericPrice > 0 &&
//     validDiscount
//       ? Math.round(numericPrice * (100 - numericDiscount) / 100)
//       : null;

//   const handleMainCategoryChange = (value) => {
//     setMainCategory(value);
//     setCategory('');
//     setSubcategory('');
//     setCategoryError('');
//   };

//   const handleCategoryChange = (value) => {
//     setCategory(value);
//     setSubcategory('');
//     setCategoryError('');
//   };

//   const handleImageChange = (e) => {
//     const files = Array.from(e.target.files || []);

//     if (existingImages.length + images.length + files.length > 5) {
//       toast.error('Maximum 5 images allowed');
//       e.target.value = '';
//       return;
//     }

//     const validFiles = files.filter((file) =>
//       file.type.startsWith('image/')
//     );

//     if (validFiles.length !== files.length) {
//       toast.error('Please select valid image files');
//     }

//     setImages((previous) => [...previous, ...validFiles]);

//     const newPreviews = validFiles.map((file) =>
//       URL.createObjectURL(file)
//     );

//     setImagePreviews((previous) => [
//       ...previous,
//       ...newPreviews,
//     ]);

//     e.target.value = '';
//   };

//   const handleVideoChange = (e) => {
//     const file = e.target.files?.[0];

//     if (!file) return;

//     if (file.size > 100 * 1024 * 1024) {
//       toast.error('Video must be less than 100MB');
//       e.target.value = '';
//       return;
//     }

//     if (!file.type.startsWith('video/')) {
//       toast.error('Please select a valid video file');
//       e.target.value = '';
//       return;
//     }

//     if (videoPreview) {
//       URL.revokeObjectURL(videoPreview);
//     }

//     setVideo(file);
//     setRemoveExistingVideo(false);
//     setVideoPreview(URL.createObjectURL(file));
//     e.target.value = '';
//   };

//   const removeImage = (index, isExisting = false) => {
//     if (isExisting) {
//       setExistingImages((previous) => previous.filter((_, i) => i !== index));
//       return;
//     }

//     const previewToRemove = imagePreviews[index];

//     if (previewToRemove) {
//       URL.revokeObjectURL(previewToRemove);
//     }

//     setImages((previous) =>
//       previous.filter((_, i) => i !== index)
//     );

//     setImagePreviews((previous) =>
//       previous.filter((_, i) => i !== index)
//     );
//   };

//   const removeVideo = () => {
//     if (videoPreview) {
//       URL.revokeObjectURL(videoPreview);
//     }

//     setVideo(null);
//     setVideoPreview(null);
//     if (isEditMode) setRemoveExistingVideo(true);

//     if (videoInputRef.current) {
//       videoInputRef.current.value = '';
//     }
//   };

//   const handleDescriptionChange = (e) => {
//     const value = e.target.value;
//     setDescription(value);

//     if (
//       descriptionError &&
//       countWords(value) >= MIN_DESCRIPTION_WORDS
//     ) {
//       setDescriptionError('');
//     }
//   };

//   const validatePromotion = () => {
//     if (!promotionEnabled) return true;

//     if (!validDiscount) {
//       toast.error('Discount must be a whole number between 1 and 99');
//       return false;
//     }

//     if (
//       promotionStartAt &&
//       promotionEndAt &&
//       new Date(promotionStartAt).getTime() >=
//         new Date(promotionEndAt).getTime()
//     ) {
//       toast.error('Promotion end date must be after its start date');
//       return false;
//     }

//     return true;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (loading) return;

//     if (!title.trim()) {
//       toast.error('Please enter a product title');
//       return;
//     }

//     if (!descriptionLongEnough) {
//       const message =
//         `Description must be at least ${MIN_DESCRIPTION_WORDS} words. ` +
//         `You have written ${wordCount}.`;

//       setDescriptionError(message);
//       toast.error(message);
//       descriptionInputRef.current?.focus();
//       return;
//     }

//     if (
//       !price ||
//       !Number.isFinite(numericPrice) ||
//       numericPrice <= 0
//     ) {
//       toast.error('Please enter a valid price');
//       return;
//     }

//     if (!mainCategory) {
//       const message = 'Please select a main category.';
//       setCategoryError(message);
//       toast.error(message);
//       mainCategoryInputRef.current?.focus();
//       return;
//     }

//     if (!category) {
//       const message = 'Please select a category.';
//       setCategoryError(message);
//       toast.error(message);
//       categoryInputRef.current?.focus();
//       return;
//     }

//     if (!subcategory) {
//       const message = 'Please select a subcategory.';
//       setCategoryError(message);
//       toast.error(message);
//       subcategoryInputRef.current?.focus();
//       return;
//     }

//     if (
//       !Number.isInteger(Number(stockQty)) ||
//       Number(stockQty) < 1
//     ) {
//       toast.error('Please enter a stock quantity of at least 1');
//       return;
//     }

//     if (existingImages.length + images.length === 0 && !video && !(isEditMode && videoPreview && !removeExistingVideo)) {
//       toast.error('Please add at least one photo or a video');
//       return;
//     }

//     if (!validatePromotion()) return;

//     setLoading(true);

//     const formData = new FormData();

//     formData.append('title', title.trim());
//     formData.append('description', description.trim());
//     formData.append('price', String(numericPrice));

//     // Three-level product classification
//     formData.append('main_category', mainCategory);
//     formData.append('category', category);
//     formData.append('subcategory', subcategory);

//     formData.append('condition', condition);
//     formData.append('stock_qty', String(Number(stockQty)));

//     formData.append('brand', brand.trim());

//     if (isEditMode) {
//       formData.append('existing_images', JSON.stringify(existingImages));
//     }

//     images.forEach((image) => {
//       formData.append('images', image);
//     });

//     if (video) {
//       formData.append('video', video);
//     }

//     if (isEditMode) {
//       formData.append('remove_video', removeExistingVideo ? 'true' : 'false');
//     }

//     formData.append(
//       'promotion_is_active',
//       promotionEnabled ? 'true' : 'false'
//     );

//     formData.append('promotion_name', promotionName.trim());
//     if (promotionEnabled) {
//       formData.append('discount_percent', String(numericDiscount));
//     }

//     formData.append(
//       'promotion_start_at',
//       promotionEnabled && promotionStartAt ? new Date(promotionStartAt).toISOString() : ''
//     );
//     formData.append(
//       'promotion_end_at',
//       promotionEnabled && promotionEndAt ? new Date(promotionEndAt).toISOString() : ''
//     );

//     const toastId = toast.loading(isEditMode ? 'Saving product changes...' : 'Uploading product...');

//     try {
//       const response = isEditMode
//         ? await productsService.updateProduct(productId, formData)
//         : await productsService.createProduct(formData);

//       toast.success(
//         response?.message || (isEditMode ? 'Product updated successfully' : 'Product uploaded! Pending admin approval'),
//         { id: toastId }
//       );

//       setTimeout(() => {
//         navigate('/dashboard/listings');
//       }, 2000);
//     } catch (error) {
//       console.error('Upload error:', error);

//       const detail = error?.response?.data?.detail;

//       const message = Array.isArray(detail)
//         ? detail.map((item) => item.msg).filter(Boolean).join(', ')
//         : typeof detail === 'string'
//           ? detail
//           : (isEditMode ? 'Update failed. Please check your information and try again.' : 'Upload failed. Please check your information and try again.');

//       toast.error(message, { id: toastId });
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (loadingProduct) {
//     return (
//       <div className="max-w-2xl mx-auto flex items-center justify-center py-16 text-gray-600 dark:text-gray-300">
//         <Loader2 className="h-6 w-6 animate-spin mr-3" /> Loading product details...
//       </div>
//     );
//   }

//   return (
//     <div className="max-w-2xl mx-auto">
//       <div className="bg-white dark:bg-gray-900 rounded-2xl p-6">
//         <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
//           {isEditMode ? 'Edit Product' : 'Create New Product'}
//         </h1>

//         <p className="text-gray-600 dark:text-gray-400 mb-6">
//           {isEditMode ? 'Update your product details, photos and video' : 'Share your product with the community'}
//         </p>

//         <form
//           onSubmit={handleSubmit}
//           className="space-y-6"
//           noValidate
//         >
//           {/* Upload Type Selection */}
//           <div className="flex gap-3 p-1 bg-gray-50 dark:bg-gray-800 rounded-xl">
//             <button
//               type="button"
//               onClick={() => setUploadType('photo')}
//               className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg transition ${
//                 uploadType === 'photo'
//                   ? 'bg-brand-orange text-white'
//                   : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-900 dark:text-white'
//               }`}
//             >
//               <Image className="h-5 w-5" />
//               <span>Photos</span>
//             </button>

//             <button
//               type="button"
//               onClick={() => setUploadType('video')}
//               className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg transition ${
//                 uploadType === 'video'
//                   ? 'bg-brand-orange text-white'
//                   : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-900 dark:text-white'
//               }`}
//             >
//               <Video className="h-5 w-5" />
//               <span>Video</span>
//             </button>
//           </div>

//           {/* Title */}
//           <div>
//             <label
//               htmlFor="product-title"
//               className="block text-sm text-gray-600 dark:text-gray-400 mb-2"
//             >
//               Product title <span className="text-rose-400">*</span>
//             </label>

//             <input
//               id="product-title"
//               type="text"
//               placeholder="Product title"
//               value={title}
//               onChange={(e) => setTitle(e.target.value)}
//               className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-brand-orange"
//               maxLength={100}
//               required
//             />
//           </div>

//           {/* Description */}
//           <div>
//             <label
//               htmlFor="product-description"
//               className="block text-sm text-gray-600 dark:text-gray-400 mb-2"
//             >
//               Description <span className="text-rose-400">*</span>
//             </label>

//             <textarea
//               id="product-description"
//               ref={descriptionInputRef}
//               placeholder="Describe your product in at least 20 words..."
//               value={description}
//               onChange={handleDescriptionChange}
//               rows={4}
//               aria-invalid={Boolean(descriptionError)}
//               aria-describedby="product-description-help"
//               className={`w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border rounded-xl text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-brand-orange ${
//                 descriptionError
//                   ? 'border-rose-500'
//                   : 'border-gray-300 dark:border-gray-700'
//               }`}
//             />

//             <div
//               id="product-description-help"
//               className="mt-2 flex items-start justify-between gap-3"
//             >
//               {descriptionError ? (
//                 <p role="alert" className="text-sm text-rose-400">
//                   {descriptionError}
//                 </p>
//               ) : (
//                 <p className="text-xs text-gray-500">
//                   Include details like size, color, features, and condition.
//                 </p>
//               )}

//               <span
//                 className={`text-xs shrink-0 ${
//                   descriptionLongEnough
//                     ? 'text-emerald-400'
//                     : 'text-gray-500'
//                 }`}
//               >
//                 {wordCount}/{MIN_DESCRIPTION_WORDS} words
//               </span>
//             </div>
//           </div>

//           {/* Price */}
//           <div>
//             <label
//               htmlFor="product-price"
//               className="block text-sm text-gray-600 dark:text-gray-400 mb-2"
//             >
//               Price (₦) <span className="text-rose-400">*</span>
//             </label>

//             <input
//               id="product-price"
//               type="number"
//               min="0.01"
//               step="any"
//               placeholder="Price (₦)"
//               value={price}
//               onChange={(e) => setPrice(e.target.value)}
//               className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-brand-orange"
//               required
//             />
//           </div>

//           {/* Three-Level Category Selection */}
//           <div className="p-4 bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-2xl space-y-4">
//             <div>
//               <h2 className="text-gray-900 dark:text-white font-semibold">
//                 Product Category
//                 <span className="text-rose-400"> *</span>
//               </h2>

//               <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
//                 Choose the correct category to help customers find your product.
//               </p>
//             </div>

//             {/* Main Category */}
//             <div>
//               <label
//                 htmlFor="main-category"
//                 className="block text-sm text-gray-600 dark:text-gray-400 mb-2"
//               >
//                 1. Main Category
//               </label>

//               <select
//                 id="main-category"
//                 ref={mainCategoryInputRef}
//                 value={mainCategory}
//                 onChange={(e) => handleMainCategoryChange(e.target.value)}
//                 aria-invalid={Boolean(categoryError && !mainCategory)}
//                 className={`w-full px-4 py-3 bg-white dark:bg-gray-900 border rounded-xl text-gray-900 dark:text-white focus:outline-none focus:border-brand-orange ${
//                   categoryError && !mainCategory
//                     ? 'border-rose-500'
//                     : 'border-gray-300 dark:border-gray-700'
//                 }`}
//                 required
//               >
//                 <option value="">Select main category</option>

//                 {Object.keys(PRODUCT_CATEGORIES).map((item) => (
//                   <option key={item} value={item}>
//                     {item}
//                   </option>
//                 ))}
//               </select>
//             </div>

//             {/* Category */}
//             <div>
//               <label
//                 htmlFor="product-category"
//                 className="block text-sm text-gray-600 dark:text-gray-400 mb-2"
//               >
//                 2. Category
//               </label>

//               <select
//                 id="product-category"
//                 ref={categoryInputRef}
//                 value={category}
//                 onChange={(e) => handleCategoryChange(e.target.value)}
//                 disabled={!mainCategory}
//                 aria-invalid={Boolean(categoryError && mainCategory && !category)}
//                 className={`w-full px-4 py-3 bg-white dark:bg-gray-900 border rounded-xl text-gray-900 dark:text-white focus:outline-none focus:border-brand-orange disabled:opacity-50 disabled:cursor-not-allowed ${
//                   categoryError && mainCategory && !category
//                     ? 'border-rose-500'
//                     : 'border-gray-300 dark:border-gray-700'
//                 }`}
//                 required
//               >
//                 <option value="">
//                   {mainCategory
//                     ? 'Select category'
//                     : 'Select a main category first'}
//                 </option>

//                 {availableCategories.map((item) => (
//                   <option key={item} value={item}>
//                     {item}
//                   </option>
//                 ))}
//               </select>
//             </div>

//             {/* Subcategory */}
//             <div>
//               <label
//                 htmlFor="product-subcategory"
//                 className="block text-sm text-gray-600 dark:text-gray-400 mb-2"
//               >
//                 3. Subcategory
//               </label>

//               <select
//                 id="product-subcategory"
//                 ref={subcategoryInputRef}
//                 value={subcategory}
//                 onChange={(e) => {
//                   setSubcategory(e.target.value);
//                   setCategoryError('');
//                 }}
//                 disabled={!category}
//                 aria-invalid={Boolean(categoryError && category && !subcategory)}
//                 className={`w-full px-4 py-3 bg-white dark:bg-gray-900 border rounded-xl text-gray-900 dark:text-white focus:outline-none focus:border-brand-orange disabled:opacity-50 disabled:cursor-not-allowed ${
//                   categoryError && category && !subcategory
//                     ? 'border-rose-500'
//                     : 'border-gray-300 dark:border-gray-700'
//                 }`}
//                 required
//               >
//                 <option value="">
//                   {category
//                     ? 'Select subcategory'
//                     : 'Select a category first'}
//                 </option>

//                 {availableSubcategories.map((item) => (
//                   <option key={item} value={item}>
//                     {item}
//                   </option>
//                 ))}
//               </select>
//             </div>

//             {categoryError && (
//               <p role="alert" className="text-sm text-rose-400">
//                 {categoryError}
//               </p>
//             )}

//             {/* Selected category preview */}
//             {mainCategory && category && subcategory && (
//               <div className="p-3 rounded-xl bg-brand-orange/10 border border-brand-orange/30">
//                 <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">
//                   Selected product classification
//                 </p>

//                 <p className="text-sm text-gray-900 dark:text-white font-medium">
//                   {mainCategory}
//                   <span className="text-brand-orange mx-2">›</span>
//                   {category}
//                   <span className="text-brand-orange mx-2">›</span>
//                   {subcategory}
//                 </p>
//               </div>
//             )}
//           </div>

//           {/* Condition and Stock */}
//           <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//             <div>
//               <label className="block text-sm text-gray-600 dark:text-gray-400 mb-2">
//                 Condition
//               </label>

//               <div className="grid grid-cols-2 gap-2">
//                 {conditions.map((cond) => (
//                   <button
//                     key={cond.value}
//                     type="button"
//                     onClick={() => setCondition(cond.value)}
//                     aria-pressed={condition === cond.value}
//                     className={`py-2 rounded-lg text-sm transition ${
//                       condition === cond.value
//                         ? 'bg-brand-orange text-white'
//                         : 'bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-900 dark:text-white'
//                     }`}
//                   >
//                     {cond.label}
//                   </button>
//                 ))}
//               </div>
//             </div>

//             <div>
//               <label
//                 htmlFor="product-stock"
//                 className="block text-sm text-gray-600 dark:text-gray-400 mb-2"
//               >
//                 Stock quantity <span className="text-rose-400">*</span>
//               </label>

//               <input
//                 id="product-stock"
//                 type="number"
//                 min="1"
//                 step="1"
//                 placeholder="Stock Quantity"
//                 value={stockQty}
//                 onChange={(e) => setStockQty(e.target.value)}
//                 className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-brand-orange"
//                 required
//               />
//             </div>
//           </div>

//           {/* Brand */}
//           <div>
//             <label
//               htmlFor="product-brand"
//               className="block text-sm text-gray-600 dark:text-gray-400 mb-2"
//             >
//               Brand (Optional)
//             </label>

//             <input
//               id="product-brand"
//               type="text"
//               placeholder="Brand (Optional)"
//               value={brand}
//               onChange={(e) => setBrand(e.target.value)}
//               className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-brand-orange"
//             />
//           </div>

//           {/* Promotion */}
//           <div className="p-4 bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-2xl space-y-4">
//             <div className="flex items-start justify-between gap-4">
//               <div className="flex gap-3">
//                 <div className="p-2 rounded-xl bg-brand-orange/15">
//                   <Tag className="h-5 w-5 text-brand-orange" />
//                 </div>

//                 <div>
//                   <h2 className="text-gray-900 dark:text-white font-semibold">
//                     Product Promotion
//                   </h2>

//                   <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
//                     Offer customers a discount on this product.
//                   </p>
//                 </div>
//               </div>

//               <label className="flex items-center gap-2 text-sm text-gray-900 dark:text-white cursor-pointer">
//                 <input
//                   type="checkbox"
//                   checked={promotionEnabled}
//                   onChange={(e) => setPromotionEnabled(e.target.checked)}
//                   className="h-4 w-4 accent-orange-500"
//                 />
//                 Enable
//               </label>
//             </div>

//             {promotionEnabled && (
//               <div className="space-y-4">
//                 <div>
//                   <label
//                     htmlFor="promotion-name"
//                     className="block text-sm text-gray-600 dark:text-gray-400 mb-2"
//                   >
//                     Promotion name (Optional)
//                   </label>

//                   <input
//                     id="promotion-name"
//                     type="text"
//                     maxLength={100}
//                     placeholder="e.g. Black Friday Sale"
//                     value={promotionName}
//                     onChange={(e) => setPromotionName(e.target.value)}
//                     className="w-full px-4 py-3 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-brand-orange"
//                   />
//                 </div>

//                 <div>
//                   <label
//                     htmlFor="promotion-discount"
//                     className="block text-sm text-gray-600 dark:text-gray-400 mb-2"
//                   >
//                     Discount percentage (%)
//                     <span className="text-rose-400"> *</span>
//                   </label>

//                   <div className="relative">
//                     <input
//                       id="promotion-discount"
//                       type="number"
//                       min="1"
//                       max="99"
//                       step="1"
//                       placeholder="e.g. 20"
//                       value={discountPercent}
//                       onChange={(e) => setDiscountPercent(e.target.value)}
//                       className="w-full px-4 py-3 pr-12 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-brand-orange"
//                       required
//                     />

//                     <Percent className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
//                   </div>

//                   <p className="text-xs text-gray-500 mt-1">
//                     Enter a whole number between 1 and 99.
//                   </p>
//                 </div>

//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                   <div>
//                     <label
//                       htmlFor="promotion-start"
//                       className="block text-sm text-gray-600 dark:text-gray-400 mb-2"
//                     >
//                       <span className="inline-flex items-center gap-2">
//                         <Calendar className="h-4 w-4" />
//                         Start date (Optional)
//                       </span>
//                     </label>

//                     <input
//                       id="promotion-start"
//                       type="datetime-local"
//                       value={promotionStartAt}
//                       onChange={(e) => setPromotionStartAt(e.target.value)}
//                       className="w-full px-3 py-3 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white focus:outline-none focus:border-brand-orange"
//                     />
//                   </div>

//                   <div>
//                     <label
//                       htmlFor="promotion-end"
//                       className="block text-sm text-gray-600 dark:text-gray-400 mb-2"
//                     >
//                       <span className="inline-flex items-center gap-2">
//                         <Calendar className="h-4 w-4" />
//                         End date (Optional)
//                       </span>
//                     </label>

//                     <input
//                       id="promotion-end"
//                       type="datetime-local"
//                       value={promotionEndAt}
//                       min={promotionStartAt || undefined}
//                       onChange={(e) => setPromotionEndAt(e.target.value)}
//                       className="w-full px-3 py-3 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white focus:outline-none focus:border-brand-orange"
//                     />
//                   </div>
//                 </div>

//                 {estimatedDiscountedPrice !== null && (
//                   <div className="p-3 rounded-xl bg-brand-orange/10 border border-brand-orange/30">
//                     <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">
//                       Estimated promotional price
//                     </p>

//                     <div className="flex items-center flex-wrap gap-2">
//                       <span className="text-xl font-bold text-brand-orange">
//                         ₦{estimatedDiscountedPrice.toLocaleString()}
//                       </span>

//                       <span className="text-sm text-gray-600 dark:text-gray-400 line-through">
//                         ₦{numericPrice.toLocaleString()}
//                       </span>

//                       <span className="text-xs font-semibold text-emerald-400">
//                         Save {numericDiscount}%
//                       </span>
//                     </div>
//                   </div>
//                 )}

//                 <p className="text-xs text-gray-500">
//                   Your original product price will remain unchanged.
//                   The discount will apply automatically during its
//                   scheduled promotion period.
//                 </p>
//               </div>
//             )}
//           </div>

//           {/* Photo Upload */}
//           {uploadType === 'photo' && (
//             <div>
//               <label className="block text-sm text-gray-600 dark:text-gray-400 mb-2">
//                 Photos (Max 5)
//               </label>

//               <div className="grid grid-cols-3 gap-3">
//                 {existingImages.map((preview, index) => (
//                   <div key={`existing-${preview}`} className="relative aspect-square">
//                     <img src={preview} alt={`Existing product image ${index + 1}`} className="w-full h-full object-cover rounded-xl" />
//                     <button type="button" onClick={() => removeImage(index, true)} aria-label={`Remove existing image ${index + 1}`} className="absolute -top-2 -right-2 bg-red-500 rounded-full p-1 hover:bg-red-600">
//                       <X className="h-3 w-3 text-white" />
//                     </button>
//                   </div>
//                 ))}

//                 {imagePreviews.map((preview, index) => (
//                   <div
//                     key={preview}
//                     className="relative aspect-square"
//                   >
//                     <img
//                       src={preview}
//                       alt={`Product preview ${index + 1}`}
//                       className="w-full h-full object-cover rounded-xl"
//                     />

//                     <button
//                       type="button"
//                       onClick={() => removeImage(index, false)}
//                       aria-label={`Remove image ${index + 1}`}
//                       className="absolute -top-2 -right-2 bg-red-500 rounded-full p-1 hover:bg-red-600"
//                     >
//                       <X className="h-3 w-3 text-white" />
//                     </button>
//                   </div>
//                 ))}

//                 {existingImages.length + imagePreviews.length < 5 && (
//                   <button
//                     type="button"
//                     onClick={() => imageInputRef.current?.click()}
//                     className="aspect-square border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-xl flex flex-col items-center justify-center hover:border-brand-orange transition"
//                   >
//                     <Plus className="h-8 w-8 text-gray-500" />

//                     <span className="text-xs text-gray-500 mt-1">
//                       Add Photo
//                     </span>
//                   </button>
//                 )}

//                 <input
//                   ref={imageInputRef}
//                   type="file"
//                   accept="image/jpeg,image/png,image/webp,image/gif"
//                   multiple
//                   onChange={handleImageChange}
//                   className="hidden"
//                 />
//               </div>

//               <p className="text-xs text-gray-500 mt-2">
//                 JPEG, PNG, WebP, GIF (Max 5MB each). {existingImages.length + imagePreviews.length}/5 selected
//               </p>
//             </div>
//           )}

//           {/* Video Upload */}
//           {uploadType === 'video' && (
//             <div>
//               <label className="block text-sm text-gray-600 dark:text-gray-400 mb-2">
//                 Product Video
//               </label>

//               {!videoPreview ? (
//                 <button
//                   type="button"
//                   onClick={() => videoInputRef.current?.click()}
//                   className="w-full aspect-video border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-xl flex flex-col items-center justify-center hover:border-brand-orange transition"
//                 >
//                   <Video className="h-12 w-12 text-gray-500" />

//                   <span className="text-gray-500 mt-2">
//                     Upload Video
//                   </span>

//                   <p className="text-xs text-gray-600 mt-1">
//                     MP4, MOV, AVI, WEBM up to 100MB
//                   </p>
//                 </button>
//               ) : (
//                 <div className="relative">
//                   <video
//                     src={videoPreview}
//                     controls
//                     className="w-full rounded-xl"
//                   />

//                   <button
//                     type="button"
//                     onClick={removeVideo}
//                     aria-label="Remove video"
//                     className="absolute top-2 right-2 bg-red-500 rounded-full p-1 hover:bg-red-600"
//                   >
//                     <X className="h-4 w-4 text-white" />
//                   </button>
//                 </div>
//               )}

//               <input
//                 ref={videoInputRef}
//                 type="file"
//                 accept="video/mp4,video/quicktime,video/x-msvideo,video/webm"
//                 onChange={handleVideoChange}
//                 className="hidden"
//               />
//             </div>
//           )}

//           {/* Submit Button */}
//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full bg-brand-orange text-white py-3 rounded-xl font-semibold hover:bg-orange-600 transition disabled:opacity-50 flex items-center justify-center gap-2"
//           >
//             {loading ? (
//               <Loader2 className="h-5 w-5 animate-spin" />
//             ) : (
//               <Upload className="h-5 w-5" />
//             )}

//             {loading ? (isEditMode ? 'Saving Changes...' : 'Uploading...') : (isEditMode ? 'Save Changes' : 'Post Product')}
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default UserUploadProduct;


import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { productsService } from '../../services/products';
import {
  Upload,
  X,
  Video,
  Image,
  Loader2,
  Plus,
  Tag,
  Calendar,
  Percent,
} from 'lucide-react';
import toast from 'react-hot-toast';

const MIN_DESCRIPTION_WORDS = 20;

const countWords = (text) =>
  text.trim().split(/\s+/).filter(Boolean).length;

// Comprehensive marketplace taxonomy:
// Main category -> Category -> Subcategory
const PRODUCT_CATEGORIES = {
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

const conditions = [
  { value: 'new', label: 'Brand New' },
  { value: 'like_new', label: 'Like New' },
  { value: 'good', label: 'Good' },
  { value: 'fair', label: 'Fair' },
];

const UserUploadProduct = () => {
  const navigate = useNavigate();
  const { id: productId } = useParams();
  const isEditMode = Boolean(productId);
  const [loadingProduct, setLoadingProduct] = useState(Boolean(productId));
  const [existingImages, setExistingImages] = useState([]);
  const [removeExistingVideo, setRemoveExistingVideo] = useState(false);

  const [loading, setLoading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [descriptionError, setDescriptionError] = useState('');
  const [price, setPrice] = useState('');

  const [mainCategory, setMainCategory] = useState('');
  const [category, setCategory] = useState('');
  const [subcategory, setSubcategory] = useState('');
  const [categoryError, setCategoryError] = useState('');

  const [condition, setCondition] = useState('new');
  const [stockQty, setStockQty] = useState(1);
  const [brand, setBrand] = useState('');
  const [images, setImages] = useState([]);
  const [video, setVideo] = useState(null);
  const [imagePreviews, setImagePreviews] = useState([]);
  const [videoPreview, setVideoPreview] = useState(null);
  const [uploadType, setUploadType] = useState('photo');

  // Promotion fields
  const [promotionEnabled, setPromotionEnabled] = useState(false);
  const [promotionName, setPromotionName] = useState('');
  const [discountPercent, setDiscountPercent] = useState('');
  const [promotionStartAt, setPromotionStartAt] = useState('');
  const [promotionEndAt, setPromotionEndAt] = useState('');

  const videoInputRef = useRef(null);
  const imageInputRef = useRef(null);
  const mainCategoryInputRef = useRef(null);
  const categoryInputRef = useRef(null);
  const subcategoryInputRef = useRef(null);
  const descriptionInputRef = useRef(null);

  useEffect(() => {
    if (!productId) return undefined;

    let cancelled = false;

    const toDateTimeLocal = (value) => {
      if (!value) return '';
      const date = new Date(value);
      if (Number.isNaN(date.getTime())) return '';
      const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
      return local.toISOString().slice(0, 16);
    };

    const loadProduct = async () => {
      setLoadingProduct(true);
      try {
        const response = await productsService.getProduct(productId);
        const product = response?.product || response?.data || response;
        if (!product || !product.id) throw new Error('Product details could not be loaded.');
        if (cancelled) return;

        setTitle(product.title || '');
        setDescription(product.description || '');
        setPrice(String(product.price ?? ''));
        setMainCategory(product.main_category || '');
        setCategory(product.category || '');
        setSubcategory(product.subcategory || '');
        setCondition(product.condition || 'new');
        setStockQty(product.stock_qty ?? 1);
        setBrand(product.brand || '');

        const savedImages = Array.isArray(product.images)
          ? product.images.filter((url) => typeof url === 'string' && url.trim())
          : [];
        setExistingImages(savedImages);

        const savedVideos = Array.isArray(product.videos) ? product.videos : [];
        const savedVideo = savedVideos.find((item) => typeof item === 'string' && item.trim());
        if (savedVideo) {
          setVideoPreview(savedVideo);
          setUploadType('video');
        } else {
          setVideoPreview(null);
          setUploadType('photo');
        }

        const promotionActive = Boolean(product.promotion_is_active);
        setPromotionEnabled(promotionActive);
        setPromotionName(product.promotion_name || '');
        setDiscountPercent(product.discount_percent != null ? String(product.discount_percent) : '');
        setPromotionStartAt(toDateTimeLocal(product.promotion_start_at));
        setPromotionEndAt(toDateTimeLocal(product.promotion_end_at));
      } catch (error) {
        console.error('Load product error:', error);
        toast.error(error?.response?.data?.detail || error.message || 'Unable to load this product.');
        navigate('/dashboard/listings');
      } finally {
        if (!cancelled) setLoadingProduct(false);
      }
    };

    loadProduct();
    return () => { cancelled = true; };
  }, [productId, navigate]);

  useEffect(() => () => {
    imagePreviews.forEach((preview) => URL.revokeObjectURL(preview));
    if (videoPreview && videoPreview.startsWith('blob:')) URL.revokeObjectURL(videoPreview);
  }, []);

  const availableCategories = mainCategory
    ? Object.keys(PRODUCT_CATEGORIES[mainCategory] || {})
    : [];

  const availableSubcategories =
    mainCategory && category
      ? PRODUCT_CATEGORIES[mainCategory]?.[category] || []
      : [];

  const wordCount = countWords(description);
  const descriptionLongEnough = wordCount >= MIN_DESCRIPTION_WORDS;

  const numericPrice = Number(price);
  const numericDiscount = Number(discountPercent);

  const validDiscount =
    Number.isInteger(numericDiscount) &&
    numericDiscount >= 1 &&
    numericDiscount <= 99;

  const estimatedDiscountedPrice =
    Number.isFinite(numericPrice) &&
    numericPrice > 0 &&
    validDiscount
      ? Math.round(numericPrice * (100 - numericDiscount) / 100)
      : null;

  const handleMainCategoryChange = (value) => {
    setMainCategory(value);
    setCategory('');
    setSubcategory('');
    setCategoryError('');
  };

  const handleCategoryChange = (value) => {
    setCategory(value);
    setSubcategory('');
    setCategoryError('');
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files || []);

    if (existingImages.length + images.length + files.length > 5) {
      toast.error('Maximum 5 images allowed');
      e.target.value = '';
      return;
    }

    const validFiles = files.filter((file) =>
      file.type.startsWith('image/')
    );

    if (validFiles.length !== files.length) {
      toast.error('Please select valid image files');
    }

    setImages((previous) => [...previous, ...validFiles]);

    const newPreviews = validFiles.map((file) =>
      URL.createObjectURL(file)
    );

    setImagePreviews((previous) => [
      ...previous,
      ...newPreviews,
    ]);

    e.target.value = '';
  };

  const handleVideoChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (file.size > 100 * 1024 * 1024) {
      toast.error('Video must be less than 100MB');
      e.target.value = '';
      return;
    }

    if (!file.type.startsWith('video/')) {
      toast.error('Please select a valid video file');
      e.target.value = '';
      return;
    }

    if (videoPreview) {
      URL.revokeObjectURL(videoPreview);
    }

    setVideo(file);
    setRemoveExistingVideo(false);
    setVideoPreview(URL.createObjectURL(file));
    e.target.value = '';
  };

  const removeImage = (index, isExisting = false) => {
    if (isExisting) {
      setExistingImages((previous) => previous.filter((_, i) => i !== index));
      return;
    }

    const previewToRemove = imagePreviews[index];

    if (previewToRemove) {
      URL.revokeObjectURL(previewToRemove);
    }

    setImages((previous) =>
      previous.filter((_, i) => i !== index)
    );

    setImagePreviews((previous) =>
      previous.filter((_, i) => i !== index)
    );
  };

  const removeVideo = () => {
    if (videoPreview) {
      URL.revokeObjectURL(videoPreview);
    }

    setVideo(null);
    setVideoPreview(null);
    if (isEditMode) setRemoveExistingVideo(true);

    if (videoInputRef.current) {
      videoInputRef.current.value = '';
    }
  };

  const handleDescriptionChange = (e) => {
    const value = e.target.value;
    setDescription(value);

    if (
      descriptionError &&
      countWords(value) >= MIN_DESCRIPTION_WORDS
    ) {
      setDescriptionError('');
    }
  };

  const validatePromotion = () => {
    if (!promotionEnabled) return true;

    if (!validDiscount) {
      toast.error('Discount must be a whole number between 1 and 99');
      return false;
    }

    if (
      promotionStartAt &&
      promotionEndAt &&
      new Date(promotionStartAt).getTime() >=
        new Date(promotionEndAt).getTime()
    ) {
      toast.error('Promotion end date must be after its start date');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    if (!title.trim()) {
      toast.error('Please enter a product title');
      return;
    }

    if (!descriptionLongEnough) {
      const message =
        `Description must be at least ${MIN_DESCRIPTION_WORDS} words. ` +
        `You have written ${wordCount}.`;

      setDescriptionError(message);
      toast.error(message);
      descriptionInputRef.current?.focus();
      return;
    }

    if (
      !price ||
      !Number.isFinite(numericPrice) ||
      numericPrice <= 0
    ) {
      toast.error('Please enter a valid price');
      return;
    }

    if (!mainCategory) {
      const message = 'Please select a main category.';
      setCategoryError(message);
      toast.error(message);
      mainCategoryInputRef.current?.focus();
      return;
    }

    if (!category) {
      const message = 'Please select a category.';
      setCategoryError(message);
      toast.error(message);
      categoryInputRef.current?.focus();
      return;
    }

    if (!subcategory) {
      const message = 'Please select a subcategory.';
      setCategoryError(message);
      toast.error(message);
      subcategoryInputRef.current?.focus();
      return;
    }

    if (
      !Number.isInteger(Number(stockQty)) ||
      Number(stockQty) < 1
    ) {
      toast.error('Please enter a stock quantity of at least 1');
      return;
    }

    if (existingImages.length + images.length === 0 && !video && !(isEditMode && videoPreview && !removeExistingVideo)) {
      toast.error('Please add at least one photo or a video');
      return;
    }

    if (!validatePromotion()) return;

    setLoading(true);

    const formData = new FormData();

    formData.append('title', title.trim());
    formData.append('description', description.trim());
    formData.append('price', String(numericPrice));

    // Three-level product classification
    formData.append('main_category', mainCategory);
    formData.append('category', category);
    formData.append('subcategory', subcategory);

    formData.append('condition', condition);
    formData.append('stock_qty', String(Number(stockQty)));

    formData.append('brand', brand.trim());

    if (isEditMode) {
      formData.append('existing_images', JSON.stringify(existingImages));
    }

    images.forEach((image) => {
      formData.append('images', image);
    });

    if (video) {
      formData.append('video', video);
    }

    if (isEditMode) {
      formData.append('remove_video', removeExistingVideo ? 'true' : 'false');
    }

    formData.append(
      'promotion_is_active',
      promotionEnabled ? 'true' : 'false'
    );

    formData.append('promotion_name', promotionName.trim());
    if (promotionEnabled) {
      formData.append('discount_percent', String(numericDiscount));
    }

    // Do not send empty datetime strings: FastAPI expects a valid datetime
    // or an omitted optional field.
    if (promotionEnabled && promotionStartAt) {
      formData.append(
        'promotion_start_at',
        new Date(promotionStartAt).toISOString()
      );
    }
    if (promotionEnabled && promotionEndAt) {
      formData.append(
        'promotion_end_at',
        new Date(promotionEndAt).toISOString()
      );
    }

    const toastId = toast.loading(isEditMode ? 'Saving product changes...' : 'Uploading product...');

    try {
      const response = isEditMode
        ? await productsService.updateProduct(productId, formData)
        : await productsService.createProduct(formData, {
            timeout: 180000,
            onUploadProgress: (event) => {
              if (!event.total) return;
              const percent = Math.min(
                100,
                Math.round((event.loaded * 100) / event.total)
              );
              setUploadProgress(percent);
            },
          });

      toast.success(
        response?.message || (isEditMode ? 'Product updated successfully' : 'Your product was uploaded successfully and submitted for approval.'),
        { id: toastId, duration: 5000 }
      );

      // A successful create must not leave the previous product details
      // sitting in the new-listing form.
      if (!isEditMode) {
        imagePreviews.forEach((preview) => URL.revokeObjectURL(preview));
        if (videoPreview?.startsWith('blob:')) {
          URL.revokeObjectURL(videoPreview);
        }

        setTitle('');
        setDescription('');
        setDescriptionError('');
        setPrice('');
        setMainCategory('');
        setCategory('');
        setSubcategory('');
        setCategoryError('');
        setCondition('new');
        setStockQty(1);
        setBrand('');
        setImages([]);
        setVideo(null);
        setImagePreviews([]);
        setVideoPreview(null);
        setUploadType('photo');
        setExistingImages([]);
        setRemoveExistingVideo(false);
        setPromotionEnabled(false);
        setPromotionName('');
        setDiscountPercent('');
        setPromotionStartAt('');
        setPromotionEndAt('');

        if (imageInputRef.current) imageInputRef.current.value = '';
        if (videoInputRef.current) videoInputRef.current.value = '';
      }

      setTimeout(() => {
        navigate('/dashboard/listings', { replace: true });
      }, 1200);
    } catch (error) {
      console.error('Upload error:', error);

      const detail = error?.response?.data?.detail;

      const timedOut = error?.code === 'ECONNABORTED' || /timeout/i.test(error?.message || '');
      const message = timedOut
        ? 'The server is taking longer than expected. Check My Listings before trying again, because the product may already have been saved.'
        : Array.isArray(detail)
          ? detail.map((item) => item.msg).filter(Boolean).join(', ')
          : typeof detail === 'string'
            ? detail
            : (isEditMode ? 'Update failed. Please check your information and try again.' : 'Upload failed. Please check your information and try again.');

      toast.error(message, { id: toastId, duration: 8000 });
    } finally {
      setLoading(false);
      setUploadProgress(0);
    }
  };

  if (loadingProduct) {
    return (
      <div className="max-w-2xl mx-auto flex items-center justify-center py-16 text-gray-600 dark:text-gray-300">
        <Loader2 className="h-6 w-6 animate-spin mr-3" /> Loading product details...
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white dark:bg-gray-900 rounded-2xl p-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          {isEditMode ? 'Edit Product' : 'Create New Product'}
        </h1>

        <p className="text-gray-600 dark:text-gray-400 mb-6">
          {isEditMode ? 'Update your product details, photos and video' : 'Share your product with the community'}
        </p>

        <form
          onSubmit={handleSubmit}
          className="space-y-6"
          noValidate
        >
          {/* Upload Type Selection */}
          <div className="flex gap-3 p-1 bg-gray-50 dark:bg-gray-800 rounded-xl">
            <button
              type="button"
              onClick={() => setUploadType('photo')}
              className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg transition ${
                uploadType === 'photo'
                  ? 'bg-brand-orange text-white'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-900 dark:text-white'
              }`}
            >
              <Image className="h-5 w-5" />
              <span>Photos</span>
            </button>

            <button
              type="button"
              onClick={() => setUploadType('video')}
              className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg transition ${
                uploadType === 'video'
                  ? 'bg-brand-orange text-white'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-900 dark:text-white'
              }`}
            >
              <Video className="h-5 w-5" />
              <span>Video</span>
            </button>
          </div>

          {/* Title */}
          <div>
            <label
              htmlFor="product-title"
              className="block text-sm text-gray-600 dark:text-gray-400 mb-2"
            >
              Product title <span className="text-rose-400">*</span>
            </label>

            <input
              id="product-title"
              type="text"
              placeholder="Product title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-brand-orange"
              maxLength={100}
              required
            />
          </div>

          {/* Description */}
          <div>
            <label
              htmlFor="product-description"
              className="block text-sm text-gray-600 dark:text-gray-400 mb-2"
            >
              Description <span className="text-rose-400">*</span>
            </label>

            <textarea
              id="product-description"
              ref={descriptionInputRef}
              placeholder="Describe your product in at least 20 words..."
              value={description}
              onChange={handleDescriptionChange}
              rows={4}
              aria-invalid={Boolean(descriptionError)}
              aria-describedby="product-description-help"
              className={`w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border rounded-xl text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-brand-orange ${
                descriptionError
                  ? 'border-rose-500'
                  : 'border-gray-300 dark:border-gray-700'
              }`}
            />

            <div
              id="product-description-help"
              className="mt-2 flex items-start justify-between gap-3"
            >
              {descriptionError ? (
                <p role="alert" className="text-sm text-rose-400">
                  {descriptionError}
                </p>
              ) : (
                <p className="text-xs text-gray-500">
                  Include details like size, color, features, and condition.
                </p>
              )}

              <span
                className={`text-xs shrink-0 ${
                  descriptionLongEnough
                    ? 'text-emerald-400'
                    : 'text-gray-500'
                }`}
              >
                {wordCount}/{MIN_DESCRIPTION_WORDS} words
              </span>
            </div>
          </div>

          {/* Price */}
          <div>
            <label
              htmlFor="product-price"
              className="block text-sm text-gray-600 dark:text-gray-400 mb-2"
            >
              Price (₦) <span className="text-rose-400">*</span>
            </label>

            <input
              id="product-price"
              type="number"
              min="0.01"
              step="any"
              placeholder="Price (₦)"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-brand-orange"
              required
            />
          </div>

          {/* Three-Level Category Selection */}
          <div className="p-4 bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-2xl space-y-4">
            <div>
              <h2 className="text-gray-900 dark:text-white font-semibold">
                Product Category
                <span className="text-rose-400"> *</span>
              </h2>

              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                Choose the correct category to help customers find your product.
              </p>
            </div>

            {/* Main Category */}
            <div>
              <label
                htmlFor="main-category"
                className="block text-sm text-gray-600 dark:text-gray-400 mb-2"
              >
                1. Main Category
              </label>

              <select
                id="main-category"
                ref={mainCategoryInputRef}
                value={mainCategory}
                onChange={(e) => handleMainCategoryChange(e.target.value)}
                aria-invalid={Boolean(categoryError && !mainCategory)}
                className={`w-full px-4 py-3 bg-white dark:bg-gray-900 border rounded-xl text-gray-900 dark:text-white focus:outline-none focus:border-brand-orange ${
                  categoryError && !mainCategory
                    ? 'border-rose-500'
                    : 'border-gray-300 dark:border-gray-700'
                }`}
                required
              >
                <option value="">Select main category</option>

                {Object.keys(PRODUCT_CATEGORIES).map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            {/* Category */}
            <div>
              <label
                htmlFor="product-category"
                className="block text-sm text-gray-600 dark:text-gray-400 mb-2"
              >
                2. Category
              </label>

              <select
                id="product-category"
                ref={categoryInputRef}
                value={category}
                onChange={(e) => handleCategoryChange(e.target.value)}
                disabled={!mainCategory}
                aria-invalid={Boolean(categoryError && mainCategory && !category)}
                className={`w-full px-4 py-3 bg-white dark:bg-gray-900 border rounded-xl text-gray-900 dark:text-white focus:outline-none focus:border-brand-orange disabled:opacity-50 disabled:cursor-not-allowed ${
                  categoryError && mainCategory && !category
                    ? 'border-rose-500'
                    : 'border-gray-300 dark:border-gray-700'
                }`}
                required
              >
                <option value="">
                  {mainCategory
                    ? 'Select category'
                    : 'Select a main category first'}
                </option>

                {availableCategories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            {/* Subcategory */}
            <div>
              <label
                htmlFor="product-subcategory"
                className="block text-sm text-gray-600 dark:text-gray-400 mb-2"
              >
                3. Subcategory
              </label>

              <select
                id="product-subcategory"
                ref={subcategoryInputRef}
                value={subcategory}
                onChange={(e) => {
                  setSubcategory(e.target.value);
                  setCategoryError('');
                }}
                disabled={!category}
                aria-invalid={Boolean(categoryError && category && !subcategory)}
                className={`w-full px-4 py-3 bg-white dark:bg-gray-900 border rounded-xl text-gray-900 dark:text-white focus:outline-none focus:border-brand-orange disabled:opacity-50 disabled:cursor-not-allowed ${
                  categoryError && category && !subcategory
                    ? 'border-rose-500'
                    : 'border-gray-300 dark:border-gray-700'
                }`}
                required
              >
                <option value="">
                  {category
                    ? 'Select subcategory'
                    : 'Select a category first'}
                </option>

                {availableSubcategories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            {categoryError && (
              <p role="alert" className="text-sm text-rose-400">
                {categoryError}
              </p>
            )}

            {/* Selected category preview */}
            {mainCategory && category && subcategory && (
              <div className="p-3 rounded-xl bg-brand-orange/10 border border-brand-orange/30">
                <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">
                  Selected product classification
                </p>

                <p className="text-sm text-gray-900 dark:text-white font-medium">
                  {mainCategory}
                  <span className="text-brand-orange mx-2">›</span>
                  {category}
                  <span className="text-brand-orange mx-2">›</span>
                  {subcategory}
                </p>
              </div>
            )}
          </div>

          {/* Condition and Stock */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-600 dark:text-gray-400 mb-2">
                Condition
              </label>

              <div className="grid grid-cols-2 gap-2">
                {conditions.map((cond) => (
                  <button
                    key={cond.value}
                    type="button"
                    onClick={() => setCondition(cond.value)}
                    aria-pressed={condition === cond.value}
                    className={`py-2 rounded-lg text-sm transition ${
                      condition === cond.value
                        ? 'bg-brand-orange text-white'
                        : 'bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-900 dark:text-white'
                    }`}
                  >
                    {cond.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="product-stock"
                className="block text-sm text-gray-600 dark:text-gray-400 mb-2"
              >
                Stock quantity <span className="text-rose-400">*</span>
              </label>

              <input
                id="product-stock"
                type="number"
                min="1"
                step="1"
                placeholder="Stock Quantity"
                value={stockQty}
                onChange={(e) => setStockQty(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-brand-orange"
                required
              />
            </div>
          </div>

          {/* Brand */}
          <div>
            <label
              htmlFor="product-brand"
              className="block text-sm text-gray-600 dark:text-gray-400 mb-2"
            >
              Brand (Optional)
            </label>

            <input
              id="product-brand"
              type="text"
              placeholder="Brand (Optional)"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-brand-orange"
            />
          </div>

          {/* Promotion */}
          <div className="p-4 bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-2xl space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex gap-3">
                <div className="p-2 rounded-xl bg-brand-orange/15">
                  <Tag className="h-5 w-5 text-brand-orange" />
                </div>

                <div>
                  <h2 className="text-gray-900 dark:text-white font-semibold">
                    Product Promotion
                  </h2>

                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                    Offer customers a discount on this product.
                  </p>
                </div>
              </div>

              <label className="flex items-center gap-2 text-sm text-gray-900 dark:text-white cursor-pointer">
                <input
                  type="checkbox"
                  checked={promotionEnabled}
                  onChange={(e) => setPromotionEnabled(e.target.checked)}
                  className="h-4 w-4 accent-orange-500"
                />
                Enable
              </label>
            </div>

            {promotionEnabled && (
              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="promotion-name"
                    className="block text-sm text-gray-600 dark:text-gray-400 mb-2"
                  >
                    Promotion name (Optional)
                  </label>

                  <input
                    id="promotion-name"
                    type="text"
                    maxLength={100}
                    placeholder="e.g. Black Friday Sale"
                    value={promotionName}
                    onChange={(e) => setPromotionName(e.target.value)}
                    className="w-full px-4 py-3 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-brand-orange"
                  />
                </div>

                <div>
                  <label
                    htmlFor="promotion-discount"
                    className="block text-sm text-gray-600 dark:text-gray-400 mb-2"
                  >
                    Discount percentage (%)
                    <span className="text-rose-400"> *</span>
                  </label>

                  <div className="relative">
                    <input
                      id="promotion-discount"
                      type="number"
                      min="1"
                      max="99"
                      step="1"
                      placeholder="e.g. 20"
                      value={discountPercent}
                      onChange={(e) => setDiscountPercent(e.target.value)}
                      className="w-full px-4 py-3 pr-12 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-brand-orange"
                      required
                    />

                    <Percent className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
                  </div>

                  <p className="text-xs text-gray-500 mt-1">
                    Enter a whole number between 1 and 99.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="promotion-start"
                      className="block text-sm text-gray-600 dark:text-gray-400 mb-2"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        Start date (Optional)
                      </span>
                    </label>

                    <input
                      id="promotion-start"
                      type="datetime-local"
                      value={promotionStartAt}
                      onChange={(e) => setPromotionStartAt(e.target.value)}
                      className="w-full px-3 py-3 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white focus:outline-none focus:border-brand-orange"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="promotion-end"
                      className="block text-sm text-gray-600 dark:text-gray-400 mb-2"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        End date (Optional)
                      </span>
                    </label>

                    <input
                      id="promotion-end"
                      type="datetime-local"
                      value={promotionEndAt}
                      min={promotionStartAt || undefined}
                      onChange={(e) => setPromotionEndAt(e.target.value)}
                      className="w-full px-3 py-3 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white focus:outline-none focus:border-brand-orange"
                    />
                  </div>
                </div>

                {estimatedDiscountedPrice !== null && (
                  <div className="p-3 rounded-xl bg-brand-orange/10 border border-brand-orange/30">
                    <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">
                      Estimated promotional price
                    </p>

                    <div className="flex items-center flex-wrap gap-2">
                      <span className="text-xl font-bold text-brand-orange">
                        ₦{estimatedDiscountedPrice.toLocaleString()}
                      </span>

                      <span className="text-sm text-gray-600 dark:text-gray-400 line-through">
                        ₦{numericPrice.toLocaleString()}
                      </span>

                      <span className="text-xs font-semibold text-emerald-400">
                        Save {numericDiscount}%
                      </span>
                    </div>
                  </div>
                )}

                <p className="text-xs text-gray-500">
                  Your original product price will remain unchanged.
                  The discount will apply automatically during its
                  scheduled promotion period.
                </p>
              </div>
            )}
          </div>

          {/* Photo Upload */}
          {uploadType === 'photo' && (
            <div>
              <label className="block text-sm text-gray-600 dark:text-gray-400 mb-2">
                Photos (Max 5)
              </label>

              <div className="grid grid-cols-3 gap-3">
                {existingImages.map((preview, index) => (
                  <div key={`existing-${preview}`} className="relative aspect-square">
                    <img src={preview} alt={`Existing product image ${index + 1}`} className="w-full h-full object-cover rounded-xl" />
                    <button type="button" onClick={() => removeImage(index, true)} aria-label={`Remove existing image ${index + 1}`} className="absolute -top-2 -right-2 bg-red-500 rounded-full p-1 hover:bg-red-600">
                      <X className="h-3 w-3 text-white" />
                    </button>
                  </div>
                ))}

                {imagePreviews.map((preview, index) => (
                  <div
                    key={preview}
                    className="relative aspect-square"
                  >
                    <img
                      src={preview}
                      alt={`Product preview ${index + 1}`}
                      className="w-full h-full object-cover rounded-xl"
                    />

                    <button
                      type="button"
                      onClick={() => removeImage(index, false)}
                      aria-label={`Remove image ${index + 1}`}
                      className="absolute -top-2 -right-2 bg-red-500 rounded-full p-1 hover:bg-red-600"
                    >
                      <X className="h-3 w-3 text-white" />
                    </button>
                  </div>
                ))}

                {existingImages.length + imagePreviews.length < 5 && (
                  <button
                    type="button"
                    onClick={() => imageInputRef.current?.click()}
                    className="aspect-square border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-xl flex flex-col items-center justify-center hover:border-brand-orange transition"
                  >
                    <Plus className="h-8 w-8 text-gray-500" />

                    <span className="text-xs text-gray-500 mt-1">
                      Add Photo
                    </span>
                  </button>
                )}

                <input
                  ref={imageInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  multiple
                  onChange={handleImageChange}
                  className="hidden"
                />
              </div>

              <p className="text-xs text-gray-500 mt-2">
                JPEG, PNG, WebP, GIF (Max 5MB each). {existingImages.length + imagePreviews.length}/5 selected
              </p>
            </div>
          )}

          {/* Video Upload */}
          {uploadType === 'video' && (
            <div>
              <label className="block text-sm text-gray-600 dark:text-gray-400 mb-2">
                Product Video
              </label>

              {!videoPreview ? (
                <button
                  type="button"
                  onClick={() => videoInputRef.current?.click()}
                  className="w-full aspect-video border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-xl flex flex-col items-center justify-center hover:border-brand-orange transition"
                >
                  <Video className="h-12 w-12 text-gray-500" />

                  <span className="text-gray-500 mt-2">
                    Upload Video
                  </span>

                  <p className="text-xs text-gray-600 mt-1">
                    MP4, MOV, AVI, WEBM up to 100MB
                  </p>
                </button>
              ) : (
                <div className="relative">
                  <video
                    src={videoPreview}
                    controls
                    className="w-full rounded-xl"
                  />

                  <button
                    type="button"
                    onClick={removeVideo}
                    aria-label="Remove video"
                    className="absolute top-2 right-2 bg-red-500 rounded-full p-1 hover:bg-red-600"
                  >
                    <X className="h-4 w-4 text-white" />
                  </button>
                </div>
              )}

              <input
                ref={videoInputRef}
                type="file"
                accept="video/mp4,video/quicktime,video/x-msvideo,video/webm"
                onChange={handleVideoChange}
                className="hidden"
              />
            </div>
          )}

          {loading && !isEditMode && (
            <div className="space-y-2" aria-live="polite">
              <div className="flex items-center justify-between text-xs text-gray-600 dark:text-gray-400">
                <span>{uploadProgress >= 100 ? 'Files sent. Finishing product submission...' : 'Uploading product files...'}</span>
                <span>{uploadProgress}%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
                <div
                  className="h-full rounded-full bg-brand-orange transition-all duration-200"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
              <p className="text-xs text-gray-500">Please keep this page open until the product is saved.</p>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-brand-orange text-white py-3 rounded-xl font-semibold hover:bg-orange-600 transition disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <Upload className="h-5 w-5" />
            )}

            {loading ? (isEditMode ? 'Saving Changes...' : uploadProgress >= 100 ? 'Finishing Upload...' : `Uploading ${uploadProgress}%...`) : (isEditMode ? 'Save Changes' : 'Post Product')}
          </button>
        </form>
      </div>
    </div>
  );
};

export default UserUploadProduct;
