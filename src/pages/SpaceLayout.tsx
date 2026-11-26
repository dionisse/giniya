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

/** Palette du design des espaces : fond clair, sidebar blanc, accent indigo. */
const ACCENT = '#6E62E5';

const SPACE_META: Record<
  Space,
  { labelKey: string; icon: LucideIcon; accent: string }
> = {
  admin: { labelKey: 'space.admin.label', icon: ShieldCheck, accent: ACCENT },
  participant: {
    labelKey: 'space.participant.label',
    icon: Users,
    accent: ACCENT,
  },
  donateur: {
    labelKey: 'space.donateur.label',
    icon: Heart,
    accent: ACCENT,
  },
  commercial: {
    labelKey: 'space.commercial.label',
    icon: Handshake,
    accent: ACCENT,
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
    <div className="flex flex-col h-full w-full bg-white border-r border-[#E8EAF0]">
      {/* Marque */}
      <div className="flex items-center gap-3 px-6 py-6 border-b border-[#E8EAF0]">
        <div
          className="w-10 h-10 rounded-[12px] flex items-center justify-center shrink-0"
          style={{ backgroundColor: `${ACCENT}1A`, color: ACCENT }}
        >
          <ShieldCheck className="w-5 h-5" />
        </div>
        <div className="flex flex-col min-w-0">
          <span
            className="text-[16px] font-bold leading-tight text-[#111827] truncate"
            style={{ fontFamily: "'Averia Serif Libre', serif" }}
          >
            Amour Solidarité
          </span>
          <span className="text-[11px] text-[#9CA3AF]">Mondial · Espace</span>
        </div>
      </div>

      {/* Navigation espaces */}
      <nav className="flex-1 flex flex-col gap-1.5 px-4 py-6">
        <span className="px-3 mb-2 text-[11px] uppercase tracking-[0.12em] text-[#9CA3AF]">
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
                  ? 'bg-[#6E62E5]/10 text-[#6E62E5] font-semibold'
                  : 'text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#111827]'
              }`}
            >
              <Icon className="w-[18px] h-[18px] shrink-0" />
              <span className="text-[14px]">{t(m.labelKey)}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Bas : site public + déconnexion */}
      <div className="px-4 py-5 border-t border-[#E8EAF0] flex flex-col gap-2">
        <Link
          to="/"
          className="flex items-center gap-3 px-3 py-2.5 rounded-[12px] text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#111827] transition-colors"
        >
          <ArrowLeft className="w-[18px] h-[18px]" />
          <span className="text-[14px]">{t('space.backToSite')}</span>
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2.5 rounded-[12px] text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#111827] transition-colors"
        >
          <LogOut className="w-[18px] h-[18px]" />
          <span className="text-[14px]">{t('space.logout')}</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen w-full flex bg-[#B9BFC6]">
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
              className="fixed inset-0 z-40 bg-black/40 lg:hidden"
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
      <div className="flex-1 flex flex-col min-w-0 bg-[#F5F7FB]">
        {/* Topbar */}
        <header className="sticky top-0 z-30 flex items-center gap-4 px-5 sm:px-8 py-4 bg-white/90 backdrop-blur border-b border-[#E8EAF0]">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="lg:hidden p-2 -ml-2 rounded-[10px] text-[#6B7280] hover:bg-[#F3F4F6] transition-colors"
            aria-label={t('space.menu')}
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2.5 min-w-0">
            <div
              className="w-9 h-9 rounded-[10px] flex items-center justify-center text-white shrink-0"
              style={{ backgroundColor: meta.accent }}
            >
              <meta.icon className="w-[18px] h-[18px]" />
            </div>
            <div className="min-w-0">
              <h1
                className="text-[18px] sm:text-[20px] font-bold text-[#111827] leading-tight truncate"
                style={{ fontFamily: "'Averia Serif Libre', serif" }}
              >
                {t(meta.labelKey)}
              </h1>
              <p className="text-[12px] text-[#9CA3AF] truncate">
                {t('space.dashboard')}
              </p>
            </div>
          </div>

          <div className="ml-auto flex items-center gap-3">
            {/* Sélecteur langue */}
            <div className="flex items-center gap-1 bg-white border border-[#E8EAF0] rounded-[10px] p-1">
              {LANGUAGES.map((l) => (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => setLang(l.code)}
                  className={`px-2.5 py-1 rounded-[7px] text-[12px] font-medium transition-all ${
                    lang === l.code
                      ? 'bg-[#6E62E5] text-white'
                      : 'text-[#6B7280] hover:bg-[#F3F4F6]'
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>

            {/* Chip utilisateur */}
            <div className="hidden sm:flex items-center gap-2.5 bg-white border border-[#E8EAF0] rounded-[12px] pl-1.5 pr-3 py-1.5">
              <div
                className="w-8 h-8 rounded-[10px] flex items-center justify-center text-white text-[13px] font-semibold"
                style={{ backgroundColor: meta.accent }}
              >
                {user?.name?.charAt(0) ?? '?'}
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-[13px] font-medium text-[#111827] truncate max-w-[140px]">
                  {user?.name}
                </span>
                <span className="text-[11px] text-[#9CA3AF]">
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
          className="fixed top-4 right-4 z-[60] lg:hidden p-2 rounded-[10px] text-white"
          style={{ backgroundColor: ACCENT }}
          aria-label={t('space.close')}
        >
          <X className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}
