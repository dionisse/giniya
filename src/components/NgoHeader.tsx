import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import type { FormEvent } from 'react';
import { useRef } from 'react';
import { supabase } from '@/lib/supabase';
import { campaigns, donorAvatars, heroVideo, siteConfig } from '@/config/site';
import {
  AWWWARDS_EASE,
  AWWWARDS_HOVER_EASE,
  COLORS,
} from '@/config/design';

type ModalMode = 'donate' | 'volunteer' | null;

function Logo({ className }: { className?: string }) {
  return (
    <svg width="28" height="31" viewBox="0 0 28 31" fill="none" className={className}>
      <path
        d="M14 0C14.2 4.5 16.4 7.8 20 9.6C16.4 11.4 14.2 14.7 14 19.2C13.8 14.7 11.6 11.4 8 9.6C11.6 7.8 13.8 4.5 14 0Z"
        fill={COLORS.cream}
      />
      <path
        d="M14 10.5C14.15 13.7 15.9 16.05 18.5 17.35C15.9 18.65 14.15 21 14 24.2C13.85 21 12.1 18.65 9.5 17.35C12.1 16.05 13.85 13.7 14 10.5Z"
        fill={COLORS.cream}
      />
      <rect x="2" y="27.5" width="10" height="3.5" rx="1" fill={COLORS.cream} />
      <rect x="16" y="27.5" width="10" height="3.5" rx="1" fill={COLORS.cream} />
    </svg>
  );
}

