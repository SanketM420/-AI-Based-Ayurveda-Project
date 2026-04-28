const DJANGO_API_BASE_URL =
  process.env.NEXT_PUBLIC_DJANGO_API_BASE_URL || 'http://localhost:8000';

const EXPRESS_API_BASE_URL =
  process.env.NEXT_PUBLIC_EXPRESS_API_BASE_URL || 'http://localhost:4000';

type RequestOptions = RequestInit & {
  skipAuth?: boolean;
};

const isBrowser = typeof window !== 'undefined';

function getAuthToken() {
  if (!isBrowser) return null;
  // Try to get access token from localStorage
  let token = localStorage.getItem('accessToken');
  
  // If access token not found, try refresh token
  if (!token) {
    token = localStorage.getItem('refreshToken');
  }
  
  return token;
}

// Get user's preferred language
function getUserLanguage() {
  if (!isBrowser) return 'english';
  // Only return the stored language if it exists, otherwise default to english
  const storedLanguage = localStorage.getItem('language');
  return storedLanguage && (storedLanguage === 'english' || storedLanguage === 'kannada') ? storedLanguage : 'english';
}

export async function apiRequest<T>(
  path: string,
  options: RequestOptions = {}
): Promise<T> {
  const { skipAuth, headers, ...rest } = options;
  
  // Determine which API to use based on the path
  let baseURL = DJANGO_API_BASE_URL;
  if (path.startsWith('/auth/') || path.startsWith('/api/chat')) {
    baseURL = EXPRESS_API_BASE_URL;
  }

  // Ensure path starts with / and remove trailing slashes
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const url = `${baseURL}${normalizedPath}`;

  const requestHeaders = new Headers(headers);

  if (
    !requestHeaders.has('Content-Type') &&
    !(rest.body instanceof FormData)
  ) {
    requestHeaders.set('Content-Type', 'application/json');
  }

  // Add language header
  const userLanguage = getUserLanguage();
  requestHeaders.set('Accept-Language', userLanguage);

  if (!skipAuth) {
    const token = getAuthToken();
    if (token) {
      requestHeaders.set('Authorization', `Bearer ${token}`);
    }
  }

  try {
    let response = await fetch(url, {
      ...rest,
      headers: requestHeaders,
      credentials: 'include',
    });

    // Handle 401 Unauthorized - token might be expired
    if (response.status === 401 && isBrowser) {
      // Try to refresh the access token
      const newAccessToken = await refreshAccessToken();
      
      if (newAccessToken) {
        // Retry the request with the new token
        requestHeaders.set('Authorization', `Bearer ${newAccessToken}`);
        response = await fetch(url, {
          ...rest,
          headers: requestHeaders,
          credentials: 'include',
        });
      } else {
        // Clear invalid tokens if refresh failed
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
      }
    }

    // Check response again after potential retry
    if (!response.ok) {
      let message = `Request failed with status ${response.status}`;
      try {
        const data = await response.json();
        message = data?.error || data?.detail || data?.message || message;
      } catch {
        // If we can't parse JSON, try to get text
        try {
          const text = await response.text();
          if (text) message = text;
        } catch {
          // ignore parse errors
        }
      }
      
      // Handle 401 after retry attempt
      if (response.status === 401) {
        message = 'Authentication required. Please log in again.';
      }
      
      // Add status code to error message for better debugging
      throw new Error(`${message} (Status: ${response.status})`);
    }

    if (response.status === 204) {
      return {} as T;
    }

    return response.json() as Promise<T>;
  } catch (error) {
    console.error(`API request failed for ${url}:`, error);
    
    // Re-throw with more context if it's not already an Error object
    if (error instanceof Error) {
      throw error;
    } else {
      throw new Error(`Network error: ${error}`);
    }
  }
}

export async function login(
  username: string,
  password: string
): Promise<{ access: string; refresh: string }> {
  // Use Django backend for login
  let baseURL = DJANGO_API_BASE_URL;
  const normalizedPath = '/auth/login/';
  const url = `${baseURL}${normalizedPath}`;
  
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ username, password }),
  });
  
  if (!response.ok) {
    let message = 'Login failed';
    try {
      const data = await response.json();
      message = data?.error || data?.detail || message;
    } catch {
      // ignore parse errors
    }
    throw new Error(message);
  }
  
  const result = await response.json();
  
  // Store tokens in localStorage for Django JWT authentication
  if (isBrowser) {
    localStorage.setItem('accessToken', result.access);
    localStorage.setItem('refreshToken', result.refresh);
  }
  
  // Return tokens in the expected format
  return {
    access: result.access,
    refresh: result.refresh
  };
}

