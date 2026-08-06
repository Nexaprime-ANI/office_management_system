import React, { useState } from 'react';
import { CalendarCheck, Plus } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useEms } from '../../context/EmsContext';
import { Badge } from '../ui/Badge';
import { LeaveRequestModal } from './LeaveRequestModal';

export const EmployeeLeave: React.FC = () => {
  const { user } = useAuth();
  const { employees, leaves } = useEms();
  const [isLeaveModalOpen, setIsLeaveModalOpen] = useState(false);

  const empProfile = employees.find((e) => e.empId === user?.empId);
  const empLeaves = leaves.filter((l) => l.empId === user?.empId).sort((a, b) => new Date(b.appliedOn).getTime() - new Date(a.appliedOn).getTime());
  const leaveBal = empProfile?.leaveBalance || { casual: 0, medical: 0, paid: 0 };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-xl border border-gray-200 shadow-xs">
        <div>
          <h1 className="text-xl font-bold text-gray-900 tracking-tight flex items-center gap-2">
            <CalendarCheck className="w-5 h-5 text-blue-600" />
            Leave Management
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Check balances and apply for time off
          </p>
        </div>
        <button
          onClick={() => setIsLeaveModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold shadow-xs transition-colors shrink-0"
        >
          <Plus className="w-4 h-4" />
          Apply for Leave
        </button>
      </div>

      <div>
        <h2 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
          <CalendarCheck className="w-4 h-4 text-blue-600" />
          Leave Allowance Balance
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold text-gray-500 uppercase">Casual Leave</span>
              <h3 className="text-2xl font-bold text-gray-900 mt-1">{leaveBal.casual} Days</h3>
              <p className="text-[11px] text-gray-400 mt-0.5">Remaining this year</p>
            </div>
            <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
              CL
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold text-gray-500 uppercase">Medical Leave</span>
              <h3 className="text-2xl font-bold text-gray-900 mt-1">{leaveBal.medical} Days</h3>
              <p className="text-[11px] text-gray-400 mt-0.5">Remaining this year</p>
            </div>
            <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
              ML
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold text-gray-500 uppercase">Paid Leave</span>
              <h3 className="text-2xl font-bold text-gray-900 mt-1">{leaveBal.paid} Days</h3>
              <p className="text-[11px] text-gray-400 mt-0.5">Remaining this year</p>
            </div>
            <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
              PL
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-xs overflow-hidden">
        <div className="p-5 border-b border-gray-100">
          <h3 className="text-sm font-bold text-gray-900">Leave History</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50 border-b border-gray-200 text-gray-500 uppercase font-semibold text-[10px]">
              <tr>
                <th className="py-3 px-4">Applied On</th>
                <th className="py-3 px-4">Type</th>
                <th className="py-3 px-4">Dates</th>
                <th className="py-3 px-4">Days</th>
                <th className="py-3 px-4">Reason</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 font-medium">
              {empLeaves.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-gray-400">
                    No leave requests submitted.
                  </td>
                </tr>
              ) : (
                empLeaves.map((l) => (
                  <tr key={l.id} className="hover:bg-gray-50/80">
                    <td className="py-3.5 px-4 font-semibold text-gray-900">{l.appliedOn}</td>
                    <td className="py-3.5 px-4 font-semibold text-blue-600">{l.leaveType}</td>
                    <td className="py-3.5 px-4 text-gray-600">
                      {l.fromDate} → {l.toDate}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-gray-900">
                      {l.totalDays}d
                      {l.totalDays === 0.5 && <span className="ml-1 text-[10px] font-semibold text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded">Half Day</span>}
                    </td>
                    <td className="py-3.5 px-4 text-gray-500 max-w-[200px] truncate" title={l.reason}>
                      {l.reason}
                    </td>
                    <td className="py-3.5 px-4">
                      <Badge status={l.status} />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <LeaveRequestModal
        isOpen={isLeaveModalOpen}
        onClose={() => setIsLeaveModalOpen(false)}
      />
    </div>
  );
};
