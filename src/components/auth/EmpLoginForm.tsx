import React, { useState } from 'react';
import { Mail, Lock, ArrowRight, Info } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { toast } from 'sonner';

export const EmpLoginForm: React.FC<{ onSuccess: () => void }> = ({ onSuccess }) => {
  const { loginEmp } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const res = await loginEmp(email, password);
    setLoading(false);
    if (res.success) {
      toast.success('Welcome back!');
      onSuccess();
    } else {
      toast.error(res.error || 'Employee login failed');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="bg-emerald-50 border border-emerald-100 p-3 rounded-lg flex items-center gap-2 text-xs text-emerald-800">
        <Info className="w-4 h-4 text-emerald-600 shrink-0" />
        <span>
          Use the <strong>Work Email</strong> and initial <strong>Password</strong> provided by your Admin.
        </span>
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-700 mb-1">Work Email</label>
        <div className="relative">
          <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="e.g. david.miller@company.com"
            className="w-full bg-white text-sm border border-gray-200 rounded-lg pl-9 pr-3 py-2 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none"
            required
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-700 mb-1">Password</label>
        <div className="relative">
          <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full bg-white text-sm border border-gray-200 rounded-lg pl-9 pr-3 py-2 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none"
            required
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2 text-sm shadow-xs"
      >
        {loading ? 'Authenticating...' : 'Employee Sign In'}
        <ArrowRight className="w-4 h-4" />
      </button>
    </form>
  );
};
