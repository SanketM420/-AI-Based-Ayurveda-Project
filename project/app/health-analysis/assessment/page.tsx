"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import DashboardLayout from '@/components/DashboardLayout';
import { useLanguage } from '@/lib/contexts/LanguageContext';
import { ArrowLeft, ArrowRight, CircleCheck as CheckCircle, Loader2 } from 'lucide-react';
import { getAssessmentQuestions, submitCombinedAssessment } from '@/lib/api';

interface Question {
  id: number;
  category: string;
  question: string;
  description: string;
  examples: string[];
  options: {
    text: string;
    dosha: string;
    points: number;
  }[];
}

interface Answer {
  questionId: number;
  option: {
    text: string;
    dosha: string;
    points: number;
  };
}

interface AssessmentQuestion {
  field: string;
  question: string;
  description: string;
  examples: string[];
  options: string[];
}

interface AssessmentResponse {
  questions: AssessmentQuestion[];
}

interface DoshaResult {
  vata: number;
  pitta: number;
  kapha: number;
  dominant: string;
  advice: string;
  colors: {
    color: string;
    gradient: string[];
  };
}

interface CancerResult {
  risk_level: string;
  label: string;
  probability: number;
  percentage: number;
  colors: {
    color: string;
    gradient: string[];
  };
  cancer_status_comment: string;
  recommendations: string;
}

interface AssessmentResult {
  dosha: DoshaResult;
  cancer: CancerResult;
  inputs: Record<string, string>;
}

