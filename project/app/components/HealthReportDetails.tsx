"use client";

import { useState } from 'react';

interface AssessmentResults {
  percentages: {
    vata: number;
    pitta: number;
    kapha: number;
  };
  primaryDosha: string;
  completedAt: string;
  wellnessScore: number;
  riskLevel: string;
  cancerStatusComment?: string;
}

interface HealthReportDetailsProps {
  report: AssessmentResults;
  onClose: () => void;
}

export default function HealthReportDetails({ report, onClose }: HealthReportDetailsProps) {
  const [activeTab, setActiveTab] = useState('analysis');

  const getDoshaDescription = (primaryDosha: string) => {
    switch (primaryDosha) {
      case 'vata':
        return "You have a Vata constitution, which means you're naturally creative and energetic, with a quick mind and active lifestyle. You may be prone to anxiety and digestive irregularities.";
      case 'pitta':
        return "You have a Pitta constitution, which means you're naturally driven and focused, with strong digestion and leadership qualities. You may be prone to anger and heat-related imbalances.";
      case 'kapha':
        return "You have a Kapha constitution, which means you're naturally calm and stable, with strong immunity and endurance. You may be prone to weight gain and sluggishness.";
      default:
        return "You have a mixed constitution with balanced doshas.";
    }
  };

  const getDoshaRecommendations = (primaryDosha: string) => {
    switch (primaryDosha) {
      case 'vata':
        return [
          "Focus on warm, cooked foods to balance Vata energy",
          "Establish regular meal times and sleep schedule",
          "Practice grounding yoga poses like Mountain Pose",
          "Include healthy fats like ghee in your diet",
          "Avoid cold, raw foods and excessive travel"
        ];
      case 'pitta':
        return [
          "Emphasize cooling, hydrating foods to balance Pitta",
          "Avoid spicy, sour, and overly salty foods",
          "Practice calming yoga poses like Forward Folds",
          "Engage in cooling breathing exercises",
          "Maintain a peaceful, moderate lifestyle"
        ];
      case 'kapha':
        return [
          "Choose light, warm, and stimulating foods",
          "Avoid heavy, oily, and sweet foods",
          "Engage in regular, vigorous exercise",
          "Practice energizing yoga poses like Sun Salutations",
          "Maintain an active, stimulating routine"
        ];
      default:
        return [
          "Maintain balance through all six tastes",
          "Follow a regular daily routine",
          "Practice a balanced yoga routine",
          "Eat according to the season",
          "Listen to your body's needs"
        ];
    }
  };

  const recommendations = getDoshaRecommendations(report.primaryDosha);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold text-gray-800">Detailed Health Report</h3>
            <button 
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 text-2xl"
            >
              ×
            </button>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 mb-6">
            <div className="bg-green-50 rounded-lg p-4 text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">{report.wellnessScore || 78}</div>
              <p className="text-sm text-gray-600">Wellness Score</p>
            </div>
            <div className="bg-blue-50 rounded-lg p-4 text-center">
              <div className="text-lg font-bold text-blue-600 mb-2">{report.primaryDosha.charAt(0).toUpperCase() + report.primaryDosha.slice(1)}</div>
              <p className="text-sm text-gray-600">Primary Dosha</p>
            </div>
            <div className="bg-orange-50 rounded-lg p-4 text-center">
              <div className="text-lg font-bold text-orange-600 mb-2">{report.riskLevel || 'Low'}</div>
              <p className="text-sm text-gray-600">Risk Level</p>
            </div>
          </div>
          
          {report.cancerStatusComment && (
            <div className="bg-purple-50 rounded-lg p-4 mb-6 border border-purple-200">
              <h4 className="font-semibold text-purple-800 mb-2">Cancer Risk Status</h4>
              <p className="text-purple-700">{report.cancerStatusComment}</p>
            </div>
          )}
          
          <div className="flex space-x-4 mb-6 border-b">
            {['analysis', 'recommendations', 'history'].map((tab) => (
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
          
          {activeTab === 'analysis' && (
            <div className="space-y-6">
              <div>
                <h4 className="text-xl font-bold text-gray-800 mb-4">Constitution Analysis</h4>
                <p className="text-gray-700 mb-4">{getDoshaDescription(report.primaryDosha)}</p>
                
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <h5 className="font-semibold text-gray-800 mb-3">Dosha Distribution</h5>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-gray-700">Vata: {report.percentages.vata}%</span>
                        <span className="text-sm text-gray-500">Element: Air & Ether</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-purple-500 h-2 rounded-full" 
                          style={{ width: `${report.percentages.vata}%` }}
                        ></div>
                      </div>
                    </div>
                    
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-gray-700">Pitta: {report.percentages.pitta}%</span>
                        <span className="text-sm text-gray-500">Element: Fire & Water</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-orange-500 h-2 rounded-full" 
                          style={{ width: `${report.percentages.pitta}%` }}
                        ></div>
                      </div>
                    </div>
                    
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-gray-700">Kapha: {report.percentages.kapha}%</span>
                        <span className="text-sm text-gray-500">Element: Earth & Water</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-green-500 h-2 rounded-full" 
                          style={{ width: `${report.percentages.kapha}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-yellow-50 rounded-lg p-4">
                <h5 className="font-semibold text-gray-800 mb-2">Key Insights</h5>
                <ul className="text-gray-700 space-y-2">
                  <li className="flex items-start">
                    <span className="text-yellow-600 mr-2">•</span>
                    <span>Your {report.primaryDosha.charAt(0).toUpperCase() + report.primaryDosha.slice(1)} constitution is your natural state</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-yellow-600 mr-2">•</span>
                    <span>Balance is achieved when all three doshas are in harmony</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-yellow-600 mr-2">•</span>
                    <span>Lifestyle factors can increase or decrease any dosha</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-yellow-600 mr-2">•</span>
                    <span>Seasonal changes naturally affect your dosha balance</span>
                  </li>
                </ul>
              </div>
            </div>
          )}
          
          {activeTab === 'recommendations' && (
            <div className="space-y-6">
              <div>
                <h4 className="text-xl font-bold text-gray-800 mb-4">Personalized Recommendations</h4>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white rounded-lg p-4 shadow-sm">
                    <h5 className="font-semibold text-gray-800 mb-3">Dietary Guidelines</h5>
                    <ul className="text-gray-700 space-y-2">
                      {recommendations.slice(0, 3).map((rec, index) => (
                        <li key={index} className="flex items-start">
                          <span className="text-green-600 mr-2">✓</span>
                          <span>{rec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="bg-white rounded-lg p-4 shadow-sm">
                    <h5 className="font-semibold text-gray-800 mb-3">Lifestyle Practices</h5>
                    <ul className="text-gray-700 space-y-2">
                      {recommendations.slice(3).map((rec, index) => (
                        <li key={index} className="flex items-start">
                          <span className="text-green-600 mr-2">✓</span>
                          <span>{rec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
              
              <div className="bg-purple-50 rounded-lg p-4">
                <h5 className="font-semibold text-gray-800 mb-3">Seasonal Adjustments</h5>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="bg-white rounded-lg p-3">
                    <h6 className="font-medium text-gray-800 mb-2">Spring (Kapha Season)</h6>
                    <p className="text-sm text-gray-600">Light, warm, dry foods; increase activity</p>
                  </div>
                  <div className="bg-white rounded-lg p-3">
                    <h6 className="font-medium text-gray-800 mb-2">Summer (Pitta Season)</h6>
                    <p className="text-sm text-gray-600">Cool, hydrating foods; avoid heat</p>
                  </div>
                  <div className="bg-white rounded-lg p-3">
                    <h6 className="font-medium text-gray-800 mb-2">Fall/Winter (Vata Season)</h6>
                    <p className="text-sm text-gray-600">Warm, grounding foods; establish routine</p>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          {activeTab === 'history' && (
            <div className="space-y-6">
              <div>
                <h4 className="text-xl font-bold text-gray-800 mb-4">Progress Tracking</h4>
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <h5 className="font-semibold text-gray-800">Wellness Trends</h5>
                    <span className="text-sm text-gray-500">Last 30 days</span>
                  </div>
                  <div className="h-32 flex items-end space-x-2">
                    {[72, 75, 76, 78, 77, 79, 80, 82].map((score, index) => (
                      <div key={index} className="flex flex-col items-center flex-1">
                        <div 
                          className="w-full bg-green-500 rounded-t hover:bg-green-600 transition-colors"
                          style={{ height: `${(score / 100) * 100}%` }}
                        ></div>
                        <span className="text-xs text-gray-500 mt-1">W{index + 1}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <h5 className="font-semibold text-gray-800 mb-3">Areas for Improvement</h5>
                  <ul className="text-gray-700 space-y-2">
                    <li className="flex items-start">
                      <span className="text-red-500 mr-2">•</span>
                      <span>Digestive health: Focus on regular meal times</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-500 mr-2">•</span>
                      <span>Sleep quality: Establish consistent bedtime routine</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-500 mr-2">•</span>
                      <span>Stress management: Practice daily meditation</span>
                    </li>
                  </ul>
                </div>
                
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <h5 className="font-semibold text-gray-800 mb-3">Strengths</h5>
                  <ul className="text-gray-700 space-y-2">
                    <li className="flex items-start">
                      <span className="text-green-500 mr-2">•</span>
                      <span>Regular exercise routine</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-500 mr-2">•</span>
                      <span>Balanced diet with variety</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-500 mr-2">•</span>
                      <span>Good hydration habits</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          )}
          
          <div className="mt-6 flex justify-end">
            <button
              onClick={onClose}
              className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 transition-colors"
            >
              Close Report
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}