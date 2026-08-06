'use client';

import React from 'react';
import { AuthProvider } from '../src/context/AuthContext';
import { EmsProvider } from '../src/context/EmsContext';
import { Toaster } from 'sonner';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <EmsProvider>
        {children}
        <Toaster position="top-right" />
      </EmsProvider>
    </AuthProvider>
  );
}
