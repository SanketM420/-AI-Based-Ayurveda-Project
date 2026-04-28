'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
import { getReviews, submitReview } from '@/lib/api';

interface Review {
  id: number;
  username: string;
  rating: number;
  comment: string;
  created_at: string;
  created_at_formatted: string;
}

export default function ReviewsSection() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [averageRating, setAverageRating] = useState<number>(0);
  const [totalReviews, setTotalReviews] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [userRating, setUserRating] = useState<number>(0);
  const [userComment, setUserComment] = useState<string>('');
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);

  useEffect(() => {
    // Check if user is logged in
    const checkAuth = () => {
      if (typeof window !== 'undefined') {
        const accessToken = localStorage.getItem('accessToken');
        const refreshToken = localStorage.getItem('refreshToken');
        setIsLoggedIn(!!(accessToken || refreshToken));
      }
    };
    
    checkAuth();
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      setLoading(true);
      setError(null);
      // Add timeout to prevent hanging
      const timeout = new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Request timeout')), 15000)
      );
      const data: any = await Promise.race([getReviews(), timeout]);
      
      // Validate the response data
      if (!data || typeof data !== 'object') {
        throw new Error('Invalid response format');
      }
      
      setReviews(Array.isArray(data.reviews) ? data.reviews : []);
      setAverageRating(typeof data.average_rating === 'number' ? data.average_rating : 0);
      setTotalReviews(typeof data.total_reviews === 'number' ? data.total_reviews : 0);
    } catch (err: any) {
      let errorMessage = err.message === 'Request timeout' 
        ? 'Request timed out. Please try again.' 
        : err.message || 'Failed to load reviews. Please try again later.';
      
      // Handle authentication errors specifically
      if (errorMessage.includes('401') || errorMessage.includes('Authentication required')) {
        errorMessage = 'Please log in to view reviews.';
      }
      
      setError(errorMessage);
      console.error('Failed to fetch reviews:', err);
      
      // Set default values on error to prevent UI issues
      setReviews([]);
      setAverageRating(0);
      setTotalReviews(0);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (userRating === 0) {
      setError('Please select a rating');
      return;
    }
    
    // Validate rating is between 1 and 5
    if (userRating < 1 || userRating > 5) {
      setError('Rating must be between 1 and 5 stars');
      return;
    }

    try {
      setSubmitting(true);
      setError(null);
      await submitReview(userRating, userComment);
      setSuccessMessage('Thank you for your review!');
      setUserRating(0);
      setUserComment('');
      // Refresh reviews after a short delay to ensure server processing
      setTimeout(() => fetchReviews(), 1500);
    } catch (err: any) {
      let errorMessage = err.message || 'Failed to submit review. Please try again.';
      
      // Handle specific error cases
      if (errorMessage.includes('401') || errorMessage.includes('403')) {
        errorMessage = 'Authentication required. Please log in to submit a review.';
        // Update authentication status
        setIsLoggedIn(false);
      } else if (errorMessage.includes('400')) {
        errorMessage = 'Invalid review data. Please check your input and try again.';
      } else if (errorMessage.includes('500')) {
        errorMessage = 'Server error. Please try again later.';
      }
      
      setError(errorMessage);
      console.error('Review submission error:', err);
    } finally {
      setSubmitting(false);
      // Clear success message after 3 seconds
      setTimeout(() => setSuccessMessage(null), 3000);
    }
  };

  // Memoized star rendering function for better performance and responsiveness
  const renderStars = useCallback((rating: number, interactive: boolean = false, selectedRating: number | null = null, size: 'small' | 'medium' | 'large' = 'medium') => {
    const sizeClasses = {
      small: 'w-4 h-4',
      medium: 'w-5 h-5',
      large: 'w-6 h-6'
    };
    
    return (
      <div className="flex items-center">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type={interactive ? "button" : undefined}
            onClick={interactive ? () => setUserRating(star) : undefined}
            className={`${interactive ? 'cursor-pointer' : 'cursor-default'} focus:outline-none`}
            aria-label={interactive ? `Rate ${star} stars` : undefined}
            aria-checked={interactive && selectedRating === star ? true : undefined}
            role={interactive ? "radio" : undefined}
          >
            <svg
              className={`${sizeClasses[size]} ${star <= rating ? 'text-yellow-400' : 'text-gray-300'} ${interactive && selectedRating === star ? 'scale-110' : ''} transition-transform`}
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          </button>
        ))}
      </div>
    );
  }, []);

  // Limit the number of reviews displayed for better performance
  const displayedReviews = useMemo(() => {
    return reviews.slice(0, 10); // Show only the 10 most recent reviews
  }, [reviews]);
  
  // Update authentication status when reviews are fetched
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const accessToken = localStorage.getItem('accessToken');
      const refreshToken = localStorage.getItem('refreshToken');
      setIsLoggedIn(!!(accessToken || refreshToken));
    }
  }, [reviews]);

  if (loading) {
    return (
      <div className="card-flexible">
        <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800 mb-3 sm:mb-4 md:mb-6">User Reviews</h3>
        <div className="flex justify-center items-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="card-flexible">
      <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800 mb-3 sm:mb-4 md:mb-6">User Reviews</h3>
      
      {/* Average Rating */}
      <div className="flex flex-col sm:flex-row items-center mb-3 sm:mb-4 md:mb-6 p-2 sm:p-3 md:p-4 bg-gray-50 rounded-lg">
        <div className="mr-0 sm:mr-3 md:mr-4 mb-2 text-center sm:text-left">
          <div className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800">{averageRating.toFixed(1)}</div>
          <div className="text-[0.6rem] xs:text-xs sm:text-sm text-gray-600">out of 5</div>
        </div>
        <div className="mr-0 sm:mr-3 md:mr-4 mb-2">
          {renderStars(Math.round(averageRating), false, null, 'large')}
          <div className="text-[0.6rem] xs:text-xs sm:text-sm text-gray-600 mt-1 text-center sm:text-left">{totalReviews} reviews</div>
        </div>
      </div>
      
      {/* Review Form - Only show if user is authenticated */}
      {isLoggedIn && !error?.includes('log in') && (
        <div className="mb-4 sm:mb-6 md:mb-8">
          <h4 className="text-base sm:text-lg md:text-xl font-semibold text-gray-800 mb-2 sm:mb-3 md:mb-4">Leave a Review</h4>
          {successMessage && (
            <div className="mb-3 sm:mb-4 p-2 sm:p-3 bg-green-100 text-green-700 rounded-md text-[0.6rem] xs:text-xs sm:text-sm">
              {successMessage}
            </div>
          )}
          {error && !successMessage && (
            <div className="mb-3 sm:mb-4 p-2 sm:p-3 bg-red-100 text-red-700 rounded-md text-[0.6rem] xs:text-xs sm:text-sm">
              {error}
            </div>
          )}
          <form onSubmit={handleSubmitReview}>
            <div className="mb-2 sm:mb-3 md:mb-4">
              <label className="block text-[0.6rem] xs:text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">Your Rating</label>
              <div className="flex space-x-1 justify-center sm:justify-start" role="radiogroup" aria-label="Rating selection">
                {renderStars(userRating, true, userRating, 'large')}
              </div>
              <div className="mt-1 text-[0.6rem] xs:text-xs text-gray-500 text-center sm:text-left">
                {userRating > 0 ? `${userRating} star${userRating !== 1 ? 's' : ''}` : 'Select rating'}
              </div>
            </div>
            
            <div className="mb-2 sm:mb-3 md:mb-4">
              <label htmlFor="comment" className="block text-[0.6rem] xs:text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">Your Review</label>
              <textarea
                id="comment"
                rows={2}
                value={userComment}
                onChange={(e) => setUserComment(e.target.value)}
                className="w-full px-2 py-1.5 sm:px-3 sm:py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent text-[0.6rem] xs:text-xs sm:text-sm"
                placeholder="Share your experience with AyurInsights..."
              ></textarea>
            </div>
            
            <button
              type="submit"
              disabled={submitting}
              className="w-full sm:w-auto bg-green-600 text-white px-3 py-1.5 sm:px-4 sm:py-2 rounded-md hover:bg-green-700 transition-colors disabled:opacity-60 text-[0.6rem] xs:text-xs sm:text-sm"
            >
              {submitting ? 'Submitting...' : 'Submit Review'}
            </button>
          </form>
        </div>
      )}
      
      {/* Authentication prompt for reviews */}
      {!isLoggedIn && (
        <div className="mb-4 sm:mb-6 md:mb-8 p-3 sm:p-4 bg-yellow-50 border border-yellow-200 rounded-md">
          <p className="text-yellow-800 text-[0.6rem] xs:text-xs sm:text-sm">
            Please <a href="/auth/signin" className="text-green-600 hover:underline font-medium">sign in</a> to submit a review.
          </p>
        </div>
      )}
      
      {/* Reviews List */}
      <div>
        <h4 className="text-base sm:text-lg md:text-xl font-semibold text-gray-800 mb-2 sm:mb-3 md:mb-4">Recent Reviews</h4>
        {reviews.length === 0 ? (
          <p className="text-gray-600 text-[0.6rem] xs:text-xs sm:text-sm">No reviews yet. Be the first to share your experience!</p>
        ) : (
          <div className="space-y-3 sm:space-y-4 md:space-y-6">
            {displayedReviews.map((review) => (
              <div key={review.id} className="border-b border-gray-200 pb-3 sm:pb-4 md:pb-6 last:border-0 last:pb-0">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2">
                  <div className="mb-1.5 sm:mb-0">
                    <h5 className="font-medium text-gray-800 text-[0.6rem] xs:text-xs sm:text-sm">{review.username}</h5>
                    <p className="text-[0.6rem] xs:text-xs text-gray-600">{review.created_at_formatted}</p>
                  </div>
                  <div className="sm:ml-3 md:ml-4">
                    {renderStars(review.rating, false, null, 'small')}
                  </div>
                </div>
                {review.comment && (
                  <p className="text-gray-700 text-[0.6rem] xs:text-xs sm:text-sm">{review.comment}</p>
                )}
              </div>
            ))}
            {reviews.length > 10 && (
              <p className="text-gray-600 text-[0.6rem] xs:text-xs sm:text-sm text-center pt-2">
                Showing 10 of {reviews.length} reviews
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}