"use client";

import { useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { getProfile, updateProfile } from '@/lib/api';

interface ProfileData {
  fullName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: string;
  height: string;
  weight: string;
  bloodGroup: string;
  address: string;
  emergencyContact: string;
  occupation: string;
  medicalHistory: string;
  allergies: string;
  currentMedications: string;
}

interface BackendProfile {
  user_id: number;
  preferences: Record<string, any>;
  history: any;
}

export default function Profile() {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState<ProfileData>({
    fullName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    gender: '',
    height: '',
    weight: '',
    bloodGroup: '',
    address: '',
    emergencyContact: '',
    occupation: '',
    medicalHistory: '',
    allergies: '',
    currentMedications: ''
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchProfileData();
  }, []);

  const fetchProfileData = async () => {
    try {
      setLoading(true);
      
      // Fetch from backend for the most up-to-date data
      const backendProfile: BackendProfile = await getProfile() as BackendProfile;
      
      // Get user data from localStorage
      const userData = localStorage.getItem('userProfile');
      let localStorageData: Record<string, any> = {};
      if (userData) {
        localStorageData = JSON.parse(userData);
      }
      
      // Merge data: prioritize localStorage email (from login) and use backend preferences for everything else
      // For new users, use signup data as initial values
      const mergedData = {
        fullName: localStorageData.fullName || backendProfile.preferences.fullName || '',
        email: localStorageData.email || backendProfile.preferences.email || '',
        phone: localStorageData.phone || backendProfile.preferences.phone || '',
        dateOfBirth: backendProfile.preferences.dateOfBirth || '',
        gender: backendProfile.preferences.gender || '',
        height: backendProfile.preferences.height || '',
        weight: backendProfile.preferences.weight || '',
        bloodGroup: backendProfile.preferences.bloodGroup || '',
        address: backendProfile.preferences.address || '',
        emergencyContact: backendProfile.preferences.emergencyContact || '',
        occupation: backendProfile.preferences.occupation || '',
        medicalHistory: backendProfile.preferences.medicalHistory || '',
        allergies: backendProfile.preferences.allergies || '',
        currentMedications: backendProfile.preferences.currentMedications || ''
      };
      
      setProfileData(mergedData);
    } catch (err) {
      setError('Failed to load profile data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      setIsEditing(false);
      // Save to backend
      await updateProfile(profileData);
      // Save to localStorage
      const userData = localStorage.getItem('userProfile');
      if (userData) {
        const user = JSON.parse(userData);
        // Update all profile fields in localStorage, preserving email from login
        const updatedUser = {
          ...user,
          fullName: profileData.fullName,
          phone: profileData.phone,
          email: user.email // Preserve email from login
        };
        localStorage.setItem('userProfile', JSON.stringify(updatedUser));
      }
    } catch (err) {
      setError('Failed to save profile data');
      console.error(err);
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Profile</h2>
            <p className="text-gray-600">Manage your personal information and health details</p>
          </div>
          <button
            onClick={() => isEditing ? handleSave() : setIsEditing(true)}
            className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 transition-colors"
          >
            {isEditing ? 'Save Changes' : 'Edit Profile'}
          </button>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
            {error}
          </div>
        )}

        <div className="grid md:grid-cols-3 gap-6">
          {/* Profile Picture & Basic Info */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="text-center mb-6">
              <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-green-600">
                  {profileData.fullName ? profileData.fullName.charAt(0).toUpperCase() : 'U'}
                </span>
              </div>
              <h3 className="text-xl font-bold text-gray-800">{profileData.fullName}</h3>
              <p className="text-gray-600">{profileData.occupation}</p>
              <div className="mt-4 space-y-2">
                <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                  Vata-Pitta Constitution
                </div>
                <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                  Wellness Score: 78
                </div>
              </div>
            </div>
            
            {isEditing && (
              <button className="w-full bg-gray-100 text-gray-700 py-2 rounded-md hover:bg-gray-200 transition-colors">
                Change Profile Picture
              </button>
            )}
          </div>

          {/* Personal Information */}
          <div className="md:col-span-2 space-y-6">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Personal Information</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={profileData.fullName}
                      onChange={(e) => setProfileData({...profileData, fullName: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500"
                    />
                  ) : (
                    <p className="text-gray-800">{profileData.fullName}</p>
                  )}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <p className="text-gray-800">{profileData.email}</p>
                  <input
                    type="hidden"
                    value={profileData.email}
                    readOnly
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                  {isEditing ? (
                    <input
                      type="tel"
                      value={profileData.phone}
                      onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500"
                    />
                  ) : (
                    <p className="text-gray-800">{profileData.phone}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
                  {isEditing ? (
                    <input
                      type="date"
                      value={profileData.dateOfBirth}
                      onChange={(e) => setProfileData({...profileData, dateOfBirth: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500"
                    />
                  ) : (
                    <p className="text-gray-800">
                      {profileData.dateOfBirth ? new Date(profileData.dateOfBirth).toLocaleDateString() : 'Not set'}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                  {isEditing ? (
                    <select
                      value={profileData.gender}
                      onChange={(e) => setProfileData({...profileData, gender: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500"
                    >
                      <option value="">Select Gender</option>
                      <option value="Female">Female</option>
                      <option value="Male">Male</option>
                      <option value="Other">Other</option>
                    </select>
                  ) : (
                    <p className="text-gray-800">{profileData.gender || 'Not set'}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Blood Group</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={profileData.bloodGroup}
                      onChange={(e) => setProfileData({...profileData, bloodGroup: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500"
                    />
                  ) : (
                    <p className="text-gray-800">{profileData.bloodGroup || 'Not set'}</p>
                  )}
                </div>
              </div>

              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                {isEditing ? (
                  <textarea
                    value={profileData.address}
                    onChange={(e) => setProfileData({...profileData, address: e.target.value})}
                    rows={2}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500"
                  />
                ) : (
                  <p className="text-gray-800">{profileData.address || 'Not set'}</p>
                )}
              </div>
            </div>

            {/* Health Information */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Health Information</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Height (cm)</label>
                  {isEditing ? (
                    <input
                      type="number"
                      value={profileData.height}
                      onChange={(e) => setProfileData({...profileData, height: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500"
                    />
                  ) : (
                    <p className="text-gray-800">{profileData.height ? `${profileData.height} cm` : 'Not set'}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Weight (kg)</label>
                  {isEditing ? (
                    <input
                      type="number"
                      value={profileData.weight}
                      onChange={(e) => setProfileData({...profileData, weight: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500"
                    />
                  ) : (
                    <p className="text-gray-800">{profileData.weight ? `${profileData.weight} kg` : 'Not set'}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Emergency Contact</label>
                  {isEditing ? (
                    <input
                      type="tel"
                      value={profileData.emergencyContact}
                      onChange={(e) => setProfileData({...profileData, emergencyContact: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500"
                    />
                  ) : (
                    <p className="text-gray-800">{profileData.emergencyContact || 'Not set'}</p>
                  )}
                </div>
              </div>

              <div className="mt-4 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Medical History</label>
                  {isEditing ? (
                    <textarea
                      value={profileData.medicalHistory}
                      onChange={(e) => setProfileData({...profileData, medicalHistory: e.target.value})}
                      rows={2}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500"
                    />
                  ) : (
                    <p className="text-gray-800">{profileData.medicalHistory || 'Not set'}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Allergies</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={profileData.allergies}
                      onChange={(e) => setProfileData({...profileData, allergies: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500"
                    />
                  ) : (
                    <p className="text-gray-800">{profileData.allergies || 'Not set'}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Current Medications</label>
                  {isEditing ? (
                    <textarea
                      value={profileData.currentMedications}
                      onChange={(e) => setProfileData({...profileData, currentMedications: e.target.value})}
                      rows={2}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500"
                    />
                  ) : (
                    <p className="text-gray-800">{profileData.currentMedications || 'Not set'}</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}