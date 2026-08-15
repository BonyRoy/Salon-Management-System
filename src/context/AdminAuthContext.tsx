import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';
import type { ReactNode } from 'react';

export type AdminUser = {
  username: string;
  displayName: string;
};

const DEFAULT_USERS: Record<string, { password: string; displayName: string }> = {
  siddhant: { password: '1234', displayName: 'Siddhant' },
  nidhi: { password: '5678', displayName: 'Nidhi' },
};

const STORAGE_KEY = 'kmn-admin-auth';
const REMEMBER_KEY = 'kmn-admin-remember';

const readStoredUser = (): AdminUser | null => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) ?? sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AdminUser;
    if (!parsed?.username) return null;
    return parsed;
  } catch {
    return null;
  }
};

type AdminAuthContextValue = {
  user: AdminUser | null;
  login: (
    username: string,
    password: string,
    rememberMe?: boolean,
  ) => { ok: true } | { ok: false; message: string };
  logout: () => void;
};

const AdminAuthContext = createContext<AdminAuthContextValue | null>(null);

export const AdminAuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AdminUser | null>(() => readStoredUser());

  const login = useCallback((username: string, password: string, rememberMe = false) => {
    const key = username.trim().toLowerCase();
    const match = DEFAULT_USERS[key];

    if (!match || match.password !== password) {
      return { ok: false as const, message: 'Invalid username or password.' };
    }

    const nextUser = { username: key, displayName: match.displayName };
    const payload = JSON.stringify(nextUser);

    sessionStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(STORAGE_KEY);

    if (rememberMe) {
      localStorage.setItem(STORAGE_KEY, payload);
      localStorage.setItem(REMEMBER_KEY, '1');
    } else {
      sessionStorage.setItem(STORAGE_KEY, payload);
      localStorage.removeItem(REMEMBER_KEY);
    }

    setUser(nextUser);
    return { ok: true as const };
  }, []);

  const logout = useCallback(() => {
    sessionStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      login,
      logout,
    }),
    [user, login, logout],
  );

  return (
    <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>
  );
};

export const useAdminAuth = () => {
  const context = useContext(AdminAuthContext);
  if (!context) {
    throw new Error('useAdminAuth must be used within AdminAuthProvider');
  }
  return context;
};

export const wasRememberMeEnabled = () => localStorage.getItem(REMEMBER_KEY) === '1';
