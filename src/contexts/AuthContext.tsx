'use client';

import { createContext, useContext, useState, useCallback, useMemo } from 'react';

type User = {
  id: string;
  name: string;
  email: string;
  companyId: string;
  initials: string;
};

type AuthContextValue = {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

// Mock user — swap for real Clerk/Supabase auth when ready
const mockUser: User = {
  id: 'mock-user-1',
  name: 'Alex Chen',
  email: 'alex@meridianagency.com',
  companyId: 'mock-company-1',
  initials: 'AC',
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(mockUser);
  const [isLoading] = useState(false);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isLoading,
      isAuthenticated: !!user,
      logout,
    }),
    [user, isLoading, logout],
  );

  return <AuthContext value={value}>{children}</AuthContext>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
}
