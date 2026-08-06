import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  Employee,
  Department,
  Designation,
  AttendanceRecord,
  LeaveRequest,
  Organization,
  AdminDashboardMetrics,
  TodayEmployeeStatus,
} from '../types/ems';
import { useAuth } from './AuthContext';
import { toast } from 'sonner';

interface EmsContextType {
  employees: Employee[];
  departments: Department[];
  designations: Designation[];
  attendance: AttendanceRecord[];
  leaves: LeaveRequest[];
  org: Organization | null;
  metrics: AdminDashboardMetrics | null;
  todayStatusList: TodayEmployeeStatus[];
  isLoading: boolean;
  refreshAll: () => Promise<void>;
  
  // Actions
  addEmployee: (data: any) => Promise<{ success: boolean; generatedCredentials?: any; error?: string }>;
  editEmployee: (id: string, data: Partial<Employee>) => Promise<boolean>;
  resetEmpPassword: (id: string) => Promise<{ newPassword?: string; error?: string }>;
  
  addDepartment: (data: any) => Promise<boolean>;
  updateDepartment: (id: string, data: any) => Promise<boolean>;
  deleteDepartment: (id: string) => Promise<boolean>;
  
  addDesignation: (data: any) => Promise<boolean>;
  deleteDesignation: (id: string) => Promise<boolean>;
  
  punchIn: () => Promise<boolean>;
  punchOut: () => Promise<boolean>;
  
  requestLeave: (data: any) => Promise<boolean>;
  processLeaveAction: (id: string, status: 'Approved' | 'Rejected', actionReason?: string) => Promise<boolean>;
  
  updateOrgProfile: (data: Partial<Organization>) => Promise<boolean>;
  updateEmpProfile: (data: { phone: string; address: string; profilePic?: string }) => Promise<boolean>;
}

const EmsContext = createContext<EmsContextType | undefined>(undefined);

