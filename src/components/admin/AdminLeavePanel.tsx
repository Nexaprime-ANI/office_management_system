import React, { useState } from 'react';
import { CalendarCheck, Check, X, MessageSquare, AlertCircle } from 'lucide-react';
import { useEms } from '../../context/EmsContext';
import { LeaveRequest } from '../../types/ems';
import { Badge } from '../ui/Badge';
import { Modal } from '../ui/Modal';

export const AdminLeavePanel: React.FC = () => {
  const { leaves, processLeaveAction } = useEms();
  const [filterStatus, setFilterStatus] = useState<string>('ALL');

  const [actionModal, setActionModal] = useState<{
    open: boolean;
    leave?: LeaveRequest;
    type?: 'Approved' | 'Rejected';
    comment?: string;
  }>({ open: false });

  const filteredLeaves = leaves.filter((l) => {
    if (filterStatus === 'ALL') return true;
    return l.status.toUpperCase() === filterStatus.toUpperCase();
  });

  const handleOpenAction = (leave: LeaveRequest, type: 'Approved' | 'Rejected') => {
    setActionModal({
      open: true,
      leave,
      type,
      comment: type === 'Approved' ? 'Approved by HR Administrator.' : 'Rejected due to operational constraints.',
    });
  };

  const handleConfirmAction = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!actionModal.leave || !actionModal.type) return;
    await processLeaveAction(actionModal.leave.id, actionModal.type, actionModal.comment);
    setActionModal({ open: false });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-xl border border-gray-200 shadow-xs">
        <div>
          <h1 className="text-xl font-bold text-gray-900 tracking-tight flex items-center gap-2">
            <CalendarCheck className="w-5 h-5 text-blue-600" />
            Admin Leave Approval Panel
          </h1>
          <p className="text-xs text-gray-500 mt-1">Review, approve, or reject leave applications submitted by organization employees</p>
        </div>

        {/* Filter Buttons */}
        <div className="flex items-center gap-1.5 bg-gray-100 p-1 rounded-lg text-xs font-semibold">
          {['ALL', 'PENDING', 'APPROVED', 'REJECTED'].map((st) => (
            <button
              key={st}
              onClick={() => setFilterStatus(st)}
              className={`px-3 py-1.5 rounded-md transition-colors ${
                filterStatus === st
                  ? 'bg-white text-blue-600 shadow-xs'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Leave Requests Table */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50 border-b border-gray-200 text-gray-500 uppercase font-semibold text-[10px] tracking-wider">
              <tr>
                <th className="py-3.5 px-4">Employee</th>
                <th className="py-3.5 px-4">Department</th>
                <th className="py-3.5 px-4">Leave Type</th>
                <th className="py-3.5 px-4">Dates</th>
                <th className="py-3.5 px-4">Duration</th>
                <th className="py-3.5 px-4">Reason</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 font-medium text-gray-800">
              {filteredLeaves.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-gray-400">
                    No leave requests matching status "{filterStatus}".
                  </td>
                </tr>
              ) : (
                filteredLeaves.map((leave) => (
                  <tr key={leave.id} className="hover:bg-gray-50/80 transition-colors">
                    <td className="py-3.5 px-4">
                      <p className="font-bold text-gray-900">{leave.empName}</p>
                      <p className="text-[11px] text-gray-400 font-normal">{leave.empId}</p>
                    </td>
                    <td className="py-3.5 px-4 font-medium text-gray-700">{leave.departmentName}</td>
                    <td className="py-3.5 px-4 font-semibold text-blue-700">{leave.leaveType} Leave</td>
                    <td className="py-3.5 px-4 font-medium text-gray-700">
                      {leave.fromDate} → {leave.toDate}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-gray-900">{leave.totalDays} Days</td>
                    <td className="py-3.5 px-4 text-gray-600 max-w-xs truncate" title={leave.reason}>
                      {leave.reason}
                    </td>
                    <td className="py-3.5 px-4">
                      <Badge status={leave.status} />
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      {leave.status === 'Pending' ? (
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => handleOpenAction(leave, 'Approved')}
                            className="p-1.5 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
                            title="Approve Leave"
                          >
                            <Check className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleOpenAction(leave, 'Rejected')}
                            className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                            title="Reject Leave"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <span className="text-[11px] text-gray-400 font-normal italic">Decided</span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Action Modal */}
      <Modal
        isOpen={actionModal.open}
        onClose={() => setActionModal({ open: false })}
        title={`${actionModal.type} Leave Request`}
        subtitle={`Employee: ${actionModal.leave?.empName} (${actionModal.leave?.totalDays} days)`}
        maxWidth="md"
      >
        <form onSubmit={handleConfirmAction} className="space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-gray-700 mb-1">
              Admin Comments / Reason for Decision
            </label>
            <textarea
              value={actionModal.comment}
              onChange={(e) => setActionModal({ ...actionModal, comment: e.target.value })}
              className="w-full border border-gray-200 rounded-lg p-2.5 text-xs focus:ring-2 focus:ring-blue-600 outline-none h-24 resize-none"
              placeholder="Provide context or explanation for approval/rejection..."
            />
          </div>

          <div className="pt-3 flex justify-end gap-2 border-t border-gray-100">
            <button
              type="button"
              onClick={() => setActionModal({ open: false })}
              className="px-4 py-2 border border-gray-200 hover:bg-gray-100 rounded-lg text-gray-700 font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className={`px-4 py-2 text-white font-semibold rounded-lg shadow-xs ${
                actionModal.type === 'Approved' ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-rose-600 hover:bg-rose-700'
              }`}
            >
              Confirm {actionModal.type}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
