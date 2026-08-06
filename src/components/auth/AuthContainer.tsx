import React, { useState } from 'react';
import { Building2, User, UserPlus, Shield, ArrowLeft } from 'lucide-react';
import { OrgLoginForm } from './OrgLoginForm';
import { EmpLoginForm } from './EmpLoginForm';
import { OrgRegisterForm } from './OrgRegisterForm';

export const AuthContainer: React.FC<{ onSuccess: () => void }> = ({ onSuccess }) => {
  const [authView, setAuthView] = useState<'landing' | 'emp-login' | 'org-login' | 'org-register'>('landing');

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className={`w-full ${authView === 'org-register' ? 'max-w-2xl' : 'max-w-md'} bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden transition-all duration-300`}>
        
        {/* Header */}
        <div className="bg-white border-b border-gray-100 p-6 text-center relative">
          {authView !== 'landing' && (
            <button 
              onClick={() => setAuthView('landing')}
              className="absolute left-6 top-1/2 -translate-y-1/2 p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-gray-500" />
            </button>
          )}
          <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center text-white mx-auto shadow-xs mb-3">
            <Building2 className="w-6 h-6" />
          </div>
          <h1 className="text-xl font-bold text-gray-900 tracking-tight">Employee Management System</h1>
          <p className="text-xs text-gray-500 mt-1">
            {authView === 'landing' ? 'Select your portal to continue' : 
             authView === 'emp-login' ? 'Employee Portal Login' : 
             authView === 'org-login' ? 'Organization Admin Login' : 
             'Register New Organization'}
          </p>
        </div>

        <div className="p-6">
          {authView === 'landing' && (
            <div className="space-y-4">
              <button 
                onClick={() => setAuthView('emp-login')}
                className="w-full flex items-center p-4 border border-gray-200 rounded-xl hover:border-blue-500 hover:shadow-sm transition-all group text-left"
              >
                <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center mr-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Employee Login</h3>
                  <p className="text-xs text-gray-500 mt-0.5">Access your dashboard, attendance, and leaves</p>
                </div>
              </button>

              <button 
                onClick={() => setAuthView('org-login')}
                className="w-full flex items-center p-4 border border-gray-200 rounded-xl hover:border-indigo-500 hover:shadow-sm transition-all group text-left"
              >
                <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center mr-4 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Admin Login</h3>
                  <p className="text-xs text-gray-500 mt-0.5">Manage your organization's operations</p>
                </div>
              </button>

              <div className="pt-4 border-t border-gray-100">
                <button 
                  onClick={() => setAuthView('org-register')}
                  className="w-full flex items-center p-4 bg-gray-50 border border-gray-200 rounded-xl hover:border-gray-300 hover:bg-gray-100 transition-all text-left"
                >
                  <div className="w-10 h-10 bg-white border border-gray-200 text-gray-600 rounded-lg flex items-center justify-center mr-4">
                    <UserPlus className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Register Organization</h3>
                    <p className="text-xs text-gray-500 mt-0.5">Create a new company workspace</p>
                  </div>
                </button>
              </div>
            </div>
          )}

          {authView === 'org-login' && <OrgLoginForm onSuccess={onSuccess} />}
          {authView === 'emp-login' && <EmpLoginForm onSuccess={onSuccess} />}
          {authView === 'org-register' && (
            <OrgRegisterForm
              onSuccess={onSuccess}
              onSwitchToLogin={() => setAuthView('org-login')}
            />
          )}
        </div>

        <div className="bg-gray-50/50 p-4 border-t border-gray-100 text-center text-[11px] text-gray-400">
          Protected by Enterprise JWT Authentication & Secure Password Encryption
        </div>
      </div>
    </div>
  );
};
