import React from 'react';
import { Clock } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useEms } from '../../context/EmsContext';
import { Badge } from '../ui/Badge';

export const EmployeeAttendance: React.FC = () => {
  const { user } = useAuth();
  const { attendance } = useEms();

  const empAttendance = attendance.filter((a) => a.empId === user?.empId).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-xl border border-gray-200 shadow-xs">
        <div>
          <h1 className="text-xl font-bold text-gray-900 tracking-tight flex items-center gap-2">
            <Clock className="w-5 h-5 text-blue-600" />
            Attendance History
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Complete record of your daily punches and hours worked
          </p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50 border-b border-gray-200 text-gray-500 uppercase font-semibold text-[10px]">
              <tr>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Punch In Time</th>
                <th className="py-3 px-4">Punch Out Time</th>
                <th className="py-3 px-4">Hours Worked</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 font-medium">
              {empAttendance.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-gray-400">
                    No attendance history recorded yet.
                  </td>
                </tr>
              ) : (
                empAttendance.map((att) => (
                  <tr key={att.id} className="hover:bg-gray-50/80">
                    <td className="py-3.5 px-4 font-semibold text-gray-900">{att.date}</td>
                    <td className="py-3.5 px-4">
                      {att.punchIn ? new Date(att.punchIn).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '-'}
                    </td>
                    <td className="py-3.5 px-4">
                      {att.punchOut ? new Date(att.punchOut).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '-'}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-gray-900">{att.workedHours}h</td>
                    <td className="py-3.5 px-4">
                      <Badge status={att.status} />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
