"use client";

import { useState } from 'react';

interface Practice {
  id: string;
  name: string;
  description: string;
  duration: number;
  practice_type: string;
  benefits: string;
  ingredients: string[];
  steps: string[];
}

interface YogaPracticeDetailsProps {
  practice: Practice;
  onClose: () => void;
  onComplete: (id: string) => void;
  completed: boolean;
}

export default function YogaPracticeDetails({ practice, onClose, onComplete, completed }: YogaPracticeDetailsProps) {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold text-gray-800">{practice.name}</h3>
            <button 
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 text-2xl"
            >
              ×
            </button>
          </div>
          
          <div className="flex items-center space-x-4 mb-6">
            <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm">
              {practice.practice_type}
            </span>
            <span className="text-gray-600">{practice.duration} minutes</span>
            <button
              onClick={() => onComplete(practice.id)}
              className={`px-4 py-1 rounded-full text-sm font-medium ${
                completed
                  ? 'bg-green-100 text-green-800'
                  : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
              }`}
            >
              {completed ? 'Completed' : 'Mark Complete'}
            </button>
          </div>
          
          <div className="flex space-x-4 mb-6 border-b">
            {['overview', 'steps', 'benefits'].map((tab) => (
              <button
                key={tab}
                className={`pb-2 px-1 capitalize font-medium ${
                  activeTab === tab
                    ? 'text-purple-600 border-b-2 border-purple-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
          
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div>
                <h4 className="text-xl font-bold text-gray-800 mb-3">Practice Overview</h4>
                <p className="text-gray-700">{practice.description}</p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-purple-50 rounded-lg p-4">
                  <h5 className="font-semibold text-gray-800 mb-3">Key Poses</h5>
                  <ul className="space-y-2">
                    {practice.ingredients.map((pose, index) => (
                      <li key={index} className="flex items-center">
                        <span className="text-purple-600 mr-2">•</span>
                        <span className="text-gray-700">{pose}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <h5 className="font-semibold text-gray-800 mb-3">Practice Tips</h5>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start">
                      <span className="text-purple-600 mr-2">✓</span>
                      <span>Focus on your breath throughout the practice</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-purple-600 mr-2">✓</span>
                      <span>Move slowly and mindfully between poses</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-purple-600 mr-2">✓</span>
                      <span>Listen to your body and modify as needed</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          )}
          
          {activeTab === 'steps' && (
            <div>
              <h4 className="text-xl font-bold text-gray-800 mb-4">Practice Steps</h4>
              <ol className="space-y-4">
                {practice.steps.map((step, index) => (
                  <li key={index} className="flex items-start">
                    <span className="bg-purple-100 text-purple-800 rounded-full w-8 h-8 flex items-center justify-center text-sm mr-4 mt-1 flex-shrink-0">
                      {index + 1}
                    </span>
                    <span className="text-gray-700">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}
          
          {activeTab === 'benefits' && (
            <div className="space-y-6">
              <div>
                <h4 className="text-xl font-bold text-gray-800 mb-3">Practice Benefits</h4>
                <p className="text-gray-700">{practice.benefits}</p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-green-50 rounded-lg p-4">
                  <h5 className="font-semibold text-gray-800 mb-3">Physical Benefits</h5>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <span className="text-green-600 mr-2">•</span>
                      <span>Improves flexibility and mobility</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-600 mr-2">•</span>
                      <span>Strengthens core muscles</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-600 mr-2">•</span>
                      <span>Enhances balance and coordination</span>
                    </li>
                  </ul>
                </div>
                
                <div className="bg-blue-50 rounded-lg p-4">
                  <h5 className="font-semibold text-gray-800 mb-3">Mental Benefits</h5>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <span className="text-blue-600 mr-2">•</span>
                      <span>Reduces stress and anxiety</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-600 mr-2">•</span>
                      <span>Improves focus and concentration</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-600 mr-2">•</span>
                      <span>Promotes better sleep quality</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          )}
          
          <div className="mt-6 flex justify-end">
            <button
              onClick={onClose}
              className="bg-purple-600 text-white px-6 py-2 rounded-md hover:bg-purple-700 transition-colors"
            >
              Close Practice
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}