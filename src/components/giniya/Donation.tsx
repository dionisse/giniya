import React, { useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useInView,
  useMotionValueEvent,
} from 'framer-motion';
import { useLanguage } from '../../i18n/LanguageContext';
import { supabase } from '../../lib/supabase';

/**
 * Self-contained resources (Fonts, Colors, Free Image Links, SVGs, and Data)
 * All resources are kept inside the file so it works standalone on any platform.
 */
const RESOURCES = {
  googleFontsUrl:
    'https://fonts.googleapis.com/css2?family=Averia+Serif+Libre:ital,wght@0,400;0,700;1,400;1,700&family=Instrument+Sans:ital,wght@0,400..700;1,400..700&display=swap',
  donationVideo:
    'https://cdn.jiro.build/Giniya/All%20Images/donation%20page%20video%20converted.mp4',
};

interface DonationPlan {
  id: string;
  amount: number;
  titleKey: string;
  descriptionKey: string;
  highlighted: boolean;
  perks: { key: string; icon: 'check' | 'heart' | 'star' }[];
}

const DONATION_PLANS: DonationPlan[] = [
  {
    id: 'plan-water',
    amount: 20,
    titleKey: 'donation.plan.1.label',
    descriptionKey: 'donation.plan.1.description',
    highlighted: false,
    perks: [
      { key: 'donation.perk.1', icon: 'heart' },
      { key: 'donation.perk.2', icon: 'check' },
    ],
  },
  {
    id: 'plan-education',
    amount: 40,
    titleKey: 'donation.plan.2.label',
    descriptionKey: 'donation.plan.2.description',
    highlighted: true,
    perks: [
      { key: 'donation.perk.3', icon: 'check' },
      { key: 'donation.perk.4', icon: 'star' },
    ],
  },
  {
    id: 'plan-medical',
    amount: 100,
    titleKey: 'donation.plan.3.label',
    descriptionKey: 'donation.plan.3.description',
    highlighted: false,
    perks: [
      { key: 'donation.perk.5', icon: 'heart' },
      { key: 'donation.perk.6', icon: 'check' },
    ],
  },
];

const DONATION_STAT_IDS = ['donation-stat-donors', 'donation-stat-reach', 'donation-stat-transparency'];

/**
 * Word-safe left-to-right letter-by-letter typing animation component.
 * Ensures words never break across lines while typing each character sequentially.
 */
function TypingText({
  text,
  isTyping,
  baseDelay = 0,
  charSpeed = 0.022,
}: {
  text: string;
  isTyping: boolean;
  baseDelay?: number;
  charSpeed?: number;
}) {
  const words = text.split(' ');
  let charCounter = 0;

  return (
    <span className="inline">
      {words.map((word, wIdx) => {
        const chars = word.split('');
        const wordNode = (
          <span key={wIdx} className="inline-block whitespace-nowrap">
            {chars.map((ch, cIdx) => {
              const currentIndex = charCounter++;
              return (
                <motion.span
                  key={cIdx}
                  initial={{ opacity: 0, y: 4 }}
                  animate={
                    isTyping ? { opacity: 1, y: 0 } : { opacity: 0, y: 4 }
                  }
                  transition={{
                    duration: 0.15,
                    delay: isTyping
                      ? baseDelay + currentIndex * charSpeed
                      : 0,
                    ease: 'easeOut',
                  }}
                  className="inline-block"
                >
                  {ch}
                </motion.span>
              );
            })}
          </span>
        );

        if (wIdx < words.length - 1) {
          charCounter++;
          return (
            <React.Fragment key={wIdx}>
              {wordNode}
              <span> </span>
            </React.Fragment>
          );
        }

        return wordNode;
      })}
    </span>
  );
}

/**
 * Animated stat card (Staggered + Spring replay on hover)
 * Used for the 3 Impact Statistics in the video overlay.
 */
