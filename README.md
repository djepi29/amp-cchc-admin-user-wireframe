# Admin User Wireframe - AMP CCHC Platform

## Overview
This is an interactive wireframe for the Admin User role of the AMP CCHC (Community Health and Wellness Asset Management) platform. The wireframe demonstrates the complete admin interface with user management, platform configuration, and system administration capabilities.

## Features

### 🎯 **Admin Dashboard**
- Platform overview with key statistics
- Recent activity feed
- Quick action buttons for common tasks
- Real-time metrics display

### 👥 **User Management**
- Complete user table with search and filtering
- Role assignment and status management
- Bulk operations for multiple users
- Navigator role assignment workflow

### ⚙️ **System Configuration**
- Platform settings and preferences
- Category management with CRUD operations
- System settings for security and notifications
- Email configuration and testing

### 📊 **Platform Analytics**
- User statistics and trends
- Asset metrics and approval rates
- System health monitoring
- Export capabilities for reports

### 🏷️ **Category Management**
- Add, edit, and delete asset categories
- Category status management
- Asset count tracking
- Icon selection for categories

## Pages Included

### Core Admin Pages
- **Dashboard** (`/dashboard`) - Main admin landing page
- **User Management** (`/user-management`) - User administration
- **Assign Navigator Role** (`/assign-navigator-role`) - Role assignment workflow
- **Platform Overview** (`/platform-overview`) - Analytics and reporting
- **Settings** (`/settings`) - Basic platform configuration
- **Categories** (`/categories`) - Category management
- **System Settings** (`/system-settings`) - Advanced configuration
- **Assets** (`/assets`) - Asset browsing for admins

### Shared Components
- **Header** - Navigation with admin role indicator
- **Footer** - Consistent footer across all pages
- **Breadcrumb** - Navigation trail component

## Technology Stack

- **Framework:** Next.js 14 with App Router
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Icons:** Emoji-based icons for simplicity
- **State Management:** React useState hooks

## Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Navigate to the project directory:**
   ```bash
   cd /Users/djepi/Desktop/AMP_CCHC/WIRFRAME/Admin_User/admin-user-wireframe
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Stopping the Server
- Press `Ctrl+C` in the terminal
- If that doesn't work, try `Ctrl+C` twice
- For force stop: `pkill -f "next dev"`

## User Flow

### Admin Dashboard Flow
1. **Landing** → Admin Dashboard (automatic redirect)
2. **Quick Actions** → Navigate to specific admin functions
3. **Platform Overview** → View statistics and metrics
4. **User Management** → Manage users and roles

### User Management Flow
1. **User Table** → View all users with filters
2. **Role Assignment** → Assign Navigator roles
3. **Bulk Operations** → Manage multiple users
4. **User Actions** → Individual user management

### Settings Flow
1. **Basic Settings** → Platform configuration
2. **Category Management** → Asset categories
3. **System Settings** → Advanced configuration
4. **Save Changes** → Apply settings

## Demo Features

### Interactive Elements
- **Navigation:** All header links are functional
- **Search & Filter:** Working search and filter controls
- **Form Interactions:** All forms have working inputs
- **Modal Dialogs:** Confirmation dialogs for actions
- **Status Indicators:** Color-coded status badges

### Sample Data
- **Users:** 6 sample users with different roles and statuses
- **Assets:** 5 sample assets with various categories and statuses
- **Categories:** 6 asset categories with descriptions
- **Statistics:** Realistic platform metrics and trends

### Admin Capabilities
- **User Management:** View, edit, suspend, delete users
- **Role Assignment:** Assign Navigator roles with confirmation
- **Category CRUD:** Full category management operations
- **System Configuration:** Platform and notification settings
- **Analytics:** Platform statistics and health monitoring

## Design System

### Color Scheme
- **Primary:** White background with black text
- **Secondary:** Gray tones for borders and secondary text
- **Status Colors:**
  - Green: Approved, Active, Success
  - Red: Rejected, Suspended, Error
  - Yellow: Pending, Warning
  - Blue: Information, Primary actions

### Typography
- **Headings:** Bold, black text
- **Body:** Regular weight, gray text
- **Labels:** Medium weight, dark gray
- **Status Text:** Small, colored text

### Layout
- **Responsive:** Mobile-first design
- **Grid System:** CSS Grid and Flexbox
- **Spacing:** Consistent padding and margins
- **Cards:** Rounded corners with subtle borders

## File Structure

```
admin-user-wireframe/
├── src/
│   ├── app/
│   │   ├── dashboard/page.tsx          # Admin Dashboard
│   │   ├── user-management/page.tsx    # User Management
│   │   ├── assign-navigator-role/page.tsx # Role Assignment
│   │   ├── platform-overview/page.tsx  # Analytics
│   │   ├── settings/page.tsx           # Basic Settings
│   │   ├── categories/page.tsx         # Category Management
│   │   ├── system-settings/page.tsx    # System Configuration
│   │   ├── assets/page.tsx             # Asset Browsing
│   │   └── page.tsx                    # Root (redirects to dashboard)
│   └── components/
│       ├── Header.tsx                  # Navigation header
│       ├── Footer.tsx                  # Footer component
│       └── Breadcrumb.tsx              # Breadcrumb navigation
├── README.md                           # This file
└── package.json                        # Dependencies
```

## Key Admin Features Demonstrated

### 1. **User Management**
- Complete user table with all user information
- Advanced filtering by role, status, and search terms
- Bulk operations for managing multiple users
- Individual user actions (view, edit, suspend, delete)
- Navigator role assignment workflow

### 2. **Platform Configuration**
- Site name, description, and contact settings
- Default language and timezone configuration
- User registration and verification settings
- Password requirements and security settings

### 3. **Category Management**
- Full CRUD operations for asset categories
- Category status management (Active/Inactive)
- Asset count tracking per category
- Icon selection for visual identification

### 4. **System Administration**
- File upload limits and restrictions
- Auto-approval rules configuration
- Email template and notification settings
- System health monitoring and metrics

### 5. **Analytics & Reporting**
- User registration trends
- Asset submission statistics
- Platform health metrics
- Export capabilities for reports

## Navigation Structure

### Header Navigation
- **Home** → Public landing page
- **Assets** → Asset browsing
- **Admin Dashboard** → Main admin interface

### Admin Dashboard Quick Actions
- **Manage Users** → User Management page
- **View Platform Stats** → Platform Overview
- **Manage Categories** → Category Management
- **System Settings** → System Configuration

### Breadcrumb Navigation
- Consistent navigation trail on all pages
- Clickable breadcrumb items for easy navigation
- Current page indication

## Responsive Design

### Mobile Support
- Responsive grid layouts
- Mobile-optimized forms and tables
- Touch-friendly buttons and interactions
- Collapsible navigation elements

### Desktop Experience
- Multi-column layouts for better space utilization
- Hover effects and interactions
- Side-by-side content organization
- Advanced filtering and search capabilities

## Future Enhancements

### Potential Additions
- **Advanced Analytics:** More detailed charts and graphs
- **User Activity Logs:** Detailed user action tracking
- **Bulk Import/Export:** CSV import/export functionality
- **Advanced Search:** Full-text search capabilities
- **Audit Trail:** Complete system change logging
- **API Integration:** Real backend data integration

### Technical Improvements
- **State Management:** Redux or Zustand for complex state
- **Form Validation:** Advanced form validation library
- **Data Persistence:** Local storage or database integration
- **Real-time Updates:** WebSocket integration for live data
- **Testing:** Unit and integration test coverage

## Support

For questions or issues with the wireframe:
1. Check the browser console for any errors
2. Ensure all dependencies are properly installed
3. Verify Node.js version compatibility
4. Check the terminal for development server status

## License

This wireframe is created for demonstration purposes as part of the AMP CCHC platform development process.

---

**Built with ❤️ for the AMP CCHC Community Health and Wellness Platform**