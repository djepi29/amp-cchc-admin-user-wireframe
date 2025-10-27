'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Breadcrumb from '@/components/Breadcrumb';

export default function PlatformOverviewPage() {
  const router = useRouter();
  const [dateRange, setDateRange] = useState('30');

  const handleExportReport = () => {
    alert('Exporting platform report to CSV...');
  };

  const breadcrumbItems = [
    { label: 'Admin Dashboard', href: '/dashboard' },
    { label: 'Platform Overview' }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header currentPage="platform-overview" userName="Admin User" />
      
      <div className="py-8 px-6">
        <div className="max-w-7xl mx-auto">
          <Breadcrumb items={breadcrumbItems} />
          
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-bold text-black">Platform Overview</h1>
            <div className="flex items-center space-x-4">
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
              >
                <option value="7">Last 7 days</option>
                <option value="30">Last 30 days</option>
                <option value="90">Last 90 days</option>
                <option value="365">Last year</option>
              </select>
              <button
                onClick={handleExportReport}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700"
              >
                Export Platform Report
              </button>
            </div>
          </div>

          {/* User Statistics */}
          <div className="bg-white border border-gray-300 rounded-lg p-6 mb-8">
            <h2 className="text-xl font-semibold text-black mb-6">User Statistics</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-black mb-2">25</div>
                <div className="text-sm text-gray-600">Total Registered Users</div>
                <div className="text-xs text-green-600 mt-1">+3 this month</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-black mb-2">18</div>
                <div className="text-sm text-gray-600">Active Users (30 days)</div>
                <div className="text-xs text-green-600 mt-1">72% activity rate</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-black mb-2">3</div>
                <div className="text-sm text-gray-600">New Registrations</div>
                <div className="text-xs text-blue-600 mt-1">This month</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-black mb-2">3</div>
                <div className="text-sm text-gray-600">Navigators</div>
                <div className="text-xs text-purple-600 mt-1">12% of users</div>
              </div>
            </div>
          </div>

          {/* Asset Statistics */}
          <div className="bg-white border border-gray-300 rounded-lg p-6 mb-8">
            <h2 className="text-xl font-semibold text-black mb-6">Asset Statistics</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-black mb-2">150</div>
                <div className="text-sm text-gray-600">Total Assets</div>
                <div className="text-xs text-green-600 mt-1">+12 this month</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">125</div>
                <div className="text-sm text-gray-600">Approved</div>
                <div className="text-xs text-green-600 mt-1">83% approval rate</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-600 mb-2">12</div>
                <div className="text-sm text-gray-600">Pending</div>
                <div className="text-xs text-yellow-600 mt-1">8% pending</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-red-600 mb-2">13</div>
                <div className="text-sm text-gray-600">Rejected</div>
                <div className="text-xs text-red-600 mt-1">9% rejection rate</div>
              </div>
            </div>
          </div>

          {/* System Health */}
          <div className="bg-white border border-gray-300 rounded-lg p-6 mb-8">
            <h2 className="text-xl font-semibold text-black mb-6">System Health</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">99.9%</div>
                <div className="text-sm text-gray-600">Platform Uptime</div>
                <div className="text-xs text-green-600 mt-1">Last 30 days</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">0</div>
                <div className="text-sm text-gray-600">System Errors</div>
                <div className="text-xs text-green-600 mt-1">Last 24 hours</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">2.1GB</div>
                <div className="text-sm text-gray-600">Database Size</div>
                <div className="text-xs text-blue-600 mt-1">+0.3GB this month</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600 mb-2">45%</div>
                <div className="text-sm text-gray-600">Storage Usage</div>
                <div className="text-xs text-purple-600 mt-1">15GB of 33GB</div>
              </div>
            </div>
          </div>

          {/* Simple Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* User Registrations Chart */}
            <div className="bg-white border border-gray-300 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-black mb-4">User Registrations by Month</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">January 2024</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{ width: '80%' }}></div>
                    </div>
                    <span className="text-sm font-medium text-black">8</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">December 2023</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{ width: '60%' }}></div>
                    </div>
                    <span className="text-sm font-medium text-black">6</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">November 2023</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{ width: '40%' }}></div>
                    </div>
                    <span className="text-sm font-medium text-black">4</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">October 2023</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{ width: '50%' }}></div>
                    </div>
                    <span className="text-sm font-medium text-black">5</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Assets by Category Chart */}
            <div className="bg-white border border-gray-300 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-black mb-4">Assets by Category</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Healthcare</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                      <div className="bg-green-600 h-2 rounded-full" style={{ width: '70%' }}></div>
                    </div>
                    <span className="text-sm font-medium text-black">25</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Recreation</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{ width: '50%' }}></div>
                    </div>
                    <span className="text-sm font-medium text-black">18</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Social Services</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                      <div className="bg-purple-600 h-2 rounded-full" style={{ width: '35%' }}></div>
                    </div>
                    <span className="text-sm font-medium text-black">12</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Education</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                      <div className="bg-orange-600 h-2 rounded-full" style={{ width: '25%' }}></div>
                    </div>
                    <span className="text-sm font-medium text-black">8</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Submission Trends */}
          <div className="bg-white border border-gray-300 rounded-lg p-6 mb-8">
            <h3 className="text-lg font-semibold text-black mb-4">Submission Trends Over Time</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Week 4 (Jan 15-21)</span>
                <div className="flex items-center space-x-2">
                  <div className="w-48 bg-gray-200 rounded-full h-2">
                    <div className="bg-green-600 h-2 rounded-full" style={{ width: '90%' }}></div>
                  </div>
                  <span className="text-sm font-medium text-black">18</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Week 3 (Jan 8-14)</span>
                <div className="flex items-center space-x-2">
                  <div className="w-48 bg-gray-200 rounded-full h-2">
                    <div className="bg-green-600 h-2 rounded-full" style={{ width: '70%' }}></div>
                  </div>
                  <span className="text-sm font-medium text-black">14</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Week 2 (Jan 1-7)</span>
                <div className="flex items-center space-x-2">
                  <div className="w-48 bg-gray-200 rounded-full h-2">
                    <div className="bg-green-600 h-2 rounded-full" style={{ width: '60%' }}></div>
                  </div>
                  <span className="text-sm font-medium text-black">12</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Week 1 (Dec 25-31)</span>
                <div className="flex items-center space-x-2">
                  <div className="w-48 bg-gray-200 rounded-full h-2">
                    <div className="bg-green-600 h-2 rounded-full" style={{ width: '40%' }}></div>
                  </div>
                  <span className="text-sm font-medium text-black">8</span>
                </div>
              </div>
            </div>
          </div>

          {/* Asset Approval Rates */}
          <div className="bg-white border border-gray-300 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-black mb-4">Asset Approval Rates</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600 mb-2">83%</div>
                <div className="text-sm text-gray-600">Overall Approval Rate</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600 mb-2">2.3 days</div>
                <div className="text-sm text-gray-600">Average Review Time</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600 mb-2">95%</div>
                <div className="text-sm text-gray-600">User Satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