function AnimatedStatistic({
  id,
  amount,
  label,
  active,
}: {
  id: string;
  amount: string;
  label: string;
  active: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: false, amount: 0.5 });
  const isHovered = useRef(false);

  const trigger = active || (isInView && !isHovered.current) || isHovered.current;

  const y = useTransform(
    useSpring(trigger ? 1 : 0, { stiffness: 150, damping: 24 }),
    (v) => (1 - v) * 100
  );

  return (
    <motion.div
      ref={ref}
      onHoverStart={() => {
        isHovered.current = true;
      }}
      onHoverEnd={() => {
        isHovered.current = false;
      }}
      style={{ y }}
      className="flex flex-col items-start gap-[6px]"
    >
      <span
        className="text-[28px] lg:text-[clamp(26px,2vw,32px)] leading-[1.1] font-bold text-[#F8F5EC]"
        style={{ fontFamily: "'Averia Serif Libre', serif" }}
      >
        {amount}
      </span>
      <span
        className="text-[13px] lg:text-[14px] leading-[1.3] tracking-[-0.03em] font-normal text-[#F8F5EC]/80"
        style={{ fontFamily: "'Instrument Sans', sans-serif" }}
      >
        {label}
      </span>
      <div className="hidden">{id}</div>
    </motion.div>
  );
}

/**
 * Animated SVG icon (Fade + Scale on hover) for donation plan perks
 */
function PlanIcon({ icon }: { icon: 'check' | 'heart' | 'star' }) {
  const icons: Record<'check' | 'heart' | 'star', string> = {
    check: 'M20 6L9 17l-5-5',
    heart: 'M12 21s-6.7-4.5-9.3-9C1 9 2.5 5.5 6 5.5c2 0 3.2 1.2 4 2.4.8-1.2 2-2.4 4-2.4 3.5 0 5 3.5 3.3 6.5C18.7 16.5 12 21 12 21z',
    star: 'M12 2l3.1 6.2 6.9 1-5 4.8 1.2 6.8L12 17.8 5.8 20.8 7 14 2 9.2l6.9-1z',
  };
  return (
    <motion.svg
      whileHover={{ scale: 1.15, rotate: 8 }}
      transition={{ type: 'spring', stiffness: 300, damping: 15 }}
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#FE3F63"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0"
    >
      <path d={icons[icon]} />
    </motion.svg>
  );
}

/**
 * Donation Plan Card
 */
function PlanCard({
  plan,
  isSelected,
  onSelect,
}: {
  plan: DonationPlan;
  isSelected: boolean;
  onSelect: () => void;
}) {
  const { t } = useLanguage();

  return (
    <button
      type="button"
      onClick={onSelect}
      className={`relative text-left p-6 rounded-[16px] transition-all duration-300 w-full flex flex-col gap-[16px] border ${
        isSelected
          ? 'bg-[#F8F5EC] border-[#FE3F63] scale-[1.02] shadow-[0_20px_45px_rgba(1,13,8,0.22)]'
          : 'bg-[#F8F5EC]/5 border-[#F8F5EC]/15 hover:bg-[#F8F5EC]/10'
      }`}
    >
      {/* Plan Header (Title + Amount) */}
      <div className="flex flex-col gap-[16px]">
        <div className="flex items-start justify-between">
          <span
            className="text-[18px] font-bold text-[#F8F5EC] leading-[1.2]"
            style={{ fontFamily: "'Instrument Sans', sans-serif" }}
          >
            {t('donation.plan.title')} {plan.amount} €
          </span>
          {plan.highlighted && (
            <span className="text-[10px] font-semibold tracking-[0.1em] uppercase text-[#FE3F63] border border-[#FE3F63]/40 rounded-[6px] px-[8px] py-[2px]">
              {t('donation.plan.popular')}
            </span>
          )}
        </div>
        <p
          className="text-[14px] leading-[1.4] text-[#F8F5EC]/80"
          style={{ fontFamily: "'Instrument Sans', sans-serif" }}
        >
          {t(plan.descriptionKey)}
        </p>
      </div>

      {/* Plan Perks */}
      <div className="flex flex-col gap-[10px]">
        {plan.perks.map((perk) => (
          <div key={perk.key} className="flex items-center gap-[10px]">
            <PlanIcon icon={perk.icon} />
            <span
              className="text-[13px] leading-[1.3] text-[#F8F5EC]/90"
              style={{ fontFamily: "'Instrument Sans', sans-serif" }}
            >
              {t(perk.key)}
            </span>
          </div>
        ))}
      </div>

      {/* Plan Amount in Footer */}
      <div className="flex items-center justify-between pt-2 border-t border-[#F8F5EC]/10">
        <span
          className="text-[12px] uppercase tracking-[0.1em] text-[#F8F5EC]/60"
          style={{ fontFamily: "'Instrument Sans', sans-serif" }}
        >
          {t('donation.planAmount')}
        </span>
        <span
          className="text-[24px] font-bold text-[#F8F5EC]"
          style={{ fontFamily: "'Averia Serif Libre', serif" }}
        >
          {plan.amount} €
        </span>
      </div>

      {/* Selection indicator */}
      {isSelected && (
        <div className="absolute -top-3 -right-3 w-7 h-7 rounded-full bg-[#FE3F63] flex items-center justify-center shadow-[0_6px_16px_rgba(254,63,99,0.45)]">
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M3 7.5L5.5 10L11 4"
              stroke="#F8F5EC"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      )}
    </button>
  );
}

