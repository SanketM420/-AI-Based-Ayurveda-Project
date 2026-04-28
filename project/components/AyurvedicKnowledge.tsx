'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/contexts/LanguageContext';

export default function AyurvedicKnowledge() {
  const { language } = useLanguage();
  const [activeSection, setActiveSection] = useState('doshas');

  const sections = [
    { id: 'doshas', title: language === 'kannada' ? 'ದೋಷಗಳು' : 'Doshas' },
    { id: 'principles', title: language === 'kannada' ? 'ತತ್ವಗಳು' : 'Principles' },
    { id: 'seasonal', title: language === 'kannada' ? 'ಋತುವಿನ' : 'Seasonal' },
    { id: 'herbs', title: language === 'kannada' ? 'ಹಾಸುಗಳು' : 'Herbs' }
  ];

  const getContent = () => {
    switch (activeSection) {
      case 'doshas':
        return {
          title: language === 'kannada' ? 'ಮೂರು ಮೂಲಭೂತ ದೋಷಗಳು' : 'The Three Fundamental Doshas',
          content: language === 'kannada' ? 
            `ಆಯುರ್ವೇದವು ಮೂರು ಮೂಲಭೂತ ಶಕ್ತಿಗಳನ್ನು ಗುರುತಿಸುತ್ತದೆ - ವಾತ, ಪಿತ್ತ ಮತ್ತು ಕಫ. ಈ ಮೂರೂ ನಿಮ್ಮ ದೇಹ, ಮನಸ್ಸು ಮತ್ತು ಆತ್ಮೆಯನ್ನು ನಿಯಂತ್ರಿಸುತ್ತವೆ.

            ವಾತ (Air & Space): ಚಲನೆಯನ್ನು ನಿಯಂತ್ರಿಸುತ್ತದೆ. ಸಮತೋಲನದಲ್ಲಿದ್ದಾಗ ಸೃಜನಶೀಲತೆ ಮತ್ತು ಚೈತನ್ಯವನ್ನು ಉತ್ತೇಜಿಸುತ್ತದೆ.
            
            ಪಿತ್ತ (Fire & Water): ಜೀರ್ಣಕ್ರಿಯೆ ಮತ್ತು ಚಯಾಪಚಯವನ್ನು ನಿಯಂತ್ರಿಸುತ್ತದೆ. ಸಮತೋಲನದಲ್ಲಿದ್ದಾಗ ಬುದ್ಧಿವಂತಿಕೆ ಮತ್ತು ಉತ್ತಮ ಜೀರ್ಣಕ್ರಿಯೆಯನ್ನು ಉತ್ತೇಜಿಸುತ್ತದೆ.
            
            ಕಫ (Earth & Water): ರಚನೆ ಮತ್ತು ರೋಗನಿರೋಧಕ ಶಕ್ತಿಯನ್ನು ಒದಗಿಸುತ್ತದೆ. ಸಮತೋಲನದಲ್ಲಿದ್ದಾಗ ಶಕ್ತಿ ಮತ್ತು ಸ್ಥಿರತೆಯನ್ನು ಉತ್ತೇಜಿಸುತ್ತದೆ.` :
            `Ayurveda identifies three fundamental energies - Vata, Pitta, and Kapha. These three govern your body, mind, and spirit.

            Vata (Air & Space): Governs movement. When balanced, it promotes creativity and vitality.
            
            Pitta (Fire & Water): Controls digestion and metabolism. When balanced, it promotes intelligence and good digestion.
            
            Kapha (Earth & Water): Provides structure and immunity. When balanced, it promotes strength and stability.`
        };
      case 'principles':
        return {
          title: language === 'kannada' ? 'ಆಯುರ್ವೇದಿಕ ತತ್ವಗಳು' : 'Ayurvedic Principles',
          content: language === 'kannada' ? 
            `ಆಯುರ್ವೇದವು ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ಸಂವಿಧಾನವನ್ನು ಗುರುತಿಸುವ ಮೂಲಕ ವೈಯಕ್ತಿಕ ಆರೋಗ್ಯ ಮಾರ್ಗದರ್ಶನವನ್ನು ಒದಗಿಸುತ್ತದೆ.

            1. ಆಹಾರ: ನಿಮ್ಮ ದೋಷಕ್ಕೆ ಅನುಗುಣವಾಗಿ ತಿನ್ನಿ, 6 ರುಚಿಗಳನ್ನು ಸೇರಿಸಿ.
            
            2. ಜೀವನಶೈಲಿ: ನಿಯಮಿತ ದಿನಚರಿಯನ್ನು ಕಾಪಾಡಿ, ಸಮತೋಲನವನ್ನು ಕಾಪಾಡಿ.
            
            3. ಧ್ಯಾನ: ಮಾನಸಿಕ ಸಮತೋಲನಕ್ಕಾಗಿ ದೈನಂದಿನ ಧ್ಯಾನವನ್ನು ಅಭ್ಯಾಸ ಮಾಡಿ.
            
            4. ವ್ಯಾಯಾಮ: ನಿಮ್ಮ ದೋಷಕ್ಕೆ ಅನುಗುಣವಾದ ವ್ಯಾಯಾಮವನ್ನು ಆಯ್ಕೆ ಮಾಡಿ.` :
            `Ayurveda provides personalized health guidance by identifying your individual constitution.

            1. Diet: Eat according to your dosha, include all 6 tastes.
            
            2. Lifestyle: Maintain regular routines, preserve balance.
            
            3. Meditation: Practice daily meditation for mental equilibrium.
            
            4. Exercise: Choose exercise appropriate for your dosha.`
        };
      case 'seasonal':
        return {
          title: language === 'kannada' ? 'ಋತುವಿನ ಆಯುರ್ವೇದಿಕ ಜೀವನ' : 'Seasonal Ayurvedic Living',
          content: language === 'kannada' ? 
            `ಋತುಗಳು ನಿಮ್ಮ ದೋಷಗಳನ್ನು ಪ್ರಭಾವಿಸುತ್ತವೆ. ಅವುಗಳಿಗೆ ಅನುಗುಣವಾಗಿ ನಿಮ್ಮ ಜೀವನಶೈಲಿಯನ್ನು ಹೊಂದಿಸಿಕೊಳ್ಳಿ.

            ಬಸಂತ (ಕಫ ಋತು): ಡಿಟಾಕ್ಸ್ ಮಾಡಿ ಮತ್ತು ಶಕ್ತಿಯನ್ನು ಹೆಚ್ಚಿಸಿ. ಲಘು ಆಹಾರಗಳನ್ನು ತಿನ್ನಿ.
            
            ಬೇಸಿಗೆ (ಪಿತ್ತ ಋತು): ತಂಪಾಗಿರಿ ಮತ್ತು ಶಾಂತವಾಗಿರಿ. ತಂಪಾಗಿಸುವ ಆಹಾರಗಳನ್ನು ತಿನ್ನಿ.
            
            ಶರತ್ಕಾಲ/ಶಿಶಿರ (ವಾತ ಋತು): ಬೆಚ್ಚಗಿನ, ಪೋಷಕ ಆಹಾರವನ್ನು ತಿನ್ನಿ. ನಿಯಮಿತ ದಿನಚರಿಯನ್ನು ಕಾಪಾಡಿ.` :
            `Seasons affect your doshas. Adjust your lifestyle accordingly.

            Spring (Kapha season): Detox and energize. Eat light foods.
            
            Summer (Pitta season): Stay cool and calm. Eat cooling foods.
            
            Fall/Winter (Vata season): Warm, nourishing foods. Maintain regular routines.`
        };
      case 'herbs':
        return {
          title: language === 'kannada' ? 'ಸಾಮಾನ್ಯ ಆಯುರ್ವೇದಿಕ ಹಾಸುಗಳು' : 'Common Ayurvedic Herbs',
          content: language === 'kannada' ? 
            `ಆಯುರ್ವೇದವು ಹಲವಾರು ಹೆಚ್ಚುವರಿ ಆರೋಗ್ಯಕ್ಕಾಗಿ ಹಾಸುಗಳನ್ನು ಬಳಸುತ್ತದೆ.

            ಅಶ್ವಗಂಧೆ: ಒತ್ತಡ ಮತ್ತು ಶಕ್ತಿಗಾಗಿ.
            
            ಅರಿಶಿನ: ಹೋರಣೆಗಾಗಿ ಮತ್ತು ಜೀರ್ಣಕ್ರಿಯೆಗಾಗಿ.
            
            ತ್ರಿಫಲಾ: ಜೀರ್ಣಕ್ರಿಯೆ ಮತ್ತು ವಿಸರ್ಜನೆಗಾಗಿ.
            
            ಬ್ರಹ್ಮಿ: ಮಾನಸಿಕ ಸ್ಪಷ್ಟತೆಗಾಗಿ.
            
            ನೀಮ್: ಚರ್ಮ ಆರೋಗ್ಯಕ್ಕಾಗಿ.
            
            ತುಲಸಿ: ರೋಗನಿರೋಧಕ ಶಕ್ತಿಗಾಗಿ.` :
            `Ayurveda uses various herbs for enhanced health.

            Ashwagandha: For stress and energy.
            
            Turmeric: For inflammation and digestion.
            
            Triphala: For digestion and elimination.
            
            Brahmi: For mental clarity.
            
            Neem: For skin health.
            
            Tulsi: For immunity.`
        };
      default:
        return {
          title: '',
          content: ''
        };
    }
  };

  const { title, content } = getContent();

  return (
    <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6">
      <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-3 sm:mb-4">
        {language === 'kannada' ? 'ಆಯುರ್ವೇದಿಕ ಜ್ಞಾನ' : 'Ayurvedic Knowledge'}
      </h2>
      
      {/* Section Tabs */}
      <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-4 sm:mb-6">
        {sections.map((section) => (
          <button
            key={section.id}
            className={`px-2 py-1 sm:px-3 sm:py-1 rounded-full text-xs sm:text-sm font-medium ${
              activeSection === section.id
                ? 'bg-green-500 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
            onClick={() => setActiveSection(section.id)}
          >
            {section.title}
          </button>
        ))}
      </div>
      
      {/* Content */}
      <div className="prose max-w-none">
        <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-2 sm:mb-3">{title}</h3>
        <div className="text-gray-700 text-sm sm:text-base whitespace-pre-line">
          {content}
        </div>
      </div>
      
      {/* Call to Action */}
      <div className="mt-4 sm:mt-6 p-3 sm:p-4 bg-green-50 rounded-lg">
        <p className="text-green-800 text-xs sm:text-sm">
          {language === 'kannada' ? 
            'ಆಯುರ್ವೇದದ ಬಗ್ಗೆ ಹೆಚ್ಚಿನ ಮಾಹಿತಿಗಾಗಿ ನಮ್ಮ AI ಸಹಾಯಕರನ್ನು ಕೇಳಿ ಅಥವಾ ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ದೋಷ ವಿಶ್ಲೇಷಣೆಗಾಗಿ ಮೌಲ್ಯಮಾಪನವನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ.' :
            'Ask our AI assistant for more information about Ayurveda or complete an assessment for your personalized dosha analysis.'}
        </p>
      </div>
    </div>
  );
}