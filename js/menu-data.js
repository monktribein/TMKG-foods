// TMKG Foods UK Private Limited - Menu & Configuration Data
// 48 Alfred Knight Way, Park Central, Birmingham, B15 2BH

const TMKG_CONFIG = {
  company: {
    legalName: "TMKG Foods UK Private Limited",
    brandName: "TMKG Tiffin Express",
    tagline: "Authentic Homestyle Indian Tiffins • 3D Custom Box Experience",
    address: "48 Alfred Knight Way, Park Central, Birmingham, B15 2BH",
    city: "Birmingham",
    postcode: "B15 2BH",
    phone: "+44 7557 657304",
    landline: "+44 121 643 8920",
    whatsapp: "+447557657304",
    email: "hello@tmkgfoods.co.uk",
    hygieneRating: "5/5 Hygiene Certified (Birmingham City Council)",
    hours: {
      lunch: "11:30 AM – 2:30 PM",
      dinner: "6:00 PM – 9:00 PM",
      orderCutoffLunch: "10:30 AM for Same-day Lunch",
      orderCutoffDinner: "4:30 PM for Same-day Dinner"
    }
  },

  // The 3 Tiffin Systems
  tiffinSystems: [
    {
      id: "smart-tiffin",
      title: "Smart Daily Tiffin",
      subtitle: "Student & Office Solo Box",
      price: 6.99,
      weeklyPrice: 31.99, // 5 days (save ~8%)
      monthlyPrice: 119.99, // 20 days (save ~14%)
      badge: "Budget Friendly",
      color: "from-amber-500 to-orange-600",
      tiersCount: 2,
      tierDescription: "2-Tier Stack: Main Curry + Phulkas/Rice + Salad",
      image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=700&q=80",
      includes: [
        "1 Fresh Homestyle Curry (Paneer / Sabzi of the Day)",
        "4 Fresh Whole-wheat Phulkas OR Basmati Rice Bowl",
        "Crisp Garden Salad & Homemade Mango Pickle",
        "Hot packed in insulated eco-casing"
      ],
      popular: false,
      tag: "Ideal for Quick Everyday Meals"
    },
    {
      id: "classic-3tier",
      title: "Executive 3-Tier Dabba",
      subtitle: "The Signature 3-Box Homestyle Feast",
      price: 8.49,
      weeklyPrice: 38.99, // 5 days (£7.80/meal)
      monthlyPrice: 144.99, // 20 days (£7.25/meal)
      badge: "Most Popular",
      color: "from-emerald-500 to-teal-700",
      tiersCount: 3,
      tierDescription: "3-Tier Stack: Tier 1 Rotis/Salad + Tier 2 Paneer Sabzi + Tier 3 Dal & Rice",
      image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=700&q=80",
      includes: [
        "Tier 1: 4 Hand-tossed Soft Phulkas + Fresh Cucumber Salad & Pickle",
        "Tier 2: 1 Premium Paneer Curry + 1 Dry Seasonal Sabzi",
        "Tier 3: Authentic Dal Tadka / Gujarati Kadhi + Steamed Basmati Rice",
        "Traditional stainless-steel carrier / insulated thermal delivery"
      ],
      popular: true,
      tag: "Traditional Gujarati & North Indian Comfort"
    },
    {
      id: "royal-maharaja",
      title: "Royal Maharaja 3-Tier Feast",
      subtitle: "Grand Complete Thali Experience",
      price: 10.99,
      weeklyPrice: 49.99, // 5 days
      monthlyPrice: 189.99, // 20 days
      badge: "Chef's Special",
      color: "from-purple-600 to-pink-600",
      tiersCount: 3,
      tierDescription: "3-Tier Luxury Box + Starter + Artisanal Dessert",
      image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=700&q=80",
      includes: [
        "Tier 1: 5 Ghee Phulkas OR 2 Methi Theplas + Raita & Fresh Chutneys",
        "Tier 2: Royal Paneer Lababdar / Shahi Paneer + Aloo Gobi Roast",
        "Tier 3: Slow-cooked Dal Makhani + Fragrant Jeera Saffron Pulao",
        "Bonus: 1 Hot Appetiser (Crispy Samosa / Kachori)",
        "Bonus: Warm Traditional Sweet (2 Gulab Jamuns or Moong Dal Halwa)"
      ],
      popular: false,
      tag: "Weekend Indulgence & Hearty Appetite"
    }
  ],

  // 3D Visualizer Tier Details for the interactive 3D model
  tiffinTiersDetail: [
    {
      tierNumber: 1,
      name: "Top Tier: Phulkas & Refreshments",
      badge: "Tier 01 • Breads & Sides",
      color: "#f59e0b",
      icon: "flame",
      contents: "4x Ghee-brushed Wholewheat Phulkas, Kachumber Salad (Cucumber, Tomato, Onion with Lemon Zest), Sweet Mango Chutney & Roasted Papad",
      temperature: "Warm & Tender",
      nutrition: "280 kcal • Fiber Rich"
    },
    {
      tierNumber: 2,
      name: "Middle Tier: Gourmet Curries",
      badge: "Tier 02 • Main Subzis",
      color: "#ef4444",
      icon: "utensils",
      contents: "Rich Paneer Butter Masala simmered with roasted cashews & fresh cream, paired with Crispy Spiced Aloo Bhindi (Okra & Potato)",
      temperature: "Steaming Hot",
      nutrition: "390 kcal • 18g Protein"
    },
    {
      tierNumber: 3,
      name: "Bottom Tier: Dal & Basmati Rice",
      badge: "Tier 03 • Lentils & Grains",
      color: "#10b981",
      icon: "soup",
      contents: "Tempered Yellow Dal Tadka with cumin, garlic & fresh coriander leaves + Long-grain Aged Basmati Jeera Rice",
      temperature: "Piping Hot",
      nutrition: "340 kcal • Wholesome Carbs"
    }
  ],

  // Weekly Menu Schedule
  weeklyMenu: {
    monday: {
      day: "Monday",
      theme: "Classic Soul Comfort",
      lunch: {
        curry1: "Shahi Paneer in Cashew Gravy",
        curry2: "Aloo Gobi Matar Masala",
        dal: "Gujarati Sweet & Sour Toor Dal",
        rice: "Steamed Aged Basmati Rice",
        bread: "4 Soft Wholewheat Phulkas",
        extra: "Cucumber Mint Raita & Pickle"
      },
      dinner: {
        curry1: "Paneer Bhurji Gravy",
        curry2: "Sev Tameta Nu Shaak (Gujarati Special)",
        dal: "Panchmel Dal Tadka",
        rice: "Jeera Pulao",
        bread: "4 Hot Phulkas or 2 Theplas",
        extra: "Roasted Papad & Lemon Chutney"
      }
    },
    tuesday: {
      day: "Tuesday",
      theme: "Punjabi Royal Spices",
      lunch: {
        curry1: "Paneer Tikka Masala",
        curry2: "Spiced Bhindi Masala Roast",
        dal: "Dhabha Style Yellow Dal Tadka",
        rice: "Jeera Basmati Rice",
        bread: "4 Butter-glazed Phulkas",
        extra: "Lachha Onion Salad & Pickle"
      },
      dinner: {
        curry1: "Methi Malai Paneer",
        curry2: "Baingan Bharta (Smoked Eggplant)",
        dal: "Moong Dal Fry with Jeera Tadka",
        rice: "Steamed Basmati Rice",
        bread: "4 Phulkas or 2 Missi Roti",
        extra: "Mixed Veg Raita"
      }
    },
    wednesday: {
      day: "Wednesday",
      theme: "Rich Heritage Flavors",
      lunch: {
        curry1: "Mutter Paneer Special",
        curry2: "Aloo Gavarfali / French Beans",
        dal: "Slow Simmered Dal Makhani",
        rice: "Kashmiri Pulao",
        bread: "4 Wholewheat Phulkas",
        extra: "Crispy Samosa & Mint Chutney"
      },
      dinner: {
        curry1: "Kaju Curry (Kathiyawadi Rich)",
        curry2: "Lauki Chana Dal Dry",
        dal: "Gujarati Kadhi (Spiced Yogurt Soup)",
        rice: "Moong Dal Khichdi / Basmati",
        bread: "4 Warm Phulkas",
        extra: "Garlic Chutney & Papad"
      }
    },
    thursday: {
      day: "Thursday",
      theme: "Green Garden Delicacies",
      lunch: {
        curry1: "Palak Paneer (Fresh Spinach Puree)",
        curry2: "Aloo Jeera / Tindora Sambharo",
        dal: "Lemon Coriander Yellow Dal",
        rice: "Peas Pulao",
        bread: "4 Soft Phulkas",
        extra: "Boondi Raita & Sweet Pickle"
      },
      dinner: {
        curry1: "Paneer Makhani",
        curry2: "Chole Masala (Amritsari Style)",
        dal: "Tadka Masoor Dal",
        rice: "Steamed Rice",
        bread: "4 Phulkas / 2 Bathura Style",
        extra: "Onion Ring Salad & Green Chilli"
      }
    },
    friday: {
      day: "Friday",
      theme: "Grand Weekend Warm-Up",
      lunch: {
        curry1: "Kadhai Paneer with Bell Peppers",
        curry2: "Aloo Shimla Mirch",
        dal: "Restaurant Style Dal Fry",
        rice: "Fragrant Saffron Rice",
        bread: "4 Ghee Phulkas",
        extra: "2x Hot Gulab Jamun"
      },
      dinner: {
        curry1: "Paneer Lababdar",
        curry2: "Veg Kolhapuri (Mildly Spiced)",
        dal: "Chana Dal Tadka",
        rice: "Basmati Jeera Rice",
        bread: "4 Phulkas or 2 Garlic Naans",
        extra: "Mango Shrikhand / Sweet"
      }
    }
  },

  // A La Carte, Street Food & Extras
  extras: [
    {
      id: "extra-samosa-chaat",
      name: "Samosa Chaat Birmingham Special",
      category: "Starters",
      price: 3.49,
      image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=400&q=80",
      desc: "2 Crisp samosas crushed and smothered with chickpea curry, sweetened yogurt & tamarind glaze."
    },
    {
      id: "extra-dabeli",
      name: "Kutchhi Dabeli (Pack of 2)",
      category: "Street Food",
      price: 3.49,
      image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=400&q=80",
      desc: "Spiced potato mix, pomegranate pearls, roasted peanuts & chutneys tucked in warm pav."
    },
    {
      id: "extra-thepla",
      name: "Methi Thepla (Pack of 4)",
      category: "Breads",
      price: 2.49,
      image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=400&q=80",
      desc: "Traditional Gujarati flatbreads infused with fresh fenugreek leaves, ajwain and mild spices."
    },
    {
      id: "extra-rotis",
      name: "Fresh Phulka Rotis (Pack of 4)",
      category: "Breads",
      price: 1.99,
      image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=400&q=80",
      desc: "Puffed soft wholewheat phulkas brushed with pure British cow ghee."
    },
    {
      id: "extra-mango-lassi",
      name: "Alphonso Mango Lassi (330ml)",
      category: "Beverages",
      price: 2.49,
      image: "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=400&q=80",
      desc: "Chilled thick churned yogurt blended with authentic sweet Ratnagiri Alphonso mango pulp."
    },
    {
      id: "extra-chaas",
      name: "Masala Chaas (Spiced Buttermilk)",
      category: "Beverages",
      price: 1.99,
      image: "https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&w=400&q=80",
      desc: "Refreshing digestive drink tempered with roasted cumin, rock salt, ginger and fresh mint."
    },
    {
      id: "extra-gulab-jamun",
      name: "Warm Gulab Jamun (2 Pcs)",
      category: "Desserts",
      price: 2.49,
      image: "https://images.unsplash.com/photo-1589119908995-c6837fa14d48?auto=format&fit=crop&w=400&q=80",
      desc: "Melt-in-mouth milk solids dumplings soaked in fragrant cardamom & saffron sugar syrup."
    }
  ],

  // Delivery Zones around Birmingham (Centred at B15 2BH, Park Central)
  deliveryZones: {
    freeThreshold: 22.00,
    storePickup: {
      name: "Store Collection / Pickup",
      fee: 0.00,
      address: "48 Alfred Knight Way, Park Central, Birmingham, B15 2BH",
      estTime: "Ready in 20-25 mins",
      freeAlways: true
    },
    zones: [
      {
        id: "central",
        name: "Birmingham City Centre & Park Central (Zone 1)",
        postcodes: ["B1", "B2", "B3", "B4", "B5", "B15", "B16"],
        fee: 1.50,
        estDeliveryTime: "25 - 35 mins",
        minOrder: 7.00
      },
      {
        id: "inner",
        name: "Edgbaston, Moseley, Sparkhill & Selly Oak (Zone 2)",
        postcodes: ["B11", "B12", "B13", "B17", "B18", "B19", "B29", "B30"],
        fee: 2.49,
        estDeliveryTime: "35 - 50 mins",
        minOrder: 10.00
      },
      {
        id: "greater",
        name: "Greater Birmingham Suburban (Zone 3)",
        postcodes: ["B6", "B7", "B8", "B9", "B10", "B20", "B21", "B23", "B24", "B25", "B26", "B27", "B28", "B31", "B32", "B42"],
        fee: 3.99,
        estDeliveryTime: "45 - 65 mins",
        minOrder: 15.00
      }
    ]
  }
};

// Export to window
if (typeof window !== "undefined") {
  window.TMKG_CONFIG = TMKG_CONFIG;
}
