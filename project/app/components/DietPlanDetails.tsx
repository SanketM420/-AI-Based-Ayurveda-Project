"use client";

import { useState, useEffect, useMemo } from 'react';

interface Meal {
  id: string;
  name: string;
  description: string;
  ingredients: string[];
  calories: number;
  meal_type: string;
  preparation_time: string;
  benefits: string;
  completed?: boolean;
  completion_time?: string;
}

interface DietPlanDetailsProps {
  dietPlan: {
    breakfast: Meal[];
    lunch: Meal[];
    dinner: Meal[];
    snacks: Meal[];
  };
  doshaType: string;
}

export default function DietPlanDetails({ dietPlan, doshaType }: DietPlanDetailsProps) {
  const [activeTab, setActiveTab] = useState('breakfast');
  const [completedMeals, setCompletedMeals] = useState<string[]>([]);

  // Destructure dietPlan properties with fallbacks to empty arrays
  const breakfast = useMemo(() => dietPlan?.breakfast || [], [dietPlan?.breakfast]);
  const lunch = useMemo(() => dietPlan?.lunch || [], [dietPlan?.lunch]);
  const dinner = useMemo(() => dietPlan?.dinner || [], [dietPlan?.dinner]);
  const snacks = useMemo(() => dietPlan?.snacks || [], [dietPlan?.snacks]);

  // Initialize completed meals from the diet plan data
  useEffect(() => {
    const initialCompletedMeals: string[] = [];
    [...breakfast, ...lunch, ...dinner, ...snacks].forEach(meal => {
      if (meal.completed) {
        initialCompletedMeals.push(meal.id);
      }
    });
    setCompletedMeals(initialCompletedMeals);
  }, [breakfast, lunch, dinner, snacks]);

  const getDoshaRecommendations = () => {
    // Ensure doshaType is a string and handle undefined/null cases
    const safeDoshaType = doshaType && typeof doshaType === 'string' ? doshaType.toLowerCase() : 'balanced';
    
    switch (safeDoshaType) {
      case 'vata':
        return {
          title: "Vata-Balancing Diet",
          description: "Focus on warm, cooked, and grounding foods to balance Vata energy.",
          tips: [
            "Favor warm, cooked foods over cold or raw",
            "Include healthy fats like ghee and olive oil",
            "Choose sweet, sour, and salty tastes",
            "Maintain regular meal times"
          ]
        };
      case 'pitta':
        return {
          title: "Pitta-Cooling Diet",
          description: "Emphasize cooling, hydrating foods to balance Pitta energy.",
          tips: [
            "Favor cool or room temperature foods",
            "Include bitter, astringent, and sweet tastes",
            "Avoid spicy, sour, and salty foods",
            "Eat in a calm, peaceful environment"
          ]
        };
      case 'kapha':
        return {
          title: "Kapha-Lightening Diet",
          description: "Choose light, warm, and stimulating foods to balance Kapha energy.",
          tips: [
            "Favor light, dry, and warm foods",
            "Include pungent, bitter, and astringent tastes",
            "Avoid heavy, oily, and sweet foods",
            "Eat smaller portions more frequently"
          ]
        };
      default:
        return {
          title: "Balanced Diet",
          description: "A harmonious blend of all tastes and food qualities.",
          tips: [
            "Include all six tastes in each meal",
            "Eat according to the season",
            "Maintain regular meal times",
            "Practice mindful eating"
          ]
        };
    }
  };

  const recommendations = getDoshaRecommendations();

  const handleMarkMealCompleted = (mealId: string) => {
    if (completedMeals.includes(mealId)) {
      setCompletedMeals(completedMeals.filter(id => id !== mealId));
    } else {
      setCompletedMeals([...completedMeals, mealId]);
    }
  };

  const getMealsForTab = () => {
    switch (activeTab) {
      case 'breakfast': return breakfast;
      case 'lunch': return lunch;
      case 'dinner': return dinner;
      case 'snacks': return snacks;
      default: return [];
    }
  };

  return (
    <div className="space-y-6">
      {/* Dosha-Specific Recommendations */}
      <div className="bg-green-50 rounded-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{recommendations.title}</h3>
        <p className="text-gray-700 mb-4">{recommendations.description}</p>
        <h4 className="font-semibold text-gray-800 mb-2">Key Tips:</h4>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {recommendations.tips.map((tip, index) => (
            <li key={index} className="flex items-start">
              <span className="text-green-600 mr-2">✓</span>
              <span className="text-gray-700">{tip}</span>
            </li>
          ))}
        </ul>
      </div>
      
      {/* Meal Tabs */}
      <div className="bg-white rounded-lg shadow-sm p-6">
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
              {tab}
            </button>
          ))}
        </div>
        
        {/* Show message if no meals for current tab */}
        {getMealsForTab().length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-500">No meals available for this category.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {getMealsForTab().map((meal) => (
              <div key={meal.id} className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-semibold text-gray-800">{meal.name}</h4>
                  <button
                    onClick={() => handleMarkMealCompleted(meal.id)}
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      completedMeals.includes(meal.id)
                        ? 'bg-green-100 text-green-800'
                        : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                    }`}
                  >
                    {completedMeals.includes(meal.id) ? 'Completed' : 'Mark Complete'}
                  </button>
                </div>
                
                <p className="text-gray-600 text-sm mb-3">{meal.description}</p>
                
                <div className="mb-3">
                  <p className="text-sm font-medium text-gray-700 mb-2">Benefits:</p>
                  <p className="text-sm text-gray-600">{meal.benefits}</p>
                </div>
                
                <div className="mb-3">
                  <p className="text-sm font-medium text-gray-700 mb-2">Ingredients:</p>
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
                        <span>No specific ingredients listed</span>
                      </li>
                    )}
                  </ul>
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <div className="flex space-x-4">
                    <span className="text-gray-600">{meal.calories || 'N/A'} calories</span>
                    <span className="text-gray-600">{meal.preparation_time || 'N/A'}</span>
                  </div>
                  <span className="bg-orange-100 text-orange-800 px-2 py-1 rounded text-xs">
                    {meal.meal_type || 'Meal'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}