import React, { useState } from 'react';
import {
  UserCheck,
  Building2,
  Briefcase,
  Clock,
  CalendarCheck,
  Plus,
  HeartHandshake,
  ShieldCheck,
  Award,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useEms } from '../../context/EmsContext';
import { PunchCard } from './PunchCard';
import { LeaveRequestModal } from './LeaveRequestModal';
import { Badge } from '../ui/Badge';

export const EmployeeDashboard: React.FC = () => {
  const { user } = useAuth();
  const { employees, attendance, leaves } = useEms();

  const [isLeaveModalOpen, setIsLeaveModalOpen] = useState(false);

  // Find active employee details
  const empProfile = employees.find((e) => e.empId === user?.empId);
  const empAttendance = attendance.filter((a) => a.empId === user?.empId);
  const empLeaves = leaves.filter((l) => l.empId === user?.empId);

  const leaveBal = empProfile?.leaveBalance || { casual: 12, medical: 10, paid: 15 };

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <img
            src={
              user?.profilePic ||
              `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.name || 'Emp'}`
            }
            alt=""
            className="w-14 h-14 rounded-full border-2 border-white shadow-xs object-cover bg-white shrink-0"
          />
          <div>
            <h1 className="text-xl font-bold text-gray-900 tracking-tight">
              Welcome back, {user?.name}!
            </h1>
            <p className="text-xs text-gray-500 mt-1 flex items-center gap-3">
              <span className="flex items-center gap-1 text-gray-700 font-semibold">
                <Building2 className="w-3.5 h-3.5 text-blue-600" /> {user?.departmentName || 'General'}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1 text-gray-700 font-semibold">
                <Briefcase className="w-3.5 h-3.5 text-blue-600" /> {user?.designation || 'Employee'}
              </span>
              <span>•</span>
              <span className="text-blue-700 font-bold uppercase tracking-wider">{user?.empId}</span>
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsLeaveModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold shadow-xs transition-colors shrink-0"
        >
          <Plus className="w-4 h-4" />
          Apply for Leave
        </button>
      </div>

      {/* Attendance Live Punch Card */}
      <PunchCard />

      {/* Leave Request Modal */}
      <LeaveRequestModal
        isOpen={isLeaveModalOpen}
        onClose={() => setIsLeaveModalOpen(false)}
      />
    </div>
  );
};
