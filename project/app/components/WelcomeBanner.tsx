"use client";

interface WelcomeBannerProps {
  userName: string;
  primaryDosha: string;
  results: {
    percentages: {
      vata: number;
      pitta: number;
      kapha: number;
    };
    completedAt: string;
  };
}

export default function WelcomeBanner({ userName, primaryDosha, results }: WelcomeBannerProps) {
  const wellnessScore = Math.round((results.percentages.vata + results.percentages.pitta + results.percentages.kapha) / 3);
  const lastUpdated = new Date(results.completedAt).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
  
  return (
    <div className="bg-gradient-to-r from-teal-500 to-green-500 text-white rounded-xl p-3 sm:p-4 md:p-6 shadow-lg">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
        <div className="min-w-0">
          <h2 className="text-lg sm:text-xl md:text-2xl font-bold mb-1">Welcome back, {userName}!</h2>
          <p className="text-teal-100 text-xs sm:text-sm md:text-base">Your {primaryDosha} constitution is looking balanced today</p>
        </div>
        <div className="text-right">
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-2 sm:p-3 md:p-4">
            <p className="text-[0.6rem] xs:text-xs sm:text-sm text-teal-100 mb-0.5">Wellness Score</p>
            <p className="text-xl sm:text-2xl md:text-3xl font-bold">{wellnessScore}%</p>
            <p className="text-[0.6rem] xs:text-xs text-teal-100">Last updated: {lastUpdated}</p>
          </div>
        </div>
      </div>
    </div>
  );
}