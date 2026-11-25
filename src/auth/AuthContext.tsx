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
// Comptes crees automatiquement apres un don (pour detecter les doublons et
// permettre la relance d'email de confirmation plus tard)
const ACCOUNTS_KEY = 'asm-accounts';

interface AuthContextValue {
  user: AppUser | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  logout: () => void;
  /**
   * Cree automatiquement un compte (espace admin) apres un don :
   * la session est ouverte et le compte est stocke pour les accès futurs.
   */
  createDonorAccount: (input: {
    name: string;
    email: string;
  }) => Promise<{ ok: boolean; error?: string }>;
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

  // Cree un compte donateur (espace admin) apres un don :
  // verifie les doublons, ouvre la session et stocke le compte.
  const createDonorAccount = useCallback(
    async (input: { name: string; email: string }) => {
      await new Promise((resolve) => setTimeout(resolve, 300));
      const email = input.email.trim().toLowerCase();
      const name = input.name.trim();
      if (!email || !name) {
        return { ok: false, error: 'Informations invalides.' };
      }

      // Verifie les doublons : comptes demo + comptes deja crees
      const existingEmails = new Set(
        DEMO_ACCOUNTS.map((a) => a.email.toLowerCase())
      );
      try {
        const raw = localStorage.getItem(ACCOUNTS_KEY);
        if (raw) {
          const created = JSON.parse(raw) as AppUser[];
          created.forEach((u) => existingEmails.add(u.email.toLowerCase()));
        }
      } catch {
        // ignore
      }
      if (existingEmails.has(email)) {
        return { ok: false, error: 'Un compte existe deja avec cet email.' };
      }

      const appUser: AppUser = {
        id: 'donor-' + Date.now(),
        email: input.email.trim(),
        name,
        space: 'admin',
        role: 'Donateur · Espace admin',
      };
      setUser(appUser);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(appUser));
        const created = JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || '[]') as AppUser[];
        localStorage.setItem(ACCOUNTS_KEY, JSON.stringify([...created, appUser]));
      } catch {
        // ignore
      }
      return { ok: true };
    },
    []
  );

  const value = useMemo(
    () => ({ user, isAuthenticated: user !== null, login, logout, createDonorAccount }),
    [user, login, logout, createDonorAccount]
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
