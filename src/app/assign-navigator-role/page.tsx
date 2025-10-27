'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Breadcrumb from '@/components/Breadcrumb';

export default function AssignNavigatorRolePage() {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUser, setSelectedUser] = useState<string | null>(null);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const eligibleUsers = [
    {
      id: '1',
      name: 'John Smith',
      email: 'john.smith@email.com',
      role: 'Guest',
      registrationDate: '2024-01-15',
      lastActive: '2024-01-20',
      assetsSubmitted: 3
    },
    {
      id: '2',
      name: 'Emily Davis',
      email: 'emily.davis@email.com',
      role: 'Guest',
      registrationDate: '2024-01-12',
      lastActive: '2024-01-19',
      assetsSubmitted: 5
    },
    {
      id: '3',
      name: 'Lisa Anderson',
      email: 'lisa.anderson@email.com',
      role: 'Guest',
      registrationDate: '2024-01-19',
      lastActive: '2024-01-19',
      assetsSubmitted: 1
    },
    {
      id: '4',
      name: 'Robert Taylor',
      email: 'robert.taylor@email.com',
      role: 'Guest',
      registrationDate: '2024-01-08',
      lastActive: '2024-01-18',
      assetsSubmitted: 7
    }
  ];

  const filteredUsers = eligibleUsers.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAssignRole = (userId: string) => {
    setSelectedUser(userId);
    setShowConfirmation(true);
  };

  const handleConfirmAssignment = () => {
    if (selectedUser) {
      alert(`Navigator role assigned to user: ${selectedUser}`);
      setShowConfirmation(false);
      setSelectedUser(null);
    }
  };

  const handleCancelAssignment = () => {
    setShowConfirmation(false);
    setSelectedUser(null);
  };

  const handleBackToUserManagement = () => {
    router.push('/user-management');
  };

  const selectedUserData = selectedUser ? eligibleUsers.find(user => user.id === selectedUser) : null;

  const breadcrumbItems = [
    { label: 'Admin Dashboard', href: '/dashboard' },
    { label: 'User Management', href: '/user-management' },
    { label: 'Assign Navigator Role' }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header currentPage="assign-navigator-role" userName="Admin User" />
      
      <div className="py-8 px-6">
        <div className="max-w-7xl mx-auto">
          <Breadcrumb items={breadcrumbItems} />
          
          <h1 className="text-3xl font-bold text-black mb-8">Assign Navigator Role</h1>

          {/* Search/Filter */}
          <div className="bg-white border border-gray-300 rounded-lg p-6 mb-8">
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-600 mb-2">Search Users</label>
              <input
                type="text"
                placeholder="Search by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>
            <p className="text-sm text-gray-600">
              Showing users eligible for navigator role assignment (Guest users only)
            </p>
          </div>

          {/* User List */}
          <div className="bg-white border border-gray-300 rounded-lg overflow-hidden mb-8">
            <div className="px-6 py-4 bg-gray-50 border-b border-gray-300">
              <h2 className="text-lg font-semibold text-black">Eligible Users</h2>
            </div>
            
            <div className="divide-y divide-gray-200">
              {filteredUsers.map((user) => (
                <div key={user.id} className="px-6 py-4 hover:bg-gray-50">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                          <span className="text-sm font-medium text-gray-600">
                            {user.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <div>
                          <h3 className="text-sm font-medium text-black">{user.name}</h3>
                          <p className="text-sm text-gray-600">{user.email}</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-6">
                      <div className="text-right">
                        <p className="text-sm text-gray-600">Registered: {user.registrationDate}</p>
                        <p className="text-sm text-gray-600">Assets Submitted: {user.assetsSubmitted}</p>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <span className="px-2 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-800">
                          {user.role}
                        </span>
                        <button
                          onClick={() => handleAssignRole(user.id)}
                          className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700"
                        >
                          Assign Navigator Role
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Back Button */}
          <div className="flex justify-start">
            <button
              onClick={handleBackToUserManagement}
              className="bg-gray-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-gray-700"
            >
              Back to User Management
            </button>
          </div>
        </div>
      </div>

      {/* Confirmation Dialog */}
      {showConfirmation && selectedUserData && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold text-black mb-4">Confirm Navigator Role Assignment</h3>
            
            <div className="mb-6">
              <div className="bg-gray-50 border border-gray-300 rounded-lg p-4">
                <h4 className="font-medium text-black mb-2">User Details:</h4>
                <p className="text-sm text-gray-600"><strong>Name:</strong> {selectedUserData.name}</p>
                <p className="text-sm text-gray-600"><strong>Email:</strong> {selectedUserData.email}</p>
                <p className="text-sm text-gray-600"><strong>Current Role:</strong> {selectedUserData.role}</p>
                <p className="text-sm text-gray-600"><strong>Assets Submitted:</strong> {selectedUserData.assetsSubmitted}</p>
              </div>
            </div>

            <div className="mb-6">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="font-medium text-blue-800 mb-2">Role Change Explanation:</h4>
                <p className="text-sm text-blue-700">
                  This will grant the user navigator privileges, allowing them to review and approve community assets. 
                  They will have access to the approval queue and review interface.
                </p>
              </div>
            </div>

            <div className="flex space-x-4">
              <button
                onClick={handleCancelAssignment}
                className="flex-1 bg-gray-300 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmAssignment}
                className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700"
              >
                Confirm Assignment
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
