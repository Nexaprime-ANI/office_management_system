import React, { useState, useEffect } from 'react';
import { Calendar, FileText, AlertCircle } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { useEms } from '../../context/EmsContext';
import { useAuth } from '../../context/AuthContext';
import { LeaveType } from '../../types/ems';

interface LeaveRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LeaveRequestModal: React.FC<LeaveRequestModalProps> = ({ isOpen, onClose }) => {
  const { requestLeave, attendance } = useEms();
  const { user } = useAuth();

  const todayStr = new Date().toISOString().split('T')[0];
  const [leaveType, setLeaveType] = useState<LeaveType>('Casual');
  const [reason, setReason] = useState('');
  const [fromDate, setFromDate] = useState(todayStr);
  const [toDate, setToDate] = useState(todayStr);
  const [calculatedDays, setCalculatedDays] = useState(1);
  const [isHalfDay, setIsHalfDay] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isHalfDay) {
      if (toDate !== fromDate) setToDate(fromDate);
      setCalculatedDays(0.5);
    } else if (fromDate && toDate) {
      const start = new Date(fromDate);
      const end = new Date(toDate);
      const diffTime = Math.abs(end.getTime() - start.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
      setCalculatedDays(isNaN(diffDays) || diffDays < 1 ? 1 : diffDays);
    }
  }, [fromDate, toDate, isHalfDay]);

  const isPunchedInForSelectedDate = attendance.some(
    (a) => a.empId === user?.empId && a.date === fromDate
  );
  
  const hasConflict = isPunchedInForSelectedDate && !isHalfDay;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reason || reason.trim().length < 5) {
      alert('Please enter a valid reason for your leave request (at least 5 characters).');
      return;
    }

    setLoading(true);
    const success = await requestLeave({ leaveType, reason, fromDate, toDate, isHalfDay });
    setLoading(false);

    if (success) {
      setReason('');
      setIsHalfDay(false);
      onClose();
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Apply for Leave"
      subtitle="Submit casual, medical, or paid leave request to HR Admin"
      maxWidth="md"
    >
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        <div>
          <label className="block font-semibold text-gray-700 mb-1">Leave Type *</label>
          <div className="grid grid-cols-3 gap-2">
            {(['Casual', 'Medical', 'Paid'] as LeaveType[]).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setLeaveType(type)}
                className={`py-2 rounded-lg text-xs font-semibold border transition-all ${
                  leaveType === type
                    ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                    : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
                }`}
              >
                {type} Leave
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-semibold text-gray-700 mb-1">From Date *</label>
            <input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              className="w-full border border-gray-200 rounded-lg p-2.5 text-xs focus:ring-2 focus:ring-blue-600 outline-none"
              required
            />
          </div>

          <div>
            <label className="block font-semibold text-gray-700 mb-1">To Date *</label>
            <input
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              disabled={isHalfDay}
              className={`w-full border border-gray-200 rounded-lg p-2.5 text-xs focus:ring-2 focus:ring-blue-600 outline-none ${isHalfDay ? 'bg-gray-100 text-gray-500 cursor-not-allowed' : ''}`}
              required
            />
          </div>
        </div>

        <label className="flex items-center gap-2 cursor-pointer w-fit">
          <input 
            type="checkbox" 
            checked={isHalfDay} 
            onChange={(e) => setIsHalfDay(e.target.checked)} 
            className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 border-gray-300"
          />
          <span className="text-xs font-semibold text-gray-700">Request Half Day (After 2 PM)</span>
        </label>
        
        {hasConflict && (
          <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg flex gap-2 text-amber-800">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <p className="text-xs font-medium">
              You are already punched in for the selected date. You must punch out to submit a full day leave, or select a Half Day leave instead.
            </p>
          </div>
        )}

        <div className="p-3 bg-blue-50 border border-blue-100 rounded-lg flex items-center justify-between text-xs font-semibold text-blue-900">
          <span>Total Calculated Duration:</span>
          <span className="text-sm font-bold text-blue-700">{calculatedDays} Day(s)</span>
        </div>

        <div>
          <label className="block font-semibold text-gray-700 mb-1">Reason for Leave *</label>
          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Detailed reason for your absence..."
            className="w-full border border-gray-200 rounded-lg p-2.5 text-xs focus:ring-2 focus:ring-blue-600 outline-none h-24 resize-none"
            required
          />
        </div>

        <div className="pt-3 flex justify-end gap-2 border-t border-gray-100">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 border border-gray-200 hover:bg-gray-100 rounded-lg text-gray-700 font-semibold"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading || hasConflict}
            className={`px-4 py-2 rounded-lg font-semibold shadow-xs text-white ${
              loading || hasConflict ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
            }`}
          >
            {loading ? 'Submitting...' : 'Submit Leave Request'}
          </button>
        </div>
      </form>
    </Modal>
  );
};
