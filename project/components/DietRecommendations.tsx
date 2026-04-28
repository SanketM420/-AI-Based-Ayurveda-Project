"use client";

import React, { useState } from 'react';
import { DietRecommendation, dietData } from '../data/dietRecommendations';

const DietRecommendations = () => {
  const [selectedDosha, setSelectedDosha] = useState<string>('Vata');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  // Get unique categories for the selected dosha
  const categorySet = new Set(
    dietData
      .filter(item => item.dosha === selectedDosha)
      .map(item => item.foodCategory)
  );
  const categories = ['All', ...Array.from(categorySet)];

  // Filter data based on selected dosha and category
  const filteredData = dietData.filter(item => {
    const doshaMatch = item.dosha === selectedDosha;
    const categoryMatch = selectedCategory === 'All' || item.foodCategory === selectedCategory;
    return doshaMatch && categoryMatch;
  });

  // Group data by category
  const groupedData = filteredData.reduce((acc, item) => {
    if (!acc[item.foodCategory]) {
      acc[item.foodCategory] = [];
    }
    acc[item.foodCategory].push(item);
    return acc;
  }, {} as Record<string, DietRecommendation[]>);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-8">Ayurvedic Diet Recommendations</h1>
      
      {/* Dosha Selection */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-4">Select Your Dosha Type</h2>
        <div className="flex flex-wrap gap-4 justify-center">
          {['Vata', 'Pitta', 'Kapha'].map((dosha) => (
            <button
              key={dosha}
              className={`px-6 py-3 rounded-full font-medium transition-colors ${
                selectedDosha === dosha
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
              }`}
              onClick={() => {
                setSelectedDosha(dosha);
                setSelectedCategory('All');
              }}
            >
              {dosha}
            </button>
          ))}
        </div>
      </div>

      {/* Category Selection */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-4">Filter by Food Category</h2>
        <div className="flex flex-wrap gap-2 justify-center">
          {categories.map((category) => (
            <button
              key={category}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === category
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
              }`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Recommendations Display */}
      <div className="space-y-8">
        {Object.entries(groupedData).map(([category, items]) => (
          <div key={category} className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="bg-gray-100 px-6 py-3">
              <h3 className="text-xl font-semibold">{category}</h3>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {items.map((item, index) => (
                  <div 
                    key={index} 
                    className={`border rounded-lg p-4 transition-all hover:shadow-md ${
                      item.suitability === 'Recommended' 
                        ? 'border-green-200 bg-green-50' 
                        : item.suitability === 'Moderation' 
                          ? 'border-yellow-200 bg-yellow-50' 
                          : 'border-red-200 bg-red-50'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <h4 className="font-semibold text-lg">{item.foodItem}</h4>
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        item.suitability === 'Recommended' 
                          ? 'bg-green-200 text-green-800' 
                          : item.suitability === 'Moderation' 
                            ? 'bg-yellow-200 text-yellow-800' 
                            : 'bg-red-200 text-red-800'
                      }`}>
                        {item.suitability}
                      </span>
                    </div>
                    <p className="text-gray-600 mt-2">{item.description}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                        Property: {item.property}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredData.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">No recommendations found for the selected criteria.</p>
        </div>
      )}
    </div>
  );
};

export default DietRecommendations;