// Detailed trek information for Yatra
const trekDetails = {
    3: { // Everest Base Camp Trek
        title: "Everest Base Camp Trek",
        coordinates: { lat: 27.804828, lng: 86.710347, zoom: 10, name: 'Everest Base Camp Trek' },
        overview: "The iconic trek to the base of the world's highest mountain, offering breathtaking mountain scenery and cultural encounters with Sherpa communities.",
        fullDescription: "This trek takes you from the bustling capital of Kathmandu to remote Sherpa villages, passing through Sagarmatha National Park, stunning glaciers, and high-altitude viewpoints. It is ideal for experienced trekkers seeking a challenging high-altitude adventure with unique cultural insights.",
        gpxFile: "routes/2. Everest Base Camp Trek Coordinates.gpx",
        keyInfo: {
            duration: "14 days",
            difficulty: "Advanced",
            bestSeason: "March-May, September-November",
            startingPoint: "Lukla (via Kathmandu)"
        },
        keyHighlights: [
            "Spectacular views of Mount Everest and surrounding peaks",
            "Traditional Sherpa villages and cultural experiences",
            "Sunrise views from Kala Patthar",
            "Classic high-altitude trekking route with teahouse stay"
        ],
        budget: {
            total: "$1500 - $2500 USD per person",
            breakdown: {
                permits: "$250 (TIMS + National Park)",
                accommodation: "$400 (teahouses)",
                food: "$300 (meals during trek)",
                transportation: "$200 (flights + transfers)",
                guidePorter: "$350 (guide + porter services)"
            }
        },
        route: "Kathmandu - Lukla - Phakding - Namche Bazaar - Tengboche - Dingboche - Lobuche - Gorak Shep - Everest Base Camp - Return",
        itinerary: [
            "Day 1: Fly Kathmandu to Lukla, trek to Phakding (2,651m)",
            "Day 2: Phakding to Namche Bazaar (3,438m) - Acclimatization",
            "Day 3: Acclimatization day in Namche - Visit Everest View Hotel",
            "Day 4: Namche to Tengboche (3,867m) - Visit monastery",
            "Day 5: Tengboche to Dingboche (4,358m)",
            "Day 6: Acclimatization in Dingboche - Hike to Nagarjun Hill",
            "Day 7: Dingboche to Lobuche (4,910m)",
            "Day 8: Lobuche to Gorak Shep (5,164m) - Visit Everest Base Camp (5,364m)",
            "Day 9: Gorak Shep to Kala Patthar (5,545m) for sunrise, then to Pheriche",
            "Day 10: Pheriche to Tengboche",
            "Day 11: Tengboche to Namche Bazaar",
            "Day 12: Namche to Lukla",
            "Day 13: Fly Lukla to Kathmandu",
            "Day 14: Rest day in Kathmandu, departure"
        ],
        permits: [
            "TIMS Card ($20)",
            "Sagarmatha National Park Permit ($30)",
            "Khumbu Pasang Lhamu Rural Municipality Permit ($20)"
        ],
        packingChecklist: [
            "Waterproof trekking boots",
            "Warm sleeping bag (rated to -20°C)",
            "Down jacket and thermal layers",
            "Trekking poles",
            "Sunglasses and sunscreen",
            "Water bottle and purification tablets",
            "First aid kit",
            "Headlamp",
            "Power bank",
            "Toiletries and quick-dry towels"
        ]
    },
    4: { // Annapurna Circuit
        title: "Annapurna Circuit Trek",
        coordinates: { lat: 29.0295, lng: 84.6698, zoom: 9, name: 'Annapurna Circuit Trek' },
        overview: "One of the world's most diverse treks, passing through varied landscapes from subtropical forests to high alpine terrain and Tibetan culture.",
        fullDescription: "The Annapurna Circuit offers an immersive journey through beautiful villages, hot springs, and spectacular high passes, including Thorong La. It is one of the most iconic long treks in Nepal, combining natural beauty with cultural experiences.",
        keyInfo: {
            duration: "15-20 days",
            difficulty: "Advanced",
            bestSeason: "March-May, September-November",
            startingPoint: "Kathmandu (via Beni or Pokhara)"
        },
        keyHighlights: [
            "Diverse landscapes from sub-tropical to alpine zones",
            "Crossing Thorong La Pass at 5,416m",
            "Views of Annapurna, Dhaulagiri, and Manaslu ranges",
            "Cultural interactions in Gurung and Thakali villages"
        ],
        budget: {
            total: "$1200 - $2200 USD per person",
            breakdown: {
                permits: "$250 (ACAP + TIMS)",
                accommodation: "$400 (teahouses/lodges)",
                food: "$350 (meals during trek)",
                transportation: "$150 (buses + flights)",
                guidePorter: "$350 (guide + porter services)"
            }
        },
        route: "Kathmandu - Pokhara - Beni - Muktinath - Thorong La Pass - Marpha - Tatopani - Pokhara - Kathmandu",
        itinerary: [
            "Day 1: Drive Kathmandu to Pokhara",
            "Day 2: Drive Pokhara to Beni, trek to Tatopani (1,190m)",
            "Day 3: Tatopani to Shikha (1,933m)",
            "Day 4: Shikha to Chitre (2,305m)",
            "Day 5: Chitre to Dharapani (1,860m)",
            "Day 6: Dharapani to Chame (2,710m)",
            "Day 7: Chame to Pisang (3,300m)",
            "Day 8: Pisang to Manang (3,540m) - Acclimatization",
            "Day 9: Acclimatization day in Manang",
            "Day 10: Manang to Thorong Phedi (4,450m)",
            "Day 11: Thorong Phedi to Muktinath (3,800m) via Thorong La Pass (5,416m)",
            "Day 12: Muktinath to Kagbeni (2,810m)",
            "Day 13: Kagbeni to Jomsom (2,720m)",
            "Day 14: Jomsom to Marpha (2,670m)",
            "Day 15: Marpha to Tatopani via Ghasa",
            "Day 16: Tatopani to Beni, drive to Pokhara",
            "Day 17: Rest day in Pokhara",
            "Day 18: Drive Pokhara to Kathmandu"
        ],
        permits: [
            "Annapurna Conservation Area Permit ($30)",
            "TIMS Card ($20)",
            "Upper Mustang Special Permit (if applicable)"
        ],
        packingChecklist: [
            "Sturdy trekking boots",
            "Warm sleeping bag (rated to -15°C)",
            "Waterproof jacket and pants",
            "Thermal base layers",
            "Trekking poles",
            "Sunglasses and hat",
            "Water purification system",
            "First aid kit with altitude sickness meds",
            "Headlamp and extra batteries",
            "Lightweight backpack"
        ]
    },
    10: { // Langtang Valley
        title: "Langtang Valley Trek",
        coordinates: { lat: 28.2382, lng: 85.3206, zoom: 10, name: 'Langtang Valley Trek' },
        overview: "Less crowded trekking region close to Kathmandu with stunning mountain vistas, glaciers, and traditional Tamang culture.",
        fullDescription: "Langtang Valley offers a compact but rewarding trek with dramatic scenery, Buddhist monasteries, and majestic snow peaks. It is an excellent option for trekkers looking for a shorter Himalayan adventure with cultural depth.",
        keyInfo: {
            duration: "8-10 days",
            difficulty: "Moderate",
            bestSeason: "March-May, September-November",
            startingPoint: "Kathmandu (via Syabrubesi)"
        },
        keyHighlights: [
            "Close proximity to Kathmandu with high mountain scenery",
            "Glacial views and access to Kyanjin Gompa",
            "Rich Tamang culture and less commercialized trails",
            "Teahouse stays with panoramic vistas"
        ],
        budget: {
            total: "$800 - $1400 USD per person",
            breakdown: {
                permits: "$30 (Langtang National Park)",
                accommodation: "$200 (teahouses)",
                food: "$200 (meals during trek)",
                transportation: "$100 (buses + transfers)",
                guidePorter: "$200 (guide + porter services)"
            }
        },
        route: "Kathmandu - Syabrubesi - Lama Hotel - Langtang Village - Kyanjin Gompa - Return",
        itinerary: [
            "Day 1: Drive Kathmandu to Syabrubesi (1,460m)",
            "Day 2: Syabrubesi to Lama Hotel (2,480m)",
            "Day 3: Lama Hotel to Langtang Village (3,430m)",
            "Day 4: Langtang Village to Kyanjin Gompa (3,870m)",
            "Day 5: Acclimatization and exploration around Kyanjin Gompa",
            "Day 6: Kyanjin Gompa to Lama Hotel",
            "Day 7: Lama Hotel to Syabrubesi",
            "Day 8: Drive Syabrubesi to Kathmandu"
        ],
        permits: [
            "Langtang National Park Permit ($30)",
            "TIMS Card ($20)"
        ],
        packingChecklist: [
            "Comfortable trekking shoes",
            "Warm layers for cooler evenings",
            "Rain jacket",
            "Daypack",
            "Sunglasses and sunscreen",
            "Reusable water bottle",
            "Basic first aid",
            "Toilet paper and hand sanitizer",
            "Light snacks",
            "Camera"
        ]
    },
    11: { // Rara Lake
        title: "Rara Lake Trek",
        coordinates: { lat: 29.4917, lng: 82.0833, zoom: 10, name: 'Rara Lake Trek' },
        overview: "Remote and pristine alpine lake in western Nepal, surrounded by mountains and forests, perfect for wilderness exploration.",
        fullDescription: "The trek to Rara Lake is a serene journey through dense forests and traditional villages into a pristine alpine basin. It is perfect for trekkers who want solitude and unspoiled natural beauty.",
        keyInfo: {
            duration: "10-12 days",
            difficulty: "Moderate",
            bestSeason: "March-May, September-November",
            startingPoint: "Kathmandu (via Nepalgunj)"
        },
        keyHighlights: [
            "Pristine alpine lake framed by snow-capped peaks",
            "Remote wilderness with tranquil beauty",
            "Traditional local culture of the far-western hills",
            "Less crowded off-the-beaten-path experience"
        ],
        budget: {
            total: "$1000 - $1600 USD per person",
            breakdown: {
                permits: "$20 (Rara National Park)",
                accommodation: "$250 (basic lodges)",
                food: "$250 (meals during trek)",
                transportation: "$150 (flights + jeeps)",
                guidePorter: "$200 (guide + porter services)"
            }
        },
        route: "Kathmandu - Nepalgunj - Jumla - Rara Lake - Return",
        itinerary: [
            "Day 1: Fly Kathmandu to Nepalgunj",
            "Day 2: Fly Nepalgunj to Jumla (2,370m)",
            "Day 3: Trek Jumla to Chautha (2,780m)",
            "Day 4: Chautha to Dhotu (2,380m)",
            "Day 5: Dhotu to Rara Lake (2,990m)",
            "Day 6: Explore Rara Lake and surroundings",
            "Day 7: Rara Lake to Ghorasain (3,190m)",
            "Day 8: Ghorasain to Sinja (2,440m)",
            "Day 9: Sinja to Jumla",
            "Day 10: Fly Jumla to Nepalgunj, then to Kathmandu"
        ],
        permits: [
            "Rara National Park Permit ($20)",
            "TIMS Card ($20)"
        ],
        packingChecklist: [
            "Sturdy walking shoes",
            "Warm sleeping bag",
            "Waterproof gear",
            "Insect repellent",
            "Water purification",
            "First aid kit",
            "Headlamp",
            "Extra batteries",
            "Lightweight clothing",
            "Sunglasses"
        ]
    },
    12: { // Upper Mustang
        title: "Upper Mustang Trek",
        coordinates: { lat: 29.1667, lng: 83.8667, zoom: 9, name: 'Upper Mustang Trek' },
        overview: "Remote desert-like region with ancient Tibetan culture, cave monasteries, and dramatic cliff-side villages.",
        fullDescription: "Upper Mustang is a unique trekking experience in a high-altitude arid landscape with Tibetan-style villages and natural rock formations. Permits are required, but the reward is rare cultural encounters and dramatic scenery.",
        keyInfo: {
            duration: "14-16 days",
            difficulty: "Advanced",
            bestSeason: "March-May, September-November",
            startingPoint: "Kathmandu (via Pokhara)"
        },
        keyHighlights: [
            "Discover ancient walled city of Lo Manthang",
            "High desert landscapes and Tibetan culture",
            "Permitted region with unique architecture and caves",
            "Scenic views of Annapurna and Dhaulagiri ranges"
        ],
        budget: {
            total: "$2000 - $3500 USD per person",
            breakdown: {
                permits: "$500 (Upper Mustang Special Permit)",
                accommodation: "$500 (basic lodges)",
                food: "$400 (meals during trek)",
                transportation: "$200 (flights + jeeps)",
                guidePorter: "$400 (guide + porter services)"
            }
        },
        route: "Kathmandu - Pokhara - Jomsom - Kagbeni - Lo Manthang - Return",
        itinerary: [
            "Day 1: Fly Kathmandu to Pokhara",
            "Day 2: Fly Pokhara to Jomsom (2,720m)",
            "Day 3: Jomsom to Kagbeni (2,810m)",
            "Day 4: Kagbeni to Chele (3,050m)",
            "Day 5: Chele to Syangboche (3,830m)",
            "Day 6: Syangboche to Ghara (3,950m)",
            "Day 7: Ghara to Charang (3,560m)",
            "Day 8: Charang to Lo Manthang (3,730m)",
            "Day 9: Explore Lo Manthang and surrounding areas",
            "Day 10: Lo Manthang to Drakmar (3,800m)",
            "Day 11: Drakmar to Ghami (3,520m)",
            "Day 12: Ghami to Tsarang (3,560m)",
            "Day 13: Tsarang to Muktinath (3,800m)",
            "Day 14: Muktinath to Jomsom",
            "Day 15: Fly Jomsom to Pokhara",
            "Day 16: Drive Pokhara to Kathmandu"
        ],
        permits: [
            "Upper Mustang Special Permit ($500)",
            "Annapurna Conservation Area Permit ($30)",
            "TIMS Card ($20)"
        ],
        packingChecklist: [
            "Durable trekking boots",
            "Warm sleeping bag (-20°C)",
            "Dust mask for desert areas",
            "Waterproof layers",
            "Trekking poles",
            "Sunglasses and hat",
            "Water bladder",
            "First aid kit",
            "Headlamp",
            "Power bank"
        ]
    },
    14: { // Gokyo Lakes
        title: "Gokyo Lakes Trek",
        coordinates: { lat: 27.9881, lng: 86.925, zoom: 10, name: 'Gokyo Lakes Trek' },
        overview: "Series of stunning turquoise alpine lakes in the Everest region, offering an alternative to the main EBC route with fewer crowds.",
        keyInfo: {
            duration: "12-14 days",
            difficulty: "Advanced",
            bestSeason: "March-May, September-November",
            startingPoint: "Lukla (via Kathmandu)"
        },
        budget: {
            total: "$1300 - $2200 USD per person",
            breakdown: {
                permits: "$250 (TIMS + National Park)",
                accommodation: "$350 (teahouses)",
                food: "$300 (meals during trek)",
                transportation: "$200 (flights + transfers)",
                guidePorter: "$350 (guide + porter services)"
            }
        },
        route: "Kathmandu - Lukla - Namche Bazaar - Dole - Machhermo - Gokyo - Return",
        itinerary: [
            "Day 1: Fly Kathmandu to Lukla, trek to Phakding",
            "Day 2: Phakding to Namche Bazaar - Acclimatization",
            "Day 3: Acclimatization day in Namche",
            "Day 4: Namche to Dole (4,110m)",
            "Day 5: Dole to Machhermo (4,470m)",
            "Day 6: Machhermo to Gokyo (4,790m)",
            "Day 7: Explore Gokyo and Gokyo Ri (5,357m)",
            "Day 8: Gokyo to Thangna (4,700m)",
            "Day 9: Thangna to Cho La Pass (5,420m) to Dzongla",
            "Day 10: Dzongla to Lobuche (4,910m)",
            "Day 11: Lobuche to Pheriche",
            "Day 12: Pheriche to Namche Bazaar",
            "Day 13: Namche to Lukla",
            "Day 14: Fly Lukla to Kathmandu"
        ],
        permits: [
            "TIMS Card ($20)",
            "Sagarmatha National Park Permit ($30)",
            "Khumbu Pasang Lhamu Rural Municipality Permit ($20)"
        ],
        packingChecklist: [
            "High-altitude trekking boots",
            "Extreme cold weather gear",
            "Sleeping bag (-25°C)",
            "Crampons (for Cho La Pass)",
            "Ice axe",
            "Trekking poles",
            "Sunglasses and glacier glasses",
            "Water bottle and purification",
            "First aid kit with altitude meds",
            "Headlamp and spare batteries"
        ]
    },
    20: { // Manaslu Circuit Trek
        title: "Manaslu Circuit Trek",
        coordinates: { lat: 28.5597, lng: 84.5597, zoom: 9, name: 'Manaslu Circuit Trek' },
        overview: "Challenging trek around Manaslu, the eighth highest mountain, through diverse landscapes and remote Tibetan-influenced villages with stunning views of the Himalayas.",
        fullDescription: "The Manaslu Circuit Trek traverses remote valleys, elite high passes, and sacred sites while offering dramatic, uncrowded alpine scenery. It is recommended for fit trekkers seeking a strong wilderness and cultural experience.",
        keyInfo: {
            duration: "14-16 days",
            difficulty: "Advanced",
            bestSeason: "March-May, September-November",
            startingPoint: "Kathmandu (via Arughat Bazaar)"
        },
        keyHighlights: [
            "Larkya La Pass at 5,106m with panoramic Himalayan views",
            "Remote villages with Mani walls and traditional culture",
            "Beautiful glaciers, pastures, and terraced fields",
            "Less crowded, authentic Himalayan experience"
        ],
        budget: {
            total: "$1500 - $2500 USD per person",
            breakdown: {
                permits: "$200 (Manaslu Conservation + TIMS)",
                accommodation: "$400 (teahouses/lodges)",
                food: "$350 (meals during trek)",
                transportation: "$150 (buses + flights)",
                guidePorter: "$400 (guide + porter services)"
            }
        },
        route: "Kathmandu - Arughat - Soti Khola - Machhakhola - Jagat - Deng - Namrung - Lho - Samagaon - Samdo - Dharamsala - Larkya La Pass - Bimthang - Tilje - Kathmandu",
        itinerary: [
            "Day 1: Drive Kathmandu to Arughat Bazaar (6-7 hours)",
            "Day 2: Arughat to Soti Khola (710m) - Acclimatization",
            "Day 3: Soti Khola to Machhakhola (870m)",
            "Day 4: Machhakhola to Jagat (1,340m)",
            "Day 5: Jagat to Deng (1,860m)",
            "Day 6: Deng to Namrung (2,630m)",
            "Day 7: Namrung to Lho (3,180m)",
            "Day 8: Lho to Samagaon (3,530m) - Explore monasteries",
            "Day 9: Acclimatization day in Samagaon - Hike to Pung Gyen Gompa",
            "Day 10: Samagaon to Samdo (3,860m)",
            "Day 11: Samdo to Dharamsala (4,460m)",
            "Day 12: Dharamsala to Larkya La Pass (5,106m) to Bimthang (3,720m)",
            "Day 13: Bimthang to Tilje (2,300m)",
            "Day 14: Tilje to Kathmandu (drive)",
            "Day 15: Rest day in Kathmandu"
        ],
        permits: [
            "Manaslu Conservation Area Permit ($100)",
            "TIMS Card ($20)",
            "Upper Mustang Special Permit (if applicable)"
        ],
        packingChecklist: [
            "Sturdy trekking boots",
            "Warm sleeping bag (rated to -15°C)",
            "Waterproof jacket and pants",
            "Thermal base layers",
            "Trekking poles",
            "Sunglasses and hat",
            "Water purification system",
            "First aid kit with altitude sickness meds",
            "Headlamp and extra batteries",
            "Lightweight backpack"
        ]
    },
    21: { // Kanchenjunga Base Camp Trek
        title: "Kanchenjunga Base Camp Trek",
        coordinates: { lat: 27.8178, lng: 87.5903, zoom: 10, name: 'Kanchenjunga Base Camp Trek' },
        overview: "Remote trek to the base of Kanchenjunga, the third highest mountain, through pristine forests, alpine meadows, and traditional Limbu villages.",
        keyInfo: {
            duration: "24-28 days",
            difficulty: "Advanced",
            bestSeason: "March-May, September-November",
            startingPoint: "Kathmandu (via Taplejung)"
        },
        budget: {
            total: "$2500 - $4000 USD per person",
            breakdown: {
                permits: "$300 (Kanchenjunga Conservation + TIMS)",
                accommodation: "$600 (teahouses/camping)",
                food: "$500 (meals during trek)",
                transportation: "$200 (flights + jeeps)",
                guidePorter: "$500 (guide + porter services)"
            }
        },
        route: "Kathmandu - Taplejung - Suketar - Mitlung - Chirwa - Sekathum - Amjilosa - Gyabla - Ghunsa - Kambachen - Lhonak - Pangpema - Kanchenjunga Base Camp - Return",
        itinerary: [
            "Day 1: Fly Kathmandu to Taplejung (45 min), trek to Mitlung",
            "Day 2: Mitlung to Chirwa (1,270m)",
            "Day 3: Chirwa to Sekathum (1,640m)",
            "Day 4: Sekathum to Amjilosa (2,308m)",
            "Day 5: Amjilosa to Gyabla (2,730m)",
            "Day 6: Gyabla to Ghunsa (3,595m)",
            "Day 7: Acclimatization day in Ghunsa",
            "Day 8: Ghunsa to Kambachen (4,050m)",
            "Day 9: Kambachen to Lhonak (4,780m)",
            "Day 10: Lhonak to Pangpema (5,143m)",
            "Day 11: Explore Pangpema and Kanchenjunga views",
            "Day 12: Pangpema to Kanchenjunga North Base Camp (5,140m)",
            "Day 13: Explore base camp and return to Pangpema",
            "Day 14: Pangpema to Ghunsa",
            "Day 15: Ghunsa to Amjilosa",
            "Day 16: Amjilosa to Chirwa",
            "Day 17: Chirwa to Taplejung",
            "Day 18: Fly Taplejung to Kathmandu"
        ],
        permits: [
            "Kanchenjunga Conservation Area Permit ($200)",
            "TIMS Card ($20)",
            "Buffer Zone Permit ($10)"
        ],
        packingChecklist: [
            "High-altitude trekking boots",
            "Extreme cold weather gear",
            "Sleeping bag (-25°C)",
            "Crampons and ice axe",
            "Trekking poles",
            "Sunglasses and glacier glasses",
            "Water bottle and purification",
            "First aid kit with altitude meds",
            "Headlamp and spare batteries",
            "Lightweight backpack"
        ]
    },
    22: { // Dolpo Region Trek
        title: "Dolpo Region Trek",
        coordinates: { lat: 29.05, lng: 83.0, zoom: 9, name: 'Dolpo Region Trek' },
        overview: "Ancient Tibetan region with dramatic landscapes, ancient monasteries, and one of the last remaining nomadic cultures in Nepal, featuring the stunning Shey Phoksundo Lake.",
        keyInfo: {
            duration: "18-22 days",
            difficulty: "Advanced",
            bestSeason: "March-May, September-November",
            startingPoint: "Kathmandu (via Nepalgunj)"
        },
        budget: {
            total: "$2000 - $3500 USD per person",
            breakdown: {
                permits: "$500 (Dolpo Special Permit + TIMS)",
                accommodation: "$500 (basic lodges/camping)",
                food: "$450 (meals during trek)",
                transportation: "$200 (flights + jeeps)",
                guidePorter: "$450 (guide + porter services)"
            }
        },
        route: "Kathmandu - Nepalgunj - Juphal - Dunai - Ringmo - Shey Phoksundo Lake - Saldang - Namgung - Jomsom - Marpha - Pokhara - Kathmandu",
        itinerary: [
            "Day 1: Fly Kathmandu to Nepalgunj",
            "Day 2: Fly Nepalgunj to Juphal (2,320m), trek to Dunai (2,140m)",
            "Day 3: Dunai to Ankhe (2,330m)",
            "Day 4: Ankhe to Renje (3,010m)",
            "Day 5: Renje to Ringmo (3,630m)",
            "Day 6: Explore Phoksundo Lake and Ringmo",
            "Day 7: Ringmo to Pelung Tang (4,460m)",
            "Day 8: Pelung Tang to Chukul (2,940m)",
            "Day 9: Chukul to Namgung (4,430m)",
            "Day 10: Namgung to Saldang (3,620m)",
            "Day 11: Saldang to Yangze Gompa (3,840m)",
            "Day 12: Yangze Gompa to Sibu (4,560m)",
            "Day 13: Sibu to Jomsom (2,720m)",
            "Day 14: Jomsom to Marpha (2,670m)",
            "Day 15: Marpha to Tatopani (1,190m)",
            "Day 16: Tatopani to Beni, drive to Pokhara",
            "Day 17: Rest day in Pokhara",
            "Day 18: Drive Pokhara to Kathmandu"
        ],
        permits: [
            "Dolpo Special Permit ($500)",
            "Shey Phoksundo National Park Permit ($20)",
            "TIMS Card ($20)"
        ],
        packingChecklist: [
            "Durable trekking boots",
            "Warm sleeping bag (-20°C)",
            "Dust mask for desert areas",
            "Waterproof layers",
            "Trekking poles",
            "Sunglasses and hat",
            "Water purification system",
            "First aid kit with altitude sickness meds",
            "Headlamp and extra batteries",
            "Lightweight backpack"
        ]
    },
    23: { // Makalu Base Camp Trek
        title: "Makalu Base Camp Trek",
        coordinates: { lat: 27.845, lng: 87.2436, zoom: 10, name: 'Makalu Base Camp Trek' },
        overview: "Challenging trek to the base of Makalu, the fifth highest mountain, through remote valleys, diverse ecosystems, and traditional Sherpa villages.",
        keyInfo: {
            duration: "18-20 days",
            difficulty: "Advanced",
            bestSeason: "March-May, September-November",
            startingPoint: "Kathmandu (via Tumlingtar)"
        },
        budget: {
            total: "$1800 - $3000 USD per person",
            breakdown: {
                permits: "$250 (Makalu Barun National Park + TIMS)",
                accommodation: "$450 (teahouses/camping)",
                food: "$400 (meals during trek)",
                transportation: "$200 (flights + jeeps)",
                guidePorter: "$450 (guide + porter services)"
            }
        },
        route: "Kathmandu - Tumlingtar - Num - Seduwa - Tashigaon - Khongma - Dobato - Yangri Kharka - Langmale Kharka - Makalu Base Camp - Return",
        itinerary: [
            "Day 1: Fly Kathmandu to Tumlingtar (45 min), trek to Num (1,560m)",
            "Day 2: Num to Seduwa (1,500m)",
            "Day 3: Seduwa to Tashigaon (2,070m)",
            "Day 4: Tashigaon to Khongma (3,560m)",
            "Day 5: Khongma to Dobato (3,650m)",
            "Day 6: Dobato to Yangri Kharka (3,550m)",
            "Day 7: Yangri Kharka to Langmale Kharka (4,410m)",
            "Day 8: Langmale Kharka to Makalu Base Camp (4,870m)",
            "Day 9: Explore Makalu Base Camp and return to Langmale Kharka",
            "Day 10: Langmale Kharka to Yangri Kharka",
            "Day 11: Yangri Kharka to Khongma",
            "Day 12: Khongma to Tashigaon",
            "Day 13: Tashigaon to Num",
            "Day 14: Num to Tumlingtar",
            "Day 15: Fly Tumlingtar to Kathmandu"
        ],
        permits: [
            "Makalu Barun National Park Permit ($100)",
            "TIMS Card ($20)",
            "Buffer Zone Permit ($10)"
        ],
        packingChecklist: [
            "High-altitude trekking boots",
            "Warm sleeping bag (-20°C)",
            "Waterproof jacket and pants",
            "Thermal base layers",
            "Trekking poles",
            "Sunglasses and hat",
            "Water purification system",
            "First aid kit with altitude sickness meds",
            "Headlamp and extra batteries",
            "Lightweight backpack"
        ]
    },
    24: { // Three High Passes Trek
        title: "Three High Passes Trek",
        overview: "Epic trek crossing three high mountain passes in the Everest region, combining Gokyo Lakes, Everest Base Camp, and Chola Pass for an ultimate Himalayan experience.",
        keyInfo: {
            duration: "18-20 days",
            difficulty: "Advanced",
            bestSeason: "March-May, September-November",
            startingPoint: "Lukla (via Kathmandu)"
        },
        budget: {
            total: "$1800 - $3000 USD per person",
            breakdown: {
                permits: "$250 (TIMS + National Park)",
                accommodation: "$450 (teahouses)",
                food: "$400 (meals during trek)",
                transportation: "$200 (flights + transfers)",
                guidePorter: "$450 (guide + porter services)"
            }
        },
        route: "Kathmandu - Lukla - Namche Bazaar - Dole - Machhermo - Gokyo - Cho La Pass - Dzongla - Lobuche - Chola Pass - Pheriche - Namche - Lukla - Kathmandu",
        itinerary: [
            "Day 1: Fly Kathmandu to Lukla, trek to Phakding",
            "Day 2: Phakding to Namche Bazaar - Acclimatization",
            "Day 3: Acclimatization day in Namche",
            "Day 4: Namche to Dole (4,110m)",
            "Day 5: Dole to Machhermo (4,470m)",
            "Day 6: Machhermo to Gokyo (4,790m)",
            "Day 7: Explore Gokyo and Gokyo Ri (5,357m)",
            "Day 8: Gokyo to Thangna (4,700m)",
            "Day 9: Thangna to Cho La Pass (5,420m) to Dzongla (4,830m)",
            "Day 10: Dzongla to Lobuche (4,910m)",
            "Day 11: Lobuche to Chola Pass (5,420m) to Pheriche (4,240m)",
            "Day 12: Pheriche to Dingboche (4,410m)",
            "Day 13: Dingboche to Tengboche (3,867m)",
            "Day 14: Tengboche to Namche Bazaar",
            "Day 15: Namche to Lukla",
            "Day 16: Fly Lukla to Kathmandu",
            "Day 17: Rest day in Kathmandu"
        ],
        permits: [
            "TIMS Card ($20)",
            "Sagarmatha National Park Permit ($30)",
            "Khumbu Pasang Lhamu Rural Municipality Permit ($20)"
        ],
        packingChecklist: [
            "High-altitude trekking boots",
            "Extreme cold weather gear",
            "Sleeping bag (-25°C)",
            "Crampons and ice axe",
            "Trekking poles",
            "Sunglasses and glacier glasses",
            "Water bottle and purification",
            "First aid kit with altitude meds",
            "Headlamp and spare batteries",
            "Lightweight backpack"
        ]
    },
    1: { // Mardi Himal Trek
        title: "Mardi Himal Trek",
        coordinates: { lat: 28.7041, lng: 84.2065, zoom: 11, name: 'Mardi Himal Trek' },
        overview: "A scenic short trek offering stunning Himalayan views with relatively short duration. Perfect for travelers with limited time, featuring rhododendron forests, beautiful villages, and Mardi Himal summit at 4,500m.",
        keyInfo: {
            duration: "4-5 days",
            difficulty: "Moderate",
            bestSeason: "March-May, September-November",
            startingPoint: "Pokhara (via Kathmandu)"
        },
        budget: {
            total: "$400 - $700 USD per person",
            breakdown: {
                permits: "$0",
                accommodation: "$100 (basic lodges)",
                food: "$100 (meals during trek)",
                transportation: "$100 (buses + transfers)",
                guidePorter: "$100 (guide services)"
            }
        },
        route: "Pokhara - Forest Camp - Australian Base Camp - Mardi Himal Summit - Pokhara",
        gpxFile: "routes/1. Mardi Himal Trek Coordinates.gpx",
        itinerary: [
            "Day 1: Drive Pokhara to Forest Camp (1,800m), trek to Forest Camp",
            "Day 2: Forest Camp to Australian Base Camp (2,500m)",
            "Day 3: Australian Base Camp to Mardi Himal Summit (4,500m)",
            "Day 4: Mardi Himal to Forest Camp via scenic route",
            "Day 5: Forest Camp to Pokhara"
        ],
        permits: [
            "No special permits required"
        ],
        packingChecklist: [
            "Sturdy trekking boots",
            "Warm sleeping bag (rated to -10°C)",
            "Waterproof jacket and rain pants",
            "Thermal layers and sweater",
            "Trekking poles",
            "Hat and sunglasses",
            "Sunscreen and lip balm",
            "Water bottle",
            "First aid kit",
            "Camera"
        ]
    },
    2: { // Everest High Passes Trek
        title: "Everest High Passes Trek",
        coordinates: { lat: 27.9881, lng: 86.925, zoom: 10, name: 'Everest High Passes Trek' },
        overview: "An advanced and challenging variant of the Everest Base Camp route, crossing multiple high passes including Cho La and Chola Pass with exceptional mountain vistas and fewer crowds.",
        gpxFile: "routes/3. Everest High Passes Trek Coordinatesgpx.gpx",
        keyInfo: {
            duration: "18-20 days",
            difficulty: "Advanced",
            bestSeason: "March-May, September-November",
            startingPoint: "Lukla (via Kathmandu)"
        },
        budget: {
            total: "$1800 - $3000 USD per person",
            breakdown: {
                permits: "$250 (TIMS + National Park)",
                accommodation: "$450 (teahouses + camping)",
                food: "$400 (meals during trek)",
                transportation: "$200 (flights + transfers)",
                guidePorter: "$500 (guide + porter services)"
            }
        },
        route: "Kathmandu - Lukla - Namche - Dole - Gokyo - Cho La Pass - EBC - Chola Pass - Lukla - Kathmandu",
        itinerary: [
            "Day 1: Fly Kathmandu to Lukla, trek to Phakding",
            "Day 2: Phakding to Namche Bazaar - Acclimatization",
            "Day 3: Acclimatization day in Namche",
            "Day 4: Namche to Dole (4,110m)",
            "Day 5: Dole to Machhermo (4,470m)",
            "Day 6: Machhermo to Gokyo (4,790m)",
            "Day 7: Gokyo to Cho La Pass (5,420m) to Dzongla",
            "Day 8: Dzongla to Lobuche",
            "Day 9: Lobuche to Gorak Shep, visit EBC",
            "Day 10: Gorak Shep to Kala Patthar sunrise, return to Pheriche",
            "Day 11: Pheriche to Chola Pass (5,420m) to Pheriche",
            "Day 12: Pheriche to Tengboche",
            "Day 13: Tengboche to Namche",
            "Day 14: Namche to Thame for acclimatization",
            "Day 15: Thame to Nangkartshang La Pass (5,370m) to Lukla",
            "Day 16: Fly Lukla to Kathmandu"
        ],
        permits: [
            "TIMS Card ($20)",
            "Sagarmatha National Park Permit ($30)",
            "Khumbu Pasang Lhamu Rural Municipality Permit ($20)"
        ],
        packingChecklist: [
            "High-altitude trekking boots",
            "Extreme cold weather gear (-25°C)",
            "Sleeping bag (-25°C)",
            "Crampons and ice axe",
            "Trekking poles",
            "Sunglasses and glacier glasses",
            "Height adjustment medication",
            "Water purification system",
            "First aid kit with altitude sickness treatment",
            "Headlamp and extra batteries"
        ]
    },
    5: { // Upper Dolpo Trek
        title: "Upper Dolpo Trek",
        coordinates: { lat: 29.05, lng: 83.0, zoom: 9, name: 'Upper Dolpo Trek' },
        overview: "Remote Tibetan-influenced region featuring pristine wilderness, sacred Crystal Mountain, ancient monasteries, and traditional Buddhist culture in one of Nepal's most isolated and untouched areas.",
        keyInfo: {
            duration: "20-24 days",
            difficulty: "Advanced",
            bestSeason: "March-May, September-October",
            startingPoint: "Kathmandu (via Nepalgunj)"
        },
        budget: {
            total: "$2500 - $4000 USD per person",
            breakdown: {
                permits: "$600 (Dolpo Special Permit + TIMS)",
                accommodation: "$600 (basic lodges/camping)",
                food: "$600 (meals during trek)",
                transportation: "$300 (flights + jeeps)",
                guidePorter: "$600 (guide + porter services)"
            }
        },
        route: "Kathmandu - Nepalgunj - Juphal - Dunai - Ringmo - Shey Phoksundo Lake - Jomsom - Kathmandu",
        itinerary: [
            "Day 1: Fly Kathmandu to Nepalgunj",
            "Day 2: Fly Nepalgunj to Juphal, trek to Dunai",
            "Day 3: Dunai to Ankhe",
            "Day 4: Ankhe to Renje",
            "Day 5: Renje to Ringmo (3,630m) on Phoksundo Lake",
            "Day 6: Rest day - Explore Phoksundo Lake",
            "Day 7: Ringmo to Tinje",
            "Day 8: Tinje to Nisa",
            "Day 9: Nisa to Saldang (3,620m)",
            "Day 10: Rest day in Saldang - Visit Crystal Mountain (Kang La)",
            "Day 11: Saldang to Yangze Gompa",
            "Day 12: Yangze Gompa to Yak Kharka",
            "Day 13: Yak Kharka to Dho Tarap",
            "Day 14: Rest day - Explore Tarap Valley",
            "Day 15: Dho Tarap to Nisa downhill",
            "Day 16: Nisa to Rangmo",
            "Day 17: Rangmo to Ringmo",
            "Day 18: Ringmo to Ankhe",
            "Day 19: Ankhe to Dunai",
            "Day 20: Dunai to Juphal, Fly to Nepalgunj",
            "Day 21: Fly Nepalgunj to Kathmandu"
        ],
        permits: [
            "Dolpo Special Permit ($500-600)",
            "Shey Phoksundo National Park Permit ($20)",
            "TIMS Card ($20)"
        ],
        packingChecklist: [
            "Durable trekking boots",
            "Warm sleeping bag (-20°C)",
            "Dust mask for high-altitude areas",
            "Waterproof and windproof layers",
            "Thermal underwear",
            "Trekking poles",
            "Sunglasses and goggles",
            "Water purification system",
            "First aid kit with altitude sickness meds",
            "Headlamp and extra batteries",
            "Lightweight tents (camping required)"
        ]
    },
    6: { // Makalu Base Camp Trek (assign to ID 6)
        title: "Makalu Base Camp Trek",
        coordinates: { lat: 27.845, lng: 87.2436, zoom: 10, name: 'Makalu Base Camp Trek' },
        overview: "Challenging trek to the base of Makalu, the fifth highest mountain in the world, through remote valleys, diverse ecosystems, pristine mountain scenery and traditional Sherpa villages.",
        keyInfo: {
            duration: "18-20 days",
            difficulty: "Advanced",
            bestSeason: "March-May, September-November",
            startingPoint: "Kathmandu (via Tumlingtar)"
        },
        budget: {
            total: "$1800 - $3000 USD per person",
            breakdown: {
                permits: "$250 (Makalu Barun National Park + TIMS)",
                accommodation: "$450 (teahouses/camping)",
                food: "$400 (meals during trek)",
                transportation: "$200 (flights + jeeps)",
                guidePorter: "$450 (guide + porter services)"
            }
        },
        route: "Kathmandu - Tumlingtar - Num - Seduwa - Tashigaon - Khongma - Dobato - Yangri Kharka - Langmale Kharka - Makalu Base Camp - Return",
        itinerary: [
            "Day 1: Fly Kathmandu to Tumlingtar, trek to Num",
            "Day 2: Num to Seduwa (1,500m)",
            "Day 3: Seduwa to Tashigaon (2,070m)",
            "Day 4: Tashigaon to Khongma (3,560m)",
            "Day 5: Khongma to Dobato (3,650m)",
            "Day 6: Dobato to Yangri Kharka (3,550m)",
            "Day 7: Yangri Kharka to Langmale Kharka (4,410m)",
            "Day 8: Langmale Kharka to Makalu Base Camp (4,870m)",
            "Day 9: Explore Makalu Base Camp and surrounding views",
            "Day 10: Makalu Base Camp to Langmale Kharka",
            "Day 11: Langmale Kharka to Yangri Kharka",
            "Day 12: Yangri Kharka to Khongma",
            "Day 13: Khongma to Tashigaon",
            "Day 14: Tashigaon to Seduwa",
            "Day 15: Seduwa to Tumlingtar, Fly to Kathmandu"
        ],
        permits: [
            "Makalu Barun National Park Permit ($100)",
            "TIMS Card ($20)",
            "Buffer Zone Permit ($10)"
        ],
        packingChecklist: [
            "High-altitude trekking boots",
            "Warm sleeping bag (-20°C)",
            "Waterproof jacket and pants",
            "Thermal base layers and fleece",
            "Trekking poles",
            "Sunglasses and hat",
            "Water purification system",
            "First aid kit with altitude sickness medication",
            "Headlamp and spare batteries",
            "Lightweight backpack (50L)",
            "Camera and extra batteries"
        ]
    },
    7: { // Kanchenjunga Base Camp Trek (assign to ID 7)
        title: "Kanchenjunga Base Camp Trek",
        coordinates: { lat: 27.8178, lng: 87.5903, zoom: 10, name: 'Kanchenjunga Base Camp Trek' },
        overview: "Remote trek to the base of Kanchenjunga, the third highest mountain in the world, through pristine forests, alpine meadows, and traditional Limbu villages with minimal crowds.",
        keyInfo: {
            duration: "24-28 days",
            difficulty: "Advanced",
            bestSeason: "March-May, September-November",
            startingPoint: "Kathmandu (via Taplejung)"
        },
        budget: {
            total: "$2500 - $4000 USD per person",
            breakdown: {
                permits: "$300 (Kanchenjunga Conservation + TIMS)",
                accommodation: "$600 (teahouses/camping)",
                food: "$500 (meals during trek)",
                transportation: "$200 (flights + jeeps)",
                guidePorter: "$500 (guide + porter services)"
            }
        },
        route: "Kathmandu - Taplejung - Suketar - Mitlung - Chirwa - Sekathum - Amjilosa - Gyabla - Ghunsa - Kambachen - Lhonak - Pangpema - Kanchenjunga Base Camp - Return",
        itinerary: [
            "Day 1: Fly Kathmandu to Taplejung (45 min), trek to Mitlung",
            "Day 2: Mitlung to Chirwa (1,270m)",
            "Day 3: Chirwa to Sekathum (1,640m)",
            "Day 4: Sekathum to Amjilosa (2,308m)",
            "Day 5: Amjilosa to Gyabla (2,730m)",
            "Day 6: Gyabla to Ghunsa (3,595m)",
            "Day 7: Acclimatization day in Ghunsa",
            "Day 8: Ghunsa to Kambachen (4,050m)",
            "Day 9: Kambachen to Lhonak (4,780m)",
            "Day 10: Lhonak to Pangpema (5,143m)",
            "Day 11: Explore Pangpema and Kanchenjunga views",
            "Day 12: Pangpema to Kanchenjunga North Base Camp (5,140m)",
            "Day 13: Explore base camp area and return to Pangpema",
            "Day 14: Pangpema to Ghunsa",
            "Day 15: Ghunsa to Amjilosa",
            "Day 16: Amjilosa to Chirwa",
            "Day 17: Chirwa to Mitlung",
            "Day 18: Mitlung to Taplejung, Fly to Kathmandu"
        ],
        permits: [
            "Kanchenjunga Conservation Area Permit ($200)",
            "TIMS Card ($20)",
            "Buffer Zone Permit ($10)"
        ],
        packingChecklist: [
            "High-altitude trekking boots",
            "Extreme cold weather gear",
            "Sleeping bag (-25°C)",
            "Crampons and ice axe",
            "Trekking poles",
            "Sunglasses and glacier glasses",
            "Water bottle and purification system",
            "First aid kit with altitude sickness meds",
            "Headlamp and spare batteries",
            "Lightweight backpack (60L)",
            "Insect repellent for lower elevations"
        ]
    },
    8: { // Everest Gokyo Lakes Trek (assign to ID 8)
        title: "Everest Gokyo Lakes Trek",
        coordinates: { lat: 27.9881, lng: 86.925, zoom: 10, name: 'Everest Gokyo Lakes Trek' },
        overview: "Series of stunning turquoise alpine lakes in the Everest region, offering pristine mountain scenery and an alternative to the crowded main EBC route with spectacular Gokyo Ri views.",
        keyInfo: {
            duration: "12-14 days",
            difficulty: "Advanced",
            bestSeason: "March-May, September-November",
            startingPoint: "Lukla (via Kathmandu)"
        },
        budget: {
            total: "$1300 - $2200 USD per person",
            breakdown: {
                permits: "$250 (TIMS + National Park)",
                accommodation: "$350 (teahouses)",
                food: "$300 (meals during trek)",
                transportation: "$200 (flights + transfers)",
                guidePorter: "$350 (guide + porter services)"
            }
        },
        route: "Kathmandu - Lukla - Namche Bazaar - Dole - Machhermo - Gokyo - Gokyo Ri - Return",
        itinerary: [
            "Day 1: Fly Kathmandu to Lukla, trek to Phakding (2,651m)",
            "Day 2: Phakding to Namche Bazaar (3,438m) - Acclimatization",
            "Day 3: Acclimatization day in Namche",
            "Day 4: Namche to Dole (4,110m)",
            "Day 5: Dole to Machhermo (4,470m)",
            "Day 6: Machhermo to Gokyo (4,790m)",
            "Day 7: Gokyo to Gokyo Ri (5,357m) for sunrise, explore lakes",
            "Day 8: Gokyo to Thangna (4,700m)",
            "Day 9: Thangna to Cho La Pass (5,420m) to Dzongla (4,831m)",
            "Day 10: Dzongla to Lobuche (4,910m)",
            "Day 11: Lobuche to Pheriche",
            "Day 12: Pheriche to Namche",
            "Day 13: Namche to Lukla",
            "Day 14: Fly Lukla to Kathmandu"
        ],
        permits: [
            "TIMS Card ($20)",
            "Sagarmatha National Park Permit ($30)",
            "Khumbu Pasang Lhamu Rural Municipality Permit ($20)"
        ],
        packingChecklist: [
            "High-altitude trekking boots",
            "Extreme cold weather gear",
            "Sleeping bag (-25°C)",
            "Crampons for high passes",
            "Ice axe",
            "Trekking poles",
            "Sunglasses and glacier glasses",
            "Water bottle and purification tablets",
            "First aid kit with altitude medications",
            "Headlamp and spare batteries",
            "Lightweight backpack"
        ]
    },
    9: { // Pikey Peak Trek
        title: "Pikey Peak Trek",
        coordinates: { lat: 27.705, lng: 85.95, zoom: 11, name: 'Pikey Peak Trek' },
        overview: "A scenic and lesser-known trek offering spectacular sunrise views of the Everest, Makalu, and Kanchenjunga mountains from Pikey Peak (3,494m), with cultural encounters in Rai villages.",
        keyInfo: {
            duration: "6-7 days",
            difficulty: "Moderate",
            bestSeason: "March-May, September-November",
            startingPoint: "Kathmandu (via Kavre)"
        },
        budget: {
            total: "$600 - $1000 USD per person",
            breakdown: {
                permits: "$0",
                accommodation: "$150 (basic lodges)",
                food: "$150 (meals during trek)",
                transportation: "$150 (buses + jeeps)",
                guidePorter: "$150 (guide services)"
            }
        },
        route: "Kathmandu - Kavre - Dhulikhel - Namobuddha - Pikey Peak - Kathmandu",
        itinerary: [
            "Day 1: Drive Kathmandu to Dhulikhel (2 hours), trek to Namobuddha",
            "Day 2: Namobuddha to Bhaiteyjhada",
            "Day 3: Bhaiteyjhada to Pikey Peak (3,494m)",
            "Day 4: Sunrise at Pikey Peak, trek down to Phandi Bhanjyang",
            "Day 5: Phandi Bhanjyang to Jiri",
            "Day 6: Jiri to Kavre, drive to Kathmandu"
        ],
        permits: [
            "No special permits required"
        ],
        packingChecklist: [
            "Comfortable trekking shoes",
            "Warm layers and sweater",
            "Rain jacket",
            "Sleeping bag (rated to 5°C)",
            "Sunglasses and sunscreen",
            "Hat and gloves",
            "Water bottle",
            "Basic first aid kit",
            "Toiletries and hand sanitizer",
            "Camera"
        ]
    },
    13: { // Api Himal Trek
        title: "Api Himal Trek",
        coordinates: { lat: 29.8333, lng: 81.1667, zoom: 10, name: 'Api Himal Trek' },
        overview: "Scenic trek to Api Himal (3,949m) in far western Nepal's remote region, offering stunning mountain views, authentic hill culture, pristine wilderness, and an off-the-beaten-path experience away from crowded tourist routes.",
        keyInfo: {
            duration: "10-12 days",
            difficulty: "Moderate",
            bestSeason: "March-May, September-November",
            startingPoint: "Kathmandu (via Surkhet or Dhangadi)"
        },
        budget: {
            total: "$900 - $1400 USD per person",
            breakdown: {
                permits: "$0",
                accommodation: "$250 (basic teahouses/lodges)",
                food: "$250 (meals during trek)",
                transportation: "$200 (buses + jeeps)",
                guidePorter: "$200 (guide services)"
            }
        },
        route: "Kathmandu - Surkhet - Dhalajhari - Guthichaur - Jumla - Api Himal Summit - Return",
        itinerary: [
            "Day 1: Fly Kathmandu to Surkhet (1.5 hours)",
            "Day 2: Drive Surkhet to Dhalajhari (2,450m)",
            "Day 3: Dhalajhari to Khali (2,600m)",
            "Day 4: Khali to Guthichaur (2,800m)",
            "Day 5: Guthichaur to Saipal Base Camp (3,400m)",
            "Day 6: Acclimatization and exploration around base camp",
            "Day 7: Trek to Api Himal Summit (3,949m) for sunrise views",
            "Day 8: Api Himal to Khali",
            "Day 9: Khali to Dhalajhari",
            "Day 10: Drive Dhalajhari to Surkhet",
            "Day 11: Fly Surkhet back to Kathmandu"
        ],
        permits: [
            "No special permits required"
        ],
        packingChecklist: [
            "Sturdy trekking boots",
            "Warm sleeping bag (rated to -10°C)",
            "Waterproof jacket and pants",
            "Thermal layers and fleece",
            "Trekking poles",
            "Sunglasses and hat",
            "Sunscreen and lip balm",
            "Water bottle and purification tablets",
            "First aid kit",
            "Headlamp and extra batteries",
            "Camera for mountain vistas",
            "Toiletries and quick-dry towel"
        ]
    },
    15: { // Bardia National Park
        title: "Bardia National Park",
        coordinates: { lat: 28.9417, lng: 82.3833, zoom: 10, name: 'Bardia National Park' },
        overview: "Remote wilderness area offering wildlife safaris with fewer crowds than Chitwan, known for endangered tigers, Asian elephants, rhinoceros, and diverse bird species in pristine natural habitat.",
        keyInfo: {
            duration: "3-5 days",
            difficulty: "Easy",
            bestSeason: "November-March (best November-January)",
            startingPoint: "Kathmandu (via Nepalgunj or Birendranagar)"
        },
        budget: {
            total: "$800 - $1500 USD per person",
            breakdown: {
                permits: "$25 (National Park Fee)",
                accommodation: "$150 (safari lodge)",
                food: "$100 (meals and tea)",
                transportation: "$200 (flights + jeeps)",
                activities: "$200 (safari activities and guides)"
            }
        },
        route: "Kathmandu - Nepalgunj - Bardia National Park - Kathmandu",
        itinerary: [
            "Day 1: Fly Kathmandu to Nepalgunj, drive to Bardia lodge",
            "Day 2: Morning jungle walk and evening vehicle safari",
            "Day 3: Canoe safari and bird watching",
            "Day 4: Full day safari and guided walks",
            "Day 5: Drive to Nepalgunj, fly back to Kathmandu"
        ],
        permits: [
            "Bardia National Park Entry Fee ($25-50)",
            "Foreigner's Permit (included in park fee)"
        ],
        packingChecklist: [
            "Binoculars for wildlife viewing",
            "Khaki or neutral colored clothing",
            "Comfortable walking shoes",
            "Rain jacket",
            "Sunglasses and hat",
            "Sunscreen and insect repellent",
            "Camera with telephoto lens",
            "Water bottle",
            "First aid kit",
            "Lightweight layers"
        ]
    },
    16: { // Dhulikhel
        title: "Dhulikhel",
        coordinates: { lat: 27.68, lng: 85.9316, zoom: 12, name: 'Dhulikhel' },
        overview: "Ancient Newari city with charming bazaar, historic temples, and cultural heritage. Located on old trade routes with panoramic mountain views. Perfect for combining culture, relaxation, and nearby trekking.",
        keyInfo: {
            duration: "1-2 days",
            difficulty: "Easy",
            bestSeason: "September-November, March-May",
            startingPoint: "Kathmandu (via Jiri Highway)"
        },
        budget: {
            total: "$250 - $400 USD per person",
            breakdown: {
                permits: "$0",
                accommodation: "$60 (mid-range hotel)",
                food: "$60 (local meals)",
                transportation: "$80 (bus + transfers)",
                activities: "$30 (local guides and visits)"
            }
        },
        route: "Kathmandu - Dhulikhel - Namobuddha (optional) - Kathmandu",
        itinerary: [
            "Day 1: Drive to Dhulikhel, explore bazaar and temples",
            "Day 2: Visit Namobuddha or local farms, return to Kathmandu"
        ],
        permits: [
            "No special permits required"
        ],
        packingChecklist: [
            "Comfortable walking shoes",
            "Light clothing",
            "Jacket and sweater",
            "Rain jacket",
            "Sunglasses and sunscreen",
            "Camera",
            "Hat",
            "Water bottle",
            "Basic toiletries",
            "Small daypack"
        ]
    },
    17: { // Chandragiri
        title: "Chandragiri",
        coordinates: { lat: 27.6256, lng: 85.2709, zoom: 12, name: 'Chandragiri' },
        overview: "Hill station easily accessible by cable car, featuring stunning 360-degree views of Kathmandu Valley and the Himalayan range. Home to Chandragiri Temple, an important Hindu pilgrimage site.",
        keyInfo: {
            duration: "Half-day to 1 day",
            difficulty: "Easy",
            bestSeason: "September-November, February-April",
            startingPoint: "Kathmandu (Thankot/Chandragiri base)"
        },
        budget: {
            total: "$150 - $300 USD per person",
            breakdown: {
                permits: "$0",
                cable_car: "$15-20 (roundtrip)",
                accommodation: "$0 (day trip)",
                food: "$50 (meals and tea)",
                transportation: "$60 (taxi/bus to base)",
                activities: "$25 (temple donation)"
            }
        },
        route: "Kathmandu - Chandragiri Base - Chandragiri Temple & Summit - Kathmandu",
        itinerary: [
            "Day 1: Take taxi/bus to Chandragiri cable car base, ride cable car to top",
            "Day 2: Visit Chandragiri Temple, enjoy views, short walks, return to Kathmandu"
        ],
        permits: [
            "No permits required"
        ],
        packingChecklist: [
            "Comfortable shoes",
            "Light jacket",
            "Sunglasses and sunscreen",
            "Camera",
            "Hat",
            "Water bottle",
            "Light snacks",
            "Phone with map",
            "Small backpack",
            "Cash for cable car and offerings"
        ]
    },
    18: { // Namo Buddha
        title: "Namo Buddha",
        coordinates: { lat: 27.6467, lng: 85.71, zoom: 11, name: 'Namo Buddha' },
        overview: "Sacred Buddhist pilgrimage site with ancient monasteries, spiritual ambiance, beautiful landscapes, and the famous legend of Prince Mahasattva's sacrifice. Perfect for spiritual seekers and cultural explorers.",
        keyInfo: {
            duration: "2-3 days",
            difficulty: "Easy",
            bestSeason: "September-November, March-May",
            startingPoint: "Kathmandu (via Dhulikhel)"
        },
        budget: {
            total: "$350 - $550 USD per person",
            breakdown: {
                permits: "$0",
                accommodation: "$70 (monasteries/guest houses)",
                food: "$70 (vegetarian meals)",
                transportation: "$100 (buses + walks)",
                activities: "$50 (monastery visits and donations)"
            }
        },
        route: "Kathmandu - Dhulikhel - Namobuddha - Namobuddha Monastery - Kathmandu",
        itinerary: [
            "Day 1: Drive Kathmandu to Dhulikhel, trek/drive to Namobuddha",
            "Day 2: Meditate, visit monasteries, explore sacred site",
            "Day 3: Return to Kathmandu"
        ],
        permits: [
            "No special permits required"
        ],
        packingChecklist: [
            "Modest clothing (shoulders and knees covered)",
            "Comfortable walking shoes",
            "Meditation cushion (optional)",
            "Light jacket and sweater",
            "Rain jacket",
            "Sunglasses and hat",
            "Water bottle",
            "Toiletries",
            "Sunscreen",
            "Camera"
        ]
    },
    19: { // Kakani
        title: "Kakani",
        coordinates: { lat: 27.7089, lng: 85.2583, zoom: 11, name: 'Kakani' },
        overview: "Scenic high-altitude viewpoint near Kathmandu offering breathtaking sunrise and sunset views of the Annapurna and Manaslu ranges. Perfect for photography, relaxation, and enjoying mountain vistas.",
        keyInfo: {
            duration: "1-2 days",
            difficulty: "Easy",
            bestSeason: "September-November, February-April",
            startingPoint: "Kathmandu (via Thankot)"
        },
        budget: {
            total: "$200 - $350 USD per person",
            breakdown: {
                permits: "$0",
                accommodation: "$60 (basic lodge)",
                food: "$50 (meals and tea)",
                transportation: "$70 (taxi/bus)",
                activities: "$20 (local guides if needed)"
            }
        },
        route: "Kathmandu - Thankot - Kakani - Kathmandu",
        itinerary: [
            "Day 1: Drive to Kakani in afternoon, enjoy sunset views",
            "Day 2: Wake up for sunrise viewing, explore area, return to Kathmandu"
        ],
        permits: [
            "No special permits required"
        ],
        packingChecklist: [
            "Warm jacket and sweater (early mornings)",
            "Comfortable shoes",
            "Camera with tripod (for sunrise/sunset)",
            "Sunglasses and hat",
            "Binoculars",
            "Water bottle",
            "Light snacks",
            "Toiletries",
            "Light layers",
            "Flashlight or headlamp"
        ]
    }
};



// Function to get trek details by ID
function getTrekDetails(id) {
    return trekDetails[id] || null;
}