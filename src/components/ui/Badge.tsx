import React from 'react';
import { AttendanceStatus, LeaveStatus } from '../../types/ems';

interface BadgeProps {
  status: AttendanceStatus | LeaveStatus | 'Active' | 'Inactive' | string;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ status, className = '' }) => {
  let colorStyle = 'bg-gray-100 text-gray-700 border-gray-200';

  switch (status) {
    case 'Working':
    case 'Present':
    case 'Approved':
    case 'Active':
      colorStyle = 'bg-emerald-50 text-emerald-700 border-emerald-200';
      break;
    case 'Completed Shift':
      colorStyle = 'bg-blue-50 text-blue-700 border-blue-200';
      break;
    case 'Absent':
    case 'Rejected':
    case 'Inactive':
      colorStyle = 'bg-rose-50 text-rose-700 border-rose-200';
      break;
    case 'On Leave':
    case 'Late Entry':
      colorStyle = 'bg-purple-50 text-purple-700 border-purple-200';
      break;
    case 'Pending':
      colorStyle = 'bg-amber-50 text-amber-700 border-amber-200';
      break;
    default:
      colorStyle = 'bg-gray-50 text-gray-700 border-gray-200';
      break;
  }

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${colorStyle} ${className}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current mr-1.5 opacity-75"></span>
      {status}
    </span>
  );
};
