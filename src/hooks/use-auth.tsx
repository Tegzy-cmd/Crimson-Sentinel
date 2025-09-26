
'use client';

import React, { createContext, useContext, useState, ReactNode, useMemo } from 'react';
import type { User } from 'firebase/auth';
import type { UserRole } from '@/lib/types';

interface AuthContextValue {
  user: User | null;
  setUser: (user: User | null) => void;
  role: UserRole;
  setRole: (role: UserRole) => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [role, setRole] = useState<UserRole>('Investigator');

  const value = useMemo(() => ({
    user,
    setUser,
    role,
    setRole
  }), [user, role]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
