'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function AssetsPage() {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const assets = [
    {
      id: '1',
      name: 'Community Health Center',
      category: 'Healthcare',
      description: 'A comprehensive health center providing primary care services to the community.',
      status: 'Approved',
      submittedBy: 'John Smith',
      dateSubmitted: '2024-01-15'
    },
    {
      id: '2',
      name: 'Local Food Bank',
      category: 'Social Services',
      description: 'Food assistance program serving families in need.',
      status: 'Approved',
      submittedBy: 'Sarah Johnson',
      dateSubmitted: '2024-01-12'
    },
    {
      id: '3',
      name: 'Community Garden',
      category: 'Environment',
      description: 'Shared garden space for growing fresh vegetables.',
      status: 'Pending',
      submittedBy: 'Mike Wilson',
      dateSubmitted: '2024-01-18'
    },
    {
      id: '4',
      name: 'Youth Sports League',
      category: 'Recreation',
      description: 'Organized sports activities for children and teenagers.',
      status: 'Approved',
      submittedBy: 'Emily Davis',
      dateSubmitted: '2024-01-10'
    },
    {
      id: '5',
      name: 'Adult Education Center',
      category: 'Education',
      description: 'Classes and programs for adult learners.',
      status: 'Rejected',
      submittedBy: 'David Brown',
      dateSubmitted: '2024-01-08'
    }
  ];

  const categories = [
    'all',
    'Healthcare',
    'Recreation',
    'Social Services',
    'Education',
    'Environment'
  ];

  const filteredAssets = assets.filter(asset => {
    const matchesSearch = asset.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         asset.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || asset.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  const handleAssetClick = (assetId: string) => {
    alert(`Viewing asset details for: ${assetId}`);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header currentPage="assets" userName="Admin User" />
      
      <div className="py-8 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-black mb-8">Browse Assets</h1>

          {/* Search and Filter */}
          <div className="bg-white border border-gray-300 rounded-lg p-6 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-2">Search Assets</label>
                <input
                  type="text"
                  placeholder="Search by name or description..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-2">Category</label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                >
                  {categories.map(category => (
                    <option key={category} value={category}>
                      {category === 'all' ? 'All Categories' : category}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Assets Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAssets.map((asset) => (
              <div
                key={asset.id}
                onClick={() => handleAssetClick(asset.id)}
                className="bg-white border border-gray-300 rounded-lg p-6 hover:shadow-lg cursor-pointer transition-shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-lg font-semibold text-black">{asset.name}</h3>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                    asset.status === 'Approved'
                      ? 'bg-green-100 text-green-800'
                      : asset.status === 'Pending'
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {asset.status}
                  </span>
                </div>
                
                <div className="mb-4">
                  <span className="px-2 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-800">
                    {asset.category}
                  </span>
                </div>
                
                <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                  {asset.description}
                </p>
                
                <div className="text-xs text-gray-500">
                  <p>Submitted by: {asset.submittedBy}</p>
                  <p>Date: {asset.dateSubmitted}</p>
                </div>
              </div>
            ))}
          </div>

          {filteredAssets.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">No assets found matching your criteria.</p>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