export async function registerUser(
  name: string,
  email: string,
  password: string,
  phone: string
) {
  return apiRequest('/auth/register/', {
    method: 'POST',
    body: JSON.stringify({ name, email, password, phone }),
    skipAuth: true,
  });
}

export async function saveTokens(access: string, refresh?: string) {
  if (!isBrowser) return;
  localStorage.setItem('accessToken', access);
  if (refresh) {
    localStorage.setItem('refreshToken', refresh);
  }
}

export async function refreshAccessToken(): Promise<string | null> {
  if (!isBrowser) return null;
  
  const refreshToken = localStorage.getItem('refreshToken');
  if (!refreshToken) return null;
  
  try {
    // Use Django backend for token refresh
    const baseURL = DJANGO_API_BASE_URL;
    const url = `${baseURL}/auth/token/refresh/`;
    
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ refresh: refreshToken }),
    });
    
    if (!response.ok) {
      // If refresh fails, clear all tokens
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      return null;
    }
    
    const result = await response.json();
    
    // Save the new access token
    if (result.access) {
      localStorage.setItem('accessToken', result.access);
      return result.access;
    }
    
    return null;
  } catch (error) {
    console.error('Token refresh failed:', error);
    // Clear tokens on error
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    return null;
  }
}

export async function getProfile() {
  // Use Django backend for profile data
  let baseURL = DJANGO_API_BASE_URL;
  const normalizedPath = '/api/profile/';
  const url = `${baseURL}${normalizedPath}`;
  
  // Get auth token
  const token = getAuthToken();
  
  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` })
    },
  });
  
  if (!response.ok) {
    let message = 'Failed to load profile data';
    try {
      const data = await response.json();
      message = data?.error || data?.detail || message;
    } catch {
      // ignore parse errors
    }
    throw new Error(message);
  }
  
  return response.json();
}

export async function updateProfile(preferences: any) {
  // Use Django backend for updating profile
  let baseURL = DJANGO_API_BASE_URL;
  const normalizedPath = '/api/profile/';
  const url = `${baseURL}${normalizedPath}`;
  
  // Get auth token
  const token = getAuthToken();
  
  const response = await fetch(url, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` })
    },
    body: JSON.stringify({ preferences }),
  });
  
  if (!response.ok) {
    let message = 'Failed to update profile data';
    try {
      const data = await response.json();
      message = data?.error || data?.detail || message;
    } catch {
      // ignore parse errors
    }
    throw new Error(message);
  }
  
  return response.json();
}

export async function getAssessmentQuestions() {
  // Use Django backend for assessment questions
  let baseURL = DJANGO_API_BASE_URL;
  const normalizedPath = '/api/assessment/questions/';
  const url = `${baseURL}${normalizedPath}`;
  
  // Get auth token
  const token = getAuthToken();
  
  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` })
    },
  });
  
  if (!response.ok) {
    let message = 'Failed to load assessment questions';
    try {
      const data = await response.json();
      message = data?.error || data?.detail || message;
    } catch {
      // ignore parse errors
    }
    throw new Error(message);
  }
  
  return response.json();
}

export async function submitCombinedAssessment(responses: any) {
  // Use Django backend for submitting assessment
  let baseURL = DJANGO_API_BASE_URL;
  const normalizedPath = '/api/assessment/combined/';
  const url = `${baseURL}${normalizedPath}`;
  
  // Get auth token
  const token = getAuthToken();
  
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` })
    },
    body: JSON.stringify({ responses }),
  });
  
  if (!response.ok) {
    let message = 'Failed to submit assessment';
    try {
      const data = await response.json();
      message = data?.error || data?.detail || message;
    } catch {
      // ignore parse errors
    }
    throw new Error(message);
  }
  
  return response.json();
}

