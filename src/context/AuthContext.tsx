import React, { createContext, useContext, useEffect, useState } from 'react';
import { DEMO_USERS } from '../data/mockData';
import { User, UserRole } from '../types';

const USERS_KEY = 'swachh_nagar_users';
const SESSION_KEY = 'swachh_nagar_session';

interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  role: UserRole;
  ward: string;
  phone: string;
}

interface AuthContextValue {
  user: User | null;
  users: User[];
  login: (email: string, password: string) => { ok: boolean; error?: string; user?: User };
  register: (payload: RegisterPayload) => { ok: boolean; error?: string; user?: User };
  logout: () => void;
  updateProfile: (updates: Partial<Pick<User, 'name' | 'ward' | 'phone'>>) => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function loadStoredUsers(): User[] {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    if (!raw) {
      localStorage.setItem(USERS_KEY, JSON.stringify(DEMO_USERS));
      return DEMO_USERS;
    }
    const parsed = JSON.parse(raw) as User[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEMO_USERS;
  } catch {
    return DEMO_USERS;
  }
}

function loadSessionUser(allUsers: User[]): User | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const saved = JSON.parse(raw) as User;
    return allUsers.find((u) => u.id === saved.id) ?? saved;
  } catch {
    return null;
  }
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [users, setUsers] = useState<User[]>(loadStoredUsers);
  const [user, setUser] = useState<User | null>(() =>
    loadSessionUser(loadStoredUsers())
  );

  useEffect(() => {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (user) {
      localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(SESSION_KEY);
    }
  }, [user]);

  const login = (email: string, password: string) => {
    const normalized = email.trim().toLowerCase();
    const found = users.find(
      (u) => u.email.toLowerCase() === normalized && u.password === password
    );
    if (!found) {
      return {
        ok: false,
        error: 'Invalid email or password. Check the demo credentials below.',
      };
    }
    setUser(found);
    return { ok: true, user: found };
  };

  const register = (payload: RegisterPayload) => {
    const normalized = payload.email.trim().toLowerCase();
    if (users.some((u) => u.email.toLowerCase() === normalized)) {
      return {
        ok: false,
        error: 'An account with this email already exists.',
      };
    }

    const newUser: User = {
      id: `user-${Date.now()}`,
      name: payload.name.trim(),
      email: normalized,
      password: payload.password,
      role: payload.role,
      ward: payload.ward.trim() || 'Ward 01 – Central',
      phone: payload.phone.trim() || '+91 98000 00000',
      department:
        payload.role === 'admin' ? 'Municipal Operations Cell' : undefined,
      joinedAt: new Date().toISOString(),
    };

    setUsers((prev) => [...prev, newUser]);
    setUser(newUser);
    return { ok: true, user: newUser };
  };

  const logout = () => {
    setUser(null);
  };

  const updateProfile = (
    updates: Partial<Pick<User, 'name' | 'ward' | 'phone'>>
  ) => {
    if (!user) return;
    const updatedUser: User = { ...user, ...updates };
    setUser(updatedUser);
    setUsers((prev) =>
      prev.map((u) => (u.id === updatedUser.id ? updatedUser : u))
    );
  };

  return (
    <AuthContext.Provider
      value={{ user, users, login, register, logout, updateProfile }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
