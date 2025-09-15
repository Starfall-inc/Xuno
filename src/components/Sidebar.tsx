import React, { useState } from 'react';
import {
  LayoutDashboard, User, Book, Calendar,
  CalendarClock, BookOpen, IndianRupee, FileText,
  Building2, Users, LibrarySquare, ChevronDown,
  LogOut, Settings, ChevronUp
} from 'lucide-react';
import Logo from './Logo';

interface NavCategory {
  label: string;
  items: { label: string; icon: React.ElementType }[];
}

const categories: NavCategory[] = [
  {
    label: 'Dashboard',
    items: [{ label: 'Overview', icon: LayoutDashboard }],
  },
  {
    label: 'Academic',
    items: [
      { label: 'Attendance', icon: CalendarClock}, // Add this line
      { label: 'Syllabus', icon: Book },
      { label: 'Calendar', icon: Calendar },
      { label: 'Time Table', icon: CalendarClock },
      { label: 'Library (0 Issued)', icon: BookOpen },
    ],
  },
  {
    label: 'Personal',
    items: [
      { label: 'Profile', icon: User },
      { label: 'Leave Details', icon: FileText },
    ],
  },
  {
    label: 'Finance',
    items: [{ label: 'Fees Details', icon: IndianRupee }],
  },
  {
    label: 'Accommodation',
    items: [{ label: 'Hostel', icon: Building2 }],
  },
  {
    label: 'Communication',
    items: [
      { label: 'Contact Mentor', icon: Users },
      { label: 'Blogs', icon: LibrarySquare },
    ],
  },
];

const Sidebar = () => {
  const [open, setOpen] = useState(false);
  const [expandedCategories, setExpandedCategories] = useState<string[]>([]);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  const toggleCategory = (label: string) => {
    setExpandedCategories((prev) =>
      prev.includes(label) ? prev.filter((cat) => cat !== label) : [...prev, label]
    );
  };

  const handleLogout = () => {
    // Add your logout logic here
    console.log('Logging out...');
    // Example: redirect to login page
    // window.location.href = '/';
  };

  return (
    <>
      {/* Overlay for mobile */}
      {open && (
        <div className="fixed inset-0 z-30 bg-black bg-opacity-30 lg:hidden" onClick={() => setOpen(false)} />
      )}
      {/* Sidebar */}
      <aside
        className={`fixed z-40 top-0 left-0 h-screen w-64 bg-gray-800 shadow-green-glow transform ${
          open ? 'translate-x-0' : '-translate-x-full'
        } transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static flex flex-col`}
      >
        {/* Scrollable content area */}
        <div className="flex-1 overflow-y-auto scrollbar-hide">
          <div className="p-4">
            <div className="topLogo">
                <Logo/>
                <p className="text-xs text-center pb-8">An Unofficial ERP Frontend</p>
            </div>
            <nav className="space-y-2">
              {categories.map(({ label, items }) => (
                <div key={label}>
                  <button
                    onClick={() => toggleCategory(label)}
                    className="flex items-center justify-between w-full px-4 py-2 text-gray-100 hover:bg-gray-700 rounded-full transition-colors duration-200"
                  >
                    <span className="font-semibold">{label}</span>
                    <ChevronDown
                      className={`text-green-accent transition-transform duration-200 ${
                        expandedCategories.includes(label) ? 'rotate-180' : ''
                      }`}
                      size={16}
                    />
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${
                      expandedCategories.includes(label) ? 'max-h-96' : 'max-h-0'
                    }`}
                  >
                    {items.map(({ label: itemLabel, icon: Icon }) => (
                      <a
                        key={itemLabel}
                        href="#"
                        className="flex items-center px-6 py-2 text-gray-300 hover:bg-gray-700 hover:text-gray-100 rounded-r-full transition-colors duration-200"
                      >
                        <Icon className="mr-3 text-green-accent" size={16} />
                        <span>{itemLabel}</span>
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </nav>
          </div>
        </div>
        
        {/* Fixed bottom info box with profile and dropdown */}
        <div className="flex-shrink-0 relative">
          {/* Drop-up menu */}
          {profileDropdownOpen && (
            <div className="absolute bottom-full left-4 right-4 mb-2 bg-gray-700 rounded-md shadow-lg border border-gray-600 py-2">
              <button className="flex items-center w-full px-4 py-2 text-gray-300 hover:bg-gray-600 hover:text-gray-100 transition-colors duration-200">
                <Settings className="mr-3 text-green-accent" size={16} />
                <span>Settings</span>
              </button>
              <button 
                onClick={handleLogout}
                className="flex items-center w-full px-4 py-2 text-gray-300 hover:bg-red-600 hover:text-white transition-colors duration-200"
              >
                <LogOut className="mr-3 text-red-400" size={16} />
                <span>Logout</span>
              </button>
            </div>
          )}
          
          {/* Profile section */}
          <div className="p-4 border-t border-gray-700 bg-gray-900 rounded-tr-md">
            <button
              onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
              className="flex items-center w-full hover:bg-gray-800 rounded-md p-2 transition-colors duration-200"
            >
              {/* Profile Picture */}
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white font-semibold text-sm mr-3 flex-shrink-0">
                JD
              </div>
              
              {/* User Info */}
              <div className="flex-1 text-left">
                <p className="font-semibold text-green-accent text-sm">John Doe</p>
                <p className="text-gray-400 text-xs">Institute: SOET</p>
              </div>
              
              {/* Chevron */}
              <ChevronUp 
                className={`text-gray-400 transition-transform duration-200 ${
                  profileDropdownOpen ? 'rotate-180' : ''
                }`}
                size={16}
              />
            </button>
          </div>
        </div>
      </aside>
      
      {/* Toggle button for mobile */}
      <button
        className="fixed z-50 top-4 left-4 p-2 rounded-md bg-green-accent text-white shadow-md lg:hidden"
        onClick={() => setOpen(!open)}
        aria-label="Toggle Sidebar"
      >
        <LayoutDashboard size={24} />
      </button>
    </>
  );
};

export default Sidebar;