export async function getDoshaAnalysis(responses: any) {
  // Use Django backend for dosha analysis
  let baseURL = DJANGO_API_BASE_URL;
  const normalizedPath = '/api/analyze_dosha/';
  const url = `${baseURL}${normalizedPath}`;
  
  // Get auth token
  const token = getAuthToken();
  
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` })
    },
    body: JSON.stringify({ responses }),
  });
  
  if (!response.ok) {
    let message = 'Failed to analyze dosha';
    try {
      const data = await response.json();
      message = data?.error || data?.detail || message;
    } catch {
      // ignore parse errors
    }
    throw new Error(message);
  }
  
  return response.json();
}

export async function getCancerRisk(responses: any) {
  // Use Django backend for cancer risk analysis
  let baseURL = DJANGO_API_BASE_URL;
  const normalizedPath = '/api/predict_cancer/';
  const url = `${baseURL}${normalizedPath}`;
  
  // Get auth token
  const token = getAuthToken();
  
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` })
    },
    body: JSON.stringify({ responses }),
  });
  
  if (!response.ok) {
    let message = 'Failed to analyze cancer risk';
    try {
      const data = await response.json();
      message = data?.error || data?.detail || message;
    } catch {
      // ignore parse errors
    }
    throw new Error(message);
  }
  
  return response.json();
}

// Yoga & Wellness APIs
export async function getYogaPractices(doshaType: string) {
  return apiRequest(`/api/yoga/practices/?dosha=${doshaType}`);
}

export async function startYogaPractice(practiceId: string) {
  return apiRequest(`/api/yoga/practices/${practiceId}/start/`, {
    method: 'POST',
  });
}

export async function completeYogaPractice(practiceId: string) {
  return apiRequest(`/api/yoga/practices/${practiceId}/complete/`, {
    method: 'POST',
  });
}

export async function getYogaProgress() {
  return apiRequest('/api/yoga/progress/');
}

// Settings APIs
export async function getUserSettings() {
  return apiRequest('/api/settings/');
}

export async function updateUserSettings(settings: any) {
  return apiRequest('/api/settings/', {
    method: 'PUT',
    body: JSON.stringify(settings),
  });
}

// Health Reports APIs
export async function getHealthReports() {
  return apiRequest('/api/health/reports/');
}

// Reviews APIs
export async function getReviews() {
  try {
    return await apiRequest('/api/reviews/');
  } catch (error) {
    console.error('Failed to fetch reviews:', error);
    throw error;
  }
}

export async function submitReview(rating: number, comment: string) {
  // Validate rating is between 1 and 5
  if (rating < 1 || rating > 5) {
    throw new Error('Rating must be between 1 and 5 stars');
  }
  
  try {
    return await apiRequest('/api/reviews/', {
      method: 'POST',
      body: JSON.stringify({ rating, comment }),
    });
  } catch (error) {
    console.error('Failed to submit review:', error);
    throw error;
  }
}

export async function getHealthReport(reportId: string) {
  return apiRequest(`/api/health/reports/${reportId}/`);
}

// Diet Plan APIs
export async function getDietPlan(doshaType: string) {
  const response: any = await apiRequest(`/api/diet/plan/?dosha=${doshaType}`);
  // Ensure the response has the expected structure
  return {
    breakfast: Array.isArray(response.breakfast) ? response.breakfast : [],
    lunch: Array.isArray(response.lunch) ? response.lunch : [],
    dinner: Array.isArray(response.dinner) ? response.dinner : [],
    snacks: Array.isArray(response.snacks) ? response.snacks : []
  };
}

export async function markMealCompleted(mealId: string) {
  return apiRequest(`/api/diet/meals/${mealId}/complete/`, {
    method: 'POST',
  });
}

export async function getHydrationData() {
  return apiRequest('/api/diet/hydration/');
}

export async function addWaterIntake(amount: number) {
  return apiRequest('/api/diet/hydration/add/', {
    method: 'POST',
    body: JSON.stringify({ amount }),
  });
}

export function clearSession() {
  if (!isBrowser) return;
  localStorage.removeItem('accessToken');
  localStorage.removeItem('refreshToken');
  localStorage.removeItem('userSession');
  localStorage.removeItem('userProfile');
  localStorage.removeItem('assessmentResults');
  localStorage.removeItem('language');
}