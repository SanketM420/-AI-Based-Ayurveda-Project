'use client';

import { useState, useEffect, useMemo } from 'react';
import { useLanguage } from '@/lib/contexts/LanguageContext';

interface Meal {
  id: string;
  name: string;
  description: string;
  ingredients: string[];
  calories: number;
  meal_type: string;
  preparation_time: string;
  benefits: string;
}

interface DietPlan {
  breakfast: Meal[];
  lunch: Meal[];
  dinner: Meal[];
  snacks: Meal[];
}

export default function DailyDietPlan({ doshaType }: { doshaType?: string }) {
  const { language } = useLanguage();
  const [activeTab, setActiveTab] = useState('breakfast');
  const [dietPlan, setDietPlan] = useState<DietPlan>({
    breakfast: [],
    lunch: [],
    dinner: [],
    snacks: []
  });


  // Generate sample diet plan based on dosha type
  useEffect(() => {
    const generateDietPlan = () => {
      const safeDoshaType = doshaType && typeof doshaType === 'string' ? doshaType.toLowerCase() : 'balanced';
      
      switch (safeDoshaType) {
        case 'vata':
          return {
            breakfast: [
              {
                id: 'vata-breakfast-1',
                name: language === 'kannada' ? 'ಬೆಚ್ಚಗಿನ ಹಾವಳಕಾಯಿ ಮತ್ತು ಓಟ್ಸ್' : 'Warm Oatmeal with Banana',
                description: language === 'kannada' ? 'ಬೆಚ್ಚಗಿನ ಓಟ್ಸ್ ಮತ್ತು ಹಾವಳಕಾಯಿಯೊಂದಿಗೆ' : 'Warm oats with banana',
                ingredients: [
                  language === 'kannada' ? 'ಓಟ್ಸ್' : 'Oats',
                  language === 'kannada' ? 'ಹಾವಳಕಾಯಿ' : 'Banana',
                  language === 'kannada' ? 'ಹಣ್ಣುಗಳು' : 'Nuts'
                ],
                calories: 350,
                meal_type: language === 'kannada' ? 'ಬೆಚ್ಚಗಿನ' : 'Warming',
                preparation_time: language === 'kannada' ? '10 ನಿಮಿಷಗಳು' : '10 minutes',
                benefits: language === 'kannada' ? 'ವಾತವನ್ನು ಸಮತೋಲನಗೊಳಿಸುತ್ತದೆ' : 'Balances Vata'
              }
            ],
            lunch: [
              {
                id: 'vata-lunch-1',
                name: language === 'kannada' ? 'ಸೌಮ್ಯ ತರಕಾರಿ ಸೂಪ್' : 'Nourishing Vegetable Soup',
                description: language === 'kannada' ? 'ಬೆಚ್ಚಗಿನ ತರಕಾರಿಗಳೊಂದಿಗೆ ಸೂಪ್' : 'Soup with warm vegetables',
                ingredients: [
                  language === 'kannada' ? 'ಗಾಜರ' : 'Carrots',
                  language === 'kannada' ? 'ಬೀಟ್‌ರೂಟ್' : 'Beetroot',
                  language === 'kannada' ? 'ಅಜ್ಜಿ ಮೂಲಿಕೆ' : 'Ginger'
                ],
                calories: 400,
                meal_type: language === 'kannada' ? 'ಪೋಷಕ' : 'Nourishing',
                preparation_time: language === 'kannada' ? '25 ನಿಮಿಷಗಳು' : '25 minutes',
                benefits: language === 'kannada' ? 'ಪೋಷಕ ಮತ್ತು ಸಮತೋಲನದ' : 'Nourishing and grounding'
              }
            ],
            dinner: [
              {
                id: 'vata-dinner-1',
                name: language === 'kannada' ? 'ಬೆಚ್ಚಗಿನ ಡಾಲ್ ಮತ್ತು ಭಾತ' : 'Warm Dal and Rice',
                description: language === 'kannada' ? 'ಮಸೂರ್ ಡಾಲ್ ಮತ್ತು ಜೀರ್ಣಕ್ರಿಯೆಯ ಬೆಚ್ಚಗಿನ ಭಾತ' : 'Masoor dal with easily digestible warm rice',
                ingredients: [
                  language === 'kannada' ? 'ಮಸೂರ್ ಡಾಲ್' : 'Masoor dal',
                  language === 'kannada' ? 'ಭಾತ' : 'Rice',
                  language === 'kannada' ? 'ತುಪ್ಪ' : 'Ghee'
                ],
                calories: 450,
                meal_type: language === 'kannada' ? 'ಸಮತೋಲನದ' : 'Balancing',
                preparation_time: language === 'kannada' ? '30 ನಿಮಿಷಗಳು' : '30 minutes',
                benefits: language === 'kannada' ? 'ವಾತವನ್ನು ಸಮತೋಲನಗೊಳಿಸುತ್ತದೆ' : 'Balances Vata'
              }
            ],
            snacks: [
              {
                id: 'vata-snack-1',
                name: language === 'kannada' ? 'ಅಜ್ಜಿ ಚಹಾ' : 'Ginger Tea',
                description: language === 'kannada' ? 'ಬೆಚ್ಚಗಿನ ಅಜ್ಜಿ ಚಹಾವೊಂದಿಗೆ' : 'Warm ginger tea',
                ingredients: [
                  language === 'kannada' ? 'ಅಜ್ಜಿ' : 'Ginger',
                  language === 'kannada' ? 'ಹಣ್ಣುಗಳು' : 'Honey'
                ],
                calories: 50,
                meal_type: language === 'kannada' ? 'ಸಮತೋಲನದ' : 'Balancing',
                preparation_time: language === 'kannada' ? '5 ನಿಮಿಷಗಳು' : '5 minutes',
                benefits: language === 'kannada' ? 'ಜೀರ್ಣಕ್ರಿಯೆಯನ್ನು ಉತ್ತೇಜಿಸುತ್ತದೆ' : 'Stimulates digestion'
              }
            ]
          };
        case 'pitta':
          return {
            breakfast: [
              {
                id: 'pitta-breakfast-1',
                name: language === 'kannada' ? 'ತಂಪಾದ ಹಣ್ಣುಗಳ ಸಲತಿ' : 'Cooling Fruit Salad',
                description: language === 'kannada' ? 'ತಂಪಾದ ಹಣ್ಣುಗಳೊಂದಿಗೆ ಸಲತಿ' : 'Salad with cooling fruits',
                ingredients: [
                  language === 'kannada' ? 'ಪಪ್ಪಿನಕಾಯಿ' : 'Papaya',
                  language === 'kannada' ? 'ಕೊಬ್ಬರಿಕಾಯಿ' : 'Coconut',
                  language === 'kannada' ? 'ಹಣ್ಣುಗಳು' : 'Mint'
                ],
                calories: 250,
                meal_type: language === 'kannada' ? 'ತಂಪಾಗಿಸುವ' : 'Cooling',
                preparation_time: language === 'kannada' ? '10 ನಿಮಿಷಗಳು' : '10 minutes',
                benefits: language === 'kannada' ? 'ಪಿತ್ತವನ್ನು ಸಮತೋಲನಗೊಳಿಸುತ್ತದೆ' : 'Balances Pitta'
              }
            ],
            lunch: [
              {
                id: 'pitta-lunch-1',
                name: language === 'kannada' ? 'ಹಸಿರು ಸೊಪ್ಪು ಸಲತಿ' : 'Leafy Greens Salad',
                description: language === 'kannada' ? 'ತಾಜಾ ಹಸಿರು ಸೊಪ್ಪುಗಳೊಂದಿಗೆ ಸಲತಿ' : 'Salad with fresh leafy greens',
                ingredients: [
                  language === 'kannada' ? 'ಸ್ಪಿನಚ್' : 'Spinach',
                  language === 'kannada' ? 'ಕುಂಬಳಕಾಯಿ' : 'Cucumber',
                  language === 'kannada' ? 'ಅಜ್ಜಿ' : 'Ginger'
                ],
                calories: 300,
                meal_type: language === 'kannada' ? 'ತಂಪಾಗಿಸುವ' : 'Cooling',
                preparation_time: language === 'kannada' ? '15 ನಿಮಿಷಗಳು' : '15 minutes',
                benefits: language === 'kannada' ? 'ಪಿತ್ತವನ್ನು ಸಮತೋಲನಗೊಳಿಸುತ್ತದೆ' : 'Balances Pitta'
              }
            ],
            dinner: [
              {
                id: 'pitta-dinner-1',
                name: language === 'kannada' ? 'ತಂಪಾದ ಸೂಪ್ ಮತ್ತು ಭಾತ' : 'Cooling Soup and Rice',
                description: language === 'kannada' ? 'ತಂಪಾದ ಸೂಪ್ ಮತ್ತು ಭಾತ' : 'Cooling soup with rice',
                ingredients: [
                  language === 'kannada' ? 'ಸ್ಪಿನಚ್' : 'Spinach',
                  language === 'kannada' ? 'ಭಾತ' : 'Rice',
                  language === 'kannada' ? 'ತುಪ್ಪ' : 'Ghee'
                ],
                calories: 400,
                meal_type: language === 'kannada' ? 'ತಂಪಾಗಿಸುವ' : 'Cooling',
                preparation_time: language === 'kannada' ? '25 ನಿಮಿಷಗಳು' : '25 minutes',
                benefits: language === 'kannada' ? 'ಪಿತ್ತವನ್ನು ಸಮತೋಲನಗೊಳಿಸುತ್ತದೆ' : 'Balances Pitta'
              }
            ],
            snacks: [
              {
                id: 'pitta-snack-1',
                name: language === 'kannada' ? 'ತಂಪಾದ ಹಣ್ಣುಗಳು' : 'Cooling Fruits',
                description: language === 'kannada' ? 'ತಂಪಾದ ಹಣ್ಣುಗಳು' : 'Cooling fruits',
                ingredients: [
                  language === 'kannada' ? 'ಪಪ್ಪಿನಕಾಯಿ' : 'Papaya',
                  language === 'kannada' ? 'ಕೊಬ್ಬರಿಕಾಯಿ' : 'Coconut'
                ],
                calories: 100,
                meal_type: language === 'kannada' ? 'ತಂಪಾಗಿಸುವ' : 'Cooling',
                preparation_time: language === 'kannada' ? '5 ನಿಮಿಷಗಳು' : '5 minutes',
                benefits: language === 'kannada' ? 'ಪಿತ್ತವನ್ನು ಸಮತೋಲನಗೊಳಿಸುತ್ತದೆ' : 'Balances Pitta'
              }
            ]
          };
        case 'kapha':
          return {
            breakfast: [
              {
                id: 'kapha-breakfast-1',
                name: language === 'kannada' ? 'ಹಗುರವಾದ ಓಟ್ಸ್ ಮತ್ತು ಹಣ್ಣುಗಳು' : 'Light Oats with Fruits',
                description: language === 'kannada' ? 'ಹಗುರವಾದ ಓಟ್ಸ್ ಮತ್ತು ಹಣ್ಣುಗಳೊಂದಿಗೆ' : 'Light oats with fruits',
                ingredients: [
                  language === 'kannada' ? 'ಓಟ್ಸ್' : 'Oats',
                  language === 'kannada' ? 'ಹಾವಳಕಾಯಿ' : 'Apple',
                  language === 'kannada' ? 'ಕಾಳು ಹಣ್ಣುಗಳು' : 'Pomegranate'
                ],
                calories: 300,
                meal_type: language === 'kannada' ? 'ಹಗುರವಾದ' : 'Light',
                preparation_time: language === 'kannada' ? '10 ನಿಮಿಷಗಳು' : '10 minutes',
                benefits: language === 'kannada' ? 'ಕಫವನ್ನು ಸಮತೋಲನಗೊಳಿಸುತ್ತದೆ' : 'Balances Kapha'
              }
            ],
            lunch: [
              {
                id: 'kapha-lunch-1',
                name: language === 'kannada' ? 'ಕಾಳು ತರಕಾರಿ ಸಲತಿ' : 'Bitter Vegetable Salad',
                description: language === 'kannada' ? 'ಕಾಳು ತರಕಾರಿಗಳೊಂದಿಗೆ ಸಲತಿ' : 'Salad with bitter vegetables',
                ingredients: [
                  language === 'kannada' ? 'ಕದಲೂರು' : 'Bitter gourd',
                  language === 'kannada' ? 'ಅಶ್ಗೌಧಾ' : 'Neem leaves',
                  language === 'kannada' ? 'ಮೆಂತ್ಯದ ಸೊಪ್ಪು' : 'Mint'
                ],
                calories: 200,
                meal_type: language === 'kannada' ? 'ಹಗುರವಾದ' : 'Light',
                preparation_time: language === 'kannada' ? '15 ನಿಮಿಷಗಳು' : '15 minutes',
                benefits: language === 'kannada' ? 'ಕಫವನ್ನು ಸಮತೋಲನಗೊಳಿಸುತ್ತದೆ' : 'Balances Kapha'
              }
            ],
            dinner: [
              {
                id: 'kapha-dinner-1',
                name: language === 'kannada' ? 'ಸೌಮ್ಯ ಡಾಲ್ ಮತ್ತು ಭಾತ' : 'Light Dal and Rice',
                description: language === 'kannada' ? 'ಹಗುರವಾದ ಡಾಲ್ ಮತ್ತು ಭಾತ' : 'Light dal with rice',
                ingredients: [
                  language === 'kannada' ? 'ಮುಂಗಾರು ಬೆಳೆದ ಡಾಲ್' : 'Moong dal',
                  language === 'kannada' ? 'ಭಾತ' : 'Rice',
                  language === 'kannada' ? 'ತುಪ್ಪ' : 'Ghee'
                ],
                calories: 350,
                meal_type: language === 'kannada' ? 'ಹಗುರವಾದ' : 'Light',
                preparation_time: language === 'kannada' ? '25 ನಿಮಿಷಗಳು' : '25 minutes',
                benefits: language === 'kannada' ? 'ಕಫವನ್ನು ಸಮತೋಲನಗೊಳಿಸುತ್ತದೆ' : 'Balances Kapha'
              }
            ],
            snacks: [
              {
                id: 'kapha-snack-1',
                name: language === 'kannada' ? 'ಹಸಿರು ಚಹಾ' : 'Green Tea',
                description: language === 'kannada' ? 'ಹಸಿರು ಚಹಾವೊಂದಿಗೆ' : 'Green tea',
                ingredients: [
                  language === 'kannada' ? 'ಹಸಿರು ಚಹಾ ಪತ್ರಿಕೆಗಳು' : 'Green tea leaves',
                  language === 'kannada' ? 'ಬೆಂಕಿಮೆಣಸಿನ ಹಣ್ಣು' : 'Lemon'
                ],
                calories: 5,
                meal_type: language === 'kannada' ? 'ಹಗುರವಾದ' : 'Light',
                preparation_time: language === 'kannada' ? '3 ನಿಮಿಷಗಳು' : '3 minutes',
                benefits: language === 'kannada' ? 'ಕಫವನ್ನು ಸಮತೋಲನಗೊಳಿಸುತ್ತದೆ' : 'Balances Kapha'
              }
            ]
          };
        default:
          return {
            breakfast: [
              {
                id: 'balanced-breakfast-1',
                name: language === 'kannada' ? 'ಸಮತೋಲಿತ ಓಟ್ಸ್' : 'Balanced Oatmeal',
                description: language === 'kannada' ? 'ಸಮತೋಲಿತ ಓಟ್ಸ್ ಮತ್ತು ಹಣ್ಣುಗಳೊಂದಿಗೆ' : 'Balanced oats with fruits',
                ingredients: [
                  language === 'kannada' ? 'ಓಟ್ಸ್' : 'Oats',
                  language === 'kannada' ? 'ಹಾವಳಕಾಯಿ' : 'Banana',
                  language === 'kannada' ? 'ಹಣ್ಣುಗಳು' : 'Berries'
                ],
                calories: 300,
                meal_type: language === 'kannada' ? 'ಸಮತೋಲಿತ' : 'Balanced',
                preparation_time: language === 'kannada' ? '10 ನಿಮಿಷಗಳು' : '10 minutes',
                benefits: language === 'kannada' ? 'ಎಲ್ಲಾ ದೋಷಗಳನ್ನು ಸಮತೋಲನಗೊಳಿಸುತ್ತದೆ' : 'Balances all doshas'
              }
            ],
            lunch: [
              {
                id: 'balanced-lunch-1',
                name: language === 'kannada' ? 'ಸಮತೋಲಿತ ತರಕಾರಿ ಸಲತಿ' : 'Balanced Vegetable Salad',
                description: language === 'kannada' ? 'ಸಮತೋಲಿತ ತರಕಾರಿಗಳೊಂದಿಗೆ ಸಲತಿ' : 'Salad with balanced vegetables',
                ingredients: [
                  language === 'kannada' ? 'ಟೊಮ್ಯಾಟೊ' : 'Tomato',
                  language === 'kannada' ? 'ಕುಂಬಳಕಾಯಿ' : 'Cucumber',
                  language === 'kannada' ? 'ಸ್ಪಿನಚ್' : 'Spinach'
                ],
                calories: 350,
                meal_type: language === 'kannada' ? 'ಸಮತೋಲಿತ' : 'Balanced',
                preparation_time: language === 'kannada' ? '15 ನಿಮಿಷಗಳು' : '15 minutes',
                benefits: language === 'kannada' ? 'ಎಲ್ಲಾ ದೋಷಗಳನ್ನು ಸಮತೋಲನಗೊಳಿಸುತ್ತದೆ' : 'Balances all doshas'
              }
            ],
            dinner: [
              {
                id: 'balanced-dinner-1',
                name: language === 'kannada' ? 'ಸಮತೋಲಿತ ಡಾಲ್ ಮತ್ತು ಭಾತ' : 'Balanced Dal and Rice',
                description: language === 'kannada' ? 'ಸಮತೋಲಿತ ಡಾಲ್ ಮತ್ತು ಭಾತ' : 'Balanced dal with rice',
                ingredients: [
                  language === 'kannada' ? 'ಮಸೂರ್ ಡಾಲ್' : 'Masoor dal',
                  language === 'kannada' ? 'ಭಾತ' : 'Rice',
                  language === 'kannada' ? 'ತುಪ್ಪ' : 'Ghee'
                ],
                calories: 400,
                meal_type: language === 'kannada' ? 'ಸಮತೋಲಿತ' : 'Balanced',
                preparation_time: language === 'kannada' ? '30 ನಿಮಿಷಗಳು' : '30 minutes',
                benefits: language === 'kannada' ? 'ಎಲ್ಲಾ ದೋಷಗಳನ್ನು ಸಮತೋಲನಗೊಳಿಸುತ್ತದೆ' : 'Balances all doshas'
              }
            ],
            snacks: [
              {
                id: 'balanced-snack-1',
                name: language === 'kannada' ? 'ಸಮತೋಲಿತ ಹಣ್ಣುಗಳು' : 'Balanced Fruits',
                description: language === 'kannada' ? 'ಸಮತೋಲಿತ ಹಣ್ಣುಗಳು' : 'Balanced fruits',
                ingredients: [
                  language === 'kannada' ? 'ಆಪಲ್' : 'Apple',
                  language === 'kannada' ? 'ಪಪ್ಪಿನಕಾಯಿ' : 'Papaya'
                ],
                calories: 100,
                meal_type: language === 'kannada' ? 'ಸಮತೋಲಿತ' : 'Balanced',
                preparation_time: language === 'kannada' ? '2 ನಿಮಿಷಗಳು' : '2 minutes',
                benefits: language === 'kannada' ? 'ಎಲ್ಲಾ ದೋಷಗಳನ್ನು ಸಮತೋಲನಗೊಳಿಸುತ್ತದೆ' : 'Balances all doshas'
              }
            ]
          };
      }
    };

    const safeDoshaType = doshaType && typeof doshaType === 'string' ? doshaType.toLowerCase() : 'balanced';
    const plan = generateDietPlan();
    setDietPlan(plan);

  }, [doshaType, language]);

  const getMealsForTab = () => {
    switch (activeTab) {
      case 'breakfast': return dietPlan.breakfast;
      case 'lunch': return dietPlan.lunch;
      case 'dinner': return dietPlan.dinner;
      case 'snacks': return dietPlan.snacks;
      default: return [];
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4">
        {language === 'kannada' ? 'ದೈನಿಕ ಆಹಾರ ಯೋಜನೆ' : 'Daily Diet Plan'}
      </h2>
      
      {/* Meal Tabs */}
      <div className="flex space-x-4 mb-6 border-b">
        {['breakfast', 'lunch', 'dinner', 'snacks'].map((tab) => (
          <button
            key={tab}
            className={`pb-2 px-1 capitalize font-medium ${
              activeTab === tab
                ? 'text-green-600 border-b-2 border-green-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
            onClick={() => setActiveTab(tab)}
          >
            {language === 'kannada' ? 
              (tab === 'breakfast' ? 'ಉದಯ' : 
               tab === 'lunch' ? 'ಮಧ್ಯಾಹ್ನ' : 
               tab === 'dinner' ? 'ಸಂಜೆ' : 'ತಿಂಡಿ') : 
              tab}
          </button>
        ))}
      </div>
      
      {/* Show meals for current tab */}
      <div className="grid md:grid-cols-2 gap-6">
        {getMealsForTab().map((meal) => (
          <div key={meal.id} className="border rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-semibold text-gray-800">{meal.name}</h4>
            </div>
            
            <p className="text-gray-600 text-sm mb-3">{meal.description}</p>
            
            <div className="mb-3">
              <p className="text-sm font-medium text-gray-700 mb-2">
                {language === 'kannada' ? 'ಪ್ರಯೋಜನಗಳು:' : 'Benefits:'}
              </p>
              <p className="text-sm text-gray-600">{meal.benefits}</p>
            </div>
            
            <div className="mb-3">
              <p className="text-sm font-medium text-gray-700 mb-2">
                {language === 'kannada' ? 'ಘಟಕಗಳು:' : 'Ingredients:'}
              </p>
              <ul className="text-sm text-gray-600">
                {meal.ingredients && meal.ingredients.length > 0 ? (
                  meal.ingredients.map((ingredient, index) => (
                    <li key={index} className="flex items-start mb-1">
                      <span className="mr-2">•</span>
                      <span>{ingredient.trim()}</span>
                    </li>
                  ))
                ) : (
                  <li className="flex items-start mb-1">
                    <span className="mr-2">•</span>
                    <span>{language === 'kannada' ? 'ನಿರ್ದಿಷ್ಟ ಘಟಕಗಳು ಪಟ್ಟಿ ಮಾಡಲಾಗಿಲ್ಲ' : 'No specific ingredients listed'}</span>
                  </li>
                )}
              </ul>
            </div>
            
            <div className="flex items-center justify-between text-sm">
              <div className="flex space-x-4">
                <span className="text-gray-600">{meal.calories || 'N/A'} {language === 'kannada' ? 'ಕ್ಯಾಲರಿಗಳು' : 'calories'}</span>
                <span className="text-gray-600">{meal.preparation_time || 'N/A'}</span>
              </div>
              <span className="bg-orange-100 text-orange-800 px-2 py-1 rounded text-xs">
                {meal.meal_type || 'Meal'}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}