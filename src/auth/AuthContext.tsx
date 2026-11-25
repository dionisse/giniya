import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export type Space = 'admin' | 'participant' | 'donateur' | 'commercial';

export interface AppUser {
  id: string;
  email: string;
  name: string;
  space: Space;
  role: string;
}

interface DemoAccount {
  id: string;
  email: string;
  password: string;
  name: string;
  space: Space;
  role: string;
}

/**
 * Comptes démo par espace.
 * L'authentification est mockée (pas de .env Supabase configuré) :
 * pour passer en authentification réelle, remplacer `login` par un appel
 * à supabase.auth.signInWithPassword et récupérer l'espace depuis le profil.
 */
export const DEMO_ACCOUNTS: DemoAccount[] = [
  {
    id: 'u-admin',
    email: 'admin@amour-solidarite.org',
    password: 'admin123',
    name: 'Camille Laurent',
    space: 'admin',
    role: 'Administrateur',
  },
  {
    id: 'u-participant',
    email: 'participant@amour-solidarite.org',
    password: 'participant123',
    name: 'Amina Diop',
    space: 'participant',
    role: 'Bénéficiaire',
  },
  {
    id: 'u-donateur',
    email: 'donateur@amour-solidarite.org',
    password: 'donateur123',
    name: 'Sophie Martin',
    space: 'donateur',
    role: 'Donatrice',
  },
  {
    id: 'u-commercial',
    email: 'commercial@amour-solidarite.org',
    password: 'commercial123',
    name: 'David Okafor',
    space: 'commercial',
    role: 'Responsable partenariats',
  },
];

const STORAGE_KEY = 'asm-session';

interface AuthContextValue {
  user: AppUser | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  // Restauration synchrone de la session au chargement : la session persistée
  // est disponible dès le premier rendu, pour que RequireAuth ne redirige pas
  // vers /connexion avant que la session ne soit chargée.
  const [user, setUser] = useState<AppUser | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as AppUser;
        if (parsed && parsed.email) return parsed;
      }
    } catch {
      // ignore
    }
    return null;
  });

  const login = useCallback(
    async (email: string, password: string) => {
      // Simule une latence réseau
      await new Promise((resolve) => setTimeout(resolve, 450));
      const account = DEMO_ACCOUNTS.find(
        (a) => a.email.toLowerCase() === email.trim().toLowerCase()
      );
      if (!account) {
        return { ok: false, error: 'Compte introuvable.' };
      }
      if (account.password !== password) {
        return { ok: false, error: 'Mot de passe incorrect.' };
      }
      const appUser: AppUser = {
        id: account.id,
        email: account.email,
        name: account.name,
        space: account.space,
        role: account.role,
      };
      setUser(appUser);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(appUser));
      } catch {
        // ignore
      }
      return { ok: true };
    },
    []
  );

  const logout = useCallback(() => {
    setUser(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }, []);

  const value = useMemo(
    () => ({ user, isAuthenticated: user !== null, login, logout }),
    [user, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
