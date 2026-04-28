"use client";

import { useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { useTheme } from '@/lib/contexts/ThemeContext';
import { useLanguage } from '@/lib/contexts/LanguageContext';
import { getUserSettings, updateUserSettings } from '@/lib/api';
import LegalDocumentModal from '../../components/LegalDocumentModal';

export default function Settings() {
  const { theme, setTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  
  const [settings, setSettings] = useState({
    autoSync: true,
    dailyReminders: true,
    assessmentAlerts: true,
    healthInsights: true,
    dataBackup: true,
    analytics: false
  });
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [showModal, setShowModal] = useState<string | null>(null); // For showing terms/privacy modals

  // Load settings from API on component mount
  useEffect(() => {
    const fetchSettings = async () => {
      try {
        setLoading(true);
        const response: any = await getUserSettings();
        
        // Update local state with fetched settings
        setSettings({
          autoSync: response.auto_sync,
          dailyReminders: response.daily_reminders,
          assessmentAlerts: response.assessment_alerts,
          healthInsights: response.health_insights,
          dataBackup: response.data_backup,
          analytics: response.analytics
        });
        
        // Update theme and language from response
        if (response.dark_mode !== undefined) {
          setTheme(response.dark_mode ? 'dark' : 'light');
        }
        if (response.language) {
          setLanguage(response.language);
        }
      } catch (err) {
        setError('Failed to load settings');
        console.error('Error fetching settings:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchSettings();
  }, [setTheme, setLanguage]);

  // Save settings to API whenever settings change
  const saveSettings = async (newSettings: any) => {
    try {
      setSaving(true);
      await updateUserSettings({
        settings: newSettings
      });
    } catch (err) {
      setError('Failed to save settings');
      console.error('Error saving settings:', err);
    } finally {
      setSaving(false);
    }
  };

  const handleToggle = (setting: string) => {
    setSettings(prev => {
      const newSettings = { ...prev, [setting]: !prev[setting as keyof typeof prev] };
      saveSettings(newSettings);
      return newSettings;
    });
  };

  const handleThemeToggle = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    saveSettings({ ...settings, dark_mode: newTheme === 'dark' });
  };

  const handleLanguageChange = (newLanguage: string) => {
    // Only update language if it's a valid option
    if (newLanguage === 'english' || newLanguage === 'kannada') {
      setLanguage(newLanguage as any);
      saveSettings({ ...settings, language: newLanguage });
    }
  };

  const clearAllData = () => {
    if (window.confirm(language === 'kannada' ? 'ಎಲ್ಲಾ ಡೇಟಾವನ್ನು ತೆರವುಗೊಳಿಸಲು ನೀವು ಖಚಿತವೆ? ಈ ಕ್ರಮವನ್ನು ರದ್ದುಗೊಳಿಸಲಾಗುವುದಿಲ್ಲ.' : 'Are you sure you want to clear all data? This action cannot be undone.')) {
      localStorage.clear();
      alert(language === 'kannada' ? 'ಎಲ್ಲಾ ಡೇಟಾವನ್ನು ಯಶಸ್ವಿಯಾಗಿ ತೆರವುಗೊಳಿಸಲಾಗಿದೆ!' : 'All data has been cleared successfully!');
      window.location.href = '/';
    }
  };

  const checkForUpdates = () => {
    alert(language === 'kannada' ? 'ನವೀಕರಣಗಳಿಗಾಗಿ ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ... ನೀವು ಇತ್ತೀಚಿನ ಆವೃತ್ತಿಯನ್ನು ಬಳಸುತ್ತಿದ್ದೀರಿ!' : 'Checking for updates... You are using the latest version!');
  };

  // Function to show terms and conditions
  const showTerms = () => {
    setShowModal('terms');
  };

  // Function to show privacy policy
  const showPrivacy = () => {
    setShowModal('privacy');
  };

  // Function to close modal
  const closeModal = () => {
    setShowModal(null);
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-600"></div>
        </div>
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout>
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
          <strong className="font-bold">{language === 'kannada' ? 'ದೋಷ! ' : 'Error! '}</strong>
          <span className="block sm:inline">{error}</span>
        </div>
      </DashboardLayout>
    );
  }

  // Terms and Conditions content
  const termsContent = (
    <div>
      <h2 className="text-xl font-bold mb-4">{language === 'kannada' ? 'ನಿಯಮಗಳು ಮತ್ತು ಷರತ್ತುಗಳು' : 'Terms and Conditions'}</h2>
      <p className="mb-4">{language === 'kannada' ? 'ಆಯುರ್ವೇದಕ್ಕೆ ಸ್ವಾಗತ. ನಮ್ಮ ವೆಬ್‌ಸೈಟ್ ಬಳಕೆಗೆ ನಿಯಮಗಳು ಮತ್ತು ಷರತ್ತುಗಳನ್ನು ಈ ಪುಟದಲ್ಲಿ ವಿವರಿಸಲಾಗಿದೆ.' : 'Welcome to Ayurvedic. These terms and conditions outline the rules and regulations for the use of Ayurvedic\'s Website.'}</p>
      
      <h3 className="font-bold mb-2">1. {language === 'kannada' ? 'ಪರಿಚಯ' : 'Introduction'}</h3>
      <p className="mb-4">{language === 'kannada' ? 'ಈ ವೆಬ್‌ಪುಟದಲ್ಲಿ ಬರೆದ ಈ ವೆಬ್‌ಸೈಟ್ ಪ್ರಮಾಣಿತ ನಿಯಮಗಳು ಮತ್ತು ಷರತ್ತುಗಳು ನಿಮ್ಮ ನಮ್ಮ ವೆಬ್‌ಸೈಟ್ ಆಯುರ್ವೇದದ ಬಳಕೆಯನ್ನು ನಿಯಂತ್ರಿಸುತ್ತದೆ.' : 'These Website Standard Terms and Conditions written on this webpage shall manage your use of our website, Ayurvedic accessible at ayurvedic.com.'}</p>
      
      <h3 className="font-bold mb-2">2. {language === 'kannada' ? 'ಬೌದ್ಧಿಕ ಸಂಪತ್ತು ಹಕ್ಕುಗಳು' : 'Intellectual Property Rights'}</h3>
      <p className="mb-4">{language === 'kannada' ? 'ನಿಮ್ಮು ಹೊಂದಿರುವ ವಿಷಯವನ್ನು ಹೊರತುಪಡಿಸಿ, ಈ ನಿಯಮಗಳ ಅಡಿಯಲ್ಲಿ, ಆಯುರ್ವೇದ ಮತ್ತು/ಅಥವಾ ಅದರ ಪರವಾನೆದಾರರು ಈ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿರುವ ಎಲ್ಲಾ ಬೌದ್ಧಿಕ ಸಂಪತ್ತು ಹಕ್ಕುಗಳು ಮತ್ತು ವಸ್ತುಗಳನ್ನು ಹೊಂದಿದ್ದಾರೆ.' : 'Other than the content you own, under these Terms, Ayurvedic and/or its licensors own all the intellectual property rights and materials contained in this Website.'}</p>
      
      <h3 className="font-bold mb-2">3. {language === 'kannada' ? 'ನಿರ್ಬಂಧಗಳು' : 'Restrictions'}</h3>
      <p className="mb-4">{language === 'kannada' ? 'ನೀವು ಎಲ್ಲಾ ಕೆಳಗಿನವುಗಳಿಂದ ನಿರ್ಬಂಧಿಸಲ್ಪಟ್ಟಿದ್ದೀರಿ:' : 'You are specifically restricted from all of the following:'}</p>
      <ul className="list-disc pl-6 mb-4">
        <li>{language === 'kannada' ? 'ಯಾವುದೇ ಇತರ ಮಾಧ್ಯಮದಲ್ಲಿ ಯಾವುದೇ ವೆಬ್‌ಸೈಟ್ ವಸ್ತುವನ್ನು ಪ್ರಕಟಿಸುವುದು' : 'Publishing any Website material in any other media'}</li>
        <li>{language === 'kannada' ? 'ಯಾವುದೇ ವೆಬ್‌ಸೈಟ್ ವಸ್ತುವನ್ನು ಮಾರಾಟ, ಉಪಪರವಾನೆ ಮತ್ತು/ಅಥವಾ ಇತರೆ ವಾಣಿಜ್ಯೀಕರಣ' : 'Selling, sublicensing and/or otherwise commercializing any Website material'}</li>
        <li>{language === 'kannada' ? 'ಯಾವುದೇ ವೆಬ್‌ಸೈಟ್ ವಸ್ತುವನ್ನು ಸಾರ್ವಜನಿಕವಾಗಿ ಪ್ರದರ್ಶಿಸುವುದು ಮತ್ತು/ಅಥವಾ ತೋರಿಸುವುದು' : 'Publicly performing and/or showing any Website material'}</li>
        <li>{language === 'kannada' ? 'ಈ ವೆಬ್‌ಸೈಟ್ ಅನ್ನು ಯಾವುದೇ ರೀತಿಯಲ್ಲಿ ಬಳಸುವುದು ಅಥವಾ ಇದು ಈ ವೆಬ್‌ಸೈಟ್‌ಗೆ ಹಾನಿಕರವಾಗಬಹುದು' : 'Using this Website in any way that is or may be damaging to this Website'}</li>
        <li>{language === 'kannada' ? 'ಈ ವೆಬ್‌ಸೈಟ್‌ನೊಂದಿಗೆ ಸಂಬಂಧಿಸಿದಂತೆ ಯಾವುದೇ ಡೇಟಾ ಮೈನಿಂಗ್, ಡೇಟಾ ಹಾರ್ವೆಸ್ಟಿಂಗ್, ಡೇಟಾ ಎಕ್ಸ್‌ಟ್ರಾಕ್ಟಿಂಗ್ ಅಥವಾ ಯಾವುದೇ ಇತರ ಸಮಾನ ಚಟುವಟಿಕೆಯನ್ನು ತೊಡಗಿಸಿಕೊಳ್ಳುವುದು' : 'Engaging in any data mining, data harvesting, data extracting or any other similar activity in relation to this Website'}</li>
        <li>{language === 'kannada' ? 'ಯಾವುದೇ ಮುಂಚಿನ ಬರಹದ ಒಪ್ಪಿಗೆಯಿಲ್ಲದೆ ವಿಜ್ಞಾಪನೆ ಅಥವಾ ಮಾರ್ಕೆಟಿಂಗ್‌ಗಾಗಿ ಈ ವೆಬ್‌ಸೈಟ್ ಅನ್ನು ಬಳಸುವುದು' : 'Using this Website to engage in any advertising or marketing without prior written consent'}</li>
      </ul>
      
      <h3 className="font-bold mb-2">4. {language === 'kannada' ? 'ನಿಮ್ಮ ವಿಷಯ' : 'Your Content'}</h3>
      <p className="mb-4">{language === 'kannada' ? 'ಈ ವೆಬ್‌ಸೈಟ್ ಪ್ರಮಾಣಿತ ನಿಯಮಗಳು ಮತ್ತು ಷರತ್ತುಗಳಲ್ಲಿ, "ನಿಮ್ಮ ವಿಷಯ" ಎಂದರೆ ಈ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ಪ್ರದರ್ಶಿಸಲು ನೀವು ಆಯ್ಕೆ ಮಾಡಿಕೊಂಡ ಯಾವುದೇ ಶ್ರವಣ, ವೀಡಿಯೊ ಪಠ್ಯ, ಚಿತ್ರಗಳು ಅಥವಾ ಇತರ ವಸ್ತುಗಳು ಎಂದರ್ಥ. ನಿಮ್ಮ ವಿಷಯವನ್ನು ಪ್ರದರ್ಶಿಸುವ ಮೂಲಕ, ನೀವು ಆಯುರ್ವೇದಕ್ಕೆ ಅನನ್ಯವಲ್ಲದ, ಜಾಗತಿಕ ಅಪರಿವರ್ತನೀಯ, ಉಪಪರವಾನೆ ಸಾಧ್ಯವಿರುವ ಪರವಾನೆಯನ್ನು ನೀಡುತ್ತೀರಿ, ಇದನ್ನು ಬಳಸಲು, ಪುನರುತ್ಪಾದಿಸಲು, ಹೊಂದಿಸಲು, ಪ್ರಕಟಿಸಲು, ಅನುವಾದಿಸಲು ಮತ್ತು ಯಾವುದೇ ಮತ್ತು ಎಲ್ಲಾ ಮಾಧ್ಯಮಗಳಲ್ಲಿ ವಿತರಿಸಲು.' : 'In these Website Standard Terms and Conditions, "Your Content" shall mean any audio, video text, images or other material you choose to display on this Website. By displaying Your Content, you grant Ayurvedic a non-exclusive, worldwide irrevocable, sub licensable license to use, reproduce, adapt, publish, translate and distribute it in any and all media.'}</p>
      
      <h3 className="font-bold mb-2">5. {language === 'kannada' ? 'ಖಾತರಿಗಳಿಲ್ಲ' : 'No warranties'}</h3>
      <p className="mb-4">{language === 'kannada' ? 'ಈ ವೆಬ್‌ಸೈಟ್ ಅನ್ನು "ಏನಿದ್ದರೂ ಸಹ," ಎಲ್ಲಾ ದೋಷಗಳೊಂದಿಗೆ, ಮತ್ತು ಆಯುರ್ವೇದವು ಈ ವೆಬ್‌ಸೈಟ್ ಅಥವಾ ಈ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿರುವ ವಸ್ತುಗಳಿಗೆ ಸಂಬಂಧಿಸಿದಂತೆ ಯಾವುದೇ ಪ್ರತಿನಿಧಿತ್ವಗಳು ಅಥವಾ ಖಾತರಿಗಳನ್ನು ವ್ಯಕ್ತಪಡಿಸುವುದಿಲ್ಲ. ಹಾಗೆಯೇ, ಈ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿರುವ ಯಾವುದೇ ವಿಷಯವನ್ನು ನೀವು ಸಲಹೆ ನೀಡುವಂತೆ ವ್ಯಾಖ್ಯಾನಿಸಬಾರದು.' : 'This Website is provided "as is," with all faults, and Ayurvedic express no representations or warranties, of any kind related to this Website or the materials contained on this Website. Also, nothing contained on this Website shall be interpreted as advising you.'}</p>
      
      <h3 className="font-bold mb-2">6. {language === 'kannada' ? 'ಜವಾಬ್ದಾರಿಯ ಮಿತಿ' : 'Limitation of liability'}</h3>
      <p className="mb-4">{language === 'kannada' ? 'ಯಾವುದೇ ಸಂದರ್ಭದಲ್ಲೂ ಆಯುರ್ವೇದ, ಅಥವಾ ಅದರ ಅಧಿಕಾರಿಗಳು, ನಿರ್ದೇಶಕರು ಮತ್ತು ಉದ್ಯೋಗಿಗಳು, ಈ ವೆಬ್‌ಸೈಟ್ ಬಳಕೆಯಿಂದ ಉಂಟಾದ ಅಥವಾ ನಿಮ್ಮ ಈ ವೆಬ್‌ಸೈಟ್ ಬಳಕೆಯೊಂದಿಗೆ ಸಂಬಂಧಿಸಿದಂತೆ ಏನಾದರೂ ಉಂಟಾದ ಹೊರತಾಗಿ ಯಾವುದೇ ಜವಾಬ್ದಾರಿಯನ್ನು ಹೊಂದಿರುವುದಿಲ್ಲ. ಆಯುರ್ವೇದ, ಅದರ ಅಧಿಕಾರಿಗಳು, ನಿರ್ದೇಶಕರು ಮತ್ತು ಉದ್ಯೋಗಿಗಳು ನಿಮ್ಮ ಈ ವೆಬ್‌ಸೈಟ್ ಬಳಕೆಯಿಂದ ಉಂಟಾದ ಯಾವುದೇ ಪರೋಕ್ಷ, ಪರಿಣಾಮಕಾರಿ ಅಥವಾ ವಿಶೇಷ ಜವಾಬ್ದಾರಿಯನ್ನು ಹೊಂದಿರುವುದಿಲ್ಲ.' : 'In no event shall Ayurvedic, nor any of its officers, directors and employees, shall be held liable for anything arising out of or in any way connected with your use of this Website whether such liability is under contract. Ayurvedic, including its officers, directors and employees shall not be held liable for any indirect, consequential or special liability arising out of or in any way related to your use of this Website.'}</p>
      
      <h3 className="font-bold mb-2">7. {language === 'kannada' ? 'ಪರಿಹಾರ' : 'Indemnification'}</h3>
      <p className="mb-4">{language === 'kannada' ? 'ನೀವು ಈ ನಿಯಮಗಳ ಯಾವುದೇ ತರದ ಉಲ್ಲಂಘನೆಯೊಂದಿಗೆ ಸಂಬಂಧಿಸಿದಂತೆ ಉಂಟಾಗುವ ಯಾವುದೇ ಮತ್ತು/ಅಥವಾ ಎಲ್ಲಾ ಜವಾಬ್ದಾರಿಗಳು, ವೆಚ್ಚಗಳು, ಕೇಳಿಕೆಗಳು, ಕ್ರಮನ್ಯಾಯಗಳು, ಹಾನಿಗಳು ಮತ್ತು ವೆಚ್ಚಗಳಿಗಾಗಿ ಆಯುರ್ವೇದ ಅನ್ನು ಅತ್ಯಂತ ವ್ಯಾಪಕವಾಗಿ ಪರಿಹರಿಸುತ್ತೀರಿ.' : 'You hereby indemnify to the fullest extent Ayurvedic from and against any and/or all liabilities, costs, demands, causes of action, damages and expenses arising in any way related to your breach of any of the provisions of these Terms.'}</p>
      
      <h3 className="font-bold mb-2">8. {language === 'kannada' ? 'ಪ್ರತ್ಯೇಕತೆ' : 'Severability'}</h3>
      <p className="mb-4">{language === 'kannada' ? 'ಈ ನಿಯಮಗಳ ಯಾವುದೇ ತರವು ಯಾವುದೇ ಅನ್ವಯನೀಯ ಕಾನೂನಿನ ಅಡಿಯಲ್ಲಿ ಅಮಾನ್ಯವೆಂದು ಕಂಡುಬಂದರೆ, ಅಂತಹ ತರಗಳನ್ನು ಇಲ್ಲದೆ ಮಾಡಬೇಕು ಮತ್ತು ಇಲ್ಲಿನ ಉಳಿದ ತರಗಳನ್ನು ಪ್ರಭಾವಿಸುವುದಿಲ್ಲ.' : 'If any provision of these Terms is found to be invalid under any applicable law, such provisions shall be deleted without affecting the remaining provisions herein.'}</p>
      
      <h3 className="font-bold mb-2">9. {language === 'kannada' ? 'ನಿಯಮಗಳ ಬದಲಾವಣೆ' : 'Variation of Terms'}</h3>
      <p className="mb-4">{language === 'kannada' ? 'ಆಯುರ್ವೇದವು ಯಾವುದೇ ಸಮಯದಲ್ಲಿ ಈ ನಿಯಮಗಳನ್ನು ಪರಿಷ್ಕರಿಸಲು ಅನುಮತಿ ಹೊಂದಿದೆ ಮತ್ತು ಈ ವೆಬ್‌ಸೈಟ್ ಬಳಕೆಯ ಮೂಲಕ ನೀವು ಈ ನಿಯಮಗಳನ್ನು ನಿಯಮಿತವಾಗಿ ಪರಿಶೀಲಿಸಬೇಕು ಎಂದು ನಿರೀಕ್ಷಿಸಲಾಗಿದೆ.' : 'Ayurvedic is permitted to revise these Terms at any time as it sees fit, and by using this Website you are expected to review these Terms on a regular basis.'}</p>
      
      <h3 className="font-bold mb-2">10. {language === 'kannada' ? 'ಹೊಂದಿಕೆ' : 'Assignment'}</h3>
      <p className="mb-4">{language === 'kannada' ? 'ಆಯುರ್ವೇದವು ಈ ನಿಯಮಗಳ ಅಡಿಯಲ್ಲಿ ತನ್ನ ಹಕ್ಕುಗಳು ಮತ್ತು/ಅಥವಾ ಕರಾರುಗಳನ್ನು ಮತ್ತು/ಅಥವಾ ಉಪಪರವಾನೆಗಳನ್ನು ಯಾವುದೇ ಸೂಚನೆಯಿಲ್ಲದೆ ಹೊಂದಿಸಲು, ವರ್ಗಾಯಿಸಲು ಮತ್ತು ಉಪಪರವಾನೆ ನೀಡಲು ಅನುಮತಿ ಹೊಂದಿದೆ. ಆದಾಗ್ಯೂ, ನೀವು ಈ ನಿಯಮಗಳ ಅಡಿಯಲ್ಲಿ ನಿಮ್ಮ ಹಕ್ಕುಗಳು ಮತ್ತು/ಅಥವಾ ಕರಾರುಗಳನ್ನು ಮತ್ತು/ಅಥವಾ ಉಪಪರವಾನೆಗಳನ್ನು ಹೊಂದಿಸಲು, ವರ್ಗಾಯಿಸಲು ಅಥವಾ ಉಪಪರವಾನೆ ನೀಡಲು ಅನುಮತಿ ಹೊಂದಿಲ್ಲ.' : 'Ayurvedic is allowed to assign, transfer, and subcontract its rights and/or obligations under these Terms without any notification. However, you are not allowed to assign, transfer, or subcontract any of your rights and/or obligations under these Terms.'}</p>
      
      <h3 className="font-bold mb-2">11. {language === 'kannada' ? 'ಸಂಪೂರ್ಣ ಕರಾರು' : 'Entire Agreement'}</h3>
      <p className="mb-4">{language === 'kannada' ? 'ಈ ನಿಯಮಗಳು ಆಯುರ್ವೇದ ಮತ್ತು ಈ ವೆಬ್‌ಸೈಟ್ ಬಳಕೆಗೆ ಸಂಬಂಧಿಸಿದಂತೆ ನಿಮ್ಮ ನಡುವಿನ ಸಂಪೂರ್ಣ ಕರಾರನ್ನು ರಚಿಸುತ್ತದೆ ಮತ್ತು ನಿಮ್ಮ ಈ ವೆಬ್‌ಸೈಟ್ ಬಳಕೆಗೆ ಸಂಬಂಧಿಸಿದಂತೆ ಎಲ್ಲಾ ಹಿಂದಿನ ಕರಾರುಗಳು ಮತ್ತು ಅರ್ಥವ್ಯಾಖ್ಯಾನಗಳನ್ನು ಅತಿಕ್ರಮಿಸುತ್ತದೆ.' : 'These Terms constitute the entire agreement between Ayurvedic and you in relation to your use of this Website, and supersede all prior agreements and understandings.'}</p>
      
      <h3 className="font-bold mb-2">12. {language === 'kannada' ? 'ಆಡಳಿತ ಕಾನೂನು & ಅಧಿಕಾರ ಕ್ಷೇತ್ರ' : 'Governing Law & Jurisdiction'}</h3>
      <p className="mb-4">{language === 'kannada' ? 'ಈ ನಿಯಮಗಳು [ನಿಮ್ಮ ರಾಜ್ಯ] ರಾಜ್ಯದ ಕಾನೂನುಗಳಿಂದ ಆಡಳಿತಗೊಳ್ಳುತ್ತದೆ ಮತ್ತು ವ್ಯಾಖ್ಯಾನಿಸಲ್ಪಡುತ್ತದೆ ಮತ್ತು ನೀವು [ನಿಮ್ಮ ರಾಜ್ಯ] ನಲ್ಲಿರುವ ರಾಜ್ಯ ಮತ್ತು ಕೇಂದ್ರ ನ್ಯಾಯಾಲಯಗಳ ಅನನ್ಯ ಅಧಿಕಾರ ಕ್ಷೇತ್ರಕ್ಕೆ ಒಳಗೆ ಬರುತ್ತೀರಿ.' : 'These Terms will be governed by and interpreted in accordance with the laws of the State of [Your State], and you submit to the non-exclusive jurisdiction of the state and federal courts located in [Your State] for the resolution of any disputes.'}</p>
    </div>
  );

  // Privacy Policy content
  const privacyContent = (
    <div>
      <h2 className="text-xl font-bold mb-4">{language === 'kannada' ? 'ಗೌಪ್ಯತಾ ನೀತಿ' : 'Privacy Policy'}</h2>
      <p className="mb-4">{language === 'kannada' ? 'ನಿಮ್ಮ ಗೌಪ್ಯತೆ ನಮಗೆ ಮುಖ್ಯವಾಗಿದೆ. ಆಯುರ್ವೇದದ ನೀತಿಯು ನಮ್ಮ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ನೀವು ನಮ್ಮಿಂದ ಸಂಗ್ರಹಿಸಬಹುದಾದ ಯಾವುದೇ ಮಾಹಿತಿಯ ಬಗ್ಗೆ ನಿಮ್ಮ ಗೌಪ್ಯತೆಯನ್ನು ಗೌರವಿಸುವುದು.' : 'Your privacy is important to us. It is Ayurvedic\'s policy to respect your privacy regarding any information we may collect from you across our website.'}</p>
      
      <h3 className="font-bold mb-2">1. {language === 'kannada' ? 'ನಾವು ಸಂಗ್ರಹಿಸುವ ಮಾಹಿತಿ' : 'Information we collect'}</h3>
      <p className="mb-4">{language === 'kannada' ? 'ನೀವು ನೇರವಾಗಿ ನಮಗೆ ಒದಗಿಸುವ ಮಾಹಿತಿಯನ್ನು ನಾವು ಸಂಗ್ರಹಿಸುತ್ತೇವೆ, ಉದಾಹರಣೆಗೆ ಖಾತೆಯನ್ನು ರಚಿಸುವಾಗ, ಫಾರ್ಮ್ ತುಂಬುವಾಗ ಅಥವಾ ನಮ್ಮೊಂದಿಗೆ ಸಂವಹನ ಸಾಧಿಸುವಾಗ. ಇದು ನಿಮ್ಮ ಹೆಸರು, ಇಮೇಲ್ ವಿಳಾಸ, ಫೋನ್ ಸಂಖ್ಯೆ, ಹುಟ್ಟುಹಬ್ಬದ ದಿನಾಂಕ, ಲಿಂಗ, ಆರೋಗ್ಯ ಮಾಹಿತಿ ಮತ್ತು ನೀವು ಒದಗಿಸಲು ಆಯ್ಕೆ ಮಾಡಿಕೊಂಡ ಯಾವುದೇ ಇತರ ಮಾಹಿತಿಯನ್ನು ಸೇರಿಸಬಹುದು.' : 'We collect information you provide directly to us, such as when you create an account, fill out a form, or communicate with us. This may include your name, email address, phone number, date of birth, gender, health information, and any other information you choose to provide.'}</p>
      <p className="mb-4">{language === 'kannada' ? 'ನೀವು ನಮ್ಮ ಸೇವೆಗಳನ್ನು ಬಳಸುವಾಗ ನಾವು ಮಾಹಿತಿಯನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಸಂಗ್ರಹಿಸುತ್ತೇವೆ, ಇದು ನಿಮ್ಮ ಸಾಧನ ಮಾಹಿತಿ, ಬ್ರೌಸರ್ ಪ್ರಕಾರ, IP ವಿಳಾಸ ಮತ್ತು ಬಳಕೆಯ ಡೇಟಾವನ್ನು ಸೇರಿಸುತ್ತದೆ.' : 'We also collect information automatically when you use our services, including your device information, browser type, IP address, and usage data.'}</p>
      
      <h3 className="font-bold mb-2">2. {language === 'kannada' ? 'ಮಾಹಿತಿಯನ್ನು ಹೇಗೆ ಬಳಸುತ್ತೇವೆ' : 'How we use information'}</h3>
      <p className="mb-4">{language === 'kannada' ? 'ನಾವು ಸಂಗ್ರಹಿಸಿದ ಮಾಹಿತಿಯನ್ನು ನಮ್ಮ ಸೇವೆಗಳನ್ನು ಒದಗಿಸಲು, ನಿರ್ವಹಿಸಲು ಮತ್ತು ಸುಧಾರಿಸಲು, ನಿಮ್ಮೊಂದಿಗೆ ಸಂವಹನ ಸಾಧಿಸಲು ಮತ್ತು ಕಾನೂನು ಕರ್ತವ್ಯಗಳನ್ನು ಪಾಲಿಸಲು ಬಳಸುತ್ತೇವೆ. ವಿಶೇಷವಾಗಿ, ನಾವು ನಿಮ್ಮ ಮಾಹಿತಿಯನ್ನು ಈ ಕೆಳಗಿನ ಉದ್ದೇಶಗಳಿಗೆ ಬಳಸಬಹುದು:' : 'We use the information we collect to provide, maintain, and improve our services, to communicate with you, and to comply with legal obligations. Specifically, we may use your information to:'}</p>
      <ul className="list-disc pl-6 mb-4">
        <li>{language === 'kannada' ? 'ನಮ್ಮ ಸೇವೆಗಳನ್ನು ಒದಗಿಸಲು ಮತ್ತು ವೈಯಕ್ತಿಕಗೊಳಿಸಲು' : 'Provide and personalize our services'}</li>
        <li>{language === 'kannada' ? 'ನಿಮ್ಮ ವ್ಯವಹಾರಗಳನ್ನು ಪ್ರಕ್ರಿಯೆಗೊಳಿಸಲು ಮತ್ತು ಸಂಬಂಧಿತ ಮಾಹಿತಿಯನ್ನು ಕಳುಹಿಸಲು' : 'Process your transactions and send you related information'}</li>
        <li>{language === 'kannada' ? 'ತಾಂತ್ರಿಕ ಸೂಚನೆಗಳು, ನವೀಕರಣಗಳು ಮತ್ತು ಬೆಂಬಲ ಸಂದೇಶಗಳನ್ನು ಕಳುಹಿಸಲು' : 'Send you technical notices, updates, and support messages'}</li>
        <li>{language === 'kannada' ? 'ನಿಮ್ಮ ಟಿಪ್ಪಣಿಗಳಿಗೆ, ಪ್ರಶ್ನೆಗಳಿಗೆ ಮತ್ತು ಕೇಳಿಕೆಗಳಿಗೆ ಪ್ರತಿಕ್ರಿಯಿಸಲು' : 'Respond to your comments, questions, and requests'}</li>
        <li>{language === 'kannada' ? 'ಪ್ರವೃತ್ತಿಗಳು, ಬಳಕೆ ಮತ್ತು ಚಟುವಟಿಕೆಗಳನ್ನು ಮೇಲ್ವಿಚಾರಿಸಲು ಮತ್ತು ವಿಶ್ಲೇಷಿಸಲು' : 'Monitor and analyze trends, usage, and activities'}</li>
        <li>{language === 'kannada' ? 'ದೋಷಯುಕ್ತ ವ್ಯವಹಾರಗಳು ಮತ್ತು ಇತರ ಕಾನೂನು ಉಲ್ಲಂಘನೆಗಳನ್ನು ಪತ್ತೆ ಮಾಡಲು, ತನಿಖೆ ನಡೆಸಲು ಮತ್ತು ತಡೆಗಟ್ಟಲು' : 'Detect, investigate, and prevent fraudulent transactions and other illegal activities'}</li>
        <li>{language === 'kannada' ? 'ಕಾನೂನು ಕರ್ತವ್ಯಗಳನ್ನು ಪಾಲಿಸಲು ಮತ್ತು ನಮ್ಮ ಹಕ್ಕುಗಳನ್ನು ರಕ್ಷಿಸಲು' : 'Comply with legal obligations and protect our rights'}</li>
      </ul>
      
      <h3 className="font-bold mb-2">3. {language === 'kannada' ? 'ಮಾಹಿತಿ ಹಂಚಿಕೆ ಮತ್ತು ಬಹಿರಂಗಪಡಿಸುವಿಕೆ' : 'Information sharing and disclosure'}</h3>
      <p className="mb-4">{language === 'kannada' ? 'ಆಯುರ್ವೇದಕ್ಕೆ ಹೊರಗೆ ವೈಯಕ್ತಿಕ ಮಾಹಿತಿಯನ್ನು ಆಯುರ್ವೇದಕ್ಕೆ ಹೊರಗೆ ಹಂಚಿಕೊಳ್ಳುವುದಿಲ್ಲ, ಕೆಳಗಿನ ಸಂದರ್ಭಗಳನ್ನು ಹೊರತುಪಡಿಸಿ:' : 'We do not share personal information with companies, organizations or individuals outside of Ayurvedic except in the following cases:'}</p>
      <ul className="list-disc pl-6 mb-4">
        <li>{language === 'kannada' ? 'ನಿಮ್ಮ ಒಪ್ಪಿಗೆಯೊಂದಿಗೆ' : 'With your consent'}</li>
        <li>{language === 'kannada' ? 'ಕಾನೂನು ಕಾರಣಗಳಿಗಾಗಿ' : 'For legal reasons'}</li>
        <li>{language === 'kannada' ? 'ಹಕ್ಕುಗಳು ಮತ್ತು ಆಸ್ತಿಯನ್ನು ರಕ್ಷಿಸಲು' : 'To protect rights and property'}</li>
        <li>{language === 'kannada' ? 'ನಮ್ಮ ಹಿತಾಸಕ್ತಿಯಲ್ಲಿ ಸೇವೆಗಳನ್ನು ನಡೆಸುವ ಸೇವಾ ಪ್ರೊವೈಡರ್‌ಗಳೊಂದಿಗೆ' : 'With service providers who perform services on our behalf'}</li>
        <li>{language === 'kannada' ? 'ನಿಮ್ಮ ಆರೈಕೆಗಾಗಿ ಅಗತ್ಯವಿದ್ದರೆ ಆರೋಗ್ಯ ವೃತ್ತಿಪರರೊಂದಿಗೆ' : 'With healthcare professionals when necessary for your care'}</li>
      </ul>
      
      <h3 className="font-bold mb-2">4. {language === 'kannada' ? 'ಡೇಟಾ ಭದ್ರತೆ' : 'Data security'}</h3>
      <p className="mb-4">{language === 'kannada' ? 'ಮಾಹಿತಿಯನ್ನು ಕಳೆದುಕೊಳ್ಳುವುದರಿಂದ, ಕಳ್ಳತನದಿಂದ, ದುರುಪಯೋಗದಿಂದ ಮತ್ತು ಅನಧಿಕೃತ ಪ್ರವೇಶ, ಬಹಿರಂಗಪಡಿಸುವಿಕೆ, ಬದಲಾವಣೆ ಮತ್ತು ನಾಶಕ್ಕೆ ವಿರುದ್ಧವಾಗಿ ಸಹಾಯಕ ಕ್ರಮಗಳನ್ನು ತೆಗೆದುಕೊಳ್ಳಲು ನಾವು ಯುಕ್ತಿಯುಕ್ತ ಕ್ರಮಗಳನ್ನು ತೆಗೆದುಕೊಳ್ಳುತ್ತೇವೆ. ನಾವು ಅಪಾಯಕ್ಕೆ ಸಂಬಂಧಿಸಿದಂತೆ ಸೂಕ್ತವಾದ ತಾಂತ್ರಿಕ ಮತ್ತು ಸಂಸ್ಥಾಗತ ಕ್ರಮಗಳನ್ನು ಅನ್ವಯಿಸುತ್ತೇವೆ.' : 'We take reasonable measures to help protect information about you from loss, theft, misuse and unauthorized access, disclosure, alteration and destruction. We implement appropriate technical and organizational measures to ensure a level of security appropriate to the risk.'}</p>
      
      <h3 className="font-bold mb-2">5. {language === 'kannada' ? 'ನಿಮ್ಮ ಹಕ್ಕುಗಳು' : 'Your rights'}</h3>
      <p className="mb-4">{language === 'kannada' ? 'ನಿಮಗೆ ಯಾವುದೇ ಸಮಯದಲ್ಲಿ ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ಮಾಹಿತಿಯನ್ನು ಪ್ರವೇಶಿಸಲು, ನವೀಕರಿಸಲು ಅಥವಾ ಅಳಿಸಲು ಹಕ್ಕಿದೆ. ಅನ್ವಯನೀಯ ಕಾನೂನುಗಳಿಗೆ ಅನುಗುಣವಾಗಿ ನಿಮಗೆ ಹೆಚ್ಚುವರಿ ಹಕ್ಕುಗಳಿರಬಹುದು, ಇದು ಸೇರಿಸುತ್ತದೆ:' : 'You have the right to access, update, or delete your personal information at any time. You may also have additional rights under applicable laws, including the right to:'}</p>
      <ul className="list-disc pl-6 mb-4">
        <li>{language === 'kannada' ? 'ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ಮಾಹಿತಿಯ ಪ್ರಕ್ರಿಯೆಗೆ ವಿರೋಧಿಸಲು' : 'Object to processing of your personal information'}</li>
        <li>{language === 'kannada' ? 'ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ಮಾಹಿತಿಯ ಪ್ರಕ್ರಿಯೆಯನ್ನು ನಿರ್ಬಂಧಿಸಲು' : 'Request restriction of processing of your personal information'}</li>
        <li>{language === 'kannada' ? 'ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ಮಾಹಿತಿಯ ಪೋರ್ಟಬಿಲಿಟಿಯನ್ನು ಕೇಳಲು' : 'Request portability of your personal information'}</li>
        <li>{language === 'kannada' ? 'ಯಾವುದೇ ಸಮಯದಲ್ಲಿ ನಿಮ್ಮ ಒಪ್ಪಿಗೆಯನ್ನು ಹಿಂಪಡೆಯಲು' : 'Withdraw your consent at any time'}</li>
      </ul>
      
      <h3 className="font-bold mb-2">6. {language === 'kannada' ? 'ಮಕ್ಕಳ ಗೌಪ್ಯತೆ' : 'Children\'s Privacy'}</h3>
      <p className="mb-4">{language === 'kannada' ? 'ನಮ್ಮ ಸೇವೆಗಳು 13 ವರ್ಷಕ್ಕಿಂತ ಕಡಿಮೆ ವಯಸ್ಸಿನ ಮಕ್ಕಳಿಗೆ ಉದ್ದೇಶಿಸಲಾಗಿಲ್ಲ ಮತ್ತು ನಾವು 13 ವರ್ಷಕ್ಕಿಂತ ಕಡಿಮೆ ವಯಸ್ಸಿನ ಮಕ್ಕಳಿಂದ ವೈಯಕ್ತಿಕ ಮಾಹಿತಿಯನ್ನು ಅಪ್ರತ್ಯಕ್ಷವಾಗಿ ಸಂಗ್ರಹಿಸುವುದಿಲ್ಲ.' : 'Our services are not directed to children under the age of 13, and we do not knowingly collect personal information from children under the age of 13.'}</p>
      
      <h3 className="font-bold mb-2">7. {language === 'kannada' ? 'ಈ ನೀತಿಯಲ್ಲಿ ಬದಲಾವಣೆಗಳು' : 'Changes to this policy'}</h3>
      <p className="mb-4">{language === 'kannada' ? 'ನಾವು ಈ ಗೌಪ್ಯತಾ ನೀತಿಯನ್ನು ಸಮಯಕ್ಕೆ ಸಮಯಕ್ಕೆ ಬದಲಾಯಿಸಬಹುದು. ಹೊಸ ಗೌಪ್ಯತಾ ನೀತಿಯನ್ನು ಈ ಪುಟದಲ್ಲಿ ಪ್ರಕಟಿಸುವ ಮೂಲಕ ನಿಮಗೆ ಬದಲಾವಣೆಗಳ ಬಗ್ಗೆ ತಿಳಿಸುತ್ತೇವೆ ಮತ್ತು "ಕೊನೆಯ ಬಾರಿ ನವೀಕರಿಸಲಾಗಿದೆ" ದಿನಾಂಕವನ್ನು ನವೀಕರಿಸುತ್ತೇವೆ.' : 'We may change this privacy policy from time to time. We will notify you of any changes by posting the new privacy policy on this page and updating the "Last Updated" date.'}</p>
      
      <h3 className="font-bold mb-2">8. {language === 'kannada' ? 'ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ' : 'Contact Us'}</h3>
      <p className="mb-4">{language === 'kannada' ? 'ಈ ಗೌಪ್ಯತಾ ನೀತಿಯ ಬಗ್ಗೆ ನಿಮಗೆ ಯಾವುದೇ ಪ್ರಶ್ನೆಗಳಿದ್ದರೆ, ದಯವಿಟ್ಟು ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ:' : 'If you have any questions about this privacy policy, please contact us at:'}</p>
      <p className="mb-4">{language === 'kannada' ? 'ಇಮೇಲ್: privacy@ayurvedic.com<br />ವಿಳಾಸ: [ನಿಮ್ಮ ಕಂಪನಿ ವಿಳಾಸ]' : 'Email: privacy@ayurvedic.com<br />Address: [Your Company Address]'}</p>
    </div>
  );

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">{t('settings')}</h2>
          <p className="text-gray-600 dark:text-gray-300">{language === 'kannada' ? 'ನಿಮ್ಮ ಅಪ್ಲಿಕೇಶನ್ ಆದ್ಯತೆಗಳು ಮತ್ತು ಸಂರಚನೆಗಳನ್ನು ನಿರ್ವಹಿಸಿ' : 'Manage your app preferences and configurations'}</p>
        </div>

        {/* Settings Sections */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* App Preferences */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 transition-colors duration-300">
            <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4">{t('appPreferences')}</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-800 dark:text-white">{t('darkMode')}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-300">{t('darkModeDesc')}</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    className="sr-only peer" 
                    checked={theme === 'dark'}
                    onChange={handleThemeToggle}
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 dark:peer-focus:ring-green-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-green-600"></div>
                </label>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-800 dark:text-white">{language === 'kannada' ? 'ಸ್ವಯಂ-ಸಮಕಾಲೀಕರಣ ಡೇಟಾ' : 'Auto-sync Data'}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-300">{language === 'kannada' ? 'ಸಂಪರ್ಕಿಸಲಾದ ಸಾಧನಗಳೊಂದಿಗೆ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಸಮಕಾಲೀಕರಿಸಿ' : 'Automatically sync with connected devices'}</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    className="sr-only peer" 
                    checked={settings.autoSync}
                    onChange={() => handleToggle('autoSync')}
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 dark:peer-focus:ring-green-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-green-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-800 dark:text-white">{t('language')}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-300">{t('languageDesc')}</p>
                </div>
                <select 
                  className="border border-gray-300 dark:border-gray-600 rounded-md px-3 py-1 text-sm bg-white dark:bg-gray-700 text-gray-800 dark:text-white"
                  value={language}
                  onChange={(e) => handleLanguageChange(e.target.value)}
                >
                  <option value="english">English</option>
                  <option value="kannada">ಕನ್ನಡ (Kannada)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Notifications */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 transition-colors duration-300">
            <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4">{t('notifications')}</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-800 dark:text-white">{language === 'kannada' ? 'ದೈನಂದಿನ ನೆನಪುಗಳು' : 'Daily Reminders'}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-300">{language === 'kannada' ? 'ದೈನಂದಿನ ಆರೋಗ್ಯ ನೆನಪುಗಳನ್ನು ಪಡೆಯಿರಿ' : 'Get daily wellness reminders'}</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    className="sr-only peer" 
                    checked={settings.dailyReminders}
                    onChange={() => handleToggle('dailyReminders')}
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 dark:peer-focus:ring-green-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-green-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-800 dark:text-white">{language === 'kannada' ? 'ಮೌಲ್ಯಮಾಪನ ಎಚ್ಚರಿಕೆಗಳು' : 'Assessment Alerts'}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-300">{language === 'kannada' ? 'ಹೊಸ ಮೌಲ್ಯಮಾಪನವು ಬಂದಾಗ ಸೂಚಿಸಿ' : 'Notify when new assessment is due'}</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    className="sr-only peer" 
                    checked={settings.assessmentAlerts}
                    onChange={() => handleToggle('assessmentAlerts')}
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 dark:peer-focus:ring-green-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-green-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-800 dark:text-white">{language === 'kannada' ? 'ಆರೋಗ್ಯ ಒಳನೋಟಗಳು' : 'Health Insights'}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-300">{language === 'kannada' ? 'AI-ಚಾಲಿತ ಆರೋಗ್ಯ ಒಳನೋಟಗಳನ್ನು ಪಡೆಯಿರಿ' : 'Get AI-powered health insights'}</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    className="sr-only peer" 
                    checked={settings.healthInsights}
                    onChange={() => handleToggle('healthInsights')}
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 dark:peer-focus:ring-green-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-green-600"></div>
                </label>
              </div>
            </div>
          </div>

          {/* Data & Privacy */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 transition-colors duration-300">
            <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4">{language === 'kannada' ? 'ಡೇಟಾ & ಗೌಪ್ಯತೆ' : 'Data & Privacy'}</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-800 dark:text-white">{language === 'kannada' ? 'ಡೇಟಾ ಬ್ಯಾಕಪ್' : 'Data Backup'}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-300">{language === 'kannada' ? 'ನಿಮ್ಮ ಡೇಟಾವನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಬ್ಯಾಕಪ್ ಮಾಡಿ' : 'Automatically backup your data'}</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    className="sr-only peer" 
                    checked={settings.dataBackup}
                    onChange={() => handleToggle('dataBackup')}
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 dark:peer-focus:ring-green-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-green-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-800 dark:text-white">{language === 'kannada' ? 'ವಿಶ್ಲೇಷಣೆ' : 'Analytics'}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-300">{language === 'kannada' ? 'ಬಳಕೆ ಡೇಟಾದೊಂದಿಗೆ ಅಪ್ಲಿಕೇಶನ್ ಅನ್ನು ಸುಧಾರಿಸಲು ಸಹಾಯ ಮಾಡಿ' : 'Help improve app with usage data'}</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    className="sr-only peer" 
                    checked={settings.analytics}
                    onChange={() => handleToggle('analytics')}
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 dark:peer-focus:ring-green-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-green-600"></div>
                </label>
              </div>

              <button 
                onClick={clearAllData}
                className="w-full bg-red-600 text-white py-2 rounded-md hover:bg-red-700 transition-colors"
              >
                {language === 'kannada' ? 'ಎಲ್ಲಾ ಡೇಟಾವನ್ನು ತೆರವುಗೊಳಿಸಿ' : 'Clear all data'}
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {showModal === 'terms' && (
        <LegalDocumentModal 
          onClose={closeModal}
          title={t('terms')}
          content={termsContent}
        />
      )}
      
      {showModal === 'privacy' && (
        <LegalDocumentModal 
          onClose={closeModal}
          title={t('privacy')}
          content={privacyContent}
        />
      )}
    </DashboardLayout>
  );
}
