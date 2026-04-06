import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Bell, Settings, Home, BookOpen, ClipboardList, Facebook, Youtube, Sun } from 'lucide-react';

export function AcademicNavbar() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { icon: <Home size={16}/>, label: 'Home', to: '/' },
    { icon: <BookOpen size={16}/>, label: 'My Courses', to: '/subjects' },
    { icon: <ClipboardList size={16}/>, label: 'Exam', to: '/exam' },
  ];

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="px-4 flex items-center justify-between h-14 
                      max-w-7xl mx-auto">
        
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 flex-shrink-0">
          <div className="w-9 h-9 rounded-full bg-blue-600 
                          flex items-center justify-center">
            <span className="text-white font-black text-lg leading-none">
              A
            </span>
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-black text-blue-600 text-base 
                             tracking-wide">
              APAR'S
            </span>
            <span className="text-gray-400 text-[9px] tracking-widest 
                             uppercase">
              SINCE 2018
            </span>
          </div>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {navItems.map(({ icon, label, to }) => {
            const isActive = location.pathname === to || 
              (to !== '/' && location.pathname.startsWith(to));
            return (
              <Link key={to} to={to}
                    className={`flex items-center gap-1.5 px-3 
                               py-1.5 rounded-lg text-sm font-medium 
                               transition-all ${
                      isActive 
                        ? 'bg-blue-600 text-white' 
                        : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
                    }`}>
                {icon}
                {label}
              </Link>
            );
          })}
        </div>

        {/* Right icons */}
        <div className="flex items-center gap-4">
          {/* Bell with badge */}
          <button className="relative text-gray-600 hover:text-blue-600 
                             transition-colors">
            <Bell size={18} />
            <span className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 
                             bg-red-500 text-white text-[8px] font-bold 
                             rounded-full flex items-center justify-center">
              2
            </span>
          </button>
          
          {/* Facebook */}
          <a href="https://www.facebook.com/aparsclassroom/" 
             target="_blank" rel="noopener noreferrer"
             className="text-gray-600 hover:text-blue-600 
                        transition-colors">
            <Facebook size={16} />
          </a>
          
          {/* YouTube */}
          <a href="https://youtube.com/aparsclassroom"
             target="_blank" rel="noopener noreferrer"
             className="text-gray-600 hover:text-red-500 
                        transition-colors">
            <Youtube size={18} />
          </a>

          {/* Theme Toggle */}
          <button className="text-gray-600 hover:text-yellow-500 
                             transition-colors">
            <Sun size={18} />
          </button>
          
          {/* Settings */}
          <button className="text-gray-600 hover:text-gray-900 
                             transition-colors">
            <Settings size={18} />
          </button>
          
          {/* Mobile hamburger */}
          <button className="md:hidden text-gray-600 
                             hover:text-gray-900 transition-colors ml-2"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <svg className="w-5 h-5" fill="none" stroke="currentColor"
                 viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round"
                    strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
      
      {/* Mobile dropdown menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 
                        px-4 py-3 space-y-1">
          {navItems.map(({ icon, label, to }) => (
            <Link key={to} to={to}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 px-3 py-2 
                             rounded-lg text-gray-600 hover:bg-blue-50 
                             hover:text-blue-600 text-sm font-medium 
                             transition-colors">
              {icon}
              {label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
