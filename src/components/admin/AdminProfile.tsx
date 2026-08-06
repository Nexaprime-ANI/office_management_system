import React, { useState } from 'react';
import { Building2, Mail, Phone, MapPin, Image, Save } from 'lucide-react';
import { useEms } from '../../context/EmsContext';
import { toast } from 'sonner';

export const AdminProfile: React.FC = () => {
  const { org, updateOrgProfile } = useEms();

  const [formData, setFormData] = useState({
    name: org?.name || '',
    phone: org?.phone || '',
    address: org?.address || '',
    logo: org?.logo || '',
  });

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const success = await updateOrgProfile(formData);
    setLoading(false);
    if (success) {
      toast.success('Organization profile updated');
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-xs">
        <h1 className="text-xl font-bold text-gray-900 tracking-tight flex items-center gap-2">
          <Building2 className="w-5 h-5 text-blue-600" />
          Organization Profile Settings
        </h1>
        <p className="text-xs text-gray-500 mt-1">Manage official company details, branding, and contact channels</p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl border border-gray-200 shadow-xs space-y-4 text-xs">
        <div>
          <label className="block font-semibold text-gray-700 mb-1">Organization Legal Name</label>
          <div className="relative">
            <Building2 className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full border border-gray-200 rounded-lg pl-9 pr-3 py-2.5 text-xs focus:ring-2 focus:ring-blue-600 outline-none"
              required
            />
          </div>
        </div>

        <div>
          <label className="block font-semibold text-gray-700 mb-1">Primary Work Phone</label>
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
          <label className="block font-semibold text-gray-700 mb-1">Headquarters Office Address</label>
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
          <label className="block font-semibold text-gray-700 mb-1">Company Logo / Avatar Image URL</label>
          <div className="relative">
            <Image className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="url"
              value={formData.logo}
              onChange={(e) => setFormData({ ...formData, logo: e.target.value })}
              placeholder="https://example.com/logo.png"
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
            {loading ? 'Saving...' : 'Save Organization Details'}
          </button>
        </div>
      </form>
    </div>
  );
};
