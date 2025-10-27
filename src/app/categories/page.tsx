'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Breadcrumb from '@/components/Breadcrumb';

export default function ManageCategoriesPage() {
  const router = useRouter();
  const [categories, setCategories] = useState([
    { id: '1', name: 'Healthcare', description: 'Medical and health services', assetCount: 25, status: 'Active' },
    { id: '2', name: 'Recreation', description: 'Sports and recreational activities', assetCount: 18, status: 'Active' },
    { id: '3', name: 'Social Services', description: 'Community support services', assetCount: 12, status: 'Active' },
    { id: '4', name: 'Education', description: 'Educational programs and services', assetCount: 8, status: 'Active' },
    { id: '5', name: 'Environment', description: 'Environmental and sustainability programs', assetCount: 5, status: 'Inactive' },
    { id: '6', name: 'Food Security', description: 'Food banks and nutrition programs', assetCount: 0, status: 'Active' }
  ]);

  const [newCategory, setNewCategory] = useState({ name: '', description: '', icon: '📦' });
  const [editingCategory, setEditingCategory] = useState<string | null>(null);
  const [editForm, setEditForm] = useState({ name: '', description: '', icon: '📦' });
  const [showDeleteConfirmation, setShowDeleteConfirmation] = useState<string | null>(null);

  const icons = ['📦', '🏥', '⚽', '👥', '📚', '🌱', '🍎', '🏠', '🚗', '💼'];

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
      setNewCategory({ name: '', description: '', icon: '📦' });
      alert('Category added successfully!');
    }
  };

  const handleEditCategory = (categoryId: string) => {
    const category = categories.find(cat => cat.id === categoryId);
    if (category) {
      setEditForm({ name: category.name, description: category.description, icon: '📦' });
      setEditingCategory(categoryId);
    }
  };

  const handleSaveEdit = () => {
    if (editingCategory && editForm.name.trim()) {
      setCategories(categories.map(cat => 
        cat.id === editingCategory 
          ? { ...cat, name: editForm.name, description: editForm.description }
          : cat
      ));
      setEditingCategory(null);
      setEditForm({ name: '', description: '', icon: '📦' });
      alert('Category updated successfully!');
    }
  };

  const handleCancelEdit = () => {
    setEditingCategory(null);
    setEditForm({ name: '', description: '', icon: '📦' });
  };

  const handleToggleStatus = (categoryId: string) => {
    setCategories(categories.map(cat => 
      cat.id === categoryId 
        ? { ...cat, status: cat.status === 'Active' ? 'Inactive' : 'Active' }
        : cat
    ));
  };

  const handleDeleteCategory = (categoryId: string) => {
    setShowDeleteConfirmation(categoryId);
  };

  const handleConfirmDelete = () => {
    if (showDeleteConfirmation) {
      const category = categories.find(cat => cat.id === showDeleteConfirmation);
      if (category && category.assetCount > 0) {
        alert('Cannot delete category with existing assets. Please move assets to another category first.');
        setShowDeleteConfirmation(null);
        return;
      }
      setCategories(categories.filter(cat => cat.id !== showDeleteConfirmation));
      setShowDeleteConfirmation(null);
      alert('Category deleted successfully!');
    }
  };

  const handleCancelDelete = () => {
    setShowDeleteConfirmation(null);
  };

  const breadcrumbItems = [
    { label: 'Admin Dashboard', href: '/dashboard' },
    { label: 'Settings', href: '/settings' },
    { label: 'Categories' }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header currentPage="categories" userName="Admin User" />
      
      <div className="py-8 px-6">
        <div className="max-w-7xl mx-auto">
          <Breadcrumb items={breadcrumbItems} />
          
          <h1 className="text-3xl font-bold text-black mb-8">Manage Categories</h1>

          {/* Add New Category Form */}
          <div className="bg-white border border-gray-300 rounded-lg p-6 mb-8">
            <h2 className="text-xl font-semibold text-black mb-6">Add New Category</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
              
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-2">Icon</label>
                <select
                  value={newCategory.icon}
                  onChange={(e) => setNewCategory({ ...newCategory, icon: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                >
                  {icons.map(icon => (
                    <option key={icon} value={icon}>{icon}</option>
                  ))}
                </select>
              </div>
            </div>
            
            <button
              onClick={handleAddCategory}
              className="mt-4 bg-green-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-green-700"
            >
              Add Category
            </button>
          </div>

          {/* Categories Table */}
          <div className="bg-white border border-gray-300 rounded-lg overflow-hidden">
            <div className="px-6 py-4 bg-gray-50 border-b border-gray-300">
              <h2 className="text-xl font-semibold text-black">Current Categories</h2>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Category Name
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Description
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Asset Count
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {categories.map((category) => (
                    <tr key={category.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        {editingCategory === category.id ? (
                          <input
                            type="text"
                            value={editForm.name}
                            onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                            className="w-full px-3 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-black"
                          />
                        ) : (
                          <div className="flex items-center">
                            <span className="text-lg mr-2">📦</span>
                            <span className="text-sm font-medium text-black">{category.name}</span>
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {editingCategory === category.id ? (
                          <input
                            type="text"
                            value={editForm.description}
                            onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                            className="w-full px-3 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-black"
                          />
                        ) : (
                          <span className="text-sm text-gray-600">{category.description}</span>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                        {category.assetCount}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                          category.status === 'Active' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-gray-100 text-gray-800'
                        }`}>
                          {category.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        {editingCategory === category.id ? (
                          <div className="flex space-x-2">
                            <button
                              onClick={handleSaveEdit}
                              className="text-green-600 hover:text-green-900"
                            >
                              Save
                            </button>
                            <button
                              onClick={handleCancelEdit}
                              className="text-gray-600 hover:text-gray-900"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <div className="flex space-x-2">
                            <button
                              onClick={() => handleEditCategory(category.id)}
                              className="text-blue-600 hover:text-blue-900"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleToggleStatus(category.id)}
                              className="text-orange-600 hover:text-orange-900"
                            >
                              {category.status === 'Active' ? 'Deactivate' : 'Activate'}
                            </button>
                            <button
                              onClick={() => handleDeleteCategory(category.id)}
                              className="text-red-600 hover:text-red-900"
                            >
                              Delete
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirmation && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold text-black mb-4">Confirm Category Deletion</h3>
            
            <div className="mb-6">
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <h4 className="font-medium text-red-800 mb-2">Warning</h4>
                <p className="text-sm text-red-700">
                  Are you sure you want to delete this category? This action cannot be undone.
                </p>
                <p className="text-sm text-red-700 mt-2">
                  If this category contains assets, you will need to move them to another category first.
                </p>
              </div>
            </div>

            <div className="flex space-x-4">
              <button
                onClick={handleCancelDelete}
                className="flex-1 bg-gray-300 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDelete}
                className="flex-1 bg-red-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-red-700"
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
