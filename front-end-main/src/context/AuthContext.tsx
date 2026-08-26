import { createContext, useContext, useState, type ReactNode } from 'react';

export interface User {
  name: string;
  email: string;
  phone: string;
}

interface AuthContextValue {
  user: User | null;
  login: (email: string) => void;
  register: (name: string, email: string) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const mockUser: User = {
  name: 'Aditya Rao',
  email: 'aditya.rao@example.com',
  phone: '+91 90000 12345',
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(mockUser);

  const value: AuthContextValue = {
    user,
    login: (email) => setUser({ ...mockUser, email }),
    register: (name, email) => setUser({ ...mockUser, name, email }),
    logout: () => setUser(null),
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
