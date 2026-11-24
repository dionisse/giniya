import { useState, type ReactNode } from 'react';
import { NavLink, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldCheck,
  Users,
  Heart,
  Handshake,
  LogOut,
  Menu,
  X,
  ArrowLeft,
  type LucideIcon,
} from 'lucide-react';
import { useAuth, type Space } from '@/auth/AuthContext';
import { useLanguage, LANGUAGES } from '@/i18n/LanguageContext';

const SPACE_META: Record<
  Space,
  { labelKey: string; icon: LucideIcon; accent: string }
> = {
  admin: { labelKey: 'space.admin.label', icon: ShieldCheck, accent: '#115334' },
  participant: {
    labelKey: 'space.participant.label',
    icon: Users,
    accent: '#FA4E2B',
  },
  donateur: {
    labelKey: 'space.donateur.label',
    icon: Heart,
    accent: '#B91C1C',
  },
  commercial: {
    labelKey: 'space.commercial.label',
    icon: Handshake,
    accent: '#115334',
  },
};

const NAV_ORDER: Space[] = ['admin', 'participant', 'donateur', 'commercial'];

export default function SpaceLayout({
  space,
  children,
}: {
  space: Space;
  children: ReactNode;
}) {
  const { t, lang, setLang } = useLanguage();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/connexion', { replace: true });
  };

  const meta = SPACE_META[space];

  const SidebarContent = () => (
    <div className="flex flex-col h-full w-full bg-[#115334] text-[#F9F4EC]">
      {/* Marque */}
      <div className="flex items-center gap-3 px-6 py-6 border-b border-[#F9F4EC]/10">
        <div className="w-10 h-10 rounded-[12px] bg-[#F9F4EC]/12 border border-[#F9F4EC]/20 flex items-center justify-center">
          <ShieldCheck className="w-5 h-5" />
        </div>
        <div className="flex flex-col">
          <span
            className="text-[16px] font-bold leading-tight"
            style={{ fontFamily: "'Averia Serif Libre', serif" }}
          >
            Amour Solidarité
          </span>
          <span className="text-[11px] text-[#F9F4EC]/60">
            Mondial · Espace
          </span>
        </div>
      </div>

      {/* Navigation espaces */}
      <nav className="flex-1 flex flex-col gap-1.5 px-4 py-6">
        <span className="px-3 mb-2 text-[11px] uppercase tracking-[0.12em] text-[#F9F4EC]/45">
          {t('space.navTitle')}
        </span>
        {NAV_ORDER.map((s) => {
          const m = SPACE_META[s];
          const Icon = m.icon;
          const isActive = s === space;
          return (
            <NavLink
              key={s}
              to={`/${s}`}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-3 px-3 py-3 rounded-[12px] transition-all ${
                isActive
                  ? 'bg-[#F9F4EC] text-[#115334] font-semibold'
                  : 'text-[#F9F4EC]/75 hover:bg-[#F9F4EC]/10 hover:text-[#F9F4EC]'
              }`}
            >
              <Icon className="w-[18px] h-[18px] shrink-0" />
              <span className="text-[14px]">{t(m.labelKey)}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Bas : site public + déconnexion */}
      <div className="px-4 py-5 border-t border-[#F9F4EC]/10 flex flex-col gap-2">
        <Link
          to="/"
          className="flex items-center gap-3 px-3 py-2.5 rounded-[12px] text-[#F9F4EC]/70 hover:bg-[#F9F4EC]/10 hover:text-[#F9F4EC] transition-colors"
        >
          <ArrowLeft className="w-[18px] h-[18px]" />
          <span className="text-[14px]">{t('space.backToSite')}</span>
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2.5 rounded-[12px] text-[#F9F4EC]/70 hover:bg-[#F9F4EC]/10 hover:text-[#F9F4EC] transition-colors"
        >
          <LogOut className="w-[18px] h-[18px]" />
          <span className="text-[14px]">{t('space.logout')}</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen w-full flex bg-[#F9F4EC]">
      {/* Sidebar desktop */}
      <aside className="hidden lg:block w-[260px] shrink-0 sticky top-0 h-screen">
        <SidebarContent />
      </aside>

      {/* Sidebar mobile (drawer) */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-[#010D08]/50 lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed top-0 left-0 z-50 h-screen w-[260px] lg:hidden"
            >
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Zone principale */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="sticky top-0 z-30 flex items-center gap-4 px-5 sm:px-8 py-4 bg-[#F9F4EC]/90 backdrop-blur border-b border-[#115334]/10">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="lg:hidden p-2 -ml-2 rounded-[10px] text-[#115334]/70 hover:bg-[#115334]/10 transition-colors"
            aria-label={t('space.menu')}
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2.5 min-w-0">
            <div
              className="w-9 h-9 rounded-[10px] flex items-center justify-center text-[#F9F4EC] shrink-0"
              style={{ backgroundColor: meta.accent }}
            >
              <meta.icon className="w-[18px] h-[18px]" />
            </div>
            <div className="min-w-0">
              <h1
                className="text-[18px] sm:text-[20px] font-bold text-[#115334] leading-tight truncate"
                style={{ fontFamily: "'Averia Serif Libre', serif" }}
              >
                {t(meta.labelKey)}
              </h1>
              <p className="text-[12px] text-[#115334]/55 truncate">
                {t('space.dashboard')}
              </p>
            </div>
          </div>

          <div className="ml-auto flex items-center gap-3">
            {/* Sélecteur langue */}
            <div className="flex items-center gap-1 bg-[#FDFBF2] border border-[#115334]/12 rounded-[10px] p-1">
              {LANGUAGES.map((l) => (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => setLang(l.code)}
                  className={`px-2.5 py-1 rounded-[7px] text-[12px] font-medium transition-all ${
                    lang === l.code
                      ? 'bg-[#115334] text-[#F9F4EC]'
                      : 'text-[#115334]/60 hover:bg-[#115334]/10'
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>

            {/* Chip utilisateur */}
            <div className="hidden sm:flex items-center gap-2.5 bg-[#FDFBF2] border border-[#115334]/12 rounded-[12px] pl-1.5 pr-3 py-1.5">
              <div className="w-8 h-8 rounded-[10px] bg-[#115334] text-[#F9F4EC] flex items-center justify-center text-[13px] font-semibold">
                {user?.name?.charAt(0) ?? '?'}
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-[13px] font-medium text-[#115334] truncate max-w-[140px]">
                  {user?.name}
                </span>
                <span className="text-[11px] text-[#115334]/55">
                  {user?.role}
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Contenu */}
        <main className="flex-1 p-5 sm:p-8">{children}</main>
      </div>

      {/* Bouton fermer drawer si ouvert (overlay déjà cliquable) */}
      {mobileOpen && (
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          className="fixed top-4 right-4 z-[60] lg:hidden p-2 rounded-[10px] bg-[#115334] text-[#F9F4EC]"
          aria-label={t('space.close')}
        >
          <X className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}
