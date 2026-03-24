// Detailed trek information for Nepal Mood
const trekDetails = {
    3: { // Everest Base Camp Trek
        title: "Everest Base Camp Trek",
        overview: "The iconic trek to the base of the world's highest mountain, offering breathtaking mountain scenery and cultural encounters with Sherpa communities.",
        keyInfo: {
            duration: "14 days",
            difficulty: "Advanced",
            bestSeason: "March-May, September-November",
            startingPoint: "Lukla (via Kathmandu)"
        },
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
        overview: "One of the world's most diverse treks, passing through varied landscapes from subtropical forests to high alpine terrain and Tibetan culture.",
        keyInfo: {
            duration: "15-20 days",
            difficulty: "Advanced",
            bestSeason: "March-May, September-November",
            startingPoint: "Kathmandu (via Beni or Pokhara)"
        },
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
        overview: "Less crowded trekking region close to Kathmandu with stunning mountain vistas, glaciers, and traditional Tamang culture.",
        keyInfo: {
            duration: "8-10 days",
            difficulty: "Moderate",
            bestSeason: "March-May, September-November",
            startingPoint: "Kathmandu (via Syabrubesi)"
        },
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
        overview: "Remote and pristine alpine lake in western Nepal, surrounded by mountains and forests, perfect for wilderness exploration.",
        keyInfo: {
            duration: "10-12 days",
            difficulty: "Moderate",
            bestSeason: "March-May, September-November",
            startingPoint: "Kathmandu (via Nepalgunj)"
        },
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
        overview: "Remote desert-like region with ancient Tibetan culture, cave monasteries, and dramatic cliff-side villages.",
        keyInfo: {
            duration: "14-16 days",
            difficulty: "Advanced",
            bestSeason: "March-May, September-November",
            startingPoint: "Kathmandu (via Pokhara)"
        },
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
    }
};

// Function to get trek details by ID
function getTrekDetails(id) {
    return trekDetails[id] || null;
}