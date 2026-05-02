import { Outlet, Link, useLocation } from "react-router";
import { 
  GraduationCap, 
  Users, 
  CalendarDays, 
  CreditCard, 
  Settings,
  LogOut,
  ChevronDown,
  DoorOpen
} from "lucide-react";
import { Avatar, AvatarFallback } from "../ui/avatar";
import Vector from "../../../imports/Vector";
import { useState, useEffect, useRef } from "react";

const navigation = [
  { name: 'Calendar', path: '/calendar', icon: CalendarDays },
  { name: 'Rooms', path: '/rooms', icon: DoorOpen },
  { name: 'divider', path: '', icon: null },
  { name: 'Students', path: '/students', icon: GraduationCap },
  { name: 'Teachers', path: '/teachers', icon: Users },
  { name: 'divider', path: '', icon: null },
  { name: 'Payments', path: '/payments', icon: CreditCard },
  { name: 'Settings', path: '/settings', icon: Settings },
];

export function MainLayout() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const mainContentRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);
  
  const isActive = (path: string) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (mainContentRef.current) {
        setScrolled(mainContentRef.current.scrollTop > 20);
      }
    };

    const mainContent = mainContentRef.current;
    if (mainContent) {
      mainContent.addEventListener('scroll', handleScroll);
      return () => mainContent.removeEventListener('scroll', handleScroll);
    }
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setUserMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="flex h-screen bg-[#f5f5f7]">
      {/* Mobile Header - Island Style */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-40 flex items-center justify-center pt-3 pb-2 px-4 pointer-events-none">
        <div 
          className={`bg-white/80 backdrop-blur-xl border border-gray-200/50 rounded-full transition-all duration-300 pointer-events-auto ${
            scrolled ? 'px-4 py-2 opacity-0 scale-95' : 'px-5 py-2.5 opacity-100 scale-100'
          }`}
        >
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 flex items-center justify-center">
              <Vector />
            </div>
            <span className="font-semibold text-sm">加拿大琴行</span>
          </div>
        </div>
      </div>

      {/* Desktop Sidebar - Sleeker with rounded corners */}
      <aside className="hidden lg:flex w-64 flex-col p-3">
        <div className="bg-white/80 backdrop-blur-xl border border-gray-200/50 rounded-3xl flex flex-col h-full overflow-hidden">
          {/* Logo */}
          <div className="h-16 flex items-center justify-center px-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 flex items-center justify-center">
                <Vector />
              </div>
              <span className="font-semibold text-lg">加拿大琴行</span>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
            {navigation.map((item, index) => {
              if (item.name === 'divider') {
                return <div key={`divider-${index}`} className="h-px bg-gray-200/60 my-2 mx-2"></div>;
              }
              const Icon = item.icon;
              const active = isActive(item.path);
              
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${
                    active 
                      ? 'bg-[#007AFF]/10 text-[#007AFF]' 
                      : 'text-gray-700 hover:bg-gray-100/60'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium text-sm">{item.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* User profile with dropdown */}
          <div className="p-3 border-t border-gray-200/60 relative" ref={userMenuRef}>
            <button
              onClick={() => setUserMenuOpen(!userMenuOpen)}
              className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl hover:bg-gray-100/60 transition-all"
            >
              <Avatar>
                <AvatarFallback className="bg-[#F5F5F7] text-gray-700">AM</AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0 text-left">
                <p className="text-sm font-medium text-gray-900 truncate">Admin User</p>
                <p className="text-xs text-gray-500 truncate">admin@harmonia.com</p>
              </div>
              <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${userMenuOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* Dropdown menu */}
            {userMenuOpen && (
              <div className="absolute bottom-full left-3 right-3 mb-2 bg-white/90 backdrop-blur-xl border border-gray-200/50 rounded-2xl overflow-hidden">
                <button
                  onClick={() => {
                    setUserMenuOpen(false);
                    // Add logout logic here
                    console.log('Logout clicked');
                  }}
                  className="flex items-center gap-3 w-full px-4 py-3 text-sm text-red-600 hover:bg-red-50/80 transition-all"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="font-medium">Log out</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Page content */}
        <main id="main-content" className="flex-1 overflow-y-auto pt-16 lg:pt-0 pb-20 lg:pb-0" ref={mainContentRef}>
          <Outlet />
        </main>
      </div>

      {/* Mobile Bottom Navigation - Minimalist */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40">
        <div className="mx-4 mb-4">
          <div className="bg-white/70 backdrop-blur-2xl border border-gray-200/60 rounded-[28px] px-2 py-2">
            <div className="grid grid-cols-5 gap-1">
              {navigation.filter(item => item.name !== 'divider').slice(0, 5).map((item) => {
                const Icon = item.icon;
                const active = isActive(item.path);
                
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="flex items-center justify-center"
                  >
                    <div className={`p-3 rounded-2xl transition-all duration-200 ${
                      active 
                        ? 'bg-[#007AFF]' 
                        : 'bg-transparent active:bg-gray-100/50'
                    }`}>
                      <Icon className={`w-5 h-5 transition-colors ${
                        active 
                          ? 'text-white' 
                          : 'text-gray-600'
                      }`} />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
}