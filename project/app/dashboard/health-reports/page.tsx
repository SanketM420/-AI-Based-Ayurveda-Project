"use client";

import { useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Download, Share2, Eye, Calendar, TrendingUp, AlertTriangle } from 'lucide-react';
import HealthReportDetails from '../../components/HealthReportDetails';

interface AssessmentResults {
  percentages: {
    vata: number;
    pitta: number;
    kapha: number;
  };
  primaryDosha: string;
  completedAt: string;
  cancerStatusComment?: string;
}

interface Report {
  id: string;
  title: string;
  date: string;
  type: string;
  status: string;
  riskLevel: string;
  wellnessScore: number;
  primaryDosha: string;
}

export default function HealthReports() {
  const [selectedReport, setSelectedReport] = useState('latest');
  const [showDetailedReport, setShowDetailedReport] = useState(false);
  const [assessmentResults, setAssessmentResults] = useState<AssessmentResults | null>(null);
  const [reports, setReports] = useState<Report[]>([]);
  const [healthMetrics, setHealthMetrics] = useState({
    digestiveHealth: 85,
    sleepQuality: 78,
    stressLevel: 'Moderate',
    energyLevel: 'Good',
    immunityScore: 82
  });

  useEffect(() => {
    loadAssessmentData();
    loadHealthMetrics();
  }, []);

  const loadAssessmentData = () => {
    const savedResults = localStorage.getItem('assessmentResults');
    if (savedResults) {
      const results: AssessmentResults = JSON.parse(savedResults);
      setAssessmentResults(results);
      
      // Generate reports based on assessment data
      const generatedReports: Report[] = [
        {
          id: 'latest',
          title: 'Latest Health Assessment',
          date: results.completedAt,
          type: 'Comprehensive Analysis',
          status: 'Complete',
          riskLevel: 'Low',
          wellnessScore: 78,
          primaryDosha: results.primaryDosha.charAt(0).toUpperCase() + results.primaryDosha.slice(1)
        },
        {
          id: 'previous',
          title: 'Previous Assessment',
          date: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(), // 30 days ago
          type: 'Follow-up Analysis',
          status: 'Complete',
          riskLevel: 'Medium',
          wellnessScore: 72,
          primaryDosha: 'Pitta'
        }
      ];
      
      setReports(generatedReports);
    }
  };

  const loadHealthMetrics = () => {
    const savedHealthData = localStorage.getItem('healthData');
    if (savedHealthData) {
      const healthData = JSON.parse(savedHealthData);
      // Calculate health metrics based on user's health data
      setHealthMetrics({
        digestiveHealth: Math.min(100, Math.max(0, 100 - Math.abs(healthData.heartRate - 72) * 2)),
        sleepQuality: Math.min(100, Math.max(0, healthData.sleepHours * 10)), // Assuming 10 hours is perfect
        stressLevel: healthData.heartRate > 80 ? 'High' : healthData.heartRate > 70 ? 'Moderate' : 'Low',
        energyLevel: healthData.steps > 10000 ? 'Excellent' : healthData.steps > 5000 ? 'Good' : 'Fair',
        immunityScore: Math.min(100, Math.max(0, 70 + healthData.waterIntake * 5)) // Base score + water intake bonus
      });
    }
  };

  const downloadReport = (reportId: string) => {
    alert(`Downloading report: ${reportId}`);
    // Implement actual download logic
  };

  const shareReport = (reportId: string) => {
    alert(`Sharing report: ${reportId}`);
    // Implement sharing logic
  };

  // Function to view detailed report for a specific report
  const viewDetailedReport = (reportId: string) => {
    const report = reports.find(r => r.id === reportId);
    if (report) {
      // Instead of just showing an alert, we'll show the detailed report by setting showDetailedReport to true
      setSelectedReport(reportId);
      setShowDetailedReport(true);
      // In a real app, this would fetch more detailed data for the specific report
    }
  };

  // Function to close detailed report
  const closeDetailedReport = () => {
    setShowDetailedReport(false);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Health Reports</h2>
            <p className="text-gray-600">Comprehensive analysis of your wellness journey</p>
          </div>
          <button 
            onClick={() => setShowDetailedReport(!showDetailedReport)}
            className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 transition-colors flex items-center space-x-2"
          >
            <Eye size={16} />
            <span>{showDetailedReport ? 'Hide Details' : 'View Details'}</span>
          </button>
        </div>

        {/* Reports Overview */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-800">Latest Report</h3>
              <Calendar className="w-5 h-5 text-gray-500" />
            </div>
            <div className="space-y-2">
              <p className="text-2xl font-bold text-green-600">
                {assessmentResults ? Math.round((assessmentResults.percentages.vata + assessmentResults.percentages.pitta + assessmentResults.percentages.kapha) / 3) : 78}
              </p>
              <p className="text-sm text-gray-600">Wellness Score</p>
              <p className="text-xs text-gray-500">
                Generated on {assessmentResults ? new Date(assessmentResults.completedAt).toLocaleDateString() : 'Jan 15, 2025'}
              </p>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-800">Health Trends</h3>
              <TrendingUp className="w-5 h-5 text-green-500" />
            </div>
            <div className="space-y-2">
              <p className="text-2xl font-bold text-green-600">+6</p>
              <p className="text-sm text-gray-600">Improvement</p>
              <p className="text-xs text-gray-500">Since last assessment</p>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-800">Risk Assessment</h3>
              <AlertTriangle className="w-5 h-5 text-yellow-500" />
            </div>
            <div className="space-y-2">
              <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">Low Risk</span>
              <p className="text-sm text-gray-600">Overall Health</p>
              <p className="text-xs text-gray-500">Based on current analysis</p>
            </div>
          </div>
        </div>

        {/* Detailed Reports */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-6">Detailed Health Reports</h3>
          
          <div className="space-y-4">
            {reports.map((report) => (
              <div key={report.id} className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="text-lg font-semibold text-gray-800">{report.title}</h4>
                    <div className="flex items-center space-x-4 mt-2">
                      <span className="text-sm text-gray-600">{new Date(report.date).toLocaleDateString()}</span>
                      <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">{report.type}</span>
                      <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">{report.status}</span>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button 
                      onClick={() => downloadReport(report.id)}
                      className="bg-gray-100 text-gray-700 p-2 rounded-md hover:bg-gray-200 transition-colors"
                      title="Download Report"
                    >
                      <Download size={16} />
                    </button>
                    <button 
                      onClick={() => shareReport(report.id)}
                      className="bg-gray-100 text-gray-700 p-2 rounded-md hover:bg-gray-200 transition-colors"
                      title="Share Report"
                    >
                      <Share2 size={16} />
                    </button>
                    <button 
                      onClick={() => viewDetailedReport(report.id)}
                      className="bg-green-100 text-green-700 p-2 rounded-md hover:bg-green-200 transition-colors"
                      title="View Detailed Report"
                    >
                      <Eye size={16} />
                    </button>
                  </div>
                </div>

                {showDetailedReport && selectedReport === report.id && assessmentResults && (
                  <HealthReportDetails 
                    report={{
                      ...assessmentResults,
                      wellnessScore: report.wellnessScore,
                      riskLevel: report.riskLevel,
                      cancerStatusComment: assessmentResults.cancerStatusComment
                    }} 
                    onClose={closeDetailedReport} 
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Health Metrics */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-6">Current Health Metrics</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-4 bg-green-100 rounded-full flex items-center justify-center">
                <span className="text-2xl">🔥</span>
              </div>
              <h4 className="font-semibold text-gray-800">Digestive Health</h4>
              <p className="text-2xl font-bold text-green-600">{healthMetrics.digestiveHealth}</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-2xl">😴</span>
              </div>
              <h4 className="font-semibold text-gray-800">Sleep Quality</h4>
              <p className="text-2xl font-bold text-blue-600">{healthMetrics.sleepQuality}</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-4 bg-purple-100 rounded-full flex items-center justify-center">
                <span className="text-2xl">🧘</span>
              </div>
              <h4 className="font-semibold text-gray-800">Stress Level</h4>
              <p className="text-lg font-bold text-purple-600">{healthMetrics.stressLevel}</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-4 bg-yellow-100 rounded-full flex items-center justify-center">
                <span className="text-2xl">⚡</span>
              </div>
              <h4 className="font-semibold text-gray-800">Energy Level</h4>
              <p className="text-lg font-bold text-yellow-600">{healthMetrics.energyLevel}</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-4 bg-red-100 rounded-full flex items-center justify-center">
                <span className="text-2xl">🛡️</span>
              </div>
              <h4 className="font-semibold text-gray-800">Immunity Score</h4>
              <p className="text-2xl font-bold text-red-600">{healthMetrics.immunityScore}</p>
            </div>
          </div>
        </div>

        {/* AI Insights */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-6">AI Health Insights</h3>
          <div className="space-y-4">
            <div className="border-l-4 border-green-400 bg-green-50 p-4 rounded-r-lg">
              <h4 className="font-semibold text-gray-800 mb-2">Positive Trends</h4>
              <p className="text-gray-700 text-sm">
                Your digestive health has improved by 15% since last assessment. Continue with current dietary practices.
              </p>
            </div>
            <div className="border-l-4 border-yellow-400 bg-yellow-50 p-4 rounded-r-lg">
              <h4 className="font-semibold text-gray-800 mb-2">Areas for Improvement</h4>
              <p className="text-gray-700 text-sm">
                Consider incorporating more grounding practices to balance your {assessmentResults?.primaryDosha || 'constitution'}, especially during seasonal transitions.
              </p>
            </div>
            <div className="border-l-4 border-blue-400 bg-blue-50 p-4 rounded-r-lg">
              <h4 className="font-semibold text-gray-800 mb-2">Recommendations</h4>
              <p className="text-gray-700 text-sm">
                Based on your {assessmentResults?.primaryDosha ? assessmentResults.primaryDosha.charAt(0).toUpperCase() + assessmentResults.primaryDosha.slice(1) : 'constitution'} 
                constitution, focus on warm, cooked foods and establish regular meal times for optimal health.
              </p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}