export default function HealthAssessment() {
  const { t, language } = useLanguage();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, any>>({});
  const [isCompleted, setIsCompleted] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    fetchQuestions();
  }, []);

  const fetchQuestions = async () => {
    try {
      setLoading(true);
      const response: AssessmentResponse = await getAssessmentQuestions() as AssessmentResponse;
      // Transform the questions to match the expected format
      const transformedQuestions = response.questions.map((q: AssessmentQuestion, index: number) => ({
        id: index + 1,
        category: q.field,
        question: q.question,
        description: q.description,
        examples: q.examples,
        options: q.options.map((option: string, optIndex: number) => ({
          text: option,
          dosha: '', // Will be determined based on user selection
          points: optIndex + 1
        }))
      }));
      setQuestions(transformedQuestions);
    } catch (err) {
      setError('Failed to load assessment questions');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAnswer = (questionId: number, option: any) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: option
    }));
  };

  const goNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      setIsCompleted(true);
    }
  };

  const goBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  const calculateResults = async () => {
    setIsAnalyzing(true);
    
    try {
      // Prepare responses for backend - mapping question categories to user answers
      const responses: Record<string, string> = {};
      Object.entries(answers).forEach(([questionId, answer]) => {
        const question = questions[parseInt(questionId) - 1];
        if (question) {
          responses[question.category] = answer.text;
        }
      });
      
      // Submit to backend for analysis
      const result: AssessmentResult = await submitCombinedAssessment(responses) as AssessmentResult;
      
      // Store results in localStorage for the dashboard
      const assessmentResults = {
        percentages: {
          vata: Math.round(result.dosha.vata),
          pitta: Math.round(result.dosha.pitta),
          kapha: Math.round(result.dosha.kapha)
        },
        primaryDosha: result.dosha.dominant.toLowerCase(),
        completedAt: new Date().toISOString(),
        answers: answers,
        detailedResults: result,
        cancerStatusComment: result.cancer.cancer_status_comment
      };
      
      localStorage.setItem('assessmentResults', JSON.stringify(assessmentResults));
      
      // Redirect to dashboard
      router.push('/dashboard');
    } catch (err) {
      setError('Failed to analyze assessment');
      console.error(err);
      setIsAnalyzing(false);
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="max-w-2xl mx-auto">
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl shadow-lg p-8 text-center">
            <div className="animate-spin w-16 h-16 border-4 border-green-500 border-t-transparent rounded-full mx-auto mb-6"></div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">{language === 'kannada' ? 'ಮೌಲ್ಯಮಾಪನವನ್ನು ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ' : 'Loading Assessment'}</h2>
            <p className="text-gray-600">{language === 'kannada' ? 'ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ಆರೋಗ್ಯ ಪ್ರಶ್ನಾವಳಿಯನ್ನು ತಯಾರಿಸಲಾಗುತ್ತಿದೆ...' : 'Preparing your personalized health questionnaire...'}</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout>
        <div className="max-w-2xl mx-auto">
          <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-xl shadow-lg p-8 text-center">
            <div className="text-red-500 text-5xl mb-4">⚠️</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">{language === 'kannada' ? 'ದೋಷ' : 'Error'}</h2>
            <p className="text-gray-600 mb-6">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-6 py-2 rounded-lg hover:from-red-600 hover:to-orange-600 transition-all shadow-md"
            >
              {language === 'kannada' ? 'ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ' : 'Try Again'}
            </button>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  if (isAnalyzing) {
    return (
      <DashboardLayout>
        <div className="max-w-2xl mx-auto">
          <div className="bg-gradient-to-br from-green-50 to-teal-50 rounded-xl shadow-lg p-8 text-center">
            <div className="flex justify-center mb-6">
              <Loader2 className="w-16 h-16 text-green-500 animate-spin" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">{t('analyzingConstitution')}</h2>
            <p className="text-gray-600 mb-6">
              {t('analyzingDesc')}
            </p>
            <div className="space-y-2 text-sm text-gray-500">
              <p>✓ {t('evaluatingPatterns')}</p>
              <p>✓ {t('calculatingBalance')}</p>
              <p>✓ {t('generatingRecommendations')}</p>
            </div>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  if (isCompleted) {
    return (
      <DashboardLayout>
        <div className="max-w-2xl mx-auto">
          <div className="bg-gradient-to-br from-green-50 to-teal-50 rounded-xl shadow-lg p-8 text-center">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-6" />
            <h2 className="text-2xl font-bold text-gray-800 mb-4">{t('assessmentComplete')}</h2>
            <p className="text-gray-600 mb-6">
              {t('assessmentCompleteDesc')}
            </p>
            <div className="bg-white/50 backdrop-blur-sm rounded-lg p-4 mb-6">
              <h3 className="font-semibold text-gray-800 mb-2">{t('whatHappensNext')}</h3>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• {t('aiAnalysis')}</li>
                <li>• {t('personalizedHealth')}</li>
                <li>• {t('customDiet')}</li>
                <li>• {t('wellnessTracking')}</li>
              </ul>
            </div>
            <button
              onClick={calculateResults}
              className="bg-gradient-to-r from-green-500 to-teal-500 text-white px-8 py-3 rounded-lg hover:from-green-600 hover:to-teal-600 transition-all font-medium shadow-lg"
            >
              {t('generateProfile')}
            </button>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  if (questions.length === 0) {
    return (
      <DashboardLayout>
        <div className="max-w-2xl mx-auto">
          <div className="bg-gradient-to-br from-gray-50 to-neutral-50 rounded-xl shadow-lg p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">{language === 'kannada' ? 'ಪ್ರಶ್ನೆಗಳು ಲಭ್ಯವಿಲ್ಲ' : 'No Questions Available'}</h2>
            <p className="text-gray-600">{language === 'kannada' ? 'ಸದ್ಯಕ್ಕೆ ಮೌಲ್ಯಮಾಪನ ಪ್ರಶ್ನೆಗಳು ಲಭ್ಯವಿಲ್ಲ.' : 'There are currently no assessment questions available.'}</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  const question = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const currentAnswer = answers[question.id];

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto">
        {/* Progress Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-800">{t('assessmentTitle')}</h2>
            <span className="text-sm text-gray-600 bg-gradient-to-r from-gray-100 to-gray-200 px-3 py-1 rounded-full">
              {currentQuestion + 1} {t('questionOf')} {questions.length}
            </span>
          </div>
          
          <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
            <div 
              className="bg-gradient-to-r from-green-500 to-teal-500 h-3 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          
          <div className="flex justify-between text-sm text-gray-600">
            <span>{t(question.category)}</span>
            <span>{Math.round(progress)}% {t('complete')}</span>
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-gradient-to-br from-white to-gray-50 rounded-xl shadow-lg p-6 sm:p-8">
          <h3 className="text-xl font-semibold text-gray-800 mb-6">
            {question.question}
          </h3>
          
          {question.description && (
            <p className="text-gray-600 mb-4 text-sm">
              {question.description}
            </p>
          )}
          
          {question.examples && question.examples.length > 0 && (
            <div className="mb-6">
              <p className="text-gray-700 text-sm font-medium mb-2">
                {language === 'kannada' ? 'ಉದಾಹರಣೆಗಳು:' : 'Examples:'}
              </p>
              <ul className="list-disc list-inside text-gray-600 text-sm space-y-1">
                {question.examples.map((example, idx) => (
                  <li key={idx}>{example}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="space-y-4 mb-8">
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(question.id, option)}
                className={`w-full text-left p-4 border-2 rounded-xl transition-all ${
                  currentAnswer?.text === option.text
                    ? 'border-green-500 bg-gradient-to-r from-green-50 to-teal-50 shadow-md'
                    : 'border-gray-200 hover:border-green-300 hover:bg-green-50'
                }`}
              >
                <div className="flex items-center">
                  <div className={`w-5 h-5 rounded-full border-2 mr-4 flex items-center justify-center ${
                    currentAnswer?.text === option.text
                      ? 'border-green-500 bg-green-500'
                      : 'border-gray-300'
                  }`}>
                    {currentAnswer?.text === option.text && (
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    )}
                  </div>
                  <span className="text-gray-700">{option.text}</span>
                </div>
              </button>
            ))}
          </div>

          {/* Navigation */}
          <div className="flex justify-between items-center">
            <button
              onClick={goBack}
              disabled={currentQuestion === 0}
              className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ArrowLeft size={16} />
              <span>{t('previous')}</span>
            </button>

            <div className="text-sm text-gray-500">
              {currentAnswer ? t('clickNext') : t('selectOption')}
            </div>

            <button
              onClick={goNext}
              disabled={!currentAnswer}
              className="flex items-center space-x-2 bg-gradient-to-r from-green-500 to-teal-500 text-white px-6 py-2 rounded-lg hover:from-green-600 hover:to-teal-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
            >
              <span>{currentQuestion === questions.length - 1 ? t('complete') : t('next')}</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* Help Text */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-500">
            {language === 'kannada' ? 'ಹೆಚ್ಚಿನ ಸಮಯ ನಿಮ್ಮನ್ನು ಉತ್ತಮವಾಗಿ ವರ್ಣಿಸುವ ಆಯ್ಕೆಯನ್ನು ಆರಿಸಿ. ಸರಿ ಅಥವಾ ತಪ್ಪು ಉತ್ತರಗಳಿಲ್ಲ.' : 'Choose the option that best describes you most of the time. There are no right or wrong answers.'}
          </p>
        </div>
      </div>
    </DashboardLayout>
  );
}