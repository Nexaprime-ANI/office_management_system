import React, { useState, useEffect } from 'react';
import { Play, Square, Clock, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';
import { useEms } from '../../context/EmsContext';
import { useAuth } from '../../context/AuthContext';

export const PunchCard: React.FC = () => {
  const { user } = useAuth();
  const { attendance, punchIn, punchOut } = useEms();

  const [timerStr, setTimerStr] = useState<string>('00:00:00');
  const [loading, setLoading] = useState(false);

  const todayStr = new Date().toISOString().split('T')[0];
  const empAttRecords = attendance.filter((a) => a.empId === user?.empId);
  const todayRecord = empAttRecords.find((a) => a.date === todayStr);

  const isWorking = todayRecord && todayRecord.status === 'Working' && !todayRecord.punchOut;
  const isShiftCompleted = todayRecord && todayRecord.status === 'Completed Shift';

  // Live Timer Effect when Working
  useEffect(() => {
    let interval: any = null;
    if (isWorking && todayRecord?.punchIn) {
      const startTime = new Date(todayRecord.punchIn).getTime();

      const updateTimer = () => {
        const now = new Date().getTime();
        const diffMs = Math.max(0, now - startTime);

        const hrs = Math.floor(diffMs / (1000 * 60 * 60));
        const mins = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
        const secs = Math.floor((diffMs % (1000 * 60)) / 1000);

        setTimerStr(
          `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
        );
      };

      updateTimer();
      interval = setInterval(updateTimer, 1000);
    } else {
      setTimerStr('00:00:00');
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isWorking, todayRecord?.punchIn]);

  const handlePunchIn = async () => {
    setLoading(true);
    await punchIn();
    setLoading(false);
  };

  const handlePunchOut = async () => {
    setLoading(true);
    await punchOut();
    setLoading(false);
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-xs space-y-5">
      <div className="flex items-center justify-between border-b border-gray-100 pb-3">
        <div>
          <h2 className="text-base font-bold text-gray-900 flex items-center gap-2">
            <Clock className="w-5 h-5 text-blue-600" />
            Attendance Punch Terminal
          </h2>
          <p className="text-xs text-gray-500 mt-0.5">8-hour standard workday tracking & live overtime engine</p>
        </div>

        <div>
          {isWorking ? (
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
              <span className="w-2 h-2 rounded-full bg-emerald-600 animate-ping mr-2" />
              Active Shift
            </span>
          ) : isShiftCompleted ? (
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">
              <CheckCircle2 className="w-3.5 h-3.5 mr-1.5" /> Shift Completed
            </span>
          ) : (
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-700 border border-gray-200">
              Not Punched In
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-gray-50 p-5 rounded-xl border border-gray-200/80">
        {/* Digital Timer Clock Display */}
        <div className="text-center md:text-left">
          <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">
            {isWorking ? 'Current Session Timer' : 'Workday Counter'}
          </span>
          <div className="text-3xl sm:text-4xl font-mono font-bold text-gray-900 mt-1 tracking-tight">
            {isWorking ? timerStr : todayRecord?.workedHours ? `${todayRecord.workedHours}h Worked` : '00:00:00'}
          </div>
          <p className="text-xs text-gray-500 mt-1">
            {todayRecord?.punchIn
              ? `Punched in at ${new Date(todayRecord.punchIn).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
              : 'Click Punch In to record your daily shift'}
          </p>
        </div>

        {/* Action Button */}
        <div>
          {!todayRecord ? (
            <button
              onClick={handlePunchIn}
              disabled={loading}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-sm flex items-center gap-2 shadow-sm transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <Play className="w-4 h-4 fill-current" />
              {loading ? 'Recording...' : 'Punch In Now'}
            </button>
          ) : isWorking ? (
            <button
              onClick={handlePunchOut}
              disabled={loading}
              className="px-6 py-3 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl text-sm flex items-center gap-2 shadow-sm transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <Square className="w-4 h-4 fill-current" />
              {loading ? 'Recording...' : 'Punch Out Shift'}
            </button>
          ) : (
            <div className="text-right">
              <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-lg inline-block">
                Completed Today ({todayRecord.workedHours}h)
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Summary Stats after Punch Out */}
      {todayRecord && todayRecord.punchOut && (
        <div className="grid grid-cols-3 gap-3 text-xs pt-1">
          <div className="p-3 bg-white rounded-lg border border-gray-200 text-center">
            <span className="text-gray-400 block font-semibold">Regular Hours</span>
            <span className="text-sm font-bold text-gray-900 mt-0.5 block">{todayRecord.regularHours} Hours</span>
          </div>

          <div className="p-3 bg-white rounded-lg border border-gray-200 text-center">
            <span className="text-gray-400 block font-semibold">Overtime</span>
            <span className="text-sm font-bold text-emerald-700 mt-0.5 block">+{todayRecord.overtime} Hours</span>
          </div>

          <div className="p-3 bg-white rounded-lg border border-gray-200 text-center">
            <span className="text-gray-400 block font-semibold">Total Shift</span>
            <span className="text-sm font-bold text-blue-700 mt-0.5 block">{todayRecord.workedHours} Hours</span>
          </div>
        </div>
      )}
    </div>
  );
};
