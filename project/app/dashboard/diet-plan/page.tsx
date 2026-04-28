"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import DashboardLayout from '@/components/DashboardLayout';
import { getDietPlan } from '@/lib/api';
import DailyDietPlan from '@/components/DailyDietPlan';

interface DietPlanData {
  doshaType: string;
  recommendations: any[];
}

export default function DietPlanPage() {
  const [dietPlan, setDietPlan] = useState<DietPlanData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const fetchDietPlan = async () => {
      try {
        // Check authentication
        const userSession = localStorage.getItem('userSession');
        if (!userSession) {
          router.push('/auth/signin');
          return;
        }

        // Get dosha type from assessment results
        const assessmentResults = localStorage.getItem('assessmentResults');
        let doshaType = 'balanced';
        
        if (assessmentResults) {
          const results = JSON.parse(assessmentResults);
          doshaType = results.primaryDosha || 'balanced';
        }

        // In a real app, you would fetch from the API
        // const data = await getDietPlan(doshaType);
        
        // For now, we'll just set the dosha type
        setDietPlan({
          doshaType,
          recommendations: []
        });
      } catch (err) {
        console.error('Error fetching diet plan:', err);
        setError('Failed to load diet plan. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchDietPlan();
  }, [router]);

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
        </div>
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout>
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative">
          <strong className="font-bold">Error: </strong>
          <span className="block sm:inline">{error}</span>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Daily Diet Plan</h1>
          <p className="text-gray-600 mb-6">
            Personalized nutrition recommendations based on your dosha constitution
          </p>
          
          {dietPlan && (
            <DailyDietPlan doshaType={dietPlan.doshaType} />
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}