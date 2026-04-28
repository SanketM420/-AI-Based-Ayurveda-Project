"use client";

import React from 'react';
import DietRecommendations from '../../components/DietRecommendations';
import DashboardLayout from '../../components/DashboardLayout';

const DietRecommendationsPage = () => {
  return (
    <DashboardLayout>
      <div className="min-h-screen bg-gray-50">
        <DietRecommendations />
      </div>
    </DashboardLayout>
  );
};

export default DietRecommendationsPage;