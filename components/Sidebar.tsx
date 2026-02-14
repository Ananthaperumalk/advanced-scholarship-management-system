
import React from 'react';
import { UserRole } from '../types';

interface SidebarProps {
  role: UserRole;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  userName: string;
}

const Sidebar: React.FC<SidebarProps> = ({ role, activeTab, setActiveTab, userName }) => {
  const getNavItems = () => {
    if (role === UserRole.ADMIN) {
      return [
        { id: 'dashboard', label: 'Admin Dashboard', icon: '📊' },
        { id: 'schemes', label: 'Scholarship Schemes', icon: '📜' },
        { id: 'pending-requests', label: 'Approve Requests', icon: '✅' },
      ];
    }
    return [
      { id: 'my-profile', label: 'My Profile', icon: '👤' },
      { id: 'available-scholarships', label: 'Available Scholarships', icon: '🔍' },
      { id: 'my-requests', label: 'My Requests', icon: '📝' },
    ];
  };

  const navItems = getNavItems();

  return (
    <div className="w-64 bg-zinc-900 h-screen fixed left-0 top-0 flex flex-col text-white shadow-2xl z-40">
      <div className="p-8">
        <h1 className="text-2xl font-bold text-teal-400 flex items-center gap-2 mb-2">
          Scholarly
        </h1>
        <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-[0.2em]">College Portal</p>
        
        <div className="mt-8 bg-zinc-800/50 p-4 rounded-2xl border border-zinc-700/50">
          <p className="text-[10px] text-zinc-400 font-bold uppercase mb-1">Authenticated</p>
          <p className="text-sm font-semibold truncate">{userName}</p>
          <div className="flex items-center gap-2 mt-2">
            <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse"></span>
            <p className="text-xs text-teal-400 font-medium">{role === UserRole.ADMIN ? 'Administrator' : 'Student'}</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all text-sm font-semibold ${
              activeTab === item.id 
                ? 'bg-teal-600 text-white shadow-lg shadow-teal-500/20' 
                : 'text-zinc-400 hover:bg-zinc-800 hover:text-white'
            }`}
          >
            <span className="text-lg">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>

      <div className="p-6 border-t border-zinc-800/50">
        <button 
          onClick={() => window.location.reload()} 
          className="flex items-center gap-3 text-zinc-500 hover:text-red-400 transition-colors text-sm font-bold w-full p-2"
        >
          <span>🚪</span> Logout Session
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