export const EmsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, token } = useAuth();
  
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [designations, setDesignations] = useState<Designation[]>([]);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [leaves, setLeaves] = useState<LeaveRequest[]>([]);
  const [org, setOrg] = useState<Organization | null>(null);
  const [metrics, setMetrics] = useState<AdminDashboardMetrics | null>(null);
  const [todayStatusList, setTodayStatusList] = useState<TodayEmployeeStatus[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const apiFetch = async (url: string, options: any = {}) => {
    const headers = {
      ...options.headers,
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    };
    return fetch(url, { ...options, headers });
  };

  const refreshAll = useCallback(async () => {
    if (!token) return;
    try {
      setIsLoading(true);
      const [empRes, deptRes, desgRes, attRes, leaveRes, orgRes, metricsRes] = await Promise.all([
        apiFetch('/api/employees'),
        apiFetch('/api/departments'),
        apiFetch('/api/designations'),
        apiFetch('/api/attendance'),
        apiFetch('/api/leaves'),
        apiFetch('/api/org'),
        apiFetch('/api/admin/metrics'),
      ]);

      if (empRes.ok) setEmployees(await empRes.json());
      if (deptRes.ok) setDepartments(await deptRes.json());
      if (desgRes.ok) setDesignations(await desgRes.json());
      if (attRes.ok) setAttendance(await attRes.json());
      if (leaveRes.ok) setLeaves(await leaveRes.json());
      if (orgRes.ok) setOrg(await orgRes.json());
      if (metricsRes.ok) {
        const m = await metricsRes.json();
        setMetrics(m.metrics);
        setTodayStatusList(m.todayStatusList || []);
      }
    } catch (err) {
      console.error('Error refreshing EMS state:', err);
    } finally {
      setIsLoading(false);
    }
  }, [token]);

  useEffect(() => {
    if (token) refreshAll();
  }, [refreshAll, token]);

  // Add Employee
  const addEmployee = async (data: any) => {
    try {
      const res = await apiFetch('/api/employees', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const resData = await res.json();
      if (!res.ok) {
        toast.error(resData.error || 'Failed to add employee');
        return { success: false, error: resData.error };
      }

      toast.success(`Employee ${resData.employee.empId} created successfully!`);
      await refreshAll();
      return { success: true, generatedCredentials: resData.generatedCredentials };
    } catch (err: any) {
      toast.error('Server error adding employee');
      return { success: false, error: err.message };
    }
  };

  // Edit Employee
  const editEmployee = async (id: string, data: Partial<Employee>) => {
    try {
      const res = await apiFetch(`/api/employees/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error('Update failed');
      toast.success('Employee details updated');
      await refreshAll();
      return true;
    } catch (err) {
      toast.error('Error updating employee');
      return false;
    }
  };

  // Reset Employee Password
  const resetEmpPassword = async (id: string) => {
    try {
      const res = await apiFetch(`/api/employees/${id}/reset-password`, {
        method: 'POST',
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      toast.success(`Password reset for ${data.empId}`);
      await refreshAll();
      return { newPassword: data.newPassword };
    } catch (err: any) {
      toast.error(err.message || 'Error resetting password');
      return { error: err.message };
    }
  };

  // Department Actions
  const addDepartment = async (data: any) => {
    try {
      const res = await apiFetch('/api/departments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const d = await res.json();
        toast.error(d.error || 'Failed to add department');
        return false;
      }
      toast.success('Department created');
      await refreshAll();
      return true;
    } catch {
      toast.error('Server error');
      return false;
    }
  };

  const updateDepartment = async (id: string, data: any) => {
    try {
      const res = await apiFetch(`/api/departments/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) return false;
      toast.success('Department updated');
      await refreshAll();
      return true;
    } catch {
      return false;
    }
  };

  const deleteDepartment = async (id: string) => {
    try {
      const res = await apiFetch(`/api/departments/${id}`, { method: 'DELETE' });
      if (!res.ok) return false;
      toast.success('Department removed');
      await refreshAll();
      return true;
    } catch {
      return false;
    }
  };

  // Designation Actions
  const addDesignation = async (data: any) => {
    try {
      const res = await apiFetch('/api/designations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) return false;
      toast.success('Designation added');
      await refreshAll();
      return true;
    } catch {
      return false;
    }
  };

  const deleteDesignation = async (id: string) => {
    try {
      const res = await apiFetch(`/api/designations/${id}`, { method: 'DELETE' });
      if (!res.ok) return false;
      toast.success('Designation removed');
      await refreshAll();
      return true;
    } catch {
      return false;
    }
  };

  // Punch In / Punch Out
  const punchIn = async () => {
    if (!user || !user.empId) return false;
    try {
      const res = await apiFetch('/api/attendance/punch-in', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          empId: user.empId,
          empName: user.name,
          departmentName: user.departmentName || 'General',
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || 'Punch in failed');
        return false;
      }
      toast.success('Punched in successfully! Timer started.');
      await refreshAll();
      return true;
    } catch {
      toast.error('Error recording punch in');
      return false;
    }
  };

  const punchOut = async () => {
    if (!user || !user.empId) return false;
    try {
      const res = await apiFetch('/api/attendance/punch-out', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ empId: user.empId }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || 'Punch out failed');
        return false;
      }
      toast.success(`Punched out! Total shift hours: ${data.workedHours}h`);
      await refreshAll();
      return true;
    } catch {
      toast.error('Error recording punch out');
      return false;
    }
  };

  // Leave Actions
  const requestLeave = async (data: any) => {
    if (!user || !user.empId) return false;
    try {
      const res = await apiFetch('/api/leaves', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data,
          empId: user.empId,
          empName: user.name,
          departmentName: user.departmentName || 'General',
        }),
      });
      const resData = await res.json();
      if (!res.ok) {
        toast.error(resData.error || 'Failed to submit leave request');
        return false;
      }
      toast.success('Leave request submitted to Admin!');
      await refreshAll();
      return true;
    } catch {
      toast.error('Error applying for leave');
      return false;
    }
  };

  const processLeaveAction = async (id: string, status: 'Approved' | 'Rejected', actionReason?: string) => {
    try {
      const res = await apiFetch(`/api/leaves/${id}/action`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status, actionReason }),
      });
      if (!res.ok) throw new Error('Failed to update leave');
      toast.success(`Leave request ${status.toLowerCase()}`);
      await refreshAll();
      return true;
    } catch {
      toast.error('Error updating leave status');
      return false;
    }
  };

  // Profile Updates
  const updateOrgProfile = async (data: Partial<Organization>) => {
    try {
      const res = await apiFetch('/api/org', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) return false;
      toast.success('Organization profile updated');
      await refreshAll();
      return true;
    } catch {
      return false;
    }
  };

  const updateEmpProfile = async (data: { phone: string; address: string; profilePic?: string }) => {
    if (!user || !user.empId) return false;
    const emp = employees.find((e) => e.empId === user.empId);
    if (!emp) return false;
    return editEmployee(emp.id, data);
  };

  return (
    <EmsContext.Provider
      value={{
        employees,
        departments,
        designations,
        attendance,
        leaves,
        org,
        metrics,
        todayStatusList,
        isLoading,
        refreshAll,
        addEmployee,
        editEmployee,
        resetEmpPassword,
        addDepartment,
        updateDepartment,
        deleteDepartment,
        addDesignation,
        deleteDesignation,
        punchIn,
        punchOut,
        requestLeave,
        processLeaveAction,
        updateOrgProfile,
        updateEmpProfile,
      }}
    >
      {children}
    </EmsContext.Provider>
  );
};

export const useEms = () => {
  const context = useContext(EmsContext);
  if (!context) throw new Error('useEms must be used within an EmsProvider');
  return context;
};
