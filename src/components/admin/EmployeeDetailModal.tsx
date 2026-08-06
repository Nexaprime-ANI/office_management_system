import React from 'react';
import { Employee, AttendanceRecord, LeaveRequest } from '../../types/ems';
import { Modal } from '../ui/Modal';
import { Badge } from '../ui/Badge';
import { Mail, Phone, Calendar, MapPin, Building2, Briefcase, Clock, KeyRound } from 'lucide-react';
import { useEms } from '../../context/EmsContext';

interface EmployeeDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  employee: Employee | null;
}

export const EmployeeDetailModal: React.FC<EmployeeDetailModalProps> = ({
  isOpen,
  onClose,
  employee,
}) => {
  const { attendance, leaves, resetEmpPassword } = useEms();

  if (!employee) return null;

  const empAtt = attendance.filter((a) => a.empId === employee.empId);
  const empLeaves = leaves.filter((l) => l.empId === employee.empId);

  // Stats calculation
  const totalDaysWorked = empAtt.filter((a) => a.workedHours > 0 || a.status === 'Completed Shift' || a.status === 'Working').length;
  const totalWorkedHrs = empAtt.reduce((acc, a) => acc + (a.workedHours || 0), 0);
  const avgWorkingHrs = totalDaysWorked > 0 ? (totalWorkedHrs / totalDaysWorked).toFixed(1) : '0.0';
  const totalOvertimeHrs = empAtt.reduce((acc, a) => acc + (a.overtime || 0), 0).toFixed(1);
  const lateEntriesCount = empAtt.filter((a) => a.status === 'Late Entry').length;

  const handleResetPassword = async () => {
    if (confirm(`Reset login password for ${employee.firstName} ${employee.lastName} (${employee.empId})?`)) {
      const res = await resetEmpPassword(employee.id);
      if (res.newPassword) {
        alert(`New password generated for ${employee.empId}: ${res.newPassword}`);
      }
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Employee Profile - ${employee.firstName} ${employee.lastName}`}
      subtitle={`Employee ID: ${employee.empId}`}
      maxWidth="4xl"
    >
      <div className="space-y-6">
        {/* Profile Info Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-5 bg-gray-50 rounded-xl border border-gray-200">
          <div className="flex items-center gap-4">
            <img
              src={employee.profilePic || `https://api.dicebear.com/7.x/avataaars/svg?seed=${employee.firstName}`}
              alt=""
              className="w-16 h-16 rounded-full border-2 border-white shadow-xs object-cover bg-white shrink-0"
            />
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-gray-900">
                  {employee.firstName} {employee.lastName}
                </h2>
                <Badge status={employee.status} />
              </div>
              <p className="text-xs text-gray-600 font-medium mt-0.5 flex items-center gap-2">
                <Building2 className="w-3.5 h-3.5 text-blue-600" /> {employee.departmentName} •{' '}
                <Briefcase className="w-3.5 h-3.5 text-blue-600" /> {employee.designation}
              </p>
              <p className="text-xs text-gray-500 mt-1 flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5" /> Joined {employee.joiningDate}
              </p>
            </div>
          </div>

          <button
            onClick={handleResetPassword}
            className="flex items-center gap-1.5 px-3 py-2 bg-white border border-gray-300 hover:bg-gray-100 text-gray-700 rounded-lg text-xs font-semibold shadow-xs transition-colors"
          >
            <KeyRound className="w-3.5 h-3.5 text-amber-600" />
            Reset Password
          </button>
        </div>

        {/* Contact & Address Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-3 bg-white rounded-lg border border-gray-200">
            <span className="text-gray-400 block font-semibold mb-1">Email Address</span>
            <span className="text-gray-900 font-medium flex items-center gap-1.5 truncate">
              <Mail className="w-3.5 h-3.5 text-gray-400 shrink-0" />
              {employee.email}
            </span>
          </div>

          <div className="p-3 bg-white rounded-lg border border-gray-200">
            <span className="text-gray-400 block font-semibold mb-1">Phone Number</span>
            <span className="text-gray-900 font-medium flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-gray-400 shrink-0" />
              {employee.phone}
            </span>
          </div>

          <div className="p-3 bg-white rounded-lg border border-gray-200">
            <span className="text-gray-400 block font-semibold mb-1">Office Address</span>
            <span className="text-gray-900 font-medium flex items-center gap-1.5 truncate">
              <MapPin className="w-3.5 h-3.5 text-gray-400 shrink-0" />
              {employee.address || 'N/A'}
            </span>
          </div>
        </div>

        {/* Attendance & Work Statistics Summary */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-3.5 bg-blue-50/60 rounded-xl border border-blue-100 text-center">
            <span className="text-[11px] font-semibold text-blue-700 uppercase">Total Days Worked</span>
            <p className="text-xl font-bold text-blue-900 mt-1">{totalDaysWorked}</p>
          </div>

          <div className="p-3.5 bg-emerald-50/60 rounded-xl border border-emerald-100 text-center">
            <span className="text-[11px] font-semibold text-emerald-700 uppercase">Avg Daily Hours</span>
            <p className="text-xl font-bold text-emerald-900 mt-1">{avgWorkingHrs}h</p>
          </div>

          <div className="p-3.5 bg-indigo-50/60 rounded-xl border border-indigo-100 text-center">
            <span className="text-[11px] font-semibold text-indigo-700 uppercase">Total Overtime</span>
            <p className="text-xl font-bold text-indigo-900 mt-1">{totalOvertimeHrs}h</p>
          </div>

          <div className="p-3.5 bg-amber-50/60 rounded-xl border border-amber-100 text-center">
            <span className="text-[11px] font-semibold text-amber-700 uppercase">Late Entries</span>
            <p className="text-xl font-bold text-amber-900 mt-1">{lateEntriesCount}</p>
          </div>
        </div>

        {/* Attendance History Table */}
        <div>
          <h3 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
            <Clock className="w-4 h-4 text-blue-600" />
            Attendance History
          </h3>
          <div className="overflow-x-auto border border-gray-200 rounded-lg">
            <table className="w-full text-left text-xs">
              <thead className="bg-gray-50 border-b border-gray-200 text-gray-500 uppercase font-semibold text-[10px]">
                <tr>
                  <th className="py-2.5 px-3">Date</th>
                  <th className="py-2.5 px-3">Punch In</th>
                  <th className="py-2.5 px-3">Punch Out</th>
                  <th className="py-2.5 px-3">Worked Hours</th>
                  <th className="py-2.5 px-3">Overtime</th>
                  <th className="py-2.5 px-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 font-medium">
                {empAtt.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-4 text-center text-gray-400">
                      No attendance records on file for this employee.
                    </td>
                  </tr>
                ) : (
                  empAtt.map((att) => (
                    <tr key={att.id} className="hover:bg-gray-50/80">
                      <td className="py-2.5 px-3 font-semibold text-gray-900">{att.date}</td>
                      <td className="py-2.5 px-3">
                        {att.punchIn ? new Date(att.punchIn).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '-'}
                      </td>
                      <td className="py-2.5 px-3">
                        {att.punchOut ? new Date(att.punchOut).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '-'}
                      </td>
                      <td className="py-2.5 px-3 font-bold text-gray-900">{att.workedHours}h</td>
                      <td className="py-2.5 px-3 text-emerald-700 font-semibold">{att.overtime > 0 ? `+${att.overtime}h` : '0h'}</td>
                      <td className="py-2.5 px-3">
                        <Badge status={att.status} />
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Leave Requests History */}
        <div>
          <h3 className="text-sm font-bold text-gray-900 mb-3">Leave Requests History</h3>
          <div className="overflow-x-auto border border-gray-200 rounded-lg">
            <table className="w-full text-left text-xs">
              <thead className="bg-gray-50 border-b border-gray-200 text-gray-500 uppercase font-semibold text-[10px]">
                <tr>
                  <th className="py-2.5 px-3">Type</th>
                  <th className="py-2.5 px-3">Dates</th>
                  <th className="py-2.5 px-3">Days</th>
                  <th className="py-2.5 px-3">Reason</th>
                  <th className="py-2.5 px-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 font-medium">
                {empLeaves.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-4 text-center text-gray-400">
                      No leave applications submitted.
                    </td>
                  </tr>
                ) : (
                  empLeaves.map((l) => (
                    <tr key={l.id} className="hover:bg-gray-50/80">
                      <td className="py-2.5 px-3 font-semibold text-gray-900">{l.leaveType}</td>
                      <td className="py-2.5 px-3">
                        {l.fromDate} → {l.toDate}
                      </td>
                      <td className="py-2.5 px-3 font-bold text-gray-900">{l.totalDays}d</td>
                      <td className="py-2.5 px-3 text-gray-600 max-w-xs truncate">{l.reason}</td>
                      <td className="py-2.5 px-3">
                        <Badge status={l.status} />
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Modal>
  );
};
