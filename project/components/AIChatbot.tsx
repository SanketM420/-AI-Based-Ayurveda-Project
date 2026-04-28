"use client";

import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, User, Minimize2, Maximize2, Navigation } from 'lucide-react';
import { useLanguage } from '@/lib/contexts/LanguageContext';
import Link from 'next/link';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

export default function AIChatbot() {
  const { language, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: language === 'kannada' ? 
        'ನಮಸ್ತೆ! 🙏 ನಿಮ್ಮ ಆಯುರ್ವೇದಿಕ ಆರೋಗ್ಯ ಪ್ರಯಾಣಕ್ಕೆ ಸ್ವಾಗತ. ದೋಷಗಳು, ಆರೋಗ್ಯ ಸಲಹೆಗಳು, ಆಹಾರ ಶಿಫಾರಸುಗಳು ಮತ್ತು ನಿಮ್ಮ ಆರೋಗ್ಯ ಪ್ರಯಾಣದ ಬಗ್ಗೆ ನನಗೆ ಪ್ರಶ್ನೆಗಳಿದ್ದರೆ ನಾನು ಸಹಾಯ ಮಾಡುತ್ತೇನೆ. ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?' :
        'Namaste! 🙏 I\'m your Ayurvedic AI assistant. I can help you with questions about doshas, wellness tips, diet recommendations, and your health journey. How can I assist you today?',
      sender: 'ai',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getAIResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase();
    
    // Navigation guidance
    if (message.includes('navigate') || message.includes('go to') || message.includes('find') || message.includes('where is') || message.includes('how to go')) {
      if (message.includes('dashboard') || message.includes('home')) {
        return language === 'kannada' ? 
          'ನಿಮ್ಮ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಹೋಗಲು, ನಾನು ನಿಮಗೆ ಮಾರ್ಗದರ್ಶನ ನೀಡಬಲ್ಲೆ. ನೀವು ಮುಖ್ಯ ಪುಟದಲ್ಲಿದ್ದರೆ, ಮೇಲಿನ ಮೆನುವಿನಲ್ಲಿ "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್" ಅನ್ನು ಕ್ಲಿಕ್ ಮಾಡಿ. ನೀವು ಬೇರೊಂದು ಪುಟದಲ್ಲಿದ್ದರೆ, ಮೇಲಿನ ಬಲಭಾಗದಲ್ಲಿರುವ ಮನೆಯ ಐಕಾನ್ ಅನ್ನು ಕ್ಲಿಕ್ ಮಾಡಿ.' :
          'To navigate to your dashboard, I can guide you. If you\'re on the main page, click "Dashboard" in the top menu. If you\'re on another page, click the home icon at the top right.';
      }
      
      if (message.includes('profile')) {
        return language === 'kannada' ? 
          'ನಿಮ್ಮ ಪ್ರೊಫೈಲ್ ಪುಟಕ್ಕೆ ಹೋಗಲು, ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ನ ಎಡಭಾಗದ ಪಟ್ಟಿಯಲ್ಲಿ "ಪ್ರೊಫೈಲ್" ಅನ್ನು ಕ್ಲಿಕ್ ಮಾಡಿ ಅಥವಾ ಮೇಲಿನ ಬಲಭಾಗದಲ್ಲಿರುವ ಬಳಕೆದಾರ ಐಕಾನ್ ಅನ್ನು ಕ್ಲಿಕ್ ಮಾಡಿ.' :
          'To go to your profile page, click "Profile" in the left sidebar of the dashboard, or click the user icon at the top right.';
      }
      
      if (message.includes('settings')) {
        return language === 'kannada' ? 
          'ಸೆಟ್ಟಿಂಗ್‌ಗಳಿಗೆ ಹೋಗಲು, ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ನ ಎಡಭಾಗದ ಪಟ್ಟಿಯಲ್ಲಿ "ಸೆಟ್ಟಿಂಗ್‌ಗಳು" ಅನ್ನು ಕ್ಲಿಕ್ ಮಾಡಿ ಅಥವಾ ಮೇಲಿನ ಬಲಭಾಗದಲ್ಲಿರುವ ಗಿಯರ್ ಐಕಾನ್ ಅನ್ನು ಕ್ಲಿಕ್ ಮಾಡಿ.' :
          'To go to settings, click "Settings" in the left sidebar of the dashboard, or click the gear icon at the top right.';
      }
      
      if (message.includes('diet') || message.includes('food')) {
        return language === 'kannada' ? 
          'ನಿಮ್ಮ ಆಹಾರ ಯೋಜನೆಗೆ ಹೋಗಲು, ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ನ ಎಡಭಾಗದ ಪಟ್ಟಿಯಲ್ಲಿ "ಆಹಾರ ಯೋಜನೆ" ಅನ್ನು ಕ್ಲಿಕ್ ಮಾಡಿ. ನೀವು ದೈನಿಕ ಆಹಾರ ಶಿಫಾರಸುಗಳನ್ನು ನೋಡಲು ಬಯಸುತ್ತೀರಾ? ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?' :
          'To go to your diet plan, click "Diet Plan" in the left sidebar of the dashboard. Would you like to see daily diet recommendations? How can I help you?';
      }
      
      if (message.includes('yoga') || message.includes('wellness')) {
        return language === 'kannada' ? 
          'ಯೋಗ ಮತ್ತು ಆರೋಗ್ಯಕ್ಕಾಗಿ, ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ನ ಎಡಭಾಗದ ಪಟ್ಟಿಯಲ್ಲಿ "ಯೋಗ ಮತ್ತು ಆರೋಗ್ಯ" ಅನ್ನು ಕ್ಲಿಕ್ ಮಾಡಿ. ನೀವು ದೈನಿಕ ಯೋಗ ಅಭ್ಯಾಸಗಳನ್ನು ನೋಡಲು ಬಯಸುತ್ತೀರಾ?' :
          'For yoga and wellness, click "Yoga & Wellness" in the left sidebar of the dashboard. Would you like to see daily yoga practices?';
      }
      
      if (message.includes('health') || message.includes('reports')) {
        return language === 'kannada' ? 
          'ಆರೋಗ್ಯ ವರದಿಗಳಿಗೆ ಹೋಗಲು, ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ನ ಎಡಭಾಗದ ಪಟ್ಟಿಯಲ್ಲಿ "ಆರೋಗ್ಯ ವರದಿಗಳು" ಅನ್ನು ಕ್ಲಿಕ್ ಮಾಡಿ. ನಿಮ್ಮ ದೋಷ ವಿಶ್ಲೇಷಣೆ ಮತ್ತು ಆರೋಗ್ಯ ಮುನ್ಸೂಚನೆಗಳನ್ನು ಇಲ್ಲಿ ಕಾಣಬಹುದು.' :
          'To go to health reports, click "Health Reports" in the left sidebar of the dashboard. You can view your dosha analysis and health predictions here.';
      }
      
      if (message.includes('assessment') || message.includes('analysis')) {
        return language === 'kannada' ? 
          'ಆರೋಗ್ಯ ಮೌಲ್ಯಮಾಪನಕ್ಕಾಗಿ, ಮೇಲಿನ ಮೆನುವಿನಲ್ಲಿ "ಆರೋಗ್ಯ ವಿಶ್ಲೇಷಣೆ" ಅನ್ನು ಕ್ಲಿಕ್ ಮಾಡಿ. ನೀವು ಹೊಸ ಮೌಲ್ಯಮಾಪನವನ್ನು ಪ್ರಾರಂಭಿಸಲು ಬಯಸುತ್ತೀರಾ ಅಥವಾ ಹಿಂದಿನ ಫಲಿತಾಂಶಗಳನ್ನು ನೋಡಲು ಬಯಸುತ್ತೀರಾ?' :
          'For health assessment, click "Health Analysis" in the top menu. Would you like to start a new assessment or view previous results?';
      }
    }
    
    // Daily diet plan suggestions
    if (message.includes('daily diet') || (message.includes('diet') && message.includes('plan')) || (message.includes('daily') && message.includes('food'))) {
      return language === 'kannada' ? 
        'ನಿಮ್ಮ ದೈನಿಕ ಆಹಾರ ಯೋಜನೆಯನ್ನು ನಾನು ಸಲಹೆ ಮಾಡಬಲ್ಲೆ! ನಿಮ್ಮ ದೋಷಕ್ಕೆ ಅನುಗುಣವಾಗಿ:\n\nವಾತ ಪ್ರಕಾರದವರಿಗೆ: ಬೆಚ್ಚಗಿನ ಊಟಗಳು, ಓಟ್ಸ್, ಹಣ್ಣುಗಳು, ಸೌಮ್ಯ ಯೋಗ ಅಭ್ಯಾಸಗಳು.\nಪಿತ್ತ ಪ್ರಕಾರದವರಿಗೆ: ತಂಪಾದ ಊಟಗಳು, ಹಸಿರು ಸೊಪ್ಪು ಸಲತಿ, ಕುಂಬಳಕಾಯಿ, ತಂಪಾಗಿಸುವ ಹಾಸುಗಳು.\nಕಫ ಪ್ರಕಾರದವರಿಗೆ: ಹಗುರವಾದ ಊಟಗಳು, ಕಾಳು ಮತ್ತು ಹುಳಿಯುಕ್ತ ಆಹಾರಗಳು, ಉದ್ದೇಶಪೂರ್ಣ ವ್ಯಾಯಾಮ.\n\nನಿಮ್ಮ ದೋಷ ಪ್ರಕಾರವನ್ನು ತಿಳಿದುಕೊಳ್ಳಲು ಮೌಲ್ಯಮಾಪನವನ್ನು ಪೂರ್ಣಗೊಳಿಸಿದರೆ ನಾನು ಹೆಚ್ಚಿನ ನಿಖರವಾದ ಶಿಫಾರಸುಗಳನ್ನು ನೀಡಬಲ್ಲೆ.' :
        'I can suggest a daily diet plan for you! Based on your dosha:\n\nFor Vata types: Warm meals, oats, fruits, gentle yoga practices.\nFor Pitta types: Cooling foods, leafy greens, cucumber, cooling herbs.\nFor Kapha types: Light meals, bitter and astringent foods, vigorous exercise.\n\nComplete an assessment to know your dosha type for more specific recommendations.';
    }
    
    // Ayurveda basics
    if (message.includes('what is ayurveda') || message.includes('ayurveda')) {
      return language === 'kannada' ? 
        'ಆಯುರ್ವೇದವು ಪ್ರಾಚೀನ ಭಾರತೀಯ ವೈದ್ಯ ವ್ಯವಸ್ಥೆಯಾಗಿದ್ದು, ನಿಮ್ಮ ದೇಹ, ಮನಸ್ಸು ಮತ್ತು ಆತ್ಮೆಯನ್ನು ಸಮತೋಲನಗೊಳಿಸುವ ಮೂಲಕ ಆರೋಗ್ಯವನ್ನು ಉಳಿಸುವ ಪದ್ಧತಿಯಾಗಿದೆ. ಇದು ಮೂರು ಮೂಲಭೂತ ಶಕ್ತಿಗಳು - ವಾತ, ಪಿತ್ತ ಮತ್ತು ಕಫ - ಅವುಗಳನ್ನು ಗುರುತಿಸುತ್ತದೆ, ಇವುಗಳು ನಿಮ್ಮ ಸ್ವಭಾವ, ಆರೋಗ್ಯ ಮತ್ತು ರೋಗಗಳ ಸ್ವಭಾವವನ್ನು ನಿರ್ಧರಿಸುತ್ತವೆ. ಆಯುರ್ವೇದವು ಪ್ರತಿಯೊಬ್ಬರಿಗೂ ವೈಯಕ್ತಿಕ ಆರೋಗ್ಯ ಮಾರ್ಗದರ್ಶನವನ್ನು ಒದಗಿಸುತ್ತದೆ.' :
        'Ayurveda is an ancient Indian medical system that focuses on maintaining health by balancing your body, mind, and spirit. It identifies three fundamental energies - Vata, Pitta, and Kapha - which determine your nature, health, and disease tendencies. Ayurveda provides personalized health guidance for each individual.';
    }
    
    // Vata information
    if (message.includes('vata') || message.includes('vatta')) {
      return language === 'kannada' ? 
        'ವಾತ ದೋಷವು ಚಲನೆಯನ್ನು ನಿಯಂತ್ರಿಸುತ್ತದೆ ಮತ್ತು ವಾಯು ಮತ್ತು ಆಕಾಶ ಅಂಶಗಳಿಂದ ಕೂಡಿದೆ. ಸಮತೋಲನದಲ್ಲಿದ್ದಾಗ, ಇದು ಸೃಜನಶೀಲತೆ ಮತ್ತು ಚೈತನ್ಯವನ್ನು ಉತ್ತೇಜಿಸುತ್ತದೆ. ವಾತವನ್ನು ಸಮತೋಲನಗೊಳಿಸಲು: ಬೆಚ್ಚಗಿನ, ಬೇಯಿಸಿದ ಆಹಾರವನ್ನು ತಿನ್ನಿ, ನಿಯಮಿತ ದಿನಚರಿಯನ್ನು ಕಾಪಾಡಿ, ಸೌಮ್ಯ ಯೋಗವನ್ನು ಅಭ್ಯಾಸ ಮಾಡಿ ಮತ್ತು ಸಾಕಷ್ಟು ವಿಶ್ರಾಂತಿ ಪಡೆಯಿರಿ.' :
        'Vata dosha governs movement and is composed of air and space elements. When balanced, it promotes creativity and vitality. To balance Vata: eat warm, cooked foods, maintain regular routines, practice gentle yoga, and get adequate rest. Avoid cold, dry, and raw foods.';
    }
    
    // Pitta information
    if (message.includes('pitta')) {
      return language === 'kannada' ? 
        'ಪಿತ್ತ ದೋಷವು ಜೀರ್ಣಕ್ರಿಯೆ ಮತ್ತು ಚಯಾಪಚಯವನ್ನು ನಿಯಂತ್ರಿಸುತ್ತದೆ, ಅಗ್ನಿ ಮತ್ತು ಜಲ ಅಂಶಗಳಿಂದ ಕೂಡಿದೆ. ಸಮತೋಲನದಲ್ಲಿದ್ದಾಗ, ಇದು ಬುದ್ಧಿವಂತಿಕೆ ಮತ್ತು ಉತ್ತಮ ಜೀರ್ಣಕ್ರಿಯೆಯನ್ನು ಉತ್ತೇಜಿಸುತ್ತದೆ. ಪಿತ್ತವನ್ನು ಸಮತೋಲನಗೊಳಿಸಲು: ತಂಪಾಗಿಸುವ ಆಹಾರವನ್ನು ತಿನ್ನಿ, ಮಸಾಲೆಯುಕ್ತ ಮತ್ತು ಆಮ್ಲೀಯ ಆಹಾರವನ್ನು ತಪ್ಪಿಸಿ, ಮಧ್ಯಮ ವ್ಯಾಯಾಮವನ್ನು ಅಭ್ಯಾಸ ಮಾಡಿ ಮತ್ತು ಒತ್ತಡವನ್ನು ನಿರ್ವಹಿಸಿ.' :
        'Pitta dosha controls digestion and metabolism, composed of fire and water elements. When balanced, it promotes intelligence and good digestion. To balance Pitta: eat cooling foods, avoid spicy and acidic foods, practice moderate exercise, and manage stress. Stay cool and calm.';
    }
    
    // Kapha information
    if (message.includes('kapha')) {
      return language === 'kannada' ? 
        'ಕಫ ದೋಷವು ರಚನೆ ಮತ್ತು ರೋಗನಿರೋಧಕ ಶಕ್ತಿಯನ್ನು ಒದಗಿಸುತ್ತದೆ, ಭೂಮಿ ಮತ್ತು ಜಲ ಅಂಶಗಳಿಂದ ಕೂಡಿದೆ. ಸಮತೋಲನದಲ್ಲಿದ್ದಾಗ, ಇದು ಶಕ್ತಿ ಮತ್ತು ಸ್ಥಿರತೆಯನ್ನು ಉತ್ತೇಜಿಸುತ್ತದೆ. ಕಫವನ್ನು ಸಮತೋಲನಗೊಳಿಸಲು: ಹಗುರವಾದ, ಬೆಚ್ಚಗಿನ ಆಹಾರವನ್ನು ತಿನ್ನಿ, ಹುರುಪಿನ ವ್ಯಾಯಾಮದಲ್ಲಿ ತೊಡಗಿಸಿಕೊಳ್ಳಿ, ಭಾರವಾದ ಮತ್ತು ಎಣ್ಣೆಯುಕ್ತ ಆಹಾರವನ್ನು ತಪ್ಪಿಸಿ ಮತ್ತು ಸಕ್ರಿಯ ಜೀವನಶೈಲಿಯನ್ನು ಕಾಪಾಡಿ.' :
        'Kapha dosha provides structure and immunity, composed of earth and water elements. When balanced, it promotes strength and stability. To balance Kapha: eat light, warm foods, engage in vigorous exercise, avoid heavy and oily foods, and maintain an active lifestyle.';
    }
    
    // Diet and food recommendations
    if (message.includes('diet') || message.includes('food') || message.includes('eat')) {
      return language === 'kannada' ? 
        'ಆಯುರ್ವೇದಿಕ ಆಹಾರ ತತ್ವಗಳು: ನಿಮ್ಮ ದೋಷಕ್ಕೆ ಅನುಗುಣವಾಗಿ ತಿನ್ನಿ, 6 ರುಚಿಗಳನ್ನು (ಸಿಹಿ, ಹುಳಿ, ಉಪ್ಪು, ಕಾರು, ಕಾಳು, ಹೇಳು) ಸೇರಿಸಿ, ಜೀರ್ಣಾಗ್ನಿ ಹೆಚ್ಚಿರುವಾಗ ಮಧ್ಯಾಹ್ನದಲ್ಲಿ ದೊಡ್ಡ ಊಟವನ್ನು ತಿನ್ನಿ, ಊಟದೊಂದಿಗೆ ತಣ್ಣನೆಯ ಪಾನೀಯಗಳನ್ನು ತಪ್ಪಿಸಿ, ಮತ್ತು ಶಾಂತವಾದ ವಾತಾವರಣದಲ್ಲಿ ತಿನ್ನಿ. ನಿಮ್ಮ ದೈನಿಕ ಆಹಾರ ಯೋಜನೆಯನ್ನು ನೋಡಲು "ದೈನಿಕ ಆಹಾರ ಯೋಜನೆ" ಎಂದು ಕೇಳಿ.' :
        'Ayurvedic diet principles: Eat according to your dosha, include all 6 tastes (sweet, sour, salty, pungent, bitter, astringent), eat your largest meal at lunch when digestive fire is strongest, avoid cold drinks with meals, and eat in a peaceful environment. Ask me about "daily diet plan" for specific recommendations.';
    }
    
    // Stress and mental wellness
    if (message.includes('stress') || message.includes('anxiety') || message.includes('mental')) {
      return language === 'kannada' ? 
        'ಮಾನಸಿಕ ಆರೋಗ್ಯಕ್ಕಾಗಿ ಆಯುರ್ವೇದ: ದೈನಂದಿನ ಧ್ಯಾನವನ್ನು ಅಭ್ಯಾಸ ಮಾಡಿ, ನಿಯಮಿತ ದಿನಚರಿಯನ್ನು ಕಾಪಾಡಿ, ಬ್ರಹ್ಮಿ ಮತ್ತು ಅಶ್ವಗಂಧೆಯಂತಹ ಶಾಂತವಾದ ಹಾಸುಗಳನ್ನು ಬಳಸಿ, ಪ್ರಾಣಾಯಾಮವನ್ನು (ಉಸಿರಾಟದ ವ್ಯಾಯಾಮಗಳು) ಅಭ್ಯಾಸ ಮಾಡಿ, ಸಾಕಷ್ಟು ನಿದ್ರೆ ಪಡೆಯಿರಿ, ಮತ್ತು ಕೆಲಸ-ಜೀವನದ ಸಮತೋಲನವನ್ನು ಕಾಪಾಡಿ. ಆರಾಮಕ್ಕಾಗಿ ಅಭ್ಯಂಗ (ತೈಲ ಮಸಾಜ್) ಮಾಡಿಕೊಳ್ಳಿ. ಯೋಗ ಮತ್ತು ಧ್ಯಾನ ಅಭ್ಯಾಸಗಳಿಗೆ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ನಲ್ಲಿ "ಯೋಗ ಮತ್ತು ಆರೋಗ್ಯ" ಗೆ ಹೋಗಿ.' :
        'For mental wellness in Ayurveda: Practice daily meditation, follow a regular routine, use calming herbs like Brahmi and Ashwagandha, practice pranayama (breathing exercises), get adequate sleep, and maintain work-life balance. Consider abhyanga (oil massage) for relaxation. For yoga and meditation practices, go to "Yoga & Wellness" in the dashboard.';
    }
    
    // Sleep recommendations
    if (message.includes('sleep') || message.includes('insomnia')) {
      return language === 'kannada' ? 
        'ಆಯುರ್ವೇದಿಕ ನಿದ್ರೆಯ ಸಲಹೆಗಳು: ನಿಯಮಿತ ನಿದ್ರಾ ವೇಳಾಪಟ್ಟಿಯನ್ನು ಕಾಪಾಡಿ, ಹಾಸಿಗೆ ಹೋಗುವ ಮೊದಲು ಸ್ಕ್ರೀನ್‌ಗಳನ್ನು ತಪ್ಪಿಸಿ, ಮೃದುವಾದ ಯೋಗ ಅಥವಾ ಧ್ಯಾನವನ್ನು ಅಭ್ಯಾಸ ಮಾಡಿ, ಬೆಚ್ಚಗಿನ ಹಾಲಿಗೆ ಅರಿಶಿನ ಬೇರೆ ಬೇರೆ ಕುಡಿಯಿರಿ, ಕಾಲುಗಳಿಗೆ ಬೆಚ್ಚಗಿನ ಎಣ್ಣೆಯಿಂದ ಮಸಾಜ್ ಮಾಡಿ, ಕೊಠಡಿಯನ್ನು ತಂಪಾಗಿ ಮತ್ತು ಕತ್ತಲಾಗಿ ಇಡಿ, ಮತ್ತು ನಿದ್ರೆಗೆ ಹೋಗುವ ಮೊದಲು ಭಾರವಾದ ಊಟವನ್ನು ತಪ್ಪಿಸಿ.' :
        'Ayurvedic sleep tips: Maintain regular sleep schedule, avoid screens before bed, practice gentle yoga or meditation, drink warm milk with turmeric, massage feet with warm oil, keep bedroom cool and dark, and avoid heavy meals before sleep.';
    }
    
    // Digestion recommendations
    if (message.includes('digestion') || message.includes('stomach') || message.includes('bloating')) {
      return language === 'kannada' ? 
        'ಆರೋಗ್ಯಕರವಾದ ಜೀರ್ಣಕ್ರಿಯೆಗಾಗಿ: ನಿಯಮಿತ ಸಮಯಗಳಲ್ಲಿ ತಿನ್ನಿ, ಆಹಾರವನ್ನು ಚೆನ್ನಾಗಿ ಕಚ್ಚಿ, ಊಟದೊಂದಿಗೆ ಹೆಚ್ಚು ನೀರನ್ನು ಕುಡಿಯುವುದನ್ನು ತಪ್ಪಿಸಿ, ಶುಂಠಿ ಮತ್ತು ಜೀರಿಗೆ ಜೊತೆಗಿನ ಜೀರ್ಣಕ್ರಿಯಾ ಮಸಾಲೆಗಳನ್ನು ಬಳಸಿ, ಉದ್ದೇಶಪೂರ್ಣವಾಗಿ ತಿನ್ನಿ, ಮತ್ತು ಊಟದ ನಂತರ ಚಿಕ್ಕ ನಡೆಗಳನ್ನು ತೆಗೆದುಕೊಳ್ಳಿ. ಜೀರ್ಣಕ್ರಿಯೆಗಾಗಿ ತ್ರಿಫಲಾವನ್ನು ಪರಿಗಣಿಸಿ.' :
        'For healthy digestion: Eat at regular times, chew food thoroughly, avoid drinking large amounts of water with meals, use digestive spices like ginger and cumin, practice mindful eating, and take a short walk after meals. Consider triphala for digestive health.';
    }
    
    // Yoga and exercise recommendations
    if (message.includes('yoga') || message.includes('exercise')) {
      return language === 'kannada' ? 
        'ಆಯುರ್ವೇದಿಕ ವ್ಯಾಯಾಮ ಮಾರ್ಗಸೂಚಿಗಳು: ವಾತ ಪ್ರಕಾರದವರು ಮೃದುವಾದ, ಗ್ರೌಂಡಿಂಗ್ ವ್ಯಾಯಾಮಗಳಾದ ನಡೆಯುವುದು ಮತ್ತು ರೆಸ್ಟೊರೇಟಿವ್ ಯೋಗವನ್ನು ಮಾಡಬೇಕು. ಪಿತ್ತ ಪ್ರಕಾರದವರು ಮಧ್ಯಮ, ತಂಪಾಗಿಸುವ ಚಟುವಟಿಕೆಗಳಾದ ಈಜುವುದು ಪ್ರಯೋಜನಕರ. ಕಫ ಪ್ರಕಾರದವರು ಉತ್ತೇಜನಕಾರಿ, ಶಕ್ತಿಶಾಲಿಯಾದ ವ್ಯಾಯಾಮಗಳಾದ ಓಡುವುದು ಮತ್ತು ಪವರ್ ಯೋಗವನ್ನು ಅಭ್ಯಾಸ ಮಾಡಬೇಕು. ದೈನಿಕ ಯೋಗ ಅಭ್ಯಾಸಗಳಿಗಾಗಿ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ನಲ್ಲಿ "ಯೋಗ ಮತ್ತು ಆರೋಗ್ಯ" ಗೆ ಹೋಗಿ.' :
        'Ayurvedic exercise guidelines: Vata types should do gentle, grounding exercises like walking and restorative yoga. Pitta types benefit from moderate, cooling activities like swimming. Kapha types need vigorous, energizing exercises like running and power yoga. For daily yoga practices, go to "Yoga & Wellness" in the dashboard.';
    }
    
    // Seasonal recommendations
    if (message.includes('season') || message.includes('weather')) {
      return language === 'kannada' ? 
        'ಋತುವಿನ ಆಯುರ್ವೇದಿಕ ಜೀವನ: ಬಸಂತ (ಕಫ ಋತು) - ಡಿಟಾಕ್ಸ್ ಮತ್ತು ಶಕ್ತಿಯನ್ನು ಹೆಚ್ಚಿಸಿ. ಬೇಸಿಗೆ (ಪಿತ್ತ ಋತು) - ತಂಪಾಗಿರಿ ಮತ್ತು ಶಾಂತವಾಗಿರಿ. ಶರತ್ಕಾಲ/ಶಿಶಿರ (ವಾತ ಋತು) - ಬೆಚ್ಚಗಿನ, ಪೋಷಕ ಆಹಾರವನ್ನು ತಿನ್ನಿ, ಮತ್ತು ನಿಯಮಿತ ದಿನಚರಿಯನ್ನು ಕಾಪಾಡಿ. ಋತುವಿಗೆ ಅನುಗುಣವಾಗಿ ನಿಮ್ಮ ಆಹಾರ, ಜೀವನಶೈಲಿ ಮತ್ತು ಅಭ್ಯಾಸಗಳನ್ನು ಹೊಂದಿಸಿ.' :
        'Seasonal Ayurvedic living: Spring (Kapha season) - detox and energize. Summer (Pitta season) - stay cool and calm. Fall/Winter (Vata season) - warm, nourishing foods and routines. Adjust your diet, lifestyle, and practices according to the season.';
    }
    
    // Herbal remedies
    if (message.includes('herbs') || message.includes('medicine')) {
      return language === 'kannada' ? 
        'ಸಾಮಾನ್ಯ ಆಯುರ್ವೇದಿಕ ಹಾಸುಗಳು: ಒತ್ತಡ ಮತ್ತು ಶಕ್ತಿಗಾಗಿ ಅಶ್ವಗಂಧೆ, ಹೋರಣೆಗಾಗಿ ಅರಿಶಿನ, ಜೀರ್ಣಕ್ರಿಯೆಗಾಗಿ ತ್ರಿಫಲಾ, ಮಾನಸಿಕ ಸ್ಪಷ್ಟತೆಗಾಗಿ ಬ್ರಹ್ಮಿ, ಚರ್ಮ ಆರೋಗ್ಯಕ್ಕಾಗಿ ನೀಮ್ ಮತ್ತು ರೋಗನಿರೋಧಕ ಶಕ್ತಿಗಾಗಿ ತುಲಸಿ. ಹಾಸುಗಳನ್ನು ಪ್ರಾರಂಭಿಸುವ ಮೊದಲು ಯಾವಾಗಲೂ ಅರ್ಹ ಆಯುರ್ವೇದ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ.' :
        'Common Ayurvedic herbs: Ashwagandha for stress and energy, Turmeric for inflammation, Triphala for digestion, Brahmi for mental clarity, Neem for skin health, and Tulsi for immunity. Always consult with an Ayurvedic practitioner before starting herbs.';
    }
    
    // Constitution and assessment
    if (message.includes('constitution') || message.includes('assessment')) {
      return language === 'kannada' ? 
        'ನಿಮ್ಮ ಆಯುರ್ವೇದಿಕ ಸಂವಿಧಾನ (ಪ್ರಕೃತಿ) ಜನನದಲ್ಲಿ ನಿರ್ಧರಿಸಲ್ಪಟ್ಟ ನಿಮ್ಮ ಸಹಜ ಸ್ಥಿತಿಯಾಗಿದೆ. ನಿಮ್ಮ ವಿಶಿಷ್ಟ ದೋಷ ಸಂಯೋಜನೆಯನ್ನು ಕಂಡುಹಿಡಿಯಲು ನಮ್ಮ ಸಮಗ್ರ ಮೌಲ್ಯಮಾಪನವನ್ನು ತೆಗೆದುಕೊಳ್ಳಿ. ಇದು ಆಹಾರ, ಜೀವನಶೈಲಿ ಮತ್ತು ಆರೋಗ್ಯ ಅಭ್ಯಾಸಗಳಿಗೆ ವೈಯಕ್ತಿಕ ಶಿಫಾರಸುಗಳನ್ನು ರಚಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ. ಮೌಲ್ಯಮಾಪನವನ್ನು ಪ್ರಾರಂಭಿಸಲು "ಆರೋಗ್ಯ ವಿಶ್ಲೇಷಣೆ" ಗೆ ಹೋಗಿ.' :
        'Your Ayurvedic constitution (Prakriti) is your natural state determined at birth. Take our comprehensive assessment to discover your unique dosha combination. This helps create personalized recommendations for diet, lifestyle, and wellness practices. To start the assessment, go to "Health Analysis".';
    }
    
    // Greetings
    if (message.includes('hello') || message.includes('hi') || message.includes('namaste')) {
      return language === 'kannada' ? 
        'ನಮಸ್ತೆ! 🙏 ನಿಮ್ಮ ಆಯುರ್ವೇದಿಕ ಆರೋಗ್ಯ ಪ್ರಯಾಣಕ್ಕೆ ಸ್ವಾಗತ. ಪ್ರಾಚೀನ ಜ್ಞಾನ ಮತ್ತು ಆಧುನಿಕ ಒಳನೋಟಗಳೊಂದಿಗೆ ನಿಮಗೆ ಮಾರ್ಗದರ್ಶನ ನೀಡಲು ನಾನು ಇಲ್ಲಿದ್ದೇನೆ. ಆಯುರ್ವೇದ, ದೋಷಗಳು ಅಥವಾ ನಿಮ್ಮ ಆರೋಗ್ಯದ ಬಗ್ಗೆ ನೀವು ಏನು ತಿಳಿದುಕೊಳ್ಳಲು ಬಯಸುತ್ತೀರಿ? ನಾವು ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ನಲ್ಲಿ ಏನನ್ನಾದರೂ ಅನ್ವೇಷಿಸಲು ನೆನಪಿದೆಯೇ?' :
        'Namaste! 🙏 Welcome to your Ayurvedic wellness journey. I\'m here to guide you with ancient wisdom and modern insights. What would you like to know about Ayurveda, doshas, or your health? Do you need help navigating the dashboard?';
    }
    
    // Thank you responses
    if (message.includes('thank') || message.includes('thanks')) {
      return language === 'kannada' ? 
        'ಸ್ವಾಗತ! 🙏 ನಿಮ್ಮ ಆರೋಗ್ಯ ಪ್ರಯಾಣದಲ್ಲಿ ನಾನು ಇಲ್ಲಿದ್ದೇನೆ. ಸಣ್ಣ ಸ್ಥಿರವಾದ ಹೆಜ್ಜೆಗಳು ಸ್ಥಳೀಯ ಆರೋಗ್ಯಕ್ಕೆ ಕಾರಣವಾಗುತ್ತವೆ ಎಂದು ನೆನಪಿಡಿ. ಕಾಳಜಿ ಮಾಡಿ ಮತ್ತು ಸಮತೋಲನದಲ್ಲಿರಿ! ನಾವು ಯಾವುದೇ ಪುಟಕ್ಕೆ ಹೋಗಲು ನೆನಪಿದ್ದರೆ ನನಗೆ ಹೇಳಿ.' :
        'You\'re most welcome! 🙏 I\'m here whenever you need guidance on your wellness journey. Remember, small consistent steps lead to lasting health. Take care and stay balanced! Let me know if you need help navigating to any page.';
    }
    
    // Default response
    return language === 'kannada' ? 
      'ಆಯುರ್ವೇದದ ಬಗ್ಗೆ ಆಸಕ್ತಿದಾಯಕ ಪ್ರಶ್ನೆ! ನನಗೆ ದೋಷಗಳು, ಆಹಾರ, ಜೀವನಶೈಲಿ ಮತ್ತು ಆರೋಗ್ಯ ಅಭ್ಯಾಸಗಳ ಬಗ್ಗೆ ಜ್ಞಾನವಿದ್ದರೂ, ವೈಯಕ್ತಿಕ ಸಲಹೆಗಾಗಿ ಅರ್ಹ ಆಯುರ್ವೇದ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಲು ನಾನು ಶಿಫಾರಸು ಮಾಡುತ್ತೇನೆ. ಆಯುರ್ವೇದ, ದೋಷಗಳು ಅಥವಾ ಆರೋಗ್ಯದ ಬಗ್ಗೆ ನೀವು ಹೆಚ್ಚು ತಿಳಿದುಕೊಳ್ಳಲು ಬಯಸುವ ನಿರ್ದಿಷ್ಟ ವಿಷಯವಿದೆಯೇ? ನಾವು ಅಪ್ಲಿಕೇಶನ್‌ನಲ್ಲಿ ಏನನ್ನಾದರೂ ಅನ್ವೇಷಿಸಲು ನೆನಪಿದೆಯೇ?' :
      'That\'s an interesting question about Ayurveda! While I have knowledge about doshas, diet, lifestyle, and wellness practices, I\'d recommend consulting with a qualified Ayurvedic practitioner for personalized advice. Is there something specific about Ayurveda, doshas, or wellness you\'d like to know more about? Do you need help navigating the application?';
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputMessage,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate AI thinking time
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getAIResponse(inputMessage),
        sender: 'ai',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Chat Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-110 z-50 flex items-center justify-center group"
        >
          <div className="relative">
            <div className="w-8 h-8 flex items-center justify-center">
              {/* Robot Symbol */}
              <svg viewBox="0 0 32 32" className="w-8 h-8 text-white" fill="currentColor">
                {/* Robot Head */}
                <rect x="10" y="6" width="12" height="10" rx="2" />
                {/* Robot Eyes */}
                <circle cx="13" cy="10" r="1.5" fill="#00ff88" />
                <circle cx="19" cy="10" r="1.5" fill="#00ff88" />
                {/* Robot Mouth */}
                <rect x="14" y="13" width="4" height="1" rx="0.5" />
                {/* Robot Body */}
                <rect x="12" y="18" width="8" height="8" rx="1" />
                {/* Robot Arms */}
                <rect x="8" y="20" width="3" height="4" rx="1.5" />
                <rect x="21" y="20" width="3" height="4" rx="1.5" />
                {/* Robot Legs */}
                <rect x="13" y="27" width="2" height="3" rx="1" />
                <rect x="17" y="27" width="2" height="3" rx="1" />
                {/* Antenna */}
                <line x1="16" y1="6" x2="16" y2="4" stroke="currentColor" strokeWidth="1" />
                <circle cx="16" cy="3" r="1" />
              </svg>
            </div>
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-blue-500 rounded-full animate-pulse"></div>
          </div>
          <div className="absolute -top-12 right-0 bg-gray-800 text-white px-3 py-1 rounded-lg text-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
            {language === 'kannada' ? 'AI ಸಹಾಯಕರನ್ನು ಕೇಳಿ' : 'Ask AI Assistant'}
          </div>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className={`fixed bottom-6 right-6 w-96 bg-white rounded-2xl shadow-2xl z-50 border border-gray-200 transition-all duration-300 ${
          isMinimized ? 'h-16' : 'h-[500px]'
        }`}>
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-t-2xl">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center p-1">
                {/* Robot Symbol for Header */}
                <svg viewBox="0 0 32 32" className="w-6 h-6 text-white" fill="currentColor">
                  {/* Robot Head */}
                  <rect x="10" y="6" width="12" height="10" rx="2" />
                  {/* Robot Eyes */}
                  <circle cx="13" cy="10" r="1.5" fill="#00ff88" />
                  <circle cx="19" cy="10" r="1.5" fill="#00ff88" />
                  {/* Robot Mouth */}
                  <rect x="14" y="13" width="4" height="1" rx="0.5" />
                  {/* Robot Body */}
                  <rect x="12" y="18" width="8" height="8" rx="1" />
                  {/* Robot Arms */}
                  <rect x="8" y="20" width="3" height="4" rx="1.5" />
                  <rect x="21" y="20" width="3" height="4" rx="1.5" />
                  {/* Robot Legs */}
                  <rect x="13" y="27" width="2" height="3" rx="1" />
                  <rect x="17" y="27" width="2" height="3" rx="1" />
                  {/* Antenna */}
                  <line x1="16" y1="6" x2="16" y2="4" stroke="currentColor" strokeWidth="1" />
                  <circle cx="16" cy="3" r="1" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold">{language === 'kannada' ? 'ಆಯುರ್ ಎಐ ಸಹಾಯಕ' : 'Ayur AI Assistant'}</h3>
                <p className="text-xs opacity-90">{language === 'kannada' ? 'ನಿಮ್ಮ ಆರೋಗ್ಯ ಮಾರ್ಗದರ್ಶಕ' : 'Your wellness guide'}</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setIsMinimized(!isMinimized)}
                className="p-1 hover:bg-white hover:bg-opacity-20 rounded transition-colors"
              >
                {isMinimized ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 hover:bg-white hover:bg-opacity-20 rounded transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {!isMinimized && (
            <>
              {/* Messages */}
              <div className="flex-1 p-4 h-80 overflow-y-auto space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`flex items-start space-x-2 max-w-[80%] ${
                      message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                    }`}>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        message.sender === 'user' 
                          ? 'bg-blue-500 text-white' 
                          : 'bg-green-500 text-white'
                      }`}>
                        {message.sender === 'user' ? (
                          <User className="w-4 h-4" />
                        ) : (
                          <svg viewBox="0 0 32 32" className="w-4 h-4 text-white" fill="currentColor">
                            {/* Robot Head */}
                            <rect x="10" y="6" width="12" height="10" rx="2" />
                            {/* Robot Eyes */}
                            <circle cx="13" cy="10" r="1.5" fill="#00ff88" />
                            <circle cx="19" cy="10" r="1.5" fill="#00ff88" />
                            {/* Robot Mouth */}
                            <rect x="14" y="13" width="4" height="1" rx="0.5" />
                            {/* Robot Body */}
                            <rect x="12" y="18" width="8" height="8" rx="1" />
                            {/* Robot Arms */}
                            <rect x="8" y="20" width="3" height="4" rx="1.5" />
                            <rect x="21" y="20" width="3" height="4" rx="1.5" />
                            {/* Robot Legs */}
                            <rect x="13" y="27" width="2" height="3" rx="1" />
                            <rect x="17" y="27" width="2" height="3" rx="1" />
                            {/* Antenna */}
                            <line x1="16" y1="6" x2="16" y2="4" stroke="currentColor" strokeWidth="1" />
                            <circle cx="16" cy="3" r="1" />
                          </svg>
                        )}
                      </div>
                      <div className={`p-3 rounded-2xl ${
                        message.sender === 'user'
                          ? 'bg-blue-500 text-white rounded-br-md'
                          : 'bg-gray-100 text-gray-800 rounded-bl-md'
                      }`}>
                        <p className="text-sm leading-relaxed whitespace-pre-line">{message.text}</p>
                        <p className={`text-xs mt-1 ${
                          message.sender === 'user' ? 'text-blue-100' : 'text-gray-500'
                        }`}>
                          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
                
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="flex items-start space-x-2">
                      <div className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center p-1">
                        <svg viewBox="0 0 32 32" className="w-4 h-4 text-white" fill="currentColor">
                          {/* Robot Head */}
                          <rect x="10" y="6" width="12" height="10" rx="2" />
                          {/* Robot Eyes */}
                          <circle cx="13" cy="10" r="1.5" fill="#00ff88" />
                          <circle cx="19" cy="10" r="1.5" fill="#00ff88" />
                          {/* Robot Mouth */}
                          <rect x="14" y="13" width="4" height="1" rx="0.5" />
                          {/* Robot Body */}
                          <rect x="12" y="18" width="8" height="8" rx="1" />
                          {/* Robot Arms */}
                          <rect x="8" y="20" width="3" height="4" rx="1.5" />
                          <rect x="21" y="20" width="3" height="4" rx="1.5" />
                          {/* Robot Legs */}
                          <rect x="13" y="27" width="2" height="3" rx="1" />
                          <rect x="17" y="27" width="2" height="3" rx="1" />
                          {/* Antenna */}
                          <line x1="16" y1="6" x2="16" y2="4" stroke="currentColor" strokeWidth="1" />
                          <circle cx="16" cy="3" r="1" />
                        </svg>
                      </div>
                      <div className="bg-gray-100 p-3 rounded-2xl rounded-bl-md">
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <div className="p-4 border-t border-gray-200">
                <div className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder={language === 'kannada' ? 'ದೋಷಗಳು, ಆಹಾರ, ಆರೋಗ್ಯದ ಬಗ್ಗೆ ಕೇಳಿ...' : 'Ask about doshas, diet, wellness...'}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
                  />
                  <button
                    onClick={handleSendMessage}
                    disabled={!inputMessage.trim() || isTyping}
                    className="w-10 h-10 bg-green-500 text-white rounded-full hover:bg-green-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-xs text-gray-500 mt-2 text-center">
                  {language === 'kannada' ? 
                    'ಎಐ ಪ್ರತಿಕ್ರಿಯೆಗಳು ಕೇವಲ ಶೈಕ್ಷಣಿಕ ಉದ್ದೇಶಗಳಿಗಾಗಿ. ವೈದ್ಯಕೀಯ ಸಲಹೆಗಳಿಗಾಗಿ ಆರೋಗ್ಯ ವೃತ್ತಿಪರರನ್ನು ಸಂಪರ್ಕಿಸಿ.' :
                    'AI responses are for educational purposes only. Consult healthcare professionals for medical advice.'}
                </p>
              </div>
            </>
          )}
        </div>
      )}
    </>
  );
}