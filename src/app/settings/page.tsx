'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Breadcrumb from '@/components/Breadcrumb';

export default function BasicSettingsPage() {
  const router = useRouter();
  const [categories, setCategories] = useState([
    { id: '1', name: 'Healthcare', description: 'Medical and health services', assetCount: 25, status: 'Active' },
    { id: '2', name: 'Recreation', description: 'Sports and recreational activities', assetCount: 18, status: 'Active' },
    { id: '3', name: 'Social Services', description: 'Community support services', assetCount: 12, status: 'Active' },
    { id: '4', name: 'Education', description: 'Educational programs and services', assetCount: 8, status: 'Active' },
    { id: '5', name: 'Environment', description: 'Environmental and sustainability programs', assetCount: 5, status: 'Inactive' }
  ]);

  const [platformSettings, setPlatformSettings] = useState({
    siteName: 'AMP CCHC Platform',
    siteDescription: 'Community Health and Wellness Asset Management Platform',
    contactEmail: 'support@ampcchc.org',
    defaultRegion: 'Ontario',
    notifications: true
  });

  const [systemPreferences, setSystemPreferences] = useState({
    autoApproval: false,
    defaultUserRole: 'Guest',
    emailVerification: true,
    passwordRequirements: 'Strong'
  });

  const [newCategory, setNewCategory] = useState({ name: '', description: '' });

  const handleAddCategory = () => {
    if (newCategory.name.trim()) {
      const category = {
        id: Date.now().toString(),
        name: newCategory.name,
        description: newCategory.description,
        assetCount: 0,
        status: 'Active'
      };
      setCategories([...categories, category]);
      setNewCategory({ name: '', description: '' });
      alert('Category added successfully!');
    }
  };

  const handleToggleCategoryStatus = (categoryId: string) => {
    setCategories(categories.map(cat => 
      cat.id === categoryId 
        ? { ...cat, status: cat.status === 'Active' ? 'Inactive' : 'Active' }
        : cat
    ));
  };

  const handleDeleteCategory = (categoryId: string) => {
    const category = categories.find(cat => cat.id === categoryId);
    if (category && category.assetCount > 0) {
      alert('Cannot delete category with existing assets. Please move assets to another category first.');
      return;
    }
    if (confirm('Are you sure you want to delete this category?')) {
      setCategories(categories.filter(cat => cat.id !== categoryId));
      alert('Category deleted successfully!');
    }
  };

  const handleSavePlatformSettings = () => {
    alert('Platform settings saved successfully!');
  };

  const handleSaveSystemPreferences = () => {
    alert('System preferences saved successfully!');
  };

  const handleResetToDefaults = () => {
    if (confirm('Are you sure you want to reset all settings to defaults?')) {
      alert('Settings reset to defaults!');
    }
  };

  const handleManageCategories = () => {
    router.push('/categories');
  };

  const breadcrumbItems = [
    { label: 'Admin Dashboard', href: '/dashboard' },
    { label: 'Settings' }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header currentPage="settings" userName="Admin User" />
      
      <div className="py-8 px-6">
        <div className="max-w-7xl mx-auto">
          <Breadcrumb items={breadcrumbItems} />
          
          <h1 className="text-3xl font-bold text-black mb-8">Basic Settings</h1>

          {/* Categories Management */}
          <div className="bg-white border border-gray-300 rounded-lg p-6 mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-black">Categories Management</h2>
              <button
                onClick={handleManageCategories}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700"
              >
                Manage Categories
              </button>
            </div>

            {/* Current Categories */}
            <div className="mb-6">
              <h3 className="text-lg font-medium text-black mb-4">Current Categories</h3>
              <div className="space-y-3">
                {categories.map((category) => (
                  <div key={category.id} className="flex items-center justify-between p-4 bg-gray-50 border border-gray-200 rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center space-x-4">
                        <h4 className="font-medium text-black">{category.name}</h4>
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                          category.status === 'Active' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-gray-100 text-gray-800'
                        }`}>
                          {category.status}
                        </span>
                        <span className="text-sm text-gray-600">{category.assetCount} assets</span>
                      </div>
                      <p className="text-sm text-gray-600 mt-1">{category.description}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleToggleCategoryStatus(category.id)}
                        className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                      >
                        {category.status === 'Active' ? 'Deactivate' : 'Activate'}
                      </button>
                      <button
                        onClick={() => handleDeleteCategory(category.id)}
                        className="text-red-600 hover:text-red-800 text-sm font-medium"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Add New Category */}
            <div className="border-t border-gray-300 pt-6">
              <h3 className="text-lg font-medium text-black mb-4">Add New Category</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-2">Category Name</label>
                  <input
                    type="text"
                    value={newCategory.name}
                    onChange={(e) => setNewCategory({ ...newCategory, name: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                    placeholder="Enter category name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-2">Description</label>
                  <input
                    type="text"
                    value={newCategory.description}
                    onChange={(e) => setNewCategory({ ...newCategory, description: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                    placeholder="Enter category description"
                  />
                </div>
              </div>
              <button
                onClick={handleAddCategory}
                className="mt-4 bg-green-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-700"
              >
                Add Category
              </button>
            </div>
          </div>

          {/* Platform Configuration */}
          <div className="bg-white border border-gray-300 rounded-lg p-6 mb-8">
            <h2 className="text-xl font-semibold text-black mb-6">Platform Configuration</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-2">Site Name</label>
                <input
                  type="text"
                  value={platformSettings.siteName}
                  onChange={(e) => setPlatformSettings({ ...platformSettings, siteName: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-2">Contact Email</label>
                <input
                  type="email"
                  value={platformSettings.contactEmail}
                  onChange={(e) => setPlatformSettings({ ...platformSettings, contactEmail: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                />
              </div>
              
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-600 mb-2">Site Description</label>
                <textarea
                  value={platformSettings.siteDescription}
                  onChange={(e) => setPlatformSettings({ ...platformSettings, siteDescription: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-2">Default Region</label>
                <select
                  value={platformSettings.defaultRegion}
                  onChange={(e) => setPlatformSettings({ ...platformSettings, defaultRegion: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                >
                  <option value="Ontario">Ontario</option>
                  <option value="Quebec">Quebec</option>
                  <option value="British Columbia">British Columbia</option>
                  <option value="Alberta">Alberta</option>
                </select>
              </div>
              
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="notifications"
                  checked={platformSettings.notifications}
                  onChange={(e) => setPlatformSettings({ ...platformSettings, notifications: e.target.checked })}
                  className="rounded border-gray-300"
                />
                <label htmlFor="notifications" className="ml-2 text-sm font-medium text-gray-600">
                  Enable email notifications
                </label>
              </div>
            </div>
            
            <button
              onClick={handleSavePlatformSettings}
              className="mt-6 bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700"
            >
              Save Platform Settings
            </button>
          </div>

          {/* System Preferences */}
          <div className="bg-white border border-gray-300 rounded-lg p-6 mb-8">
            <h2 className="text-xl font-semibold text-black mb-6">System Preferences</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="autoApproval"
                  checked={systemPreferences.autoApproval}
                  onChange={(e) => setSystemPreferences({ ...systemPreferences, autoApproval: e.target.checked })}
                  className="rounded border-gray-300"
                />
                <label htmlFor="autoApproval" className="ml-2 text-sm font-medium text-gray-600">
                  Enable auto-approval for assets
                </label>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-2">Default User Role</label>
                <select
                  value={systemPreferences.defaultUserRole}
                  onChange={(e) => setSystemPreferences({ ...systemPreferences, defaultUserRole: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                >
                  <option value="Guest">Guest</option>
                  <option value="Navigator">Navigator</option>
                  <option value="Admin">Admin</option>
                </select>
              </div>
              
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="emailVerification"
                  checked={systemPreferences.emailVerification}
                  onChange={(e) => setSystemPreferences({ ...systemPreferences, emailVerification: e.target.checked })}
                  className="rounded border-gray-300"
                />
                <label htmlFor="emailVerification" className="ml-2 text-sm font-medium text-gray-600">
                  Require email verification
                </label>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-2">Password Requirements</label>
                <select
                  value={systemPreferences.passwordRequirements}
                  onChange={(e) => setSystemPreferences({ ...systemPreferences, passwordRequirements: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                >
                  <option value="Basic">Basic</option>
                  <option value="Strong">Strong</option>
                  <option value="Very Strong">Very Strong</option>
                </select>
              </div>
            </div>
            
            <button
              onClick={handleSaveSystemPreferences}
              className="mt-6 bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700"
            >
              Save System Preferences
            </button>
          </div>

          {/* Reset to Defaults */}
          <div className="flex justify-end">
            <button
              onClick={handleResetToDefaults}
              className="bg-red-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-red-700"
            >
              Reset to Defaults
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
