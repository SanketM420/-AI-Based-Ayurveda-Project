 "use client";

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Eye, EyeOff } from 'lucide-react';
import { login, saveTokens } from '@/lib/api';

export default function SignIn() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [errors, setErrors] = useState({
    username: '',
    password: ''
  });

  const validatePassword = (password: string) => {
    const minLength = password.length >= 8;
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumbers = /\d/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    
    return {
      minLength,
      hasUpperCase,
      hasLowerCase,
      hasNumbers,
      hasSpecialChar,
      isValid: minLength && hasUpperCase && hasLowerCase && hasNumbers && hasSpecialChar
    };
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const password = e.target.value;
    setFormData({...formData, password});
    
    if (password) {
      const validation = validatePassword(password);
      if (!validation.isValid) {
        setErrors({...errors, password: 'Password must meet all requirements'});
      } else {
        setErrors({...errors, password: ''});
      }
    } else {
      setErrors({...errors, password: ''});
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const newErrors = {
      username: !formData.username ? 'Username/Email is required' : '',
      password: !formData.password ? 'Password is required' : ''
    };
    
    if (formData.password) {
      const validation = validatePassword(formData.password);
      if (!validation.isValid) {
        newErrors.password = 'Password must meet all requirements';
      }
    }
    
    setErrors(newErrors);
    setFormError(null);
    
    if (newErrors.username || newErrors.password) {
      return;
    }

    try {
      setIsSubmitting(true);
      const result = await login(formData.username, formData.password);
      // Django JWT returns access and refresh tokens
      saveTokens(result.access, result.refresh);
      // Get user profile data after login
      const userProfile = {
        email: formData.username,
        fullName: '',
        phone: '',
        registrationDate: new Date().toISOString(),
        preferences: {}
      };
      
      localStorage.setItem('userProfile', JSON.stringify(userProfile));
      localStorage.setItem('userSession', JSON.stringify({
        username: formData.username,
        loginTime: new Date().toISOString()
      }));
      router.push('/dashboard');
    } catch (err: unknown) {
      console.error('Sign in error:', err);
      if (err instanceof Error) {
        // Check if it's a network error
        if (err.message.includes('fetch') || err.message.includes('Failed to fetch')) {
          setFormError('Unable to connect to the server. Please make sure all services are running.');
        } else {
          setFormError(err.message);
        }
      } else {
        setFormError('Unable to sign in. Please try again.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-green-300 to-green-400 flex items-center justify-center px-4 sm:px-6">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="flex items-center justify-between mb-6 sm:mb-8">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-base sm:text-lg">🕉</span>
            </div>
            <span className="text-gray-800 font-semibold text-base sm:text-lg">AyurInsights</span>
          </div>
          <Link href="/" className="flex items-center space-x-1 sm:space-x-2 text-gray-700 hover:text-gray-900">
            <ArrowLeft size={18} className="sm:w-5 sm:h-5" />
            <span className="font-medium text-sm sm:text-base">Go Back</span>
          </Link>
        </div>

        {/* Sign In Form */}
        <div className="bg-white rounded-lg shadow-lg p-6 sm:p-8">
          <h2 className="text-xl sm:text-2xl font-bold text-center text-gray-800 mb-6 sm:mb-8">Sign In</h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            {formError && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded text-sm text-center">
                {formError}
              </div>
            )}
            <div>
              <input
                type="text"
                placeholder="Username / Email"
                value={formData.username}
                onChange={(e) => setFormData({...formData, username: e.target.value})}
                className={`w-full px-4 py-3 border rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent text-center text-sm sm:text-base ${
                  errors.username ? 'border-red-500' : 'border-gray-300'
                }`}
                required
              />
              {errors.username && (
                <p className="text-red-500 text-xs sm:text-sm mt-1 text-center">{errors.username}</p>
              )}
            </div>
            
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={formData.password}
                onChange={handlePasswordChange}
                className={`w-full px-4 py-3 pr-12 border rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent text-center ${
                  errors.password ? 'border-red-500' : 'border-gray-300'
                }`}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
              
              {errors.password && (
                <p className="text-red-500 text-sm mt-1 text-center">{errors.password}</p>
              )}
              
              {formData.password && (
                <div className="mt-2 p-3 bg-gray-50 rounded-md">
                  <p className="text-xs text-gray-600 mb-2">Password Requirements:</p>
                  {(() => {
                    const validation = validatePassword(formData.password);
                    return (
                      <div className="space-y-1 text-xs">
                        <div className={`flex items-center ${validation.minLength ? 'text-green-600' : 'text-red-500'}`}>
                          <span className="mr-2">{validation.minLength ? '✓' : '×'}</span>
                          At least 8 characters
                        </div>
                        <div className={`flex items-center ${validation.hasUpperCase ? 'text-green-600' : 'text-red-500'}`}>
                          <span className="mr-2">{validation.hasUpperCase ? '✓' : '×'}</span>
                          One uppercase letter
                        </div>
                        <div className={`flex items-center ${validation.hasLowerCase ? 'text-green-600' : 'text-red-500'}`}>
                          <span className="mr-2">{validation.hasLowerCase ? '✓' : '×'}</span>
                          One lowercase letter
                        </div>
                        <div className={`flex items-center ${validation.hasNumbers ? 'text-green-600' : 'text-red-500'}`}>
                          <span className="mr-2">{validation.hasNumbers ? '✓' : '×'}</span>
                          One number
                        </div>
                        <div className={`flex items-center ${validation.hasSpecialChar ? 'text-green-600' : 'text-red-500'}`}>
                          <span className="mr-2">{validation.hasSpecialChar ? '✓' : '×'}</span>
                          One special character
                        </div>
                      </div>
                    );
                  })()}
                </div>
              )}
              
              <div className="text-right mt-2">
                <Link href="/auth/reset-password" className="text-sm text-green-600 hover:text-green-800">
                  Forgot Password?
                </Link>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-green-600 text-white py-3 rounded-md hover:bg-green-700 transition-colors font-medium disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Signing In...' : 'Sign In'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600 mb-4">
              Don&apos;t have an account? <Link href="/auth/signup" className="text-green-600 hover:text-green-800 font-medium">Sign Up</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}