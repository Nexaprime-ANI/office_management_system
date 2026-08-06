'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '../src/context/AuthContext';
import { Sidebar } from '../src/components/layout/Sidebar';
import { TopNavbar } from '../src/components/layout/TopNavbar';
import { AuthContainer } from '../src/components/auth/AuthContainer';
import { AdminDashboard } from '../src/components/admin/AdminDashboard';
import { EmployeeList } from '../src/components/admin/EmployeeList';
import { DepartmentManager } from '../src/components/admin/DepartmentManager';
import { DesignationManager } from '../src/components/admin/DesignationManager';
import { AdminLeavePanel } from '../src/components/admin/AdminLeavePanel';
import { AdminProfile } from '../src/components/admin/AdminProfile';
import { EmployeeDashboard } from '../src/components/employee/EmployeeDashboard';
import { EmployeeProfile } from '../src/components/employee/EmployeeProfile';
import { EmployeeAttendance } from '../src/components/employee/EmployeeAttendance';
import { EmployeeLeave } from '../src/components/employee/EmployeeLeave';

export default function Page() {
  const { user, isLoading } = useAuth();
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [isMobileOpen, setIsMobileOpen] = useState<boolean>(false);

  useEffect(() => {
    if (user) {
      setActiveTab(user.role === 'ADMIN' ? 'dashboard' : 'emp-dashboard');
    }
  }, [user]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-4">
        <div className="text-center space-y-3">
          <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs font-semibold text-gray-600">Initializing Employee Management System...</p>
        </div>
      </div>
    );
  }

  // Route Guard: Not Logged In
  if (!user) {
    return <AuthContainer onSuccess={() => {}} />;
  }

  const isAdmin = user.role === 'ADMIN';

  const handleGlobalSearchSelect = (type: 'employee' | 'department', id: string) => {
    if (isAdmin) {
      if (type === 'employee') setActiveTab('employees');
      if (type === 'department') setActiveTab('departments');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
      />

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        <TopNavbar
          onMenuClick={() => setIsMobileOpen(true)}
          onSearchSelect={handleGlobalSearchSelect}
        />

        <main className="flex-1 p-4 lg:p-8 max-w-7xl w-full mx-auto">
          {/* Admin Routes */}
          {isAdmin ? (
            <>
              {activeTab === 'dashboard' && <AdminDashboard onNavigate={setActiveTab} />}
              {activeTab === 'employees' && <EmployeeList />}
              {activeTab === 'departments' && <DepartmentManager />}
              {activeTab === 'leaves' && <AdminLeavePanel />}
              {activeTab === 'settings' && <AdminProfile />}
            </>
          ) : (
            /* Employee Routes */
            <>
              {activeTab === 'emp-dashboard' && <EmployeeDashboard />}
              {activeTab === 'emp-attendance' && <EmployeeAttendance />}
              {activeTab === 'emp-leave' && <EmployeeLeave />}
              {activeTab === 'emp-profile' && <EmployeeProfile />}
            </>
          )}
        </main>
      </div>
    </div>
  );
}
