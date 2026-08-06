import React, { useState, useEffect } from 'react';
import { Search, Menu, Clock, User, Shield, Building2, ChevronDown, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useEms } from '../../context/EmsContext';

interface TopNavbarProps {
  onMenuClick: () => void;
  onSearchSelect?: (type: 'employee' | 'department', id: string) => void;
}

export const TopNavbar: React.FC<TopNavbarProps> = ({ onMenuClick, onSearchSelect }) => {
  const { user } = useAuth();
  const { employees, departments, attendance } = useEms();

  const [currentTime, setCurrentTime] = useState<string>('');
  const [currentDate, setCurrentDate] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
      );
      setCurrentDate(
        now.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })
      );
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  // Filtered search results for Global Search
  const filteredEmployees = searchQuery.trim()
    ? employees.filter(
        (e) =>
          `${e.firstName} ${e.lastName}`.toLowerCase().includes(searchQuery.toLowerCase()) ||
          e.empId.toLowerCase().includes(searchQuery.toLowerCase()) ||
          e.departmentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          e.designation.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const filteredDepartments = searchQuery.trim()
    ? departments.filter((d) => d.name.toLowerCase().includes(searchQuery.toLowerCase()) || d.code.toLowerCase().includes(searchQuery.toLowerCase()))
    : [];

  const todayStr = new Date().toISOString().split('T')[0];
  const activeEmpPunch = user?.empId
    ? attendance.find((a) => a.empId === user.empId && a.date === todayStr && !a.punchOut)
    : null;

  return (
    <header className="sticky top-0 z-30 h-16 bg-white border-b border-gray-200 px-4 lg:px-8 flex items-center justify-between gap-4">
      {/* Left Menu Toggle & Global Search */}
      <div className="flex items-center gap-3 flex-1 max-w-xl">
        <button
          onClick={onMenuClick}
          className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 lg:hidden shrink-0"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Global Search Bar */}
        <div className="relative w-full">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setIsSearchOpen(true);
              }}
              onFocus={() => setIsSearchOpen(true)}
              placeholder="Search employee by name, ID, or department..."
              className="w-full bg-gray-50 hover:bg-gray-100/80 focus:bg-white text-sm text-gray-900 rounded-lg pl-10 pr-4 py-2 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
            />
          </div>

          {/* Search Dropdown */}
          {isSearchOpen && searchQuery.trim() !== '' && (
            <div className="absolute left-0 right-0 top-11 bg-white border border-gray-200 rounded-xl shadow-lg z-50 overflow-hidden max-h-80 overflow-y-auto">
              {filteredEmployees.length === 0 && filteredDepartments.length === 0 ? (
                <div className="p-4 text-xs text-gray-500 text-center">No matching employees or departments found.</div>
              ) : (
                <div className="p-2 space-y-2">
                  {filteredEmployees.length > 0 && (
                    <div>
                      <p className="px-3 py-1 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Employees</p>
                      {filteredEmployees.map((emp) => (
                        <div
                          key={emp.id}
                          onClick={() => {
                            setIsSearchOpen(false);
                            setSearchQuery('');
                            if (onSearchSelect) onSearchSelect('employee', emp.id);
                          }}
                          className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-blue-50 cursor-pointer transition-colors"
                        >
                          <img
                            src={emp.profilePic || `https://api.dicebear.com/7.x/avataaars/svg?seed=${emp.firstName}`}
                            alt=""
                            className="w-7 h-7 rounded-full bg-gray-100 object-cover"
                          />
                          <div>
                            <p className="text-xs font-semibold text-gray-900">
                              {emp.firstName} {emp.lastName} <span className="text-gray-400 font-normal">({emp.empId})</span>
                            </p>
                            <p className="text-[11px] text-gray-500">
                              {emp.departmentName} • {emp.designation}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {filteredDepartments.length > 0 && (
                    <div>
                      <p className="px-3 py-1 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Departments</p>
                      {filteredDepartments.map((dept) => (
                        <div
                          key={dept.id}
                          onClick={() => {
                            setIsSearchOpen(false);
                            setSearchQuery('');
                            if (onSearchSelect) onSearchSelect('department', dept.id);
                          }}
                          className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-blue-50 cursor-pointer transition-colors"
                        >
                          <div className="w-7 h-7 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs">
                            <Building2 className="w-3.5 h-3.5" />
                          </div>
                          <div>
                            <p className="text-xs font-semibold text-gray-900">{dept.name}</p>
                            <p className="text-[11px] text-gray-500">Code: {dept.code}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Right Navbar Widgets */}
      <div className="flex items-center gap-4 shrink-0">
        {/* Punch In Active Badge for Employee */}
        {activeEmpPunch && (
          <div className="hidden sm:flex items-center gap-2 bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1.5 rounded-lg text-xs font-semibold">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 animate-pulse" />
            <span>Punched In</span>
          </div>
        )}

        {/* Live Date & Digital Clock Widget */}
        <div className="hidden md:flex flex-col items-end border-r border-gray-200 pr-4">
          <div className="flex items-center gap-1.5 text-xs font-bold text-gray-900">
            <Clock className="w-3.5 h-3.5 text-blue-600" />
            <span>{currentTime}</span>
          </div>
          <span className="text-[10px] text-gray-500 font-medium">{currentDate}</span>
        </div>

        {/* User Info Capsule */}
        <div className="flex items-center gap-3 pl-1">
          <img
            src={
              user?.profilePic ||
              `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.name || 'User'}`
            }
            alt="User"
            className="w-9 h-9 rounded-full border border-gray-200 bg-white object-cover shadow-xs"
          />
          <div className="hidden sm:block text-left">
            <p className="text-xs font-bold text-gray-900 leading-tight">{user?.name}</p>
            <p className="text-[10px] text-gray-500 font-medium">
              {user?.role === 'ADMIN' ? 'Org Administrator' : `${user?.designation || 'Employee'}`}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
};
