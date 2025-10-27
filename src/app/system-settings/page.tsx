'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Breadcrumb from '@/components/Breadcrumb';

export default function SystemSettingsPage() {
  const router = useRouter();
  
  const [generalSettings, setGeneralSettings] = useState({
    platformName: 'AMP CCHC Platform',
    tagline: 'Community Health and Wellness Asset Management',
    contactInfo: 'support@ampcchc.org',
    defaultLanguage: 'English',
    timezone: 'America/Toronto'
  });

  const [userSettings, setUserSettings] = useState({
    registrationRequirements: 'Email verification required',
    defaultUserRole: 'Guest',
    emailVerification: true,
    passwordRequirements: 'Strong (8+ chars, mixed case, numbers)',
    allowSelfRegistration: true
  });

  const [assetSettings, setAssetSettings] = useState({
    autoApprovalRules: 'Manual approval required',
    requiredFields: 'Name, Category, Description, Location, Contact',
    fileUploadLimit: '10MB',
    imageSizeRestriction: '5MB per image, max 3 images',
    allowedFileTypes: 'JPG, PNG, PDF, DOC, DOCX'
  });

  const [notificationSettings, setNotificationSettings] = useState({
    emailTemplates: 'Default templates enabled',
    notificationTriggers: 'New submissions, approvals, rejections',
    adminNotifications: 'Daily summary, urgent alerts',
    userNotifications: 'Status updates, system announcements'
  });

  const handleSaveAllSettings = () => {
    alert('All system settings saved successfully!');
  };

  const handleTestEmailSettings = () => {
    alert('Test email sent to admin@ampcchc.org');
  };

  const handleResetToDefaults = () => {
    if (confirm('Are you sure you want to reset all settings to defaults? This action cannot be undone.')) {
      alert('All settings have been reset to defaults!');
    }
  };

  const breadcrumbItems = [
    { label: 'Admin Dashboard', href: '/dashboard' },
    { label: 'Settings', href: '/settings' },
    { label: 'System Settings' }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header currentPage="system-settings" userName="Admin User" />
      
      <div className="py-8 px-6">
        <div className="max-w-7xl mx-auto">
          <Breadcrumb items={breadcrumbItems} />
          
          <h1 className="text-3xl font-bold text-black mb-8">System Settings</h1>

          {/* General Settings */}
          <div className="bg-white border border-gray-300 rounded-lg p-6 mb-8">
            <h2 className="text-xl font-semibold text-black mb-6">General Settings</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-2">Platform Name</label>
                <input
                  type="text"
                  value={generalSettings.platformName}
                  onChange={(e) => setGeneralSettings({ ...generalSettings, platformName: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-2">Tagline</label>
                <input
                  type="text"
                  value={generalSettings.tagline}
                  onChange={(e) => setGeneralSettings({ ...generalSettings, tagline: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-2">Contact Information</label>
                <input
                  type="email"
                  value={generalSettings.contactInfo}
                  onChange={(e) => setGeneralSettings({ ...generalSettings, contactInfo: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-2">Default Language</label>
                <select
                  value={generalSettings.defaultLanguage}
                  onChange={(e) => setGeneralSettings({ ...generalSettings, defaultLanguage: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                >
                  <option value="English">English</option>
                  <option value="French">French</option>
                  <option value="Spanish">Spanish</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-2">Timezone</label>
                <select
                  value={generalSettings.timezone}
                  onChange={(e) => setGeneralSettings({ ...generalSettings, timezone: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                >
                  <option value="America/Toronto">America/Toronto (EST)</option>
                  <option value="America/Vancouver">America/Vancouver (PST)</option>
                  <option value="America/Edmonton">America/Edmonton (MST)</option>
                  <option value="America/Halifax">America/Halifax (AST)</option>
                </select>
              </div>
            </div>
          </div>

          {/* User Settings */}
          <div className="bg-white border border-gray-300 rounded-lg p-6 mb-8">
            <h2 className="text-xl font-semibold text-black mb-6">User Settings</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-2">Registration Requirements</label>
                <select
                  value={userSettings.registrationRequirements}
                  onChange={(e) => setUserSettings({ ...userSettings, registrationRequirements: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                >
                  <option value="Email verification required">Email verification required</option>
                  <option value="Admin approval required">Admin approval required</option>
                  <option value="No verification required">No verification required</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-2">Default User Role</label>
                <select
                  value={userSettings.defaultUserRole}
                  onChange={(e) => setUserSettings({ ...userSettings, defaultUserRole: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                >
                  <option value="Guest">Guest</option>
                  <option value="Navigator">Navigator</option>
                  <option value="Admin">Admin</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-2">Password Requirements</label>
                <select
                  value={userSettings.passwordRequirements}
                  onChange={(e) => setUserSettings({ ...userSettings, passwordRequirements: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                >
                  <option value="Basic (6+ characters)">Basic (6+ characters)</option>
                  <option value="Strong (8+ chars, mixed case, numbers)">Strong (8+ chars, mixed case, numbers)</option>
                  <option value="Very Strong (12+ chars, special chars)">Very Strong (12+ chars, special chars)</option>
                </select>
              </div>
              
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="emailVerification"
                  checked={userSettings.emailVerification}
                  onChange={(e) => setUserSettings({ ...userSettings, emailVerification: e.target.checked })}
                  className="rounded border-gray-300"
                />
                <label htmlFor="emailVerification" className="ml-2 text-sm font-medium text-gray-600">
                  Require email verification
                </label>
              </div>
              
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="allowSelfRegistration"
                  checked={userSettings.allowSelfRegistration}
                  onChange={(e) => setUserSettings({ ...userSettings, allowSelfRegistration: e.target.checked })}
                  className="rounded border-gray-300"
                />
                <label htmlFor="allowSelfRegistration" className="ml-2 text-sm font-medium text-gray-600">
                  Allow self-registration
                </label>
              </div>
            </div>
          </div>

          {/* Asset Settings */}
          <div className="bg-white border border-gray-300 rounded-lg p-6 mb-8">
            <h2 className="text-xl font-semibold text-black mb-6">Asset Settings</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-2">Auto-approval Rules</label>
                <select
                  value={assetSettings.autoApprovalRules}
                  onChange={(e) => setAssetSettings({ ...assetSettings, autoApprovalRules: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                >
                  <option value="Manual approval required">Manual approval required</option>
                  <option value="Auto-approve verified users">Auto-approve verified users</option>
                  <option value="Auto-approve all submissions">Auto-approve all submissions</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-2">File Upload Limit</label>
                <select
                  value={assetSettings.fileUploadLimit}
                  onChange={(e) => setAssetSettings({ ...assetSettings, fileUploadLimit: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                >
                  <option value="5MB">5MB</option>
                  <option value="10MB">10MB</option>
                  <option value="25MB">25MB</option>
                  <option value="50MB">50MB</option>
                </select>
              </div>
              
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-600 mb-2">Required Fields</label>
                <input
                  type="text"
                  value={assetSettings.requiredFields}
                  onChange={(e) => setAssetSettings({ ...assetSettings, requiredFields: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-2">Image Size Restrictions</label>
                <input
                  type="text"
                  value={assetSettings.imageSizeRestriction}
                  onChange={(e) => setAssetSettings({ ...assetSettings, imageSizeRestriction: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-2">Allowed File Types</label>
                <input
                  type="text"
                  value={assetSettings.allowedFileTypes}
                  onChange={(e) => setAssetSettings({ ...assetSettings, allowedFileTypes: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                />
              </div>
            </div>
          </div>

          {/* Notification Settings */}
          <div className="bg-white border border-gray-300 rounded-lg p-6 mb-8">
            <h2 className="text-xl font-semibold text-black mb-6">Notification Settings</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-2">Email Templates</label>
                <select
                  value={notificationSettings.emailTemplates}
                  onChange={(e) => setNotificationSettings({ ...notificationSettings, emailTemplates: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                >
                  <option value="Default templates enabled">Default templates enabled</option>
                  <option value="Custom templates">Custom templates</option>
                  <option value="Templates disabled">Templates disabled</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-2">Notification Triggers</label>
                <input
                  type="text"
                  value={notificationSettings.notificationTriggers}
                  onChange={(e) => setNotificationSettings({ ...notificationSettings, notificationTriggers: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-2">Admin Notifications</label>
                <input
                  type="text"
                  value={notificationSettings.adminNotifications}
                  onChange={(e) => setNotificationSettings({ ...notificationSettings, adminNotifications: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-2">User Notifications</label>
                <input
                  type="text"
                  value={notificationSettings.userNotifications}
                  onChange={(e) => setNotificationSettings({ ...notificationSettings, userNotifications: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                />
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-between">
            <div className="flex gap-4">
              <button
                onClick={handleTestEmailSettings}
                className="bg-gray-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-gray-700"
              >
                Test Email Settings
              </button>
              <button
                onClick={handleResetToDefaults}
                className="bg-red-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-red-700"
              >
                Reset to Defaults
              </button>
            </div>
            
            <button
              onClick={handleSaveAllSettings}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700"
            >
              Save All Settings
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
