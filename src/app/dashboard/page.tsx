'use client';

import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function AdminDashboard() {
  const router = useRouter();

  const handleManageUsers = () => {
    router.push('/user-management');
  };

  const handleViewStats = () => {
    router.push('/platform-overview');
  };

  const handleManageCategories = () => {
    router.push('/categories');
  };

  const handleSystemSettings = () => {
    router.push('/system-settings');
  };

  return (
    <div className="min-h-screen bg-white">
      <Header currentPage="dashboard" userName="Admin User" />
      
      <div className="py-8 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-black mb-2">Admin Dashboard</h1>
          <p className="text-gray-600 mb-8">Welcome back, Admin User. Here's your platform overview.</p>

          {/* Welcome Section */}
          <div className="bg-gray-50 border border-gray-300 rounded-lg p-6 mb-8">
            <h2 className="text-xl font-semibold text-black mb-4">Platform Overview</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-black mb-2">25</div>
                <div className="text-sm text-gray-600">Total Users</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-black mb-2">3</div>
                <div className="text-sm text-gray-600">Active Navigators</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-black mb-2">150</div>
                <div className="text-sm text-gray-600">Total Assets</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-red-600 mb-2">12</div>
                <div className="text-sm text-gray-600">Pending Reviews</div>
              </div>
            </div>
          </div>

          {/* Platform Overview Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white border border-gray-300 rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <span className="text-blue-600 text-xl">👥</span>
                </div>
                <span className="text-2xl font-bold text-black">25</span>
              </div>
              <h3 className="text-lg font-semibold text-black mb-2">Total Users</h3>
              <p className="text-sm text-gray-600">Registered platform users</p>
            </div>

            <div className="bg-white border border-gray-300 rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <span className="text-green-600 text-xl">🧭</span>
                </div>
                <span className="text-2xl font-bold text-black">3</span>
              </div>
              <h3 className="text-lg font-semibold text-black mb-2">Active Navigators</h3>
              <p className="text-sm text-gray-600">Users with navigator privileges</p>
            </div>

            <div className="bg-white border border-gray-300 rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <span className="text-purple-600 text-xl">📦</span>
                </div>
                <span className="text-2xl font-bold text-black">150</span>
              </div>
              <h3 className="text-lg font-semibold text-black mb-2">Total Assets</h3>
              <p className="text-sm text-gray-600">Community assets in system</p>
            </div>

            <div className="bg-white border border-gray-300 rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                  <span className="text-red-600 text-xl">⚠️</span>
                </div>
                <span className="text-2xl font-bold text-red-600">12</span>
              </div>
              <h3 className="text-lg font-semibold text-black mb-2">Pending Reviews</h3>
              <p className="text-sm text-gray-600">Assets awaiting approval</p>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white border border-gray-300 rounded-lg p-6 mb-8">
            <h2 className="text-xl font-semibold text-black mb-6">Recent Activity</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-gray-200">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-green-600 text-sm">✓</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-black">New user registered: John Smith</p>
                    <p className="text-xs text-gray-500">2 hours ago</p>
                  </div>
                </div>
                <span className="text-xs text-gray-500">Guest</span>
              </div>

              <div className="flex items-center justify-between py-3 border-b border-gray-200">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-blue-600 text-sm">🔄</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-black">Navigator role assigned to Sarah Johnson</p>
                    <p className="text-xs text-gray-500">4 hours ago</p>
                  </div>
                </div>
                <span className="text-xs text-gray-500">Role Change</span>
              </div>

              <div className="flex items-center justify-between py-3 border-b border-gray-200">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                    <span className="text-purple-600 text-sm">📦</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-black">New asset submitted: Community Garden</p>
                    <p className="text-xs text-gray-500">6 hours ago</p>
                  </div>
                </div>
                <span className="text-xs text-gray-500">Asset</span>
              </div>

              <div className="flex items-center justify-between py-3 border-b border-gray-200">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                    <span className="text-orange-600 text-sm">⚙️</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-black">System settings updated</p>
                    <p className="text-xs text-gray-500">1 day ago</p>
                  </div>
                </div>
                <span className="text-xs text-gray-500">System</span>
              </div>

              <div className="flex items-center justify-between py-3">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                    <span className="text-red-600 text-sm">👤</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-black">User account suspended: Mike Wilson</p>
                    <p className="text-xs text-gray-500">2 days ago</p>
                  </div>
                </div>
                <span className="text-xs text-gray-500">User Management</span>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white border border-gray-300 rounded-lg p-6">
            <h2 className="text-xl font-semibold text-black mb-6">Quick Actions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <button
                onClick={handleManageUsers}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 text-center"
              >
                Manage Users
              </button>
              <button
                onClick={handleViewStats}
                className="bg-gray-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-700 text-center"
              >
                View Platform Stats
              </button>
              <button
                onClick={handleManageCategories}
                className="bg-gray-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-700 text-center"
              >
                Manage Categories
              </button>
              <button
                onClick={handleSystemSettings}
                className="bg-gray-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-700 text-center"
              >
                System Settings
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
