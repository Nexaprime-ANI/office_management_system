import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserSession } from '../types/ems';

interface AuthContextType {
  user: UserSession | null;
  token: string | null;
  isLoading: boolean;
  loginOrg: (email: string, pass: string) => Promise<{ success: boolean; error?: string }>;
  loginEmp: (email: string, pass: string) => Promise<{ success: boolean; error?: string }>;
  registerOrg: (data: any) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  updateUserSession: (updated: Partial<UserSession>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserSession | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Load persisted auth from localStorage
    const savedToken = localStorage.getItem('ems_token');
    const savedUser = localStorage.getItem('ems_user');

    if (savedToken && savedUser) {
      try {
        setToken(savedToken);
        setUser(JSON.parse(savedUser));
      } catch (e) {
        localStorage.removeItem('ems_token');
        localStorage.removeItem('ems_user');
      }
    } else {
      setUser(null);
      setToken(null);
    }
    setIsLoading(false);
  }, []);

  const saveAuth = (newToken: string, newUser: UserSession) => {
    setToken(newToken);
    setUser(newUser);
    localStorage.setItem('ems_token', newToken);
    localStorage.setItem('ems_user', JSON.stringify(newUser));
  };

  const loginOrg = async (email: string, pass: string) => {
    try {
      const res = await fetch('/api/auth/login-org', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password: pass }),
      });
      const data = await res.json();
      if (!res.ok) return { success: false, error: data.error || 'Login failed' };

      saveAuth(data.token, data.user);
      return { success: true };
    } catch (err: any) {
      return { success: false, error: err.message || 'Server connection error' };
    }
  };

  const loginEmp = async (email: string, pass: string) => {
    try {
      const res = await fetch('/api/auth/login-emp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password: pass }),
      });
      const data = await res.json();
      if (!res.ok) return { success: false, error: data.error || 'Login failed' };

      saveAuth(data.token, data.user);
      return { success: true };
    } catch (err: any) {
      return { success: false, error: err.message || 'Server connection error' };
    }
  };

  const registerOrg = async (formData: any) => {
    try {
      const res = await fetch('/api/auth/register-org', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok) return { success: false, error: data.error || 'Registration failed' };

      saveAuth(data.token, data.user);
      return { success: true };
    } catch (err: any) {
      return { success: false, error: err.message || 'Server connection error' };
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('ems_token');
    localStorage.removeItem('ems_user');
  };

  const updateUserSession = (updated: Partial<UserSession>) => {
    if (!user) return;
    const newSession = { ...user, ...updated };
    setUser(newSession);
    localStorage.setItem('ems_user', JSON.stringify(newSession));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isLoading,
        loginOrg,
        loginEmp,
        registerOrg,
        logout,
        updateUserSession,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
