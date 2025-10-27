'use client';

import { useRouter } from 'next/navigation';

interface HeaderProps {
  currentPage?: string;
  userName?: string;
}

export default function Header({ currentPage = '', userName = 'Admin User' }: HeaderProps) {
  const router = useRouter();

  const handleLogoClick = () => {
    router.push('/');
  };

  const handleLogout = () => {
    alert('Logged out successfully!');
    router.push('/');
  };

  return (
    <header className="bg-white border-b border-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div 
            className="flex items-center cursor-pointer"
            onClick={handleLogoClick}
          >
            <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center mr-3">
              <span className="text-white font-bold text-lg">C</span>
            </div>
            <span className="text-xl font-bold text-black">CCHC</span>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => router.push('/')}
              className={`text-sm font-medium hover:text-gray-600 ${
                currentPage === 'home' ? 'text-black' : 'text-gray-500'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => router.push('/assets')}
              className={`text-sm font-medium hover:text-gray-600 ${
                currentPage === 'assets' ? 'text-black' : 'text-gray-500'
              }`}
            >
              Assets
            </button>
            <button
              onClick={() => router.push('/dashboard')}
              className={`text-sm font-medium hover:text-gray-600 ${
                currentPage === 'dashboard' ? 'text-black' : 'text-gray-500'
              }`}
            >
              Admin Dashboard
            </button>
          </nav>

          {/* User Profile & Actions */}
          <div className="flex items-center space-x-4">
            {/* Role Badge */}
            <div className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-xs font-medium">
              Administrator
            </div>
            
            {/* User Profile */}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                <span className="text-sm font-medium text-gray-600">A</span>
              </div>
              <span className="text-sm font-medium text-gray-700">{userName}</span>
            </div>
            
            {/* Logout Button */}
            <button
              onClick={handleLogout}
              className="bg-gray-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-700"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