export default function Donation() {
  const { t, lang } = useLanguage();

  const scrollRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: rawProgress } = useScroll({
    target: scrollRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(rawProgress, {
    stiffness: 80,
    damping: 30,
  });

  // 0 = nothing, 1 = headline, 2 = stats
  const [revealStage, setRevealStage] = useState(0);
  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    let stage = 0;
    if (latest > 0.35) stage = 2;
    else if (latest > 0.12) stage = 1;
    setRevealStage((prev) => (prev === stage ? prev : stage));
  });

  const [selectedPlanId, setSelectedPlanId] = useState<string | null>(null);
  const [customAmountEnabled, setCustomAmountEnabled] = useState(false);
  const [customAmount, setCustomAmount] = useState('');
  const [frequency, setFrequency] = useState<'monthly' | 'oneTime'>(
    'monthly'
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [formError, setFormError] = useState('');

  // Track scroll for stats animations
  const stats = t<{ amount: string; label: string }[]>('donation.stats');

  const finalAmount = selectedPlanId
    ? DONATION_PLANS.find((p) => p.id === selectedPlanId)?.amount ?? 0
    : customAmount ? Number(customAmount) || 0 : 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (finalAmount <= 0) {
      setFormError(t('donation.error.amount'));
      return;
    }
    setIsSubmitting(true);
    setFormError('');

    try {
      const { error } = await supabase.from('donations').insert([
        {
          amount: finalAmount,
          frequency,
          language: lang,
        },
      ]);
      if (error) throw error;
      setIsCompleted(true);
    } catch (err) {
      setFormError(
        t('donation.error.submit') +
          (err instanceof Error ? err.message : '')
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setIsCompleted(false);
    setSelectedPlanId(null);
    setCustomAmountEnabled(false);
    setCustomAmount('');
    setFormError('');
  };

  return (
    <>
      {/* Self-contained Google Fonts link so this section never loses typography on any platform */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link
        rel="preconnect"
        href="https://fonts.gstatic.com"
        crossOrigin="anonymous"
      />
      <link href={RESOURCES.googleFontsUrl} rel="stylesheet" />

      {/* Background Container */}
      <section
        id="donate"
        ref={scrollRef}
        className="relative w-full bg-[#105235] flex flex-col items-stretch py-12 lg:py-16 xl:py-[clamp(70px,7vw,112px)] select-none"
        style={{ fontFamily: "'Instrument Sans', sans-serif" }}
      >
        {/* Background Video with Overlay */}
        <div className="absolute inset-0 z-0 w-full h-full overflow-hidden">
          <video
            src={RESOURCES.donationVideo}
            muted
            loop
            playsInline
            autoPlay
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(0deg, rgba(1, 13, 8, 0.72) 0%, rgba(1, 13, 8, 0.45) 100%)',
            }}
          />
        </div>

        {/* ==================== Top section: Slogan + Typing + Animated Stats ==================== */}
        <div className="relative z-20 flex flex-col items-start gap-8 px-4 sm:px-6 lg:px-10 xl:px-[clamp(40px,8vw,128px)]">
          <div className="flex flex-col items-start gap-[16px] lg:gap-[20px] max-w-[930px]">
            {/* Campaign Label */}
            <div className="box-border flex flex-row items-center py-[4px] pr-[14px] pl-[10px] gap-[10px] h-[31px] bg-[#F8F5EC]/[0.04] border border-[#F8F5EC]/[0.04] rounded-[6px]">
              <div className="relative w-[20px] h-[20px] flex items-center justify-center shrink-0">
                <svg
                  width="18"
                  height="20"
                  viewBox="0 0 28 31"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-[17.29px] h-[19.02px]"
                >
                  <path
                    d="M14.1 1.2C12.3 1.2 10.9 2.6 10.9 4.4C10.9 5.1 11.1 5.7 11.5 6.2C9.8 5.4 7.7 5.9 6.8 7.5C5.9 9.1 6.5 11.1 8.2 12.0C8.8 12.3 9.5 12.4 10.2 12.3C9.1 13.7 9.4 15.7 10.8 16.8C11.8 17.6 13.1 17.7 14.1 17.2C15.1 17.7 16.4 17.6 17.4 16.8C18.8 15.7 19.1 13.7 18.0 12.3C18.7 12.4 19.4 12.3 20.0 12.0C21.7 11.1 22.3 9.1 21.4 7.5C20.5 5.9 18.4 5.4 16.7 6.2C17.1 5.7 17.3 5.1 17.3 4.4C17.3 2.6 15.9 1.2 14.1 1.2ZM14.1 8.2C15.3 8.2 16.3 9.2 16.3 10.4C16.3 11.6 15.3 12.6 14.1 12.6C12.9 12.6 11.9 11.6 11.9 10.4C11.9 9.2 12.9 8.2 14.1 8.2Z"
                    fill="#F8F5EC"
                  />
                  <path
                    d="M2.6 11.0C2.2 13.8 3.1 17.3 5.4 20.1C7.1 22.1 9.4 23.7 11.9 25.2L12.7 23.1C10.7 21.7 8.9 20.2 7.6 18.4C6.5 16.9 6.0 15.2 6.1 13.5C7.1 14.6 8.5 15.5 10.1 16.1L10.8 14.2C8.6 13.3 6.8 11.8 5.4 10.1C4.4 8.9 2.9 9.3 2.6 11.0Z"
                    fill="#F8F5EC"
                  />
                  <path
                    d="M25.6 11.0C26.0 13.8 25.1 17.3 22.8 20.1C21.1 22.1 18.8 23.7 16.3 25.2L15.5 23.1C17.5 21.7 19.3 20.2 20.6 18.4C21.7 16.9 22.2 15.2 22.1 13.5C21.1 14.6 19.7 15.5 18.1 16.1L17.4 14.2C19.6 13.3 21.4 11.8 22.8 10.1C23.8 8.9 25.3 9.3 25.6 11.0Z"
                    fill="#F8F5EC"
                  />
                  <rect
                    x="4.5"
                    y="27.4"
                    width="7.3"
                    height="2.2"
                    rx="1.1"
                    transform="rotate(-8 4.5 27.4)"
                    fill="#F8F5EC"
                  />
                  <rect
                    x="16.5"
                    y="26.4"
                    width="7.3"
                    height="2.2"
                    rx="1.1"
                    transform="rotate(8 16.5 26.4)"
                    fill="#F8F5EC"
                  />
                </svg>
              </div>
              <span
                className="text-[16px] leading-[1.3] font-medium text-center text-[#F8F5EC] whitespace-nowrap"
                style={{ fontFamily: "'Instrument Sans', sans-serif" }}
              >
                {t('donation.label')}
              </span>
            </div>

            {/* Typing Headline */}
            <h2
              className="w-full text-[38px] sm:text-[46px] md:text-[54px] lg:text-[clamp(44px,4.5vw,72px)] leading-[1] font-bold text-[#F8F5EC] flex items-start"
              style={{ fontFamily: "'Averia Serif Libre', serif" }}
            >
              <TypingText
                text={`${t('donation.headline.1')} ${t('donation.headline.2')}`}
                isTyping={revealStage >= 1}
                baseDelay={0.06}
                charSpeed={0.018}
              />
            </h2>

            {/* Animated Stats */}
            <div className="hidden md:flex flex-row items-start gap-8 lg:gap-[clamp(40px,4vw,80px)] mt-2">
              {DONATION_STAT_IDS.map((id, i) => (
                <AnimatedStatistic
                  key={id}
                  id={id}
                  amount={stats[i]?.amount ?? ''}
                  label={stats[i]?.label ?? ''}
                  active={revealStage >= 2}
                />
              ))}
            </div>
          </div>
        </div>

        {/* ==================== Donation Content Area ==================== */}
        <div className="relative z-20 flex flex-col md:flex-row items-start md:items-start gap-8 lg:gap-12 mt-10 px-4 sm:px-6 lg:px-10 xl:px-[clamp(40px,8vw,128px)]">
          {/* Left: Donation Plans (Stacked Cards) */}
          <div className="flex flex-col items-start gap-[16px] w-full md:w-[clamp(280px,30vw,400px)]">
            {/* Plan Selection Header */}
            <div className="flex flex-col items-start gap-[6px]">
              <span
                className="text-[16px] font-bold text-[#F8F5EC] leading-[1.2]"
                style={{ fontFamily: "'Instrument Sans', sans-serif" }}
              >
                {t('donation.plan.label')}
              </span>
            </div>

            {/* Plans */}
            <div className="flex flex-col gap-[16px] w-full">
              {DONATION_PLANS.map((plan) => (
                <PlanCard
                  key={plan.id}
                  plan={plan}
                  isSelected={selectedPlanId === plan.id}
                  onSelect={() => {
                    setSelectedPlanId(plan.id);
                    setCustomAmountEnabled(false);
                    setCustomAmount('');
                  }}
                />
              ))}
            </div>

            {/* Custom Amount Toggle */}
            <label className="flex items-center gap-[10px] cursor-pointer mt-2">
              <input
                type="checkbox"
                checked={customAmountEnabled}
                onChange={(e) => {
                  setCustomAmountEnabled(e.target.checked);
                  if (e.target.checked) setSelectedPlanId(null);
                }}
                className="accent-[#FE3F63] w-[16px] h-[16px]"
              />
              <span
                className="text-[14px] text-[#F8F5EC]/90"
                style={{ fontFamily: "'Instrument Sans', sans-serif" }}
              >
                {t('donation.customToggle')}
              </span>
            </label>

            {customAmountEnabled && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="overflow-hidden"
              >
                <div className="flex items-center gap-[8px] mt-2">
                  <span
                    className="text-[14px] text-[#F8F5EC]/90"
                    style={{ fontFamily: "'Instrument Sans', sans-serif" }}
                  >
                    {t('donation.customLabel')}
                  </span>
                  <div className="relative w-full">
                    <span
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-[14px] text-[#F8F5EC]/60"
                      style={{ fontFamily: "'Instrument Sans', sans-serif" }}
                    >
                      €
                    </span>
                    <input
                      type="number"
                      min="1"
                      value={customAmount}
                      onChange={(e) => setCustomAmount(e.target.value)}
                      placeholder="50"
                      className="w-full bg-[#F8F5EC]/10 border border-[#F8F5EC]/20 rounded-[10px] pl-8 pr-3 py-3 text-[14px] text-[#F8F5EC] placeholder-[#F8F5EC]/50 focus:outline-none focus:border-[#FE3F63] transition-colors"
                      style={{ fontFamily: "'Instrument Sans', sans-serif" }}
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </div>

          {/* Right: Donation Form */}
          <div className="flex flex-col items-start gap-[20px] w-full md:w-[clamp(280px,30vw,400px)]">
            <div className="w-full p-[24px] bg-[#F8F5EC] rounded-[18px] shadow-[0_20px_45px_rgba(1,13,8,0.22)] flex flex-col gap-[16px]">
              {isCompleted ? (
                <div className="flex flex-col items-center gap-[12px] text-center py-8">
                  <motion.div
                    initial={{ scale: 0, rotate: -20 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 12 }}
                    className="w-16 h-16 rounded-full bg-[#105235] flex items-center justify-center"
                  >
                    <svg
                      width="32"
                      height="32"
                      viewBox="0 0 32 32"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M6 16l8 8 12-14"
                        stroke="#F8F5EC"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </motion.div>
                  <div className="flex flex-col items-center gap-[6px]">
                    <span
                      className="text-[20px] font-bold text-[#105235]"
                      style={{ fontFamily: "'Averia Serif Libre', serif" }}
                    >
                      {t('donation.thanksTitle')}
                    </span>
                    <span
                      className="text-[14px] text-[#105235]/80"
                      style={{ fontFamily: "'Instrument Sans', sans-serif" }}
                    >
                      {t('donation.thanksPrefix')} {finalAmount} €{' '}
                      {frequency === 'monthly'
                        ? t('donation.thanksMonthly')
                        : t('donation.thanksOneTime')}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="mt-2 px-6 py-3 bg-[#105235] text-[#F8F5EC] rounded-[10px] text-[14px] font-medium hover:bg-[#105235]/90 transition-colors"
                    style={{ fontFamily: "'Instrument Sans', sans-serif" }}
                  >
                    {t('donation.again')}
                  </button>
                </div>
              ) : (
                <>
                  {/* Frequency Toggle */}
                  <div className="flex flex-col gap-[8px]">
                    <span
                      className="text-[13px] font-medium text-[#105235]/80 uppercase tracking-[0.08em]"
                      style={{ fontFamily: "'Instrument Sans', sans-serif" }}
                    >
                      {t('donation.frequency.label')}
                    </span>
                    <div className="flex p-[4px] bg-[#FDFAF3] rounded-[10px] gap-[4px]">
                      <button
                        type="button"
                        onClick={() => setFrequency('monthly')}
                        className={`px-4 py-2 rounded-[7px] text-[13px] font-medium transition-all ${
                          frequency === 'monthly'
                            ? 'bg-[#105235] text-[#F8F5EC]'
                            : 'text-[#105235]/70 hover:bg-[#F8F5EC]/60'
                        }`}
                        style={{ fontFamily: "'Instrument Sans', sans-serif" }}
                      >
                        {t('donation.monthly')}
                      </button>
                      <button
                        type="button"
                        onClick={() => setFrequency('oneTime')}
                        className={`px-4 py-2 rounded-[7px] text-[13px] font-medium transition-all ${
                          frequency === 'oneTime'
                            ? 'bg-[#105235] text-[#F8F5EC]'
                            : 'text-[#105235]/70 hover:bg-[#F8F5EC]/60'
                        }`}
                        style={{ fontFamily: "'Instrument Sans', sans-serif" }}
                      >
                        {t('donation.oneTime')}
                      </button>
                    </div>
                  </div>

                  {/* Donation Summary */}
                  <div className="flex items-center justify-between bg-[#FDFAF3] rounded-[12px] p-4">
                    <div className="flex flex-col gap-[2px]">
                      <span
                        className="text-[11px] uppercase tracking-[0.08em] text-[#105235]/60"
                        style={{ fontFamily: "'Instrument Sans', sans-serif" }}
                      >
                        {t('donation.amountLabel')}
                      </span>
                      <span
                        className="text-[11px] text-[#105235]/70"
                        style={{ fontFamily: "'Instrument Sans', sans-serif" }}
                      >
                        {frequency === 'monthly'
                          ? t('donation.monthly')
                          : t('donation.oneTime')}
                      </span>
                    </div>
                    <span
                      className="text-[28px] font-bold text-[#105235]"
                      style={{ fontFamily: "'Averia Serif Libre', serif" }}
                    >
                      {finalAmount > 0 ? `${finalAmount} €` : '— €'}
                    </span>
                  </div>

                  {formError && (
                    <div className="text-[12px] text-[#B91C1C] bg-[#FEE2E2]/60 rounded-[8px] px-3 py-2">
                      {formError}
                    </div>
                  )}

                  {/* Submit Button */}
                  <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={isSubmitting || finalAmount <= 0}
                    className="w-full py-3.5 bg-[#105235] text-[#F8F5EC] rounded-[10px] text-[15px] font-medium transition-all hover:bg-[#105235]/90 disabled:opacity-40 disabled:cursor-not-allowed"
                    style={{ fontFamily: "'Instrument Sans', sans-serif" }}
                  >
                    {t('donation.checkout')} {finalAmount > 0 ? `${finalAmount} €` : ''}
                  </button>

                  <p
                    className="text-[11px] text-[#105235]/60 text-center"
                    style={{ fontFamily: "'Instrument Sans', sans-serif" }}
                  >
                    {t('donation.secureNote')}
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
