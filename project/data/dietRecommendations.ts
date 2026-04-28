// Ayurvedic diet recommendations based on Dosha types
export interface DietRecommendation {
  dosha: string;
  foodCategory: string;
  foodItem: string;
  property: string;
  suitability: string;
  description: string;
}

export const dietData: DietRecommendation[] = [
  // Vata recommendations
  {
    dosha: "Vata",
    foodCategory: "Grains",
    foodItem: "Oats",
    property: "Warming",
    suitability: "Recommended",
    description: "Helps balance cold airy nature of Vata"
  },
  {
    dosha: "Vata",
    foodCategory: "Grains",
    foodItem: "Rice",
    property: "Sweet/Warm",
    suitability: "Recommended",
    description: "Easily digestible and grounding"
  },
  {
    dosha: "Vata",
    foodCategory: "Grains",
    foodItem: "Wheat",
    property: "Grounding",
    suitability: "Recommended",
    description: "Provides stability and nourishment"
  },
  {
    dosha: "Vata",
    foodCategory: "Vegetables",
    foodItem: "Sweet Potato",
    property: "Grounding",
    suitability: "Recommended",
    description: "Improves digestion and calms Vata"
  },
  {
    dosha: "Vata",
    foodCategory: "Vegetables",
    foodItem: "Carrot",
    property: "Warming",
    suitability: "Recommended",
    description: "Supports digestion and balances dryness"
  },
  {
    dosha: "Vata",
    foodCategory: "Vegetables",
    foodItem: "Beetroot",
    property: "Nourishing",
    suitability: "Recommended",
    description: "Strengthens blood and tissues"
  },
  {
    dosha: "Vata",
    foodCategory: "Vegetables",
    foodItem: "Spinach",
    property: "Light/Astringent",
    suitability: "Moderation",
    description: "May increase dryness if overused"
  },
  {
    dosha: "Vata",
    foodCategory: "Fruits",
    foodItem: "Banana",
    property: "Heavy/Sweet",
    suitability: "Recommended",
    description: "Nourishes tissues and supports digestion"
  },
  {
    dosha: "Vata",
    foodCategory: "Fruits",
    foodItem: "Mango",
    property: "Sweet",
    suitability: "Recommended",
    description: "Calms Vata and improves immunity"
  },
  {
    dosha: "Vata",
    foodCategory: "Fruits",
    foodItem: "Apple",
    property: "Astringent",
    suitability: "Avoid",
    description: "Can cause gas and dryness"
  },
  {
    dosha: "Vata",
    foodCategory: "Fruits",
    foodItem: "Dates",
    property: "Sweet/Oily",
    suitability: "Recommended",
    description: "Nourishing for Vata weakness"
  },
  {
    dosha: "Vata",
    foodCategory: "Fruits",
    foodItem: "Avocado",
    property: "Heavy/Oily",
    suitability: "Recommended",
    description: "Good healthy fats for Vata"
  },
  {
    dosha: "Vata",
    foodCategory: "Vegetables",
    foodItem: "Onion",
    property: "Pungent",
    suitability: "Avoid",
    description: "May cause gas for Vata"
  },
  {
    dosha: "Vata",
    foodCategory: "Vegetables",
    foodItem: "Okra",
    property: "Slimy",
    suitability: "Recommended",
    description: "Good for lubrication"
  },
  {
    dosha: "Vata",
    foodCategory: "Dairy",
    foodItem: "Milk",
    property: "Warm",
    suitability: "Recommended",
    description: "Promotes grounding and nourishment"
  },
  {
    dosha: "Vata",
    foodCategory: "Dairy",
    foodItem: "Ghee",
    property: "Warm/Oily",
    suitability: "Recommended",
    description: "Enhances digestion and immunity"
  },
  {
    dosha: "Vata",
    foodCategory: "Dairy",
    foodItem: "Yogurt",
    property: "Cold/Astringent",
    suitability: "Avoid",
    description: "Increases dryness and bloating"
  },
  {
    dosha: "Vata",
    foodCategory: "Proteins",
    foodItem: "Lentils (Red)",
    property: "Light",
    suitability: "Moderation",
    description: "Easily digestible but may dry if excess"
  },
  {
    dosha: "Vata",
    foodCategory: "Proteins",
    foodItem: "Tofu",
    property: "Cold",
    suitability: "Avoid",
    description: "Increases cold quality of Vata"
  },
  {
    dosha: "Vata",
    foodCategory: "Proteins",
    foodItem: "Chickpeas",
    property: "Dry",
    suitability: "Avoid",
    description: "Too drying for Vata"
  },
  {
    dosha: "Vata",
    foodCategory: "Spices",
    foodItem: "Ginger",
    property: "Warming",
    suitability: "Recommended",
    description: "Best spice to balance Vata"
  },
  {
    dosha: "Vata",
    foodCategory: "Spices",
    foodItem: "Cinnamon",
    property: "Warming",
    suitability: "Recommended",
    description: "Helps circulation and digestion"
  },
  {
    dosha: "Vata",
    foodCategory: "Spices",
    foodItem: "Turmeric",
    property: "Warming",
    suitability: "Recommended",
    description: "Anti-inflammatory and grounding"
  },
  {
    dosha: "Vata",
    foodCategory: "Spices",
    foodItem: "Garlic",
    property: "Heating",
    suitability: "Moderation",
    description: "Can aggravate heat if excess"
  },
  {
    dosha: "Vata",
    foodCategory: "Nuts",
    foodItem: "Almonds",
    property: "Warm/Oily",
    suitability: "Recommended",
    description: "Healthy fats for nervous system"
  },
  {
    dosha: "Vata",
    foodCategory: "Nuts",
    foodItem: "Walnuts",
    property: "Dry",
    suitability: "Avoid",
    description: "Can aggravate Vata dryness"
  },
  {
    dosha: "Vata",
    foodCategory: "Nuts",
    foodItem: "Hazelnuts",
    property: "Heavy",
    suitability: "Avoid",
    description: "Triggers Kapha imbalance"
  },
  {
    dosha: "Vata",
    foodCategory: "Beverages",
    foodItem: "Warm Water",
    property: "Warming",
    suitability: "Recommended",
    description: "Improves digestion and reduces gas"
  },
  {
    dosha: "Vata",
    foodCategory: "Beverages",
    foodItem: "Cold Drinks",
    property: "Cold",
    suitability: "Avoid",
    description: "Triggers imbalance in Vata"
  },
  {
    dosha: "Vata",
    foodCategory: "Beverages",
    foodItem: "Chai with Spices",
    property: "Warm",
    suitability: "Recommended",
    description: "Calms nerves"
  },
  {
    dosha: "Vata",
    foodCategory: "Meat",
    foodItem: "Chicken",
    property: "Warming",
    suitability: "Recommended",
    description: "Provides grounding protein"
  },
  {
    dosha: "Vata",
    foodCategory: "Meat",
    foodItem: "Goat Meat",
    property: "Warm/Light",
    suitability: "Recommended",
    description: "Easily digestible and strength boosting"
  },
  {
    dosha: "Vata",
    foodCategory: "Meat",
    foodItem: "Beef",
    property: "Heavy",
    suitability: "Moderation",
    description: "Too heavy for digestion if taken often"
  },
  {
    dosha: "Vata",
    foodCategory: "Meat",
    foodItem: "Eggs",
    property: "Warm",
    suitability: "Recommended",
    description: "Good protein source"
  },

  // Pitta recommendations
  {
    dosha: "Pitta",
    foodCategory: "Grains",
    foodItem: "Barley",
    property: "Cooling",
    suitability: "Recommended",
    description: "Reduces internal heat"
  },
  {
    dosha: "Pitta",
    foodCategory: "Grains",
    foodItem: "Basmati Rice",
    property: "Cooling",
    suitability: "Recommended",
    description: "Soothing for Pitta digestion"
  },
  {
    dosha: "Pitta",
    foodCategory: "Vegetables",
    foodItem: "Cucumber",
    property: "Cooling",
    suitability: "Recommended",
    description: "Reduces heat and inflammation"
  },
  {
    dosha: "Pitta",
    foodCategory: "Vegetables",
    foodItem: "Broccoli",
    property: "Bitter/Cooling",
    suitability: "Recommended",
    description: "Good for detox and Pitta control"
  },
  {
    dosha: "Pitta",
    foodCategory: "Vegetables",
    foodItem: "Cauliflower",
    property: "Cooling",
    suitability: "Recommended",
    description: "Helps reduce acidity"
  },
  {
    dosha: "Pitta",
    foodCategory: "Vegetables",
    foodItem: "Tomato",
    property: "Sour",
    suitability: "Avoid",
    description: "Increases acidity and heat"
  },
  {
    dosha: "Pitta",
    foodCategory: "Vegetables",
    foodItem: "Leafy Greens",
    property: "Bitter/Cooling",
    suitability: "Recommended",
    description: "Best vegetable for Pitta detox"
  },
  {
    dosha: "Pitta",
    foodCategory: "Fruits",
    foodItem: "Watermelon",
    property: "Cooling",
    suitability: "Recommended",
    description: "Excellent hydrating fruit"
  },
  {
    dosha: "Pitta",
    foodCategory: "Fruits",
    foodItem: "Pear",
    property: "Neutral",
    suitability: "Recommended",
    description: "Calms heat and improves digestion"
  },
  {
    dosha: "Pitta",
    foodCategory: "Fruits",
    foodItem: "Pineapple",
    property: "Sour",
    suitability: "Avoid",
    description: "Triggers Pitta fire"
  },
  {
    dosha: "Pitta",
    foodCategory: "Fruits",
    foodItem: "Melon",
    property: "Cooling",
    suitability: "Recommended",
    description: "Best for reducing body heat"
  },
  {
    dosha: "Pitta",
    foodCategory: "Fruits",
    foodItem: "Strawberries",
    property: "Sour",
    suitability: "Moderation",
    description: "Slightly heating if too many"
  },
  {
    dosha: "Pitta",
    foodCategory: "Dairy",
    foodItem: "Cold Milk",
    property: "Cooling",
    suitability: "Recommended",
    description: "Reduces body heat"
  },
  {
    dosha: "Pitta",
    foodCategory: "Dairy",
    foodItem: "Buttermilk",
    property: "Cooling",
    suitability: "Recommended",
    description: "Improves digestion without heating"
  },
  {
    dosha: "Pitta",
    foodCategory: "Dairy",
    foodItem: "Ice Cream",
    property: "Cold/Heavy",
    suitability: "Avoid",
    description: "Sweet but increases Pitta fire later"
  },
  {
    dosha: "Pitta",
    foodCategory: "Dairy",
    foodItem: "Yogurt",
    property: "Cold",
    suitability: "Avoid",
    description: "Increases heat"
  },
  {
    dosha: "Pitta",
    foodCategory: "Proteins",
    foodItem: "Moong Dal",
    property: "Light",
    suitability: "Recommended",
    description: "Easily digestible cooling protein"
  },
  {
    dosha: "Pitta",
    foodCategory: "Proteins",
    foodItem: "Red Meat",
    property: "Heating",
    suitability: "Avoid",
    description: "Increases inflammation and heat"
  },
  {
    dosha: "Pitta",
    foodCategory: "Proteins",
    foodItem: "Paneer",
    property: "Neutral",
    suitability: "Moderation",
    description: "Can increase heaviness if too much"
  },
  {
    dosha: "Pitta",
    foodCategory: "Proteins",
    foodItem: "Boiled Eggs",
    property: "Neutral",
    suitability: "Moderation",
    description: "Too many increase heat"
  },
  {
    dosha: "Pitta",
    foodCategory: "Spices",
    foodItem: "Coriander",
    property: "Cooling",
    suitability: "Recommended",
    description: "Reduces heat and acidity"
  },
  {
    dosha: "Pitta",
    foodCategory: "Spices",
    foodItem: "Fennel",
    property: "Cooling",
    suitability: "Recommended",
    description: "Best spice for calming Pitta"
  },
  {
    dosha: "Pitta",
    foodCategory: "Spices",
    foodItem: "Black Pepper",
    property: "Heating",
    suitability: "Moderation",
    description: "Too much increases heat"
  },
  {
    dosha: "Pitta",
    foodCategory: "Nuts",
    foodItem: "Pumpkin Seeds",
    property: "Cooling",
    suitability: "Recommended",
    description: "Good fats without overheating"
  },
  {
    dosha: "Pitta",
    foodCategory: "Nuts",
    foodItem: "Peanuts",
    property: "Heating",
    suitability: "Avoid",
    description: "Increases Pitta fire"
  },
  {
    dosha: "Pitta",
    foodCategory: "Nuts",
    foodItem: "Almonds (Soaked)",
    property: "Cooling",
    suitability: "Recommended",
    description: "Easier digestion"
  },
  {
    dosha: "Pitta",
    foodCategory: "Beverages",
    foodItem: "Coconut Water",
    property: "Cooling",
    suitability: "Recommended",
    description: "Balances Pitta immediately"
  },
  {
    dosha: "Pitta",
    foodCategory: "Beverages",
    foodItem: "Coffee",
    property: "Heating",
    suitability: "Avoid",
    description: "Strong stimulant increases heat"
  },
  {
    dosha: "Pitta",
    foodCategory: "Beverages",
    foodItem: "Aloe Vera Juice",
    property: "Cooling",
    suitability: "Recommended",
    description: "Excellent for reducing heat"
  },
  {
    dosha: "Pitta",
    foodCategory: "Meat",
    foodItem: "White Fish",
    property: "Neutral",
    suitability: "Recommended",
    description: "Light protein without heat"
  },
  {
    dosha: "Pitta",
    foodCategory: "Meat",
    foodItem: "Chicken",
    property: "Heating",
    suitability: "Moderation",
    description: "Can increase heat if frequent"
  },

  // Kapha recommendations
  {
    dosha: "Kapha",
    foodCategory: "Grains",
    foodItem: "Millet",
    property: "Light",
    suitability: "Recommended",
    description: "Reduces heaviness and stagnation"
  },
  {
    dosha: "Kapha",
    foodCategory: "Grains",
    foodItem: "Quinoa",
    property: "Light/Protein",
    suitability: "Recommended",
    description: "Improves metabolism"
  },
  {
    dosha: "Kapha",
    foodCategory: "Grains",
    foodItem: "Wheat",
    property: "Heavy",
    suitability: "Avoid",
    description: "Increases Kapha heaviness"
  },
  {
    dosha: "Kapha",
    foodCategory: "Grains",
    foodItem: "Ragi",
    property: "Light/Absorbent",
    suitability: "Recommended",
    description: "Balances Kapha heaviness"
  },
  {
    dosha: "Kapha",
    foodCategory: "Vegetables",
    foodItem: "Bitter Gourd",
    property: "Bitter/Light",
    suitability: "Recommended",
    description: "Reduces fat and toxins"
  },
  {
    dosha: "Kapha",
    foodCategory: "Vegetables",
    foodItem: "Spinach",
    property: "Bitter",
    suitability: "Recommended",
    description: "Helps weight management"
  },
  {
    dosha: "Kapha",
    foodCategory: "Vegetables",
    foodItem: "Potato",
    property: "Starchy",
    suitability: "Avoid",
    description: "Increases heaviness and lethargy"
  },
  {
    dosha: "Kapha",
    foodCategory: "Vegetables",
    foodItem: "Peas",
    property: "Starchy",
    suitability: "Moderation",
    description: "Can increase heaviness"
  },
  {
    dosha: "Kapha",
    foodCategory: "Fruits",
    foodItem: "Apple",
    property: "Light/Sharp",
    suitability: "Recommended",
    description: "Helps digestion and reduces Kapha"
  },
  {
    dosha: "Kapha",
    foodCategory: "Fruits",
    foodItem: "Orange",
    property: "Light",
    suitability: "Recommended",
    description: "Stimulates metabolism"
  },
  {
    dosha: "Kapha",
    foodCategory: "Fruits",
    foodItem: "Banana",
    property: "Heavy",
    suitability: "Avoid",
    description: "Increases mucus and heaviness"
  },
  {
    dosha: "Kapha",
    foodCategory: "Fruits",
    foodItem: "Grapes",
    property: "Sweet/Heavy",
    suitability: "Avoid",
    description: "Adds heaviness"
  },
  {
    dosha: "Kapha",
    foodCategory: "Dairy",
    foodItem: "Low-Fat Milk",
    property: "Light",
    suitability: "Moderation",
    description: "Better than full milk but limited"
  },
  {
    dosha: "Kapha",
    foodCategory: "Dairy",
    foodItem: "Cheese",
    property: "Heavy/Aging",
    suitability: "Avoid",
    description: "Clogs channels and increases mucus"
  },
  {
    dosha: "Kapha",
    foodCategory: "Dairy",
    foodItem: "Yogurt",
    property: "Thick/Cold",
    suitability: "Avoid",
    description: "Creates mucus"
  },
  {
    dosha: "Kapha",
    foodCategory: "Proteins",
    foodItem: "Beans (All Types)",
    property: "Astringent",
    suitability: "Recommended",
    description: "Lightens Kapha"
  },
  {
    dosha: "Kapha",
    foodCategory: "Proteins",
    foodItem: "Red Meat",
    property: "Very Heavy",
    suitability: "Avoid",
    description: "Increases cholesterol and lethargy"
  },
  {
    dosha: "Kapha",
    foodCategory: "Spices",
    foodItem: "Turmeric",
    property: "Sharp/Light",
    suitability: "Recommended",
    description: "Reduces inflammation and fat accumulation"
  },
  {
    dosha: "Kapha",
    foodCategory: "Spices",
    foodItem: "Black Pepper",
    property: "Heating",
    suitability: "Recommended",
    description: "Boosts metabolism"
  },
  {
    dosha: "Kapha",
    foodCategory: "Spices",
    foodItem: "Mustard",
    property: "Warming",
    suitability: "Recommended",
    description: "Good stimulant for Kapha"
  },
  {
    dosha: "Kapha",
    foodCategory: "Spices",
    foodItem: "Garlic",
    property: "Heating",
    suitability: "Recommended",
    description: "Boosts metabolism strongly"
  },
  {
    dosha: "Kapha",
    foodCategory: "Nuts",
    foodItem: "Sunflower Seeds",
    property: "Light",
    suitability: "Recommended",
    description: "Easy to digest"
  },
  {
    dosha: "Kapha",
    foodCategory: "Nuts",
    foodItem: "Cashews",
    property: "Heavy",
    suitability: "Avoid",
    description: "Increases Kapha fat tendencies"
  },
  {
    dosha: "Kapha",
    foodCategory: "Beverages",
    foodItem: "Herbal Tea",
    property: "Warm",
    suitability: "Recommended",
    description: "Improves digestion"
  },
  {
    dosha: "Kapha",
    foodCategory: "Beverages",
    foodItem: "Cold Drinks",
    property: "Cold/Aging",
    suitability: "Avoid",
    description: "Slows metabolism"
  },
  {
    dosha: "Kapha",
    foodCategory: "Beverages",
    foodItem: "Ginger Tea",
    property: "Warming",
    suitability: "Recommended",
    description: "Stimulates digestion"
  },
  {
    dosha: "Kapha",
    foodCategory: "Beverages",
    foodItem: "Black Tea",
    property: "Heating",
    suitability: "Moderation",
    description: "Stimulant for Kapha slowness"
  },
  {
    dosha: "Kapha",
    foodCategory: "Meat",
    foodItem: "Turkey",
    property: "Lean Protein",
    suitability: "Recommended",
    description: "Light protein option"
  },
  {
    dosha: "Kapha",
    foodCategory: "Meat",
    foodItem: "Pork",
    property: "Heavy",
    suitability: "Avoid",
    description: "Promotes weight gain and congestion"
  }
];