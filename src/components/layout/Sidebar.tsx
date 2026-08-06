import React from 'react';
import {
  LayoutDashboard,
  Users,
  Building2,
  Briefcase,
  CalendarCheck,
  Clock,
  Settings,
  UserCheck,
  FileSpreadsheet,
  Building,
  ChevronRight,
  LogOut,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useEms } from '../../context/EmsContext';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isMobileOpen?: boolean;
  setIsMobileOpen?: (open: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  isMobileOpen,
  setIsMobileOpen,
}) => {
  const { user, logout } = useAuth();
  const { org } = useEms();

  const isAdmin = user?.role === 'ADMIN';

  const adminNavItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'employees', label: 'Employees', icon: Users },
    { id: 'departments', label: 'Departments', icon: Building2 },
    { id: 'leaves', label: 'Leave Panel', icon: CalendarCheck },
    { id: 'settings', label: 'Org Settings', icon: Settings },
  ];

  const employeeNavItems = [
    { id: 'emp-dashboard', label: 'My Dashboard', icon: LayoutDashboard },
    { id: 'emp-attendance', label: 'Attendance History', icon: Clock },
    { id: 'emp-leave', label: 'Leave Requests', icon: CalendarCheck },
    { id: 'emp-profile', label: 'My Profile', icon: UserCheck },
  ];

  const navItems = isAdmin ? adminNavItems : employeeNavItems;

  const handleSelect = (id: string) => {
    setActiveTab(id);
    if (setIsMobileOpen) setIsMobileOpen(false);
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div
          onClick={() => setIsMobileOpen?.(false)}
          className="fixed inset-0 z-40 bg-gray-900/40 backdrop-blur-xs lg:hidden"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 left-0 z-40 h-screen w-64 bg-white border-r border-gray-200 transition-transform duration-200 ease-in-out lg:translate-x-0 flex flex-col justify-between ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div>
          {/* Organization Brand Header */}
          <div className="flex items-center gap-3 px-6 py-5 border-b border-gray-100">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold text-lg shadow-xs overflow-hidden shrink-0">
              {org?.logo ? (
                <img src={org.logo} alt="Logo" className="w-full h-full object-cover" />
              ) : (
                <Building className="w-5 h-5" />
              )}
            </div>
            <div className="overflow-hidden">
              <h2 className="text-sm font-bold text-gray-900 truncate">
                {org?.name || user?.orgName || 'Employee Management'}
              </h2>
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-blue-50 text-blue-700 mt-0.5">
                {isAdmin ? 'ADMIN CONSOLE' : 'EMPLOYEE PORTAL'}
              </span>
            </div>
          </div>

          {/* Navigation Items */}
          <nav className="p-4 space-y-1">
            <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-gray-400 mb-2">
              Main Navigation
            </p>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleSelect(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-blue-700 font-semibold border-l-3 border-blue-600'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-blue-600' : 'text-gray-400'}`} />
                    <span>{item.label}</span>
                  </div>
                  {isActive && <ChevronRight className="w-3.5 h-3.5 text-blue-600" />}
                </button>
              );
            })}
          </nav>
        </div>

        {/* User Footer Profile & Logout */}
        <div className="p-4 border-t border-gray-100 bg-gray-50/50">
          <div className="flex items-center justify-between gap-3 p-2 rounded-lg">
            <div className="flex items-center gap-3 overflow-hidden">
              <img
                src={
                  user?.profilePic ||
                  `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.name || 'User'}`
                }
                alt="Avatar"
                className="w-9 h-9 rounded-full object-cover border border-gray-200 bg-white shrink-0"
              />
              <div className="overflow-hidden">
                <p className="text-xs font-semibold text-gray-900 truncate">{user?.name}</p>
                <p className="text-[11px] text-gray-500 truncate">
                  {user?.empId ? user.empId : user?.email}
                </p>
              </div>
            </div>
            <button
              onClick={logout}
              title="Log Out"
              className="p-1.5 rounded-lg text-gray-400 hover:text-rose-600 hover:bg-rose-50 transition-colors shrink-0"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};
