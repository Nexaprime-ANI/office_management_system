import React, { useState } from 'react';
import { User, Phone, MapPin, Image, Save, Lock, Building2, Briefcase, Calendar } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useEms } from '../../context/EmsContext';
import { toast } from 'sonner';

export const EmployeeProfile: React.FC = () => {
  const { user, updateUserSession } = useAuth();
  const { employees, updateEmpProfile } = useEms();

  const empRecord = employees.find((e) => e.empId === user?.empId);

  const [formData, setFormData] = useState({
    phone: empRecord?.phone || '+1 (555) 000-0000',
    address: empRecord?.address || '',
    profilePic: empRecord?.profilePic || user?.profilePic || '',
  });

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const success = await updateEmpProfile(formData);
    setLoading(false);
    if (success) {
      updateUserSession({ profilePic: formData.profilePic });
      toast.success('Your profile details have been saved');
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-xs flex items-center gap-4">
        <img
          src={
            formData.profilePic ||
            `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.name || 'User'}`
          }
          alt=""
          className="w-16 h-16 rounded-full border-2 border-white shadow-xs object-cover bg-white shrink-0"
        />
        <div>
          <h1 className="text-xl font-bold text-gray-900 tracking-tight">{user?.name}</h1>
          <p className="text-xs text-gray-500 mt-1">Employee ID: <strong className="text-blue-600 font-mono">{user?.empId}</strong></p>
        </div>
      </div>

      {/* Read-Only Organizational Attributes */}
      <div className="bg-gray-50/80 p-5 rounded-xl border border-gray-200 space-y-3">
        <div className="flex items-center gap-2 text-xs font-bold text-gray-700 uppercase tracking-wider">
          <Lock className="w-4 h-4 text-gray-400" /> Read-Only Administrative Credentials
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-3 bg-white rounded-lg border border-gray-200">
            <span className="text-gray-400 block font-semibold">Department</span>
            <span className="font-semibold text-gray-900 mt-0.5 block flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5 text-blue-600" />
              {empRecord?.departmentName || user?.departmentName || 'General'}
            </span>
          </div>

          <div className="p-3 bg-white rounded-lg border border-gray-200">
            <span className="text-gray-400 block font-semibold">Designation</span>
            <span className="font-semibold text-gray-900 mt-0.5 block flex items-center gap-1.5">
              <Briefcase className="w-3.5 h-3.5 text-blue-600" />
              {empRecord?.designation || user?.designation || 'Employee'}
            </span>
          </div>

          <div className="p-3 bg-white rounded-lg border border-gray-200">
            <span className="text-gray-400 block font-semibold">Joining Date</span>
            <span className="font-semibold text-gray-900 mt-0.5 block flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-blue-600" />
              {empRecord?.joiningDate || '2024-01-01'}
            </span>
          </div>
        </div>
      </div>

      {/* Editable Contact Profile Form */}
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl border border-gray-200 shadow-xs space-y-4 text-xs">
        <div>
          <label className="block font-semibold text-gray-700 mb-1">Phone Number *</label>
          <div className="relative">
            <Phone className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full border border-gray-200 rounded-lg pl-9 pr-3 py-2.5 text-xs focus:ring-2 focus:ring-blue-600 outline-none"
              required
            />
          </div>
        </div>

        <div>
          <label className="block font-semibold text-gray-700 mb-1">Residential Address *</label>
          <div className="relative">
            <MapPin className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              className="w-full border border-gray-200 rounded-lg pl-9 pr-3 py-2.5 text-xs focus:ring-2 focus:ring-blue-600 outline-none"
              required
            />
          </div>
        </div>

        <div>
          <label className="block font-semibold text-gray-700 mb-1">Profile Avatar URL</label>
          <div className="relative">
            <Image className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="url"
              value={formData.profilePic}
              onChange={(e) => setFormData({ ...formData, profilePic: e.target.value })}
              placeholder="https://images.unsplash.com/..."
              className="w-full border border-gray-200 rounded-lg pl-9 pr-3 py-2.5 text-xs focus:ring-2 focus:ring-blue-600 outline-none"
            />
          </div>
        </div>

        <div className="pt-4 flex justify-end border-t border-gray-100">
          <button
            type="submit"
            disabled={loading}
            className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold text-xs shadow-xs transition-colors"
          >
            <Save className="w-4 h-4" />
            {loading ? 'Saving...' : 'Update Personal Details'}
          </button>
        </div>
      </form>
    </div>
  );
};
