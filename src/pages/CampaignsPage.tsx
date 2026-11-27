import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { X } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { useAuth } from '@/auth/AuthContext';
import { sendAccountConfirmationEmail } from '@/lib/mail';

/* -------------------------------------------------------------------------- */
/*  Style de référence : fond blanc, noir #1B1A1B, orange #FC640F,           */
/*  Bebas Neue, lignes pointillées, cartes hover/active étendues, motion     */
/*  design identique au code fourni (slides d'entrée, stagger, layout).       */
/* -------------------------------------------------------------------------- */
const INK = '#1B1A1B';
const ORANGE = '#FC640F';

interface Campaign {
  id: number;
  name: string;
  category: string;
  role: string;
  image: string;
  quote: string;
  raised: number;
  goal: number;
  date: string;
  mentor: string;
}

const CAMPAIGNS: Campaign[] = [
  {
    id: 1,
    name: 'FORÊT VERT — REBOISEMENT',
    category: 'Environnement',
    role: "Campagne de plantation",
    image:
      'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=900&q=80',
    quote:
      "REPLANTANT DES FORÊTS COMMUNAUTAIRES POUR RESTAURER LA BIODIVERSITÉ ET COMBATTRENT LE DÉRÉGLAGE CLIMATIQUE, EN IMPLIQUANT LES POPULATIONS LOCALES.",
    raised: 42500,
    goal: 60000,
    date: '12 mars 2026',
    mentor: 'Camille Laurent',
  },
  {
    id: 2,
    name: 'ÉCOLES DU SOLEIL',
    category: 'Éducation',
    role: "Campagne de scolarisation",
    image:
      'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80',
    quote:
      "CONSTRUIRE ET ÉQUIPER DES ÉCOLES DANS LES RÉGIONS ISOLÉES POUR OFFRI UN ACCÈS ÉQUITABLE À L'ÉDUCATION À TOUS LES ENFANTS.",
    raised: 28800,
    goal: 45000,
    date: '4 février 2026',
    mentor: 'Kofi Mensah',
  },
  {
    id: 3,
    name: 'EAU POTABLE VILLAGES',
    category: 'Solidarité',
    role: "Campagne d'accès à l'eau",
    image:
      'https://images.unsplash.com/photo-1559827260-dc66d52bef19?auto=format&fit=crop&w=900&q=80',
    quote:
      "INSTALLATION DE SYSTÈMES DE PRODUCTION ET DE DISTRIBUTION D'EAU POTABLE DANS LES VILLAGES ÉLOIGNÉS POUR ÉLIMINE RAUNE L'EAU INDÉSIRABLE.",
    raised: 61000,
    goal: 60000,
    date: '20 janvier 2026',
    mentor: 'Amina Diop',
  },
  {
    id: 4,
    name: 'CLINIQUES MOBILES',
    category: 'Santé',
    role: "Campagne de santé",
    image:
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?auto=format&fit=crop&w=900&q=80',
    quote:
      "DÉPLACEMENT DE CLINIQUES MOBILES POUR AMENER DES SOINS DE SANTÉ GRATUITS AU CŒUR DES COMMUNAUTÉS DÉFAVORISÉES.",
    raised: 12400,
    goal: 50000,
    date: '15 avril 2026',
    mentor: 'David Okoye',
  },
];

