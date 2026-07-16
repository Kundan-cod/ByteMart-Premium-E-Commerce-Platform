// ByteMart Premium Electronics Data

const categories = [
  { id: 'smartphones', name: 'Smartphones', icon: '📱', count: 8 },
  { id: 'laptops', name: 'Laptops', icon: '💻', count: 8 },
  { id: 'audio', name: 'Audio', icon: '🎧', count: 8 },
  { id: 'wearables', name: 'Smart Wearables', icon: '⌚', count: 6 },
  { id: 'gaming', name: 'Gaming', icon: '🎮', count: 6 },
  { id: 'accessories', name: 'Accessories', icon: '🖥️', count: 8 }
];

const products = [
  // --- SMARTPHONES ---
  {
    id: 1, category: 'smartphones', brand: 'Apple',
    name: 'iPhone 16 Pro Max',
    price: 144900, originalPrice: 159900,
    rating: 4.9, reviews: 1250,
    image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=400&q=80',
    description: 'The ultimate iPhone featuring a stunning titanium design, A18 Pro chip, and a pro camera system with 5x optical zoom.',
    specs: { 'Display': '6.9" Super Retina XDR OLED', 'Chipset': 'A18 Pro Bionic', 'RAM': '8GB', 'Storage': '256GB', 'Camera': '48MP Main + 48MP Ultrawide + 12MP Telephoto', 'Battery': '4676 mAh', 'OS': 'iOS 18' },
    features: ['Titanium Frame', 'Action Button', 'USB-C', 'ProRes Video', 'Crash Detection'],
    inStock: true, colors: ['Natural Titanium', 'Black Titanium', 'White Titanium', 'Desert Titanium'],
    warranty: '1 Year Apple Limited Warranty', sku: 'APL-IP16PM-256', new: true, featured: true
  },
  {
    id: 2, category: 'smartphones', brand: 'Samsung',
    name: 'Galaxy S25 Ultra',
    price: 129999, originalPrice: 139999,
    rating: 4.8, reviews: 980,
    image: 'https://images.unsplash.com/photo-1678286742832-26543bb49959?auto=format&fit=crop&w=400&q=80',
    description: 'The pinnacle of Android smartphones. Featuring an integrated S Pen, unmatched AI features, and a 200MP camera.',
    specs: { 'Display': '6.8" Dynamic AMOLED 2X', 'Chipset': 'Snapdragon 8 Gen 4', 'RAM': '12GB', 'Storage': '512GB', 'Camera': '200MP Main + 50MP Periscope', 'Battery': '5000 mAh', 'OS': 'Android 15' },
    features: ['S Pen Included', 'Galaxy AI', 'Armor Aluminum Frame', '100x Space Zoom'],
    inStock: true, colors: ['Titanium Gray', 'Titanium Black', 'Titanium Violet'],
    warranty: '1 Year Manufacturer Warranty', sku: 'SAM-S25U-512', new: true, featured: true
  },
  {
    id: 3, category: 'smartphones', brand: 'Google',
    name: 'Pixel 10 Pro',
    price: 99999, originalPrice: 109999,
    rating: 4.7, reviews: 450,
    image: 'https://images.unsplash.com/photo-1662499701046-d249f05470d0?auto=format&fit=crop&w=400&q=80',
    description: 'Google’s most advanced AI phone yet, featuring the custom Tensor G4 chip and industry-leading computational photography.',
    specs: { 'Display': '6.7" LTPO OLED', 'Chipset': 'Tensor G4', 'RAM': '12GB', 'Storage': '256GB', 'Camera': '50MP Main + 48MP Telephoto', 'Battery': '5050 mAh', 'OS': 'Android 15' },
    features: ['Magic Eraser', 'Super Res Zoom', 'VPN by Google One', '7 Years of Updates'],
    inStock: true, colors: ['Obsidian', 'Porcelain', 'Bay'],
    warranty: '1 Year Limited Warranty', sku: 'GGL-PX10P-256', new: true, featured: false
  },
  {
    id: 4, category: 'smartphones', brand: 'OnePlus',
    name: 'OnePlus 13',
    price: 64999, originalPrice: 69999,
    rating: 4.6, reviews: 820,
    image: 'https://images.unsplash.com/photo-1678911820864-e2c567c655d7?auto=format&fit=crop&w=400&q=80',
    description: 'Fast and Smooth for years. The OnePlus 13 delivers flagship performance with ultra-fast charging and a Hasselblad camera system.',
    specs: { 'Display': '6.82" Fluid AMOLED 120Hz', 'Chipset': 'Snapdragon 8 Gen 4', 'RAM': '16GB', 'Storage': '512GB', 'Camera': '50MP + 50MP + 64MP', 'Battery': '5400 mAh', 'Charging': '100W SuperVOOC' },
    features: ['Hasselblad Camera', 'Alert Slider', 'Vapor Chamber Cooling'],
    inStock: true, colors: ['Emerald Green', 'Silky Black'],
    warranty: '1 Year Manufacturer Warranty', sku: 'OP-13-512', new: false, featured: false
  },
  {
    id: 5, category: 'smartphones', brand: 'Nothing',
    name: 'Nothing Phone (3)',
    price: 49999, originalPrice: 54999,
    rating: 4.5, reviews: 340,
    image: 'https://images.unsplash.com/photo-1707293504106-9b5db4f3bd3a?auto=format&fit=crop&w=400&q=80',
    description: 'A deeply personal smartphone experience with the iconic Glyph Interface and a refined, transparent design.',
    specs: { 'Display': '6.7" flexible OLED', 'Chipset': 'Snapdragon 8s Gen 3', 'RAM': '12GB', 'Storage': '256GB', 'Camera': '50MP Main + 50MP Ultrawide', 'Battery': '4700 mAh', 'OS': 'Nothing OS 3.0' },
    features: ['Glyph Interface', 'Symmetrical Bezels', 'Nothing OS'],
    inStock: true, colors: ['Dark Gray', 'White'],
    warranty: '1 Year Limited Warranty', sku: 'NOT-PH3-256', new: true, featured: false
  },
  {
    id: 6, category: 'smartphones', brand: 'Samsung',
    name: 'Galaxy Z Fold 6',
    price: 154999, originalPrice: 164999,
    rating: 4.7, reviews: 210,
    image: 'https://images.unsplash.com/photo-1631587586524-706c4b2b62d3?auto=format&fit=crop&w=400&q=80',
    description: 'Unfold your world. PC-like power in your pocket with a massive internal display for ultimate multitasking.',
    specs: { 'Display': '7.6" Foldable AMOLED', 'Cover Display': '6.3" AMOLED', 'Chipset': 'Snapdragon 8 Gen 3', 'RAM': '12GB', 'Storage': '512GB', 'Battery': '4400 mAh' },
    features: ['Flex Mode', 'S Pen Support', 'IPX8 Water Resistance'],
    inStock: false, colors: ['Phantom Black', 'Icy Blue'],
    warranty: '1 Year Manufacturer Warranty', sku: 'SAM-ZFLD6-512', new: false, featured: true
  },
  {
    id: 7, category: 'smartphones', brand: 'Apple',
    name: 'iPhone 15',
    price: 74900, originalPrice: 79900,
    rating: 4.8, reviews: 2100,
    image: 'https://images.unsplash.com/photo-1695048065096-7a718214309a?auto=format&fit=crop&w=400&q=80',
    description: 'A massive leap forward with Dynamic Island, 48MP main camera, and USB-C.',
    specs: { 'Display': '6.1" Super Retina XDR', 'Chipset': 'A16 Bionic', 'RAM': '6GB', 'Storage': '128GB', 'Camera': '48MP + 12MP', 'Battery': '3349 mAh' },
    features: ['Dynamic Island', 'Color-infused Glass', 'USB-C'],
    inStock: true, colors: ['Pink', 'Yellow', 'Green', 'Blue', 'Black'],
    warranty: '1 Year Apple Limited Warranty', sku: 'APL-IP15-128', new: false, featured: false
  },
  {
    id: 8, category: 'smartphones', brand: 'Google',
    name: 'Pixel 8a',
    price: 49999, originalPrice: 52999,
    rating: 4.6, reviews: 540,
    image: 'https://images.unsplash.com/photo-1685361257121-a4773ce56db5?auto=format&fit=crop&w=400&q=80',
    description: 'The smart phone at a smart price. Delivering the best of Google AI and an incredible camera.',
    specs: { 'Display': '6.1" OLED 120Hz', 'Chipset': 'Tensor G3', 'RAM': '8GB', 'Storage': '128GB', 'Camera': '64MP + 13MP', 'Battery': '4492 mAh' },
    features: ['Best-in-class Camera', 'Google AI', 'IP67 Water Resistance'],
    inStock: true, colors: ['Aloe', 'Bay', 'Obsidian', 'Porcelain'],
    warranty: '1 Year Limited Warranty', sku: 'GGL-PX8A-128', new: false, featured: false
  },

  // --- LAPTOPS ---
  {
    id: 9, category: 'laptops', brand: 'Apple',
    name: 'MacBook Pro 16" (M3 Max)',
    price: 349900, originalPrice: 359900,
    rating: 4.9, reviews: 310,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=400&q=80',
    description: 'Mind-blowing performance meets extreme battery life. The ultimate pro laptop for the most demanding workflows.',
    specs: { 'Display': '16.2" Liquid Retina XDR', 'Processor': 'Apple M3 Max (16-core)', 'RAM': '48GB Unified Memory', 'Storage': '1TB SSD', 'Battery': 'Up to 22 hours', 'Weight': '2.14 kg' },
    features: ['MagSafe 3', 'SDXC Card Slot', 'HDMI Port', '1080p FaceTime HD Camera'],
    inStock: true, colors: ['Space Black', 'Silver'],
    warranty: '1 Year Apple Limited Warranty', sku: 'APL-MBP16-M3X', new: true, featured: true
  },
  {
    id: 10, category: 'laptops', brand: 'Apple',
    name: 'MacBook Air 15" (M3)',
    price: 134900, originalPrice: 134900,
    rating: 4.8, reviews: 680,
    image: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=400&q=80',
    description: 'Supercharged by M3, the 15-inch MacBook Air is impossibly thin, blazing fast, and has all-day battery life.',
    specs: { 'Display': '15.3" Liquid Retina', 'Processor': 'Apple M3 (8-core)', 'RAM': '16GB Unified Memory', 'Storage': '512GB SSD', 'Battery': 'Up to 18 hours', 'Weight': '1.51 kg' },
    features: ['Fanless Design', 'Touch ID', 'MagSafe 3', 'Six-speaker sound system'],
    inStock: true, colors: ['Midnight', 'Starlight', 'Space Gray', 'Silver'],
    warranty: '1 Year Apple Limited Warranty', sku: 'APL-MBA15-M3', new: true, featured: false
  },
  {
    id: 11, category: 'laptops', brand: 'Dell',
    name: 'Dell XPS 15',
    price: 189990, originalPrice: 199990,
    rating: 4.7, reviews: 420,
    image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=400&q=80',
    description: 'The perfect balance of power and portability. Featuring a stunning 3.5K OLED touchscreen and NVIDIA RTX graphics.',
    specs: { 'Display': '15.6" 3.5K OLED Touch', 'Processor': 'Intel Core i9-13900H', 'RAM': '32GB DDR5', 'Storage': '1TB PCIe SSD', 'Graphics': 'NVIDIA RTX 4070 8GB', 'Weight': '1.92 kg' },
    features: ['InfinityEdge Display', 'CNC Machined Aluminum', 'Carbon Fiber Palm Rest'],
    inStock: true, colors: ['Platinum Silver'],
    warranty: '1 Year Premium Support', sku: 'DELL-XPS15-I9', new: false, featured: true
  },
  {
    id: 12, category: 'laptops', brand: 'ASUS',
    name: 'ROG Zephyrus G14',
    price: 164990, originalPrice: 174990,
    rating: 4.8, reviews: 390,
    image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=400&q=80',
    description: 'Ultra-portable gaming powerhouse. The Zephyrus G14 delivers heavy-weight performance in a 14-inch chassis.',
    specs: { 'Display': '14" 3K OLED 120Hz', 'Processor': 'AMD Ryzen 9 8945HS', 'RAM': '32GB LPDDR5X', 'Storage': '1TB NVMe SSD', 'Graphics': 'NVIDIA RTX 4070 8GB', 'Weight': '1.50 kg' },
    features: ['AniMe Matrix LED Display', 'Liquid Metal Cooling', 'Dolby Atmos'],
    inStock: true, colors: ['Eclipse Gray', 'Moonlight White'],
    warranty: '1 Year Manufacturer Warranty', sku: 'ASUS-G14-R9', new: true, featured: false
  },
  {
    id: 13, category: 'laptops', brand: 'Lenovo',
    name: 'ThinkPad X1 Carbon Gen 12',
    price: 175000, originalPrice: 185000,
    rating: 4.9, reviews: 250,
    image: 'https://images.unsplash.com/photo-1629131726692-1accd0c53ce0?auto=format&fit=crop&w=400&q=80',
    description: 'The executive standard. Ultralight, extremely durable, and packed with enterprise-grade security.',
    specs: { 'Display': '14" 2.8K OLED', 'Processor': 'Intel Core Ultra 7 155H', 'RAM': '32GB LPDDR5x', 'Storage': '1TB Gen4 SSD', 'OS': 'Windows 11 Pro', 'Weight': '1.09 kg' },
    features: ['Carbon Fiber Chassis', 'ThinkShield Security', 'Legendary Keyboard'],
    inStock: true, colors: ['Deep Black'],
    warranty: '3 Year Premier Support', sku: 'LEN-X1C12-U7', new: false, featured: false
  },
  {
    id: 14, category: 'laptops', brand: 'HP',
    name: 'Spectre x360 14',
    price: 145999, originalPrice: 155999,
    rating: 4.6, reviews: 310,
    image: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=400&q=80',
    description: 'A stunning 2-in-1 convertible laptop combining craftsmanship with intelligent performance.',
    specs: { 'Display': '14" 2.8K OLED Touch', 'Processor': 'Intel Core Ultra 7', 'RAM': '16GB', 'Storage': '1TB SSD', 'OS': 'Windows 11 Home', 'Weight': '1.44 kg' },
    features: ['360-degree Hinge', 'HP Rechargeable MPP 2.0 Tilt Pen', 'Quad Speakers'],
    inStock: false, colors: ['Nightfall Black', 'Slate Blue'],
    warranty: '1 Year Manufacturer Warranty', sku: 'HP-SPX14-U7', new: false, featured: false
  },
  {
    id: 15, category: 'laptops', brand: 'Dell',
    name: 'Alienware m18 R2',
    price: 289990, originalPrice: 305990,
    rating: 4.7, reviews: 140,
    image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=400&q=80',
    description: 'Desktop-caliber performance in a laptop. Featuring an 18-inch display and dual-channel cooling.',
    specs: { 'Display': '18" QHD+ 165Hz', 'Processor': 'Intel Core i9-14900HX', 'RAM': '64GB DDR5', 'Storage': '2TB SSD', 'Graphics': 'NVIDIA RTX 4090 16GB', 'Weight': '4.23 kg' },
    features: ['Cryo-tech Cooling', 'CherryMX Mechanical Keyboard', 'AlienFX RGB'],
    inStock: true, colors: ['Dark Metallic Moon'],
    warranty: '1 Year Premium Support', sku: 'AW-M18R2-I9', new: true, featured: false
  },
  {
    id: 16, category: 'laptops', brand: 'ASUS',
    name: 'Zenbook 14 OLED',
    price: 99990, originalPrice: 109990,
    rating: 4.5, reviews: 480,
    image: 'https://images.unsplash.com/photo-1611078714652-320d3674be1d?auto=format&fit=crop&w=400&q=80',
    description: 'Ultra-slim elegance with vivid visuals. The perfect everyday laptop for productivity and entertainment.',
    specs: { 'Display': '14" 3K OLED 120Hz', 'Processor': 'Intel Core Ultra 5', 'RAM': '16GB LPDDR5x', 'Storage': '512GB SSD', 'Weight': '1.2 kg' },
    features: ['All-metal chassis', 'Harman Kardon Audio', 'NumberPad 2.0'],
    inStock: true, colors: ['Ponder Blue', 'Fog Silver'],
    warranty: '1 Year Manufacturer Warranty', sku: 'ASUS-ZB14-U5', new: false, featured: false
  },

  // --- AUDIO ---
  {
    id: 17, category: 'audio', brand: 'Apple',
    name: 'AirPods Pro (2nd Gen)',
    price: 24900, originalPrice: 24900,
    rating: 4.9, reviews: 8500,
    image: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&w=400&q=80',
    description: 'Next-level active noise cancellation, adaptive transparency, and personalized spatial audio.',
    specs: { 'Type': 'In-ear True Wireless', 'Chip': 'Apple H2', 'Battery Life': 'Up to 6 hours (30h with case)', 'Connectivity': 'Bluetooth 5.3', 'Charging': 'MagSafe, USB-C' },
    features: ['Active Noise Cancellation', 'Adaptive Audio', 'Conversation Awareness', 'Find My integration'],
    inStock: true, colors: ['White'],
    warranty: '1 Year Apple Limited Warranty', sku: 'APL-APP2', new: false, featured: true
  },
  {
    id: 18, category: 'audio', brand: 'Sony',
    name: 'WH-1000XM5',
    price: 29990, originalPrice: 34990,
    rating: 4.8, reviews: 3200,
    image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=400&q=80',
    description: 'Industry-leading noise cancellation headphones with exceptional sound quality and all-day comfort.',
    specs: { 'Type': 'Over-ear Wireless', 'Drivers': '30mm Carbon Fiber', 'Battery Life': 'Up to 30 hours', 'Weight': '250g' },
    features: ['Auto NC Optimizer', 'Multipoint Connection', 'Speak-to-Chat', 'Hi-Res Audio'],
    inStock: true, colors: ['Black', 'Silver', 'Midnight Blue'],
    warranty: '1 Year Manufacturer Warranty', sku: 'SNY-WH1000XM5', new: false, featured: true
  },
  {
    id: 19, category: 'audio', brand: 'Bose',
    name: 'QuietComfort Ultra Headphones',
    price: 35900, originalPrice: 35900,
    rating: 4.7, reviews: 1100,
    image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=400&q=80',
    description: 'World-class noise cancellation, quieter than ever before. Featuring breakthrough spatialized audio for immersive listening.',
    specs: { 'Type': 'Over-ear Wireless', 'Battery Life': 'Up to 24 hours', 'Connectivity': 'Bluetooth 5.3', 'Weight': '252g' },
    features: ['Bose Immersive Audio', 'CustomTune Technology', 'Aware Mode'],
    inStock: true, colors: ['Black', 'White Smoke', 'Sandstone'],
    warranty: '1 Year Manufacturer Warranty', sku: 'BOSE-QCU', new: true, featured: false
  },
  {
    id: 20, category: 'audio', brand: 'Apple',
    name: 'AirPods Max',
    price: 59900, originalPrice: 59900,
    rating: 4.6, reviews: 2400,
    image: 'https://images.unsplash.com/photo-1613040809024-b4ef7ba99bc3?auto=format&fit=crop&w=400&q=80',
    description: 'A radically original composition. The ultimate listening experience combining high-fidelity audio with industry-leading ANC.',
    specs: { 'Type': 'Over-ear Wireless', 'Chip': 'Apple H1 (x2)', 'Battery Life': 'Up to 20 hours', 'Weight': '384g' },
    features: ['Knit Mesh Canopy', 'Digital Crown', 'Spatial Audio with Dynamic Head Tracking'],
    inStock: false, colors: ['Space Gray', 'Silver', 'Sky Blue', 'Pink', 'Green'],
    warranty: '1 Year Apple Limited Warranty', sku: 'APL-APM', new: false, featured: false
  },
  {
    id: 21, category: 'audio', brand: 'JBL',
    name: 'Flip 6 Portable Speaker',
    price: 9999, originalPrice: 11999,
    rating: 4.7, reviews: 5600,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=400&q=80',
    description: 'Bold sound for every adventure. The JBL Flip 6 delivers powerful JBL Original Pro Sound with exceptional clarity.',
    specs: { 'Type': 'Portable Bluetooth Speaker', 'Output Power': '30W RMS', 'Battery Life': '12 hours', 'Water Resistance': 'IP67 Waterproof & Dustproof' },
    features: ['PartyBoost Compatible', 'USB-C Charging', 'Wireless Bluetooth 5.1 Streaming'],
    inStock: true, colors: ['Black', 'Blue', 'Red', 'Grey', 'Teal'],
    warranty: '1 Year Manufacturer Warranty', sku: 'JBL-FLIP6', new: false, featured: false
  },
  {
    id: 22, category: 'audio', brand: 'Sony',
    name: 'WF-1000XM5 Earbuds',
    price: 24990, originalPrice: 29990,
    rating: 4.6, reviews: 1800,
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=400&q=80',
    description: 'The best truly wireless noise canceling earbuds. Astonishing sound quality in a smaller, lighter design.',
    specs: { 'Type': 'In-ear True Wireless', 'Drivers': '8.4mm Dynamic Driver X', 'Battery Life': 'Up to 8 hours (24h with case)' },
    features: ['AI-based noise reduction algorithm', 'Multipoint Connection', 'Bone Conduction Sensors'],
    inStock: true, colors: ['Black', 'Platinum Silver'],
    warranty: '1 Year Manufacturer Warranty', sku: 'SNY-WF1000XM5', new: true, featured: false
  },
  {
    id: 23, category: 'audio', brand: 'Nothing',
    name: 'Nothing Ear',
    price: 11999, originalPrice: 14999,
    rating: 4.5, reviews: 890,
    image: 'https://images.unsplash.com/photo-1647427017058-299f123bbf61?auto=format&fit=crop&w=400&q=80',
    description: 'Advanced engineering for pure audio. Featuring a custom 11mm ceramic driver and high-res audio certification.',
    specs: { 'Type': 'In-ear True Wireless', 'Drivers': '11mm Ceramic', 'Battery Life': 'Up to 8.5 hours (40.5h with case)' },
    features: ['Smart ANC', 'Clear Voice Technology', 'ChatGPT Integration', 'Dual Connection'],
    inStock: true, colors: ['Black', 'White'],
    warranty: '1 Year Manufacturer Warranty', sku: 'NOT-EAR3', new: true, featured: false
  },
  {
    id: 24, category: 'audio', brand: 'Sennheiser',
    name: 'Momentum 4 Wireless',
    price: 27990, originalPrice: 34990,
    rating: 4.7, reviews: 1400,
    image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=400&q=80',
    description: 'Discover class-leading sound with Sennheiser’s audiophile-inspired acoustics and an incredible 60-hour battery life.',
    specs: { 'Type': 'Over-ear Wireless', 'Drivers': '42mm Transducer', 'Battery Life': 'Up to 60 hours', 'Weight': '293g' },
    features: ['Adaptive ANC', 'Customizable Sound via Smart Control App', 'Touch Controls'],
    inStock: true, colors: ['Black', 'White'],
    warranty: '2 Year Manufacturer Warranty', sku: 'SENN-MOM4', new: false, featured: false
  },

  // --- WEARABLES ---
  {
    id: 25, category: 'wearables', brand: 'Apple',
    name: 'Apple Watch Ultra 2',
    price: 89900, originalPrice: 89900,
    rating: 4.9, reviews: 1500,
    image: 'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?auto=format&fit=crop&w=400&q=80',
    description: 'The most rugged and capable Apple Watch. Designed for outdoor adventures and supercharged workouts.',
    specs: { 'Display': '49mm Always-On Retina LTPO OLED (3000 nits)', 'Chip': 'S9 SiP', 'Battery Life': 'Up to 36 hours (72h in Low Power)', 'Durability': 'Titanium Case, 100m Water Resistant' },
    features: ['Precision Dual-Frequency GPS', 'Action Button', 'Double Tap Gesture', 'Cellular Connectivity'],
    inStock: true, colors: ['Natural Titanium'],
    warranty: '1 Year Apple Limited Warranty', sku: 'APL-AWU2', new: true, featured: true
  },
  {
    id: 26, category: 'wearables', brand: 'Apple',
    name: 'Apple Watch Series 9',
    price: 41900, originalPrice: 41900,
    rating: 4.8, reviews: 3400,
    image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=400&q=80',
    description: 'Smarter. Brighter. Mightier. With the powerful S9 chip, a magically bright display, and double tap.',
    specs: { 'Display': '45mm/41mm Always-On Retina (2000 nits)', 'Chip': 'S9 SiP', 'Battery Life': 'Up to 18 hours', 'Health': 'ECG, Blood Oxygen, Temperature Sensor' },
    features: ['Double Tap Gesture', 'Crash Detection', 'Fast Charge'],
    inStock: true, colors: ['Midnight', 'Starlight', 'Silver', 'Product(RED)', 'Pink'],
    warranty: '1 Year Apple Limited Warranty', sku: 'APL-AWS9-45', new: false, featured: false
  },
  {
    id: 27, category: 'wearables', brand: 'Samsung',
    name: 'Galaxy Watch 6 Classic',
    price: 36999, originalPrice: 42999,
    rating: 4.7, reviews: 1800,
    image: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=400&q=80',
    description: 'A timeless classic. Featuring the iconic rotating bezel and advanced health monitoring capabilities.',
    specs: { 'Display': '47mm/43mm Super AMOLED', 'Material': 'Stainless Steel', 'Battery Life': 'Up to 40 hours', 'OS': 'Wear OS 4' },
    features: ['Rotating Bezel', 'Body Composition Analysis', 'Advanced Sleep Coaching'],
    inStock: true, colors: ['Black', 'Silver'],
    warranty: '1 Year Manufacturer Warranty', sku: 'SAM-GW6C-47', new: false, featured: false
  },
  {
    id: 28, category: 'wearables', brand: 'Garmin',
    name: 'Fenix 7X Pro Sapphire Solar',
    price: 98990, originalPrice: 98990,
    rating: 4.8, reviews: 750,
    image: 'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&w=400&q=80',
    description: 'The ultimate multisport GPS smartwatch with solar charging, a built-in LED flashlight, and advanced training metrics.',
    specs: { 'Display': '1.4" Transflective MIP', 'Lens Material': 'Power Sapphire', 'Battery Life': 'Up to 37 days with solar', 'Water Rating': '10 ATM' },
    features: ['Solar Charging', 'Built-in Flashlight', 'Multi-band GPS', 'TopoActive Maps'],
    inStock: true, colors: ['Carbon Gray DLC Titanium'],
    warranty: '1 Year Manufacturer Warranty', sku: 'GRM-F7XP-SS', new: true, featured: true
  },
  {
    id: 29, category: 'wearables', brand: 'Fitbit',
    name: 'Charge 6',
    price: 14999, originalPrice: 14999,
    rating: 4.5, reviews: 4200,
    image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b0?auto=format&fit=crop&w=400&q=80',
    description: 'Our #1 fitness tracker. Now with Google apps, heart rate on equipment, and our most accurate heart rate yet.',
    specs: { 'Display': 'AMOLED Color Touchscreen', 'Battery Life': 'Up to 7 days', 'Sensors': 'Optical Heart Rate, EDA, ECG, SpO2' },
    features: ['Google Wallet & Maps', 'Built-in GPS', 'Active Zone Minutes'],
    inStock: true, colors: ['Obsidian', 'Porcelain', 'Coral'],
    warranty: '1 Year Limited Warranty', sku: 'FIT-CHG6', new: false, featured: false
  },
  {
    id: 30, category: 'wearables', brand: 'Amazfit',
    name: 'GTR 4',
    price: 16999, originalPrice: 19999,
    rating: 4.4, reviews: 2100,
    image: 'https://images.unsplash.com/photo-1517502884422-41ea637f1396?auto=format&fit=crop&w=400&q=80',
    description: 'Smart fitness made easy. Business classic design with dual-band GPS and ultra-long battery life.',
    specs: { 'Display': '1.43" AMOLED', 'Battery Life': 'Up to 14 days', 'GPS': 'Dual-band circularly-polarized GPS', 'Sensors': 'BioTracker 4.0' },
    features: ['Bluetooth Phone Calls', 'Music Storage', '150+ Sports Modes'],
    inStock: true, colors: ['Superspeed Black', 'Vintage Brown Leather', 'Racetrack Grey'],
    warranty: '1 Year Manufacturer Warranty', sku: 'AMZ-GTR4', new: false, featured: false
  },

  // --- GAMING ---
  {
    id: 31, category: 'gaming', brand: 'Sony',
    name: 'PlayStation 5 Console',
    price: 54990, originalPrice: 54990,
    rating: 4.9, reviews: 15400,
    image: 'https://images.unsplash.com/photo-1606813907291-d86efa9b90db?auto=format&fit=crop&w=400&q=80',
    description: 'Experience lightning-fast loading with an ultra-high-speed SSD, deeper immersion with haptic feedback, adaptive triggers, and 3D Audio.',
    specs: { 'CPU': 'x86-64-AMD Ryzen Zen 2', 'GPU': 'AMD Radeon RDNA 2-based graphics engine', 'Storage': '825GB Custom SSD', 'Video Output': '4K 120Hz, 8K, VRR' },
    features: ['DualSense Controller Included', 'Ray Tracing', 'Tempest 3D AudioTech'],
    inStock: true, colors: ['White'],
    warranty: '1 Year Manufacturer Warranty', sku: 'SNY-PS5-DISC', new: false, featured: true
  },
  {
    id: 32, category: 'gaming', brand: 'Microsoft',
    name: 'Xbox Series X',
    price: 54990, originalPrice: 54990,
    rating: 4.8, reviews: 8900,
    image: 'https://images.unsplash.com/photo-1605901309584-818e25960b8f?auto=format&fit=crop&w=400&q=80',
    description: 'The fastest, most powerful Xbox ever. Explore rich new worlds and enjoy the action like never before with 12 teraflops of raw graphic processing power.',
    specs: { 'CPU': '8X Cores @ 3.8 GHz Custom Zen 2', 'GPU': '12 TFLOPS, Custom RDNA 2', 'Storage': '1TB Custom NVMe SSD', 'Video Output': 'True 4K, up to 120 FPS' },
    features: ['Quick Resume', 'Smart Delivery', 'Hardware-accelerated Ray Tracing'],
    inStock: true, colors: ['Black'],
    warranty: '1 Year Manufacturer Warranty', sku: 'MS-XBSX-1TB', new: false, featured: false
  },
  {
    id: 33, category: 'gaming', brand: 'Nintendo',
    name: 'Nintendo Switch OLED Model',
    price: 34990, originalPrice: 34990,
    rating: 4.8, reviews: 12300,
    image: 'https://images.unsplash.com/photo-1617395092004-cb93786016e7?auto=format&fit=crop&w=400&q=80',
    description: 'Feast your eyes on vivid colors and crisp contrast when you play on-the-go. Play anytime, anywhere, with anyone.',
    specs: { 'Display': '7.0" OLED Touch Screen', 'Storage': '64GB Internal', 'Battery Life': '4.5 - 9 Hours', 'Modes': 'TV, Tabletop, Handheld' },
    features: ['Wide Adjustable Stand', 'Built-in Wired LAN Port', 'Enhanced Audio'],
    inStock: true, colors: ['White', 'Neon Red/Neon Blue'],
    warranty: '1 Year Manufacturer Warranty', sku: 'NIN-SWOLED', new: false, featured: true
  },
  {
    id: 34, category: 'gaming', brand: 'Logitech',
    name: 'G Pro X Superlight Wireless Gaming Mouse',
    price: 13995, originalPrice: 15995,
    rating: 4.7, reviews: 4500,
    image: 'https://images.unsplash.com/photo-1527814050087-179f00222f40?auto=format&fit=crop&w=400&q=80',
    description: 'Our lightest and fastest PRO mouse ever. Powered by LIGHTSPEED, it’s here to help you remove all obstacles.',
    specs: { 'Sensor': 'HERO 25K', 'DPI': '100 - 25,600', 'Weight': '< 63 grams', 'Battery Life': '70 Hours' },
    features: ['Zero Additives PTFE Feet', 'LIGHTSPEED Wireless', 'Pro-grade Performance'],
    inStock: true, colors: ['Black', 'White', 'Magenta', 'Red'],
    warranty: '2 Year Hardware Warranty', sku: 'LOGI-GPXSL', new: false, featured: false
  },
  {
    id: 35, category: 'gaming', brand: 'Razer',
    name: 'Huntsman Mini 60% Gaming Keyboard',
    price: 10999, originalPrice: 12999,
    rating: 4.6, reviews: 3200,
    image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=400&q=80',
    description: 'Dominate on a different scale with the Razer Huntsman Mini—a 60% gaming keyboard with cutting-edge Razer Optical Switches.',
    specs: { 'Form Factor': '60%', 'Switches': 'Razer Analog Optical Switches Gen-2', 'Keycaps': 'Doubleshot PBT', 'Lighting': 'Razer Chroma RGB' },
    features: ['Detachable Type-C Cable', 'Aluminum Construction', 'Onboard Memory'],
    inStock: true, colors: ['Black', 'Mercury White'],
    warranty: '2 Year Manufacturer Warranty', sku: 'RZR-HUNTMINI', new: false, featured: false
  },
  {
    id: 36, category: 'gaming', brand: 'SteelSeries',
    name: 'Arctis Nova Pro Wireless',
    price: 34999, originalPrice: 34999,
    rating: 4.7, reviews: 1800,
    image: 'https://images.unsplash.com/photo-1612444530582-fc661cba9684?auto=format&fit=crop&w=400&q=80',
    description: 'Almighty Audio levels up your gaming experience. High Fidelity Premium Audio combined with Active Noise Cancellation.',
    specs: { 'Drivers': '40mm Neodymium', 'Connectivity': '2.4GHz Wireless, Bluetooth', 'Battery System': 'Infinity Power System (Dual Battery)', 'Microphone': 'ClearCast Gen 2' },
    features: ['Active Noise Cancellation', 'Sonar Audio Software Suite', 'Multi-System Connect'],
    inStock: false, colors: ['Black'],
    warranty: '1 Year Manufacturer Warranty', sku: 'SS-NOVA-PRO-WL', new: true, featured: false
  },

  // --- ACCESSORIES ---
  {
    id: 37, category: 'accessories', brand: 'Logitech',
    name: 'MX Master 3S Wireless Mouse',
    price: 10995, originalPrice: 10995,
    rating: 4.8, reviews: 8500,
    image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c90e7?auto=format&fit=crop&w=400&q=80',
    description: 'The ultimate mouse for creators and coders. Experience extreme precision and quiet clicks with an 8K DPI optical sensor.',
    specs: { 'Sensor': 'Darkfield High Precision', 'DPI': '200 to 8000', 'Buttons': '7 buttons', 'Battery': 'Up to 70 days on a full charge' },
    features: ['Quiet Clicks', 'MagSpeed Scrolling', 'App-Specific Customizations', 'Flow Cross-Computer Control'],
    inStock: true, colors: ['Graphite', 'Pale Grey'],
    warranty: '1 Year Limited Hardware Warranty', sku: 'LOGI-MXM3S', new: false, featured: true
  },
  {
    id: 38, category: 'accessories', brand: 'Dell',
    name: 'UltraSharp 32 4K USB-C Hub Monitor (U3223QE)',
    price: 85990, originalPrice: 95990,
    rating: 4.7, reviews: 1200,
    image: 'https://images.unsplash.com/photo-1527443224154-c6a6de9e01b4?auto=format&fit=crop&w=400&q=80',
    description: 'Experience brilliant color and sharp details on this 31.5" 4K monitor featuring IPS Black technology and a built-in USB-C hub.',
    specs: { 'Panel Type': 'IPS Black', 'Resolution': '4K UHD (3840 x 2160) at 60Hz', 'Color Gamut': '98% DCI-P3', 'Ports': 'USB-C (90W PD), DisplayPort, HDMI, RJ45' },
    features: ['IPS Black Technology', 'ComfortView Plus', 'Daisy Chain Capable'],
    inStock: true, colors: ['Black/Silver'],
    warranty: '3 Years Advanced Exchange Service', sku: 'DELL-U3223QE', new: false, featured: true
  },
  {
    id: 39, category: 'accessories', brand: 'Keychron',
    name: 'Q1 Pro Custom Mechanical Keyboard',
    price: 18999, originalPrice: 20999,
    rating: 4.8, reviews: 950,
    image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=400&q=80',
    description: 'A premium full-metal QMK/VIA wireless custom mechanical keyboard. Designed to easily assemble and fully customize your typing experience.',
    specs: { 'Layout': '75%', 'Body Material': 'Full CNC Aluminum', 'Connectivity': 'Bluetooth 5.1 & Type-C Wired', 'Switches': 'Keychron K Pro Mechanical' },
    features: ['QMK/VIA Support', 'Hot-swappable', 'Double-Gasket Design', 'Mac & Windows Layouts'],
    inStock: true, colors: ['Carbon Black', 'Silver Grey', 'Shell White'],
    warranty: '1 Year Manufacturer Warranty', sku: 'KEY-Q1PRO', new: true, featured: false
  },
  {
    id: 40, category: 'accessories', brand: 'Anker',
    name: 'PowerExpand 8-in-1 USB-C PD Data Hub',
    price: 6999, originalPrice: 7999,
    rating: 4.6, reviews: 4200,
    image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=400&q=80',
    description: 'Instantly expand your laptop’s capabilities with dual 4K HDMI, massive 10Gbps data transfer, and 100W pass-through charging.',
    specs: { 'Ports': '2x HDMI, 1x USB-C Data, 2x USB-A Data, 1x Ethernet, SD/microSD', 'Charging': '100W Power Delivery', 'Data Speed': '10 Gbps' },
    features: ['Dual 4K Display Support', 'High-Speed Data Transfer', 'Universal Compatibility'],
    inStock: true, colors: ['Space Gray'],
    warranty: '18-Month Warranty', sku: 'ANK-8IN1HUB', new: false, featured: false
  },
  {
    id: 41, category: 'accessories', brand: 'Samsung',
    name: 'T9 Portable SSD 2TB',
    price: 21999, originalPrice: 24999,
    rating: 4.8, reviews: 1800,
    image: 'https://images.unsplash.com/photo-1620288825867-b50a221f7bb9?auto=format&fit=crop&w=400&q=80',
    description: 'Lightning-fast performance for intensive workloads. The T9 delivers read/write speeds of up to 2,000 MB/s in a rugged, drop-resistant body.',
    specs: { 'Capacity': '2TB', 'Interface': 'USB 3.2 Gen 2x2 (20Gbps)', 'Sequential Read': 'Up to 2,000 MB/s', 'Sequential Write': 'Up to 1,950 MB/s' },
    features: ['Dynamic Thermal Guard', 'Up to 3-meter Drop Resistance', 'Hardware Encryption'],
    inStock: true, colors: ['Black'],
    warranty: '5-Year Limited Warranty', sku: 'SAM-T9-2TB', new: true, featured: false
  },
  {
    id: 42, category: 'accessories', brand: 'Logitech',
    name: 'Brio 4K Webcam',
    price: 18995, originalPrice: 19995,
    rating: 4.5, reviews: 3100,
    image: 'https://images.unsplash.com/photo-1587826372138-16fa16b08a6f?auto=format&fit=crop&w=400&q=80',
    description: 'Look your best in any lighting. The Brio offers 4K Ultra HD video, HDR, and Windows Hello facial recognition.',
    specs: { 'Resolution': '4K/30fps or 1080p/60fps', 'Field of View': 'Adjustable 65°, 78°, 90°', 'Microphone': 'Dual omni-directional mics' },
    features: ['RightLight 3 with HDR', 'Windows Hello Support', 'Attachable Privacy Shade'],
    inStock: true, colors: ['Black'],
    warranty: '1 Year Limited Hardware Warranty', sku: 'LOGI-BRIO', new: false, featured: false
  },
  {
    id: 43, category: 'accessories', brand: 'CalDigit',
    name: 'TS4 Thunderbolt 4 Dock',
    price: 39999, originalPrice: 39999,
    rating: 4.9, reviews: 850,
    image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=400&q=80',
    description: 'The ultimate docking station with 18 ports of connectivity. Charge your laptop, connect multiple monitors, and transfer data at blazing speeds.',
    specs: { 'Interface': 'Thunderbolt 4', 'Power Delivery': '98W', 'Ports': '18 Total (3x TB4, 3x USB-C, 5x USB-A, DisplayPort 1.4, SD/microSD, 2.5GbE)' },
    features: ['18 Ports of Connectivity', '98W Laptop Charging', 'Dual 4K or Single 8K Display'],
    inStock: false, colors: ['Space Gray'],
    warranty: '2 Year Manufacturer Warranty', sku: 'CAL-TS4', new: false, featured: true
  },
  {
    id: 44, category: 'accessories', brand: 'LG',
    name: 'UltraGear 27" OLED Gaming Monitor',
    price: 89999, originalPrice: 95999,
    rating: 4.8, reviews: 620,
    image: 'https://images.unsplash.com/photo-1527443224154-c6a6de9e01b4?auto=format&fit=crop&w=400&q=80',
    description: 'Dominate the game with an ultra-fast 240Hz refresh rate, 0.03ms response time, and stunning OLED picture quality.',
    specs: { 'Panel Type': 'OLED', 'Resolution': 'QHD (2560 x 1440)', 'Refresh Rate': '240Hz', 'Response Time': '0.03ms (GtG)' },
    features: ['NVIDIA G-SYNC Compatible', 'AMD FreeSync Premium Pro', 'Anti-Glare Low Reflection'],
    inStock: true, colors: ['Black'],
    warranty: '2 Year Manufacturer Warranty', sku: 'LG-27OLED240', new: true, featured: false
  }
];

// If using ES modules in the future
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { categories, products };
}