function WaveHeadline({ text }: { text: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const isInView = useInView(ref, { once: false, amount: 0.2 });
  const characters = Array.from(text);

  return (
    <h1
      ref={ref}
      aria-label={text}
      className="font-display text-[42px] sm:text-[58px] md:text-[68px] lg:text-[clamp(66px,5.625vw,110px)] leading-[1.1] tracking-[-0.03em] text-[#F9F4EC]"
    >
      {characters.map((char, idx) => (
        <motion.span
          key={idx}
          aria-hidden="true"
          className="inline-block whitespace-pre"
          initial={{ opacity: 0, y: 20 }}
          animate={
            isInView
              ? { opacity: [0, 1, 1], y: [20, -7, 0] }
              : { opacity: 0, y: 20 }
          }
          transition={
            isInView
              ? {
                  duration: 0.48,
                  delay: 0.08 + idx * 0.022,
                  times: [0, 0.6, 1],
                  ease: AWWWARDS_EASE,
                }
              : { duration: 0.25, ease: 'easeIn' as const }
          }
        >
          {char}
        </motion.span>
      ))}
    </h1>
  );
}

function ShuttleLabel({ text }: { text: string }) {
  const [tick, setTick] = useState(0);
  return (
    <span
      className="relative block overflow-hidden"
      onMouseEnter={() => setTick((t) => t + 1)}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={tick}
          className="block"
          initial={{ y: '-105%', opacity: 0.3 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: '105%', opacity: 0 }}
          transition={{ duration: 0.85, ease: AWWWARDS_HOVER_EASE }}
        >
          {text}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function ArrowIcon({ stroke, tick }: { stroke: string; tick: number }) {
  return (
    <span className="relative block w-full h-full overflow-hidden">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={tick}
          className="absolute inset-0 flex items-center justify-center"
          initial={{ x: '-115%', opacity: 0.3 }}
          animate={{ x: '0%', opacity: 1 }}
          exit={{ x: '115%', opacity: 0 }}
          transition={{ duration: 0.85, ease: AWWWARDS_HOVER_EASE }}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path
              d="M3 8H13M13 8L8.5 3.5M13 8L8.5 12.5"
              stroke={stroke}
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function ActionButton({
  label,
  variant,
  onClick,
}: {
  label: string;
  variant: 'solid' | 'ghost';
  onClick: () => void;
}) {
  const [tick, setTick] = useState(0);
  const isSolid = variant === 'solid';

  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={() => setTick((t) => t + 1)}
      className={
        'group flex items-center h-[52px] lg:h-[clamp(44px,3.25vw,62px)] rounded-[12px] py-[4px] pr-[4px] pl-[16px] gap-[clamp(12px,0.875vw,18px)] transition-colors duration-300 ' +
        (isSolid
          ? 'bg-[#F9F4EC] hover:bg-[#FDFBF2]'
          : 'bg-[#F9F4EC]/[0.05] hover:bg-[#F9F4EC]/[0.12] border border-[#F9F4EC]/35')
      }
    >
      <span
        className={
          'font-display text-[17px] lg:text-[clamp(15px,1.1vw,21px)] tracking-[-0.02em] ' +
          (isSolid ? 'text-[#115334]' : 'text-[#F9F4EC]')
        }
      >
        <ShuttleLabel text={label} />
      </span>
      <span
        className={
          'flex items-center justify-center w-[44px] h-[44px] lg:w-[clamp(36px,2.6vw,54px)] lg:h-[clamp(36px,2.6vw,54px)] rounded-[10px] ' +
          (isSolid
            ? 'bg-[#115334]'
            : 'bg-[#F9F4EC]/20 border border-[#F9F4EC]/35')
        }
      >
        <ArrowIcon stroke={isSolid ? COLORS.cream : COLORS.cream} tick={tick} />
      </span>
    </button>
  );
}

function CampaignDeck() {
  const [hovered, setHovered] = useState(false);
  const collapsed = [
    { y: 5.06, scale: 352 / 422, bg: '#DED9CF' },
    { y: 14.92, scale: 392 / 422, bg: '#EAE7DD' },
    { y: 27, scale: 1, bg: '#F9F4EC' },
  ];

  return (
    <div
      className="relative hidden lg:block w-[422px] h-[165px] origin-bottom-right lg:scale-[0.85] xl:scale-[0.95] 2xl:scale-100"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="absolute -top-[285px] left-0 w-full h-[450px]" />
      {campaigns.map((campaign, index) => {
        const state = hovered
          ? { y: 27 - (2 - index) * (136 + 16), scale: 1, bg: '#F9F4EC' }
          : collapsed[index];
        return (
          <motion.div
            key={campaign.id}
            className="absolute w-[422px] h-[136px] p-[8px] rounded-[12px] border border-[#115334]/10 flex gap-3 items-center"
            style={{ transformOrigin: 'top center' }}
            animate={{
              y: state.y,
              scale: state.scale,
              backgroundColor: state.bg,
            }}
            transition={{ duration: 0.55, ease: AWWWARDS_EASE }}
          >
            <img
              src={campaign.image}
              alt=""
              className="w-[120px] h-[120px] rounded-[8px] object-cover flex-shrink-0"
            />
            <div className="flex flex-col justify-between h-full py-2 flex-1 min-w-0">
              <h3 className="font-display text-[22px] leading-[1.2] text-[#115334] line-clamp-2">
                {campaign.title}
              </h3>
              <CampaignStatus />
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

function CampaignStatus() {
  const [tick, setTick] = useState(0);
  return (
    <div
      className="flex items-center justify-between"
      onMouseEnter={() => setTick((t) => t + 1)}
    >
      <span className="text-[13px] text-[#115334]/70">Campagne active</span>
      <span className="w-6 h-6">
        <ArrowIcon stroke={COLORS.brand} tick={tick} />
      </span>
    </div>
  );
}

function ActionModal({
  mode,
  onClose,
}: {
  mode: Exclude<ModalMode, null>;
  onClose: () => void;
}) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [amount, setAmount] = useState<number>(siteConfig.donationAmounts[0]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const isDonate = mode === 'donate';

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (!fullName.trim() || !email.trim()) {
      setError('Merci de renseigner votre nom et votre email.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Merci de saisir une adresse email valide.');
      return;
    }

    setSubmitting(true);
    const payload = isDonate
      ? { full_name: fullName.trim(), email: email.trim(), amount }
      : { full_name: fullName.trim(), email: email.trim() };
    const { error: insertError } = await supabase
      .from(isDonate ? 'donations' : 'volunteer_applications')
      .insert(payload);
    setSubmitting(false);

    if (insertError) {
      setError(
        'Une erreur est survenue lors de l’envoi. Merci de réessayer.',
      );
      return;
    }
    setSubmitted(true);
  }

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#010D08]/70 backdrop-blur-xs"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
    >
      <motion.div
        className="w-full max-w-[460px] bg-[#F9F4EC] text-[#115334] rounded-[12px] p-6 sm:p-8 border border-[#115334]/15 relative"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 20, opacity: 0 }}
        transition={{ duration: 0.35, ease: AWWWARDS_EASE }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer"
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full text-[#115334]/60 hover:text-[#115334] hover:bg-[#115334]/10 transition-colors"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path
              d="M1 1L13 13M13 1L1 13"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>

        {submitted ? (
          <div className="py-6 text-center">
            <h3 className="font-display text-[26px] leading-[1.2] mb-3">
              {isDonate ? 'Merci pour votre générosité !' : 'Merci pour votre candidature !'}
            </h3>
            <p className="text-[15px] leading-[1.5] text-[#115334]/80">
              {isDonate
                ? 'Votre intention de don a bien été enregistrée. Notre équipe vous contactera très prochainement.'
                : 'Votre candidature a bien été reçue. Nous reviendrons vers vous par email.'}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 h-[44px] px-6 bg-[#115334] text-[#F9F4EC] rounded-[10px] font-display text-[16px] hover:bg-[#0E4630] transition-colors"
            >
              Fermer
            </button>
          </div>
        ) : (
          <>
            <h3 className="font-display text-[24px] sm:text-[26px] leading-[1.2] mb-2 pr-8">
              {isDonate
                ? 'Soutenir les actions d’Amour Solidarité Mondial'
                : 'Devenir bénévole'}
            </h3>
            <p className="text-[14px] leading-[1.5] text-[#115334]/80 mb-5">
              {isDonate
                ? 'Chaque contribution finance directement nos actions d’aide aux personnes vulnérables, nos cagnottes et nos projets de solidarité internationale.'
                : 'Rejoignez notre réseau de bénévoles et donnez de votre temps pour une cause qui vous ressemble.'}
            </p>
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <input
                type="text"
                placeholder="Nom complet"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="h-[46px] rounded-[8px] bg-[#FDFBF2] border border-[#115334]/25 px-4 text-[15px] outline-none focus:border-[#115334] transition-colors"
              />
              <input
                type="email"
                placeholder="Adresse email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-[46px] rounded-[8px] bg-[#FDFBF2] border border-[#115334]/25 px-4 text-[15px] outline-none focus:border-[#115334] transition-colors"
              />
              {isDonate && (
                <div className="grid grid-cols-3 gap-2">
                  {siteConfig.donationAmounts.map((value) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setAmount(value)}
                      className={
                        'h-[44px] rounded-[8px] border font-display text-[16px] transition-colors ' +
                        (amount === value
                          ? 'bg-[#115334] text-[#F9F4EC] border-[#115334]'
                          : 'bg-[#FDFBF2] text-[#115334] border-[#115334]/25 hover:bg-[#115334] hover:text-[#F9F4EC]')
                      }
                    >
                      {value} €
                    </button>
                  ))}
                </div>
              )}
              {error && (
                <p className="text-[13px] text-red-700 bg-red-50 border border-red-200 rounded-[8px] px-3 py-2">
                  {error}
                </p>
              )}
              <button
                type="submit"
                disabled={submitting}
                className="h-[48px] bg-[#115334] text-[#F9F4EC] rounded-[10px] font-display text-[16px] hover:bg-[#0E4630] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {submitting
                  ? 'Envoi en cours…'
                  : isDonate
                    ? 'Finaliser le don'
                    : 'Envoyer ma candidature'}
              </button>
            </form>
          </>
        )}
      </motion.div>
    </motion.div>
  );
}

export default function NgoHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalMode, setModalMode] = useState<ModalMode>(null);

  useEffect(() => {
    document.title =
      'Amour Solidarité Mondial — Des actions concrètes de solidarité, en France et dans le monde';
  }, []);

  return (
    <section
      className="relative md:sticky md:top-0 z-10 w-full h-auto md:h-screen md:min-h-[760px] overflow-hidden select-none bg-[#115334]"
      style={{ fontFamily: "'Instrument Sans', sans-serif" }}
    >
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Averia+Serif+Libre:ital,wght@0,400;0,700;1,400;1,700&family=Instrument+Sans:ital,wght@0,400..700;1,400..700&display=swap"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'NGO',
            name: 'Amour Solidarité Mondial',
            email: siteConfig.contact.email,
            telephone: siteConfig.contact.telephone,
          }),
        }}
      />

      <motion.div
        className="absolute inset-0 z-0 pointer-events-none"
        initial={{ opacity: 0.4, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease: AWWWARDS_EASE }}
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover object-center"
          src={heroVideo}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(0deg, rgba(1, 13, 8, 0.5), rgba(1, 13, 8, 0.5))',
          }}
        />
      </motion.div>

      <div className="relative z-10 w-full h-auto md:h-full flex flex-col justify-between items-start px-5 pt-[22px] pb-[32px] sm:px-8 md:px-12 lg:px-[90px] gap-14 md:gap-0">
        <motion.div
          className="w-full flex items-center md:items-end justify-between h-[32px] lg:h-[clamp(28px,2vw,38px)]"
          initial={{ y: -22, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.85, ease: AWWWARDS_EASE }}
        >
          <a href="#" className="flex items-center gap-2">
            <Logo />
            <span className="font-display text-[28px] lg:text-[clamp(23px,1.75vw,34px)] leading-[1] tracking-[-0.03em] text-[#F9F4EC]">
              {siteConfig.name}
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-[clamp(24px,2vw,40px)]">
            {siteConfig.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[clamp(16px,1.25vw,24px)] tracking-[-0.03em] text-[#F9F4EC]/90 hover:text-[#F9F4EC] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            className="flex lg:hidden w-8 h-8 items-center justify-center"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          >
            {menuOpen ? (
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <path
                  d="M8 8L24 24M24 8L8 24"
                  stroke={COLORS.cream}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            ) : (
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <path
                  d="M5 9H27M5 16H27M5 23H27"
                  stroke={COLORS.cream}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </button>
        </motion.div>

        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: AWWWARDS_EASE }}
              className="lg:hidden absolute top-[62px] left-5 right-5 sm:left-8 sm:right-8 z-40 bg-[#115334] border border-[#F9F4EC]/20 rounded-[12px] p-5 flex flex-col gap-4"
            >
              {siteConfig.nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-[20px] tracking-[-0.03em] text-[#F9F4EC]"
                >
                  {item.label}
                </a>
              ))}
            </motion.nav>
          )}
        </AnimatePresence>

        <div className="flex-1 flex flex-col justify-between w-full md:pt-[14vh] lg:pt-[clamp(80px,18vh,185px)]">
          <motion.div
            initial={{ y: 28, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.85, delay: 0.22, ease: AWWWARDS_EASE }}
          >
            <WaveHeadline text={siteConfig.tagline} />
            <p className="mt-5 text-[18px] sm:text-[20px] lg:text-[clamp(16.5px,1.375vw,27px)] leading-[1.4] text-[#F9F4EC]/90 max-w-[clamp(510px,42.44vw,840px)]">
              {siteConfig.description}
            </p>
          </motion.div>

          <motion.div
            className="flex flex-wrap gap-4 mt-8"
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.85, delay: 0.34, ease: AWWWARDS_EASE }}
          >
            <ActionButton
              label="Faire un don"
              variant="solid"
              onClick={() => setModalMode('donate')}
            />
            <ActionButton
              label="Devenir bénévole"
              variant="ghost"
              onClick={() => setModalMode('volunteer')}
            />
          </motion.div>

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10 mt-10">
            <motion.div
              className="max-w-[clamp(310px,23.75vw,460px)]"
              initial={{ y: 26, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.85, delay: 0.44, ease: AWWWARDS_EASE }}
            >
              <p className="text-[15px] sm:text-[16px] leading-[1.5] text-[#F9F4EC]/90">
                {siteConfig.trustCopy}
              </p>
              <div className="mt-4 flex items-center gap-4 flex-wrap sm:flex-nowrap">
                <div className="flex items-center">
                  {donorAvatars.map((src, idx) => (
                    <img
                      key={src}
                      src={src}
                      alt=""
                      className="w-[40px] h-[40px] lg:w-[clamp(34px,2.5vw,48px)] lg:h-[clamp(34px,2.5vw,48px)] rounded-full border border-[#F9F4EC] object-cover"
                      style={{
                        marginLeft: idx === 0 ? 0 : -12,
                        zIndex: idx + 1,
                        position: 'relative',
                      }}
                    />
                  ))}
                </div>
                <div>
                  <div className="flex gap-1">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <svg key={idx} width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path
                          d="M7 0.5L8.85 4.75L13.5 5.15L10 8.15L11 12.75L7 10.35L3 12.75L4 8.15L0.5 5.15L5.15 4.75L7 0.5Z"
                          fill={COLORS.cream}
                        />
                      </svg>
                    ))}
                  </div>
                  <p className="mt-1 text-[13px] text-[#F9F4EC]/80">
                    {siteConfig.donorsCaption}
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ y: 32, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.85, delay: 0.52, ease: AWWWARDS_EASE }}
            >
              <CampaignDeck />
            </motion.div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {modalMode && (
          <ActionModal mode={modalMode} onClose={() => setModalMode(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
