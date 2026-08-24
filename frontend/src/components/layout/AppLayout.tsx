import React, { useState } from 'react';
import { Outlet, NavLink, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Map, 
  Droplets, 
  Waves, 
  CloudRain, 
  BellRing as BellAlert, 
  Info,
  Search,
  Bell,
  Menu,
  X
} from 'lucide-react';

const SIDEBAR_ITEMS = [
  { name: 'Dashboard', path: '/', icon: LayoutDashboard },
  { name: 'State Analysis', path: '/states', icon: Map },
  { name: 'Reservoirs', path: '/reservoirs', icon: Droplets },
  { name: 'Groundwater', path: '/groundwater', icon: Waves },
  { name: 'Rainfall & Climate', path: '/rainfall', icon: CloudRain },
  { name: 'Alerts', path: '/alerts', icon: BellAlert },
];

export const AppLayout: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();

  const getPageTitle = () => {
    const currentPath = location.pathname;
    if (currentPath === '/') return 'Dashboard';
    if (currentPath.startsWith('/states')) return 'State Analysis';
    const item = SIDEBAR_ITEMS.find(i => i.path === currentPath);
    return item ? item.name : 'JalDrishti';
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden text-gray-900">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-gray-900/50 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200 transform transition-transform duration-200 ease-in-out flex flex-col
        lg:relative lg:translate-x-0
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex items-center h-16 px-6 border-b border-gray-200">
          <div className="flex items-center gap-2 text-cyan-700">
            <Droplets size={24} className="text-blue-600" />
            <div>
              <h1 className="font-bold text-lg leading-tight">JalDrishti</h1>
              <p className="text-[10px] text-gray-500 font-medium uppercase tracking-wider">India Water Intelligence</p>
            </div>
          </div>
          <button 
            className="ml-auto lg:hidden text-gray-500"
            onClick={() => setIsSidebarOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          {SIDEBAR_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `
                flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors
                ${isActive 
                  ? 'bg-blue-50 text-blue-700' 
                  : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'}
              `}
            >
              <item.icon size={18} />
              {item.name}
            </NavLink>
          ))}
          
          <div className="mt-8 pt-4 border-t border-gray-200">
            <p className="px-3 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Data & Information</p>
            <NavLink
              to="/about"
              className={({ isActive }) => `
                flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors
                ${isActive 
                  ? 'bg-blue-50 text-blue-700' 
                  : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'}
              `}
            >
              <Info size={18} />
              About / Data Sources
            </NavLink>
          </div>
        </nav>
        
        <div className="p-4 border-t border-gray-200 bg-gray-50 text-xs text-gray-500">
          <p>Last update: Today, 08:00 AM</p>
          <p className="mt-1">Version: 1.0.0 MVP</p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-16 flex items-center justify-between px-4 sm:px-6 lg:px-8 bg-white border-b border-gray-200">
          <div className="flex items-center gap-4">
            <button 
              className="lg:hidden text-gray-500 p-1 -ml-1 rounded-md hover:bg-gray-100"
              onClick={() => setIsSidebarOpen(true)}
            >
              <Menu size={24} />
            </button>
            <div>
              <h2 className="text-xl font-semibold text-gray-800">{getPageTitle()}</h2>
              <div className="hidden sm:flex text-sm text-gray-500 mt-0.5">
                <span>JalDrishti</span>
                <span className="mx-2">/</span>
                <span className="text-gray-900">{getPageTitle()}</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden md:flex relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <input 
                type="text" 
                placeholder="Search region..." 
                className="pl-9 pr-4 py-2 text-sm border border-gray-300 rounded-full bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white w-64 transition-all"
              />
            </div>
            <button className="relative p-2 text-gray-400 hover:text-gray-600 transition-colors">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="hidden sm:flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-semibold text-sm">
                JD
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-y-auto bg-gray-50/50 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
};
