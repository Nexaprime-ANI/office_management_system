import React, { useState, useMemo } from 'react';
import {
  Users,
  UserCheck,
  UserX,
  CalendarCheck,
  Building2,
  Clock,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  BarChart2,
  PieChart as PieIcon,
  Filter,
} from 'lucide-react';
import { StatCard } from '../ui/StatCard';
import { Badge } from '../ui/Badge';
import { useEms } from '../../context/EmsContext';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend,
  AreaChart,
  Area,
} from 'recharts';

export const AdminDashboard: React.FC<{ onNavigate: (tab: string) => void }> = ({ onNavigate }) => {
  const { metrics, todayStatusList, departments, leaves, attendance } = useEms();
  const [statusFilter, setStatusFilter] = useState<string>('ALL');

  // 4. Monthly Attendance Trends (Last 6 Months)
  const monthlyTrendData = useMemo(() => {
    const months: { month: string; rate: number; hours: number }[] = [];
    const now = new Date();
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const monthName = d.toLocaleString('default', { month: 'short' });
      const yearStr = d.getFullYear().toString();
      const monthStr = (d.getMonth() + 1).toString().padStart(2, '0');
      const prefix = `${yearStr}-${monthStr}`;
      
      const monthRecords = attendance.filter(a => a.date.startsWith(prefix));
      
      const distinctDays = new Set(monthRecords.map(a => a.date)).size;
      const expectedPunches = Math.max(distinctDays * (metrics?.totalEmployees || 1), 1);
      const actualPunches = monthRecords.filter(a => a.status === 'Working' || a.status === 'Completed Shift' || a.status === 'Present').length;
      const rate = distinctDays === 0 ? 0 : Math.round((actualPunches / expectedPunches) * 100);
      
      const totalHrs = monthRecords.reduce((sum, a) => sum + (a.workedHours || 0), 0);
      const hours = actualPunches > 0 ? parseFloat((totalHrs / actualPunches).toFixed(1)) : 0;
      
      months.push({ month: monthName, rate, hours });
    }
    return months;
  }, [attendance, metrics]);

  // 5. Weekly Working Hours Distribution (Last 7 Days)
  const weeklyHoursData = useMemo(() => {
    const days: { day: string; regular: number; overtime: number }[] = [];
    const now = new Date();
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
      const dateStr = d.toISOString().split('T')[0];
      const dayName = d.toLocaleString('default', { weekday: 'short' });
      
      const dayRecords = attendance.filter(a => a.date === dateStr);
      let regularSum = 0;
      let overtimeSum = 0;
      
      dayRecords.forEach(a => {
        const hrs = a.workedHours || 0;
        regularSum += Math.min(hrs, 8.0);
        overtimeSum += Math.max(0, hrs - 8.0);
      });
      
      const empCount = Math.max(dayRecords.length, 1);
      days.push({
        day: dayName,
        regular: dayRecords.length > 0 ? parseFloat((regularSum / empCount).toFixed(1)) : 0,
        overtime: dayRecords.length > 0 ? parseFloat((overtimeSum / empCount).toFixed(1)) : 0,
      });
    }
    return days;
  }, [attendance]);

  if (!metrics) {
    return (
      <div className="p-8 text-center text-gray-500 font-medium animate-pulse">
        Loading organization metrics and dashboard statistics...
      </div>
    );
  }

  // Filter today status
  const filteredTodayList = todayStatusList.filter((item) => {
    if (statusFilter === 'ALL') return true;
    return item.status.toUpperCase() === statusFilter.toUpperCase();
  });

  // Recharts Data Sets
  // 1. Attendance Overview
  const attendanceData = [
    { name: 'Present Today', count: metrics.presentToday, fill: '#2563eb' },
    { name: 'Absent Today', count: metrics.absentToday, fill: '#f43f5e' },
    { name: 'On Leave', count: metrics.onLeave, fill: '#a855f7' },
  ];

  // 2. Department Breakdown
  const departmentChartData = departments.map((d, index) => {
    const colors = ['#2563eb', '#3b82f6', '#60a5fa', '#93c5fd', '#bfdbfe', '#dbeafe'];
    return {
      name: d.name,
      value: d.employeeCount,
      color: colors[index % colors.length],
    };
  });

  // 3. Leave Statistics by Type
  const casualCount = leaves.filter((l) => l.leaveType === 'Casual').length;
  const medicalCount = leaves.filter((l) => l.leaveType === 'Medical').length;
  const paidCount = leaves.filter((l) => l.leaveType === 'Paid').length;

  const leaveStatsData = [
    { type: 'Casual Leave', count: casualCount, color: '#3b82f6' },
    { type: 'Medical Leave', count: medicalCount, color: '#f59e0b' },
    { type: 'Paid Leave', count: paidCount, color: '#10b981' },
  ];



  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-xl border border-gray-200 shadow-xs">
        <div>
          <h1 className="text-xl font-bold text-gray-900 tracking-tight">Organization Admin Dashboard</h1>
          <p className="text-xs text-gray-500 mt-1">Real-time attendance, employee operations, and workforce analytics</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => onNavigate('employees')}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold shadow-xs transition-colors"
          >
            + Add Employee
          </button>
          <button
            onClick={() => onNavigate('leaves')}
            className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-lg text-xs font-semibold transition-colors"
          >
            Manage Leaves ({metrics.pendingLeaves})
          </button>
        </div>
      </div>

      {/* KPI Statistic Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Employees"
          value={metrics.totalEmployees}
          subtitle="Active workforce"
          icon={Users}
          iconBgColor="bg-blue-50"
          iconTextColor="text-blue-600"
          onClick={() => onNavigate('employees')}
        />

        <StatCard
          title="Present Today"
          value={metrics.presentToday}
          subtitle={`${metrics.attendancePercentage}% attendance rate`}
          icon={UserCheck}
          iconBgColor="bg-emerald-50"
          iconTextColor="text-emerald-600"
          trend={{ value: '+4.2%', isPositive: true }}
        />

        <StatCard
          title="Absent Today"
          value={metrics.absentToday}
          subtitle="Unexcused or missing punch"
          icon={UserX}
          iconBgColor="bg-rose-50"
          iconTextColor="text-rose-600"
        />

        <StatCard
          title="On Leave"
          value={metrics.onLeave}
          subtitle={`${metrics.pendingLeaves} pending approvals`}
          icon={CalendarCheck}
          iconBgColor="bg-purple-50"
          iconTextColor="text-purple-600"
          onClick={() => onNavigate('leaves')}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Pending Leaves"
          value={metrics.pendingLeaves}
          subtitle="Awaiting decision"
          icon={AlertCircle}
          iconBgColor="bg-amber-50"
          iconTextColor="text-amber-600"
          onClick={() => onNavigate('leaves')}
        />

        <StatCard
          title="Total Departments"
          value={metrics.totalDepartments}
          subtitle="Active operational units"
          icon={Building2}
          iconBgColor="bg-indigo-50"
          iconTextColor="text-indigo-600"
          onClick={() => onNavigate('departments')}
        />

        <StatCard
          title="Avg Working Hours"
          value={`${metrics.averageWorkingHours}h`}
          subtitle="Target: 8.0h / day"
          icon={Clock}
          iconBgColor="bg-teal-50"
          iconTextColor="text-teal-600"
        />

        <StatCard
          title="Attendance Score"
          value={`${metrics.attendancePercentage}%`}
          subtitle="Overall organizational score"
          icon={TrendingUp}
          iconBgColor="bg-blue-50"
          iconTextColor="text-blue-600"
        />
      </div>

      {/* TODAY STATUS PANEL */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-xs p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-gray-100">
          <div>
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-blue-600" />
              Today's Employee Status
            </h2>
            <p className="text-xs text-gray-500 mt-0.5">Instant workforce presence, live timers, and completed shifts</p>
          </div>

          {/* Status Filter Buttons */}
          <div className="flex items-center gap-1.5 overflow-x-auto text-xs">
            {['ALL', 'WORKING', 'COMPLETED SHIFT', 'ON LEAVE', 'ABSENT'].map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 rounded-lg font-medium transition-colors whitespace-nowrap ${
                  statusFilter === st
                    ? 'bg-blue-600 text-white font-semibold'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50 border-y border-gray-100 text-gray-500 uppercase font-semibold text-[11px] tracking-wider">
              <tr>
                <th className="py-3 px-4">Employee</th>
                <th className="py-3 px-4">Department</th>
                <th className="py-3 px-4">Designation</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Punch In Time</th>
                <th className="py-3 px-4">Punch Out Time</th>
                <th className="py-3 px-4">Hours Worked</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 font-medium text-gray-800">
              {filteredTodayList.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-gray-400">
                    No employees matching status filter "{statusFilter}".
                  </td>
                </tr>
              ) : (
                filteredTodayList.map((emp) => (
                  <tr key={emp.empId} className="hover:bg-gray-50/80 transition-colors">
                    <td className="py-3.5 px-4 font-semibold text-gray-900">
                      {emp.empName}{' '}
                      <span className="text-[11px] font-normal text-gray-400">({emp.empId})</span>
                    </td>
                    <td className="py-3.5 px-4">{emp.departmentName}</td>
                    <td className="py-3.5 px-4 text-gray-600">{emp.designation}</td>
                    <td className="py-3.5 px-4">
                      <Badge status={emp.status} />
                    </td>
                    <td className="py-3.5 px-4">
                      {emp.punchIn
                        ? new Date(emp.punchIn).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                        : '-'}
                    </td>
                    <td className="py-3.5 px-4">
                      {emp.punchOut
                        ? new Date(emp.punchOut).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                        : emp.status === 'Working'
                        ? 'In Progress'
                        : '-'}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-gray-900">
                      {emp.workedHours ? `${emp.workedHours}h` : '-'}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* DASHBOARD CHARTS GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 1. Today's Attendance Overview */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-xs space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-gray-100">
            <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
              <BarChart2 className="w-4 h-4 text-blue-600" />
              Attendance Overview
            </h3>
            <span className="text-xs text-gray-400 font-medium">Today's Presence</span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={attendanceData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} allowDecimals={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#ffffff', borderRadius: '8px', borderColor: '#e2e8f0' }}
                />
                <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                  {attendanceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 2. Department Wise Employees */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-xs space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-gray-100">
            <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
              <PieIcon className="w-4 h-4 text-blue-600" />
              Department Distribution
            </h3>
            <span className="text-xs text-gray-400 font-medium">By Employee Count</span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={departmentChartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={4}
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}`}
                >
                  {departmentChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 3. Monthly Attendance Trends */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-xs space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-gray-100">
            <h3 className="text-sm font-bold text-gray-900">Monthly Attendance Rate (%)</h3>
            <span className="text-xs text-gray-400 font-medium">H1 2026 Trend</span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyTrendData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
                <YAxis domain={[80, 100]} stroke="#64748b" fontSize={12} />
                <Tooltip />
                <Line type="monotone" dataKey="rate" stroke="#2563eb" strokeWidth={3} dot={{ r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 4. Weekly Working Hours & Overtime */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-xs space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-gray-100">
            <h3 className="text-sm font-bold text-gray-900">Weekly Working Hours vs Overtime</h3>
            <span className="text-xs text-gray-400 font-medium">Avg Hours / Day</span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weeklyHoursData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="day" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} />
                <Tooltip />
                <Legend />
                <Area type="monotone" dataKey="regular" stackId="1" stroke="#2563eb" fill="#3b82f6" name="Regular Hours" />
                <Area type="monotone" dataKey="overtime" stackId="1" stroke="#10b981" fill="#34d399" name="Overtime" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