/** Ligne pointillée de séparation — style de référence. */
function DashedDivider() {
  return (
    <div className="w-full py-4">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="100%"
        height="1"
        viewBox="0 0 1472 1"
        fill="none"
        preserveAspectRatio="none"
      >
        <path
          d="M0 0.5H1472"
          stroke={INK}
          strokeOpacity="0.2"
          strokeDasharray="4 2"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}

/** Flèche diagonale orange — style de référence. */
function ArrowIcon({ size = 24 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
    >
      <path
        d="M17.7509 5.65869L2.89062 20.0806M17.7509 17.677C17.7509 17.677 16.9253 15.6739 16.9253 11.6678C16.9253 7.66174 17.7509 5.65869 17.7509 5.65869C17.7509 5.65869 15.687 6.45991 11.5591 6.45991C7.43126 6.45991 5.36734 5.65869 5.36734 5.65869"
        stroke={ORANGE}
        strokeWidth="2.6175"
      />
    </svg>
  );
}

export default function CampaignsPage() {
  const { t } = useLanguage();
  const { user, createDonorAccount } = useAuth();
  const navigate = useNavigate();

  // La campagne dont on affiche la fenêtre de détails (fenêtre push).
  const [activeId, setActiveId] = useState<number | null>(null);
  const [supporting, setSupporting] = useState(false);
  const [supported, setSupported] = useState(false);

  const active = CAMPAIGNS.find((c) => c.id === activeId) ?? null;

  const openDetails = (c: Campaign) => {
    setSupported(false);
    setActiveId(c.id);
  };

  const closeDetails = () => {
    setActiveId(null);
  };

  const handleSupport = async () => {
    if (!user) {
      navigate('/connexion');
      return;
    }
    setSupporting(true);
    const res = await createDonorAccount({ name: user.name, email: user.email });
    if (res.ok) {
      await sendAccountConfirmationEmail({
        email: user.email,
        name: user.name,
      });
      setSupported(true);
    }
    setSupporting(false);
  };

  return (
    <main className="w-full bg-white text-[#1B1A1B] py-[96px] px-6 md:px-[48px] xl:px-[64px] overflow-hidden"
      style={{ fontFamily: 'Inter, sans-serif' }}>
      <div className="w-full flex flex-col gap-[64px]">
        {/* EN-TÊTE : titre, heading, bouton CTA — animations identiques au code fourni */}
        <div className="w-full flex flex-col lg:flex-row justify-between items-start gap-8">
          {/* Titre (slide gauche) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="flex-shrink-0 pt-2"
          >
            <h2 className="font-sans font-medium text-[22px] leading-normal tracking-[-0.66px] uppercase text-[#1B1A1B]">
              {t('campaigns.title')}
            </h2>
          </motion.div>

          {/* Heading (slide droite) */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.215, 0.61, 0.355, 1] }}
            className="flex flex-col items-start font-['Bebas_Neue'] font-normal text-[38px] sm:text-[48px] md:text-[56px] leading-[42px] sm:leading-[50px] md:leading-[58px] tracking-[-1.12px] uppercase text-[#1B1A1B]"
          >
            <span>{t('campaigns.heading1')}</span>
            <span>{t('campaigns.heading2')}</span>
          </motion.div>

          {/* Bouton CTA (slide droite + délai) */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.25, ease: 'easeOut' }}
            className="self-start lg:self-center"
          >
            <button
              type="button"
              onClick={() =>
                document
                  .getElementById('campaign-list')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }
              className="bg-[#1B1A1B] hover:bg-[#FC640F] text-white px-[24px] py-[14px] rounded-[8px] inline-flex items-center gap-[12px] font-['Bebas_Neue'] text-[20px] sm:text-[22px] leading-none tracking-[0.5px] uppercase transition-colors duration-300 cursor-pointer shadow-sm overflow-hidden"
            >
              <span className="relative overflow-hidden inline-block h-[1.15em] leading-[1.15em]">
                <span className="flex flex-col transition-transform duration-350 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1/2">
                  <span className="block whitespace-nowrap h-[1.15em] leading-[1.15em]">
                    {t('campaigns.ctaMore')}
                  </span>
                  <span className="block whitespace-nowrap h-[1.15em] leading-[1.15em]">
                    {t('campaigns.ctaMore')}
                  </span>
                </span>
              </span>
              <ArrowIcon size={20} />
            </button>
          </motion.div>
        </div>

        {/* LISTE DES CAMPAGNES — stagger, layout, hover/active identiques au code fourni */}
        <div id="campaign-list" className="w-full flex flex-col items-start gap-0">
          {CAMPAIGNS.map((c, idx) => {
            const isActive = activeId === c.id;

            return (
              <div key={c.id}>
                <DashedDivider />

                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{
                    duration: 0.6,
                    delay: idx * 0.1,
                    ease: [0.215, 0.61, 0.355, 1],
                  }}
                  onClick={() => openDetails(c)}
                  className="w-full cursor-pointer group/card transition-colors duration-300 py-4"
                >
                  {isActive ? (
                    /* ÉTAT ACTIFF / EXPANDÉ — animation layout */
                    <motion.div
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.4, ease: 'easeOut' }}
                      className="w-full flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 lg:gap-12"
                    >
                      {/* Bloc gauche : thumbnail étendu + quote + nom */}
                      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-8 xl:gap-[140px] flex-1">
                        <div className="relative w-[280px] sm:w-[332px] h-[300px] sm:h-[350px] flex-shrink-0 rounded-[20px] overflow-hidden shadow-md bg-gray-100">
                          <img
                            src={c.image}
                            alt={c.name}
                            className="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-105"
                            referrerPolicy="no-referrer"
                          />
                          <span className="absolute top-4 left-4 rounded-[8px] bg-black/40 backdrop-blur-sm text-white text-[11px] font-medium px-2.5 py-1 uppercase tracking-wide">
                            {c.category}
                          </span>
                        </div>

                        <div className="flex flex-col items-start gap-[40px] max-w-[630px] flex-1">
                          <h3 className="font-['Bebas_Neue'] font-normal text-[28px] sm:text-[32px] md:text-[36px] leading-[120%] tracking-[-0.72px] text-[#1B1A1B] uppercase">
                            {c.quote}
                          </h3>

                          <div className="flex flex-col items-start gap-[8px]">
                            <span className="font-['Bebas_Neue'] font-normal text-[26px] leading-none tracking-[-0.52px] text-[#1B1A1B]">
                              {c.name}
                            </span>
                            <span className="font-sans font-medium text-[16px] leading-none tracking-[-0.48px] uppercase text-[#1B1A1B]/70">
                              {c.role}
                              <br />
                              {c.mentor} · {t('campaigns.collected')} {c.raised.toLocaleString()} €
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Alignement droit : bouton détails actif */}
                      <div className="self-end lg:self-center flex-shrink-0 pt-4 lg:pt-0">
                        <DetailButton label={t('campaigns.viewAllDetails')} />
                      </div>
                    </motion.div>
                  ) : (
                    /* ÉTAT REPLIÉ — animation layout */
                    <motion.div
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3, ease: 'easeOut' }}
                      className="w-full flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 py-2"
                    >
                      {/* Ligne gauche : thumbnail + nom */}
                      <div className="flex items-center gap-[32px] w-full sm:w-[500px]">
                        <div className="relative w-[120px] sm:w-[150px] h-[120px] sm:h-[150px] flex-shrink-0 rounded-[8px] overflow-hidden bg-gray-100">
                          <img
                            src={c.image}
                            alt={c.name}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover/card:scale-105"
                            referrerPolicy="no-referrer"
                          />
                        </div>

                        <div className="flex flex-col items-start gap-[8px] w-[220px] flex-shrink-0">
                          <span className="font-['Bebas_Neue'] font-normal text-[26px] leading-none tracking-[-0.52px] text-[#1B1A1B]">
                            {c.name}
                          </span>
                          <span className="font-sans font-medium text-[16px] leading-none tracking-[-0.48px] uppercase text-[#1B1A1B]/70 w-[170px]">
                            {c.role}
                            <br />
                            {c.mentor} · {c.raised.toLocaleString()} €
                          </span>
                        </div>
                      </div>

                      {/* Ligne droite : bouton détails */}
                      <div className="self-end sm:self-center flex-shrink-0 pt-2 sm:pt-0">
                        <DetailButton label={t('campaigns.viewAllDetails')} />
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              </div>
            );
          })}

          <DashedDivider />
        </div>
      </div>

      {/* ============================ FENÊTRE PUSH DÉTAILS ==================== */}
      <AnimatePresence>
        {active && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 z-50 bg-black/50 flex items-end sm:items-center justify-center p-0 sm:p-6"
              onClick={closeDetails}
            >
              <motion.div
                initial={{ y: 80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 80, opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.215, 0.61, 0.355, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="w-full sm:max-w-[560px] bg-white rounded-t-[28px] sm:rounded-[24px] overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
              >
                {/* Image */}
                <div className="relative w-full aspect-[16/10] flex-shrink-0 bg-gray-100">
                  <img
                    src={active.image}
                    alt={active.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <button
                    type="button"
                    onClick={closeDetails}
                    aria-label={t('campaigns.close')}
                    className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-white transition-colors hover:bg-black/60"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  <span className="absolute top-4 left-4 rounded-[8px] bg-black/40 backdrop-blur-sm text-white text-[11px] font-medium px-2.5 py-1 uppercase tracking-wide">
                    {active.category}
                  </span>
                </div>

                {/* Corps détails */}
                <div className="flex-1 overflow-y-auto p-6 sm:p-7 flex flex-col gap-5">
                  <div>
                    <h3 className="font-['Bebas_Neue'] font-normal text-[34px] sm:text-[38px] leading-[110%] tracking-[-0.72px] uppercase text-[#1B1A1B]">
                      {active.name}
                    </h3>
                    <p className="mt-2 text-[14px] uppercase tracking-[-0.48px] text-[#1B1A1B]/70">
                      {active.role} · {t('campaigns.date')} : {active.date}
                    </p>
                  </div>

                  <p className="text-[15px] leading-relaxed text-[#1B1A1B]/85">
                    {active.quote}
                  </p>

                  {/* Barre de progression */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[12px] uppercase tracking-wide text-[#1B1A1B]/60">
                        {t('campaigns.collected')}
                      </span>
                      <span className="text-[13px] font-semibold text-[#1B1A1B]">
                        {Math.round((active.raised / active.goal) * 100)} %
                      </span>
                    </div>
                    <div className="h-2.5 rounded-full bg-[#F0F0F2] overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          width: `${Math.min(100, (active.raised / active.goal) * 100)}%`,
                          backgroundColor: ORANGE,
                        }}
                      />
                    </div>
                    <div className="flex justify-between mt-2 text-[13px]">
                      <span className="font-semibold text-[#1B1A1B]">
                        {active.raised.toLocaleString()} €
                      </span>
                      <span className="text-[#1B1A1B]/60">
                        {t('campaigns.goal')} : {active.goal.toLocaleString()} €
                      </span>
                    </div>
                  </div>

                  {/* Référent */}
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-[12px] flex items-center justify-center text-white font-semibold text-[13px]"
                      style={{ backgroundColor: ORANGE }}
                    >
                      {active.mentor.charAt(0)}
                    </div>
                    <div className="flex flex-col leading-tight">
                      <span className="text-[13px] font-semibold text-[#1B1A1B]">
                        {active.mentor}
                      </span>
                      <span className="text-[12px] text-[#1B1A1B]/60">
                        {t('campaigns.mentor')}
                      </span>
                    </div>
                  </div>

                  {/* Bouton soutenir */}
                  {supported ? (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="rounded-[14px] bg-[#1B1A1B]/5 p-4 text-center"
                    >
                      <p className="font-['Bebas_Neue'] text-[22px] uppercase text-[#1B1A1B]">
                        {t('campaigns.supportSuccess')}
                      </p>
                      <p className="mt-1 text-[13px] text-[#1B1A1B]/70">
                        {t('campaigns.supportSuccessText')}
                      </p>
                    </motion.div>
                  ) : (
                    <div>
                      <p className="text-[13px] text-[#1B1A1B]/70 mb-3">
                        {t('campaigns.supportDesc')}
                      </p>
                      <button
                        type="button"
                        onClick={handleSupport}
                        disabled={supporting}
                        className="w-full bg-[#1B1A1B] hover:bg-[#FC640F] disabled:opacity-60 text-white px-[24px] py-[16px] rounded-[14px] inline-flex items-center justify-center gap-[12px] font-['Bebas_Neue'] text-[22px] leading-none tracking-[0.5px] uppercase transition-colors duration-300 cursor-pointer"
                      >
                        {supporting ? '…' : t('campaigns.support')}
                        <ArrowIcon size={20} />
                      </button>
                      {!user && (
                        <p className="mt-2 text-center text-[12px] text-[#1B1A1B]/60">
                          {t('campaigns.signInToSupport')}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </main>
  );
}

/** Bouton « VOIR TOUS LES DÉTAILS » — animation de remonte au survol (code fourni). */
function DetailButton({ label }: { label: string }) {
  return (
    <div className="inline-flex items-center gap-[12px] text-[#1B1A1B]">
      <span className="font-sans font-medium text-[18px] sm:text-[22px] leading-[1.25em] tracking-[-0.66px] uppercase underline decoration-1 underline-offset-4 group-hover/card:text-[#FC640F] transition-colors duration-300 relative overflow-hidden inline-block h-[1.25em]">
        <span className="flex flex-col transition-transform duration-350 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/card:-translate-y-1/2">
          <span className="block whitespace-nowrap h-[1.25em] leading-[1.25em]">
            {label}
          </span>
          <span className="block whitespace-nowrap h-[1.25em] leading-[1.25em]">
            {label}
          </span>
        </span>
      </span>
      <div className="w-[24px] h-[24px] flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover/card:translate-x-1">
        <ArrowIcon size={24} />
      </div>
    </div>
  );
}
