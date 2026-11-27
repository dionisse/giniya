import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '@/i18n/LanguageContext';

/**
 * Self-contained resources (Fonts, Colors, Free Image Links, SVGs, and Campaign Data)
 * Everything is kept inside Campaigns.tsx so the section works standalone on any platform.
 */
const COLORS = {
  darkGreen: '#115334',
  primaryBrand: '#115334',
  lightBg: '#F9F4EC',
  sectionBg: '#FDFBF2',
};

const RESOURCES = {
  googleFontsUrl:
    'https://fonts.googleapis.com/css2?family=Averia+Serif+Libre:ital,wght@0,400;0,700;1,400;1,700&family=Instrument+Sans:ital,wght@0,400..700;1,400..700&family=Inter+Tight:wght@400;500;600&display=swap',
};

interface CampaignItem {
  id: string;
  titleKey: string;
  descriptionKey: string;
  categories: string[];
  raisedKey: string;
  goalTextKey: string;
  percentage: number;
  badgeKey: string;
  image: string;
}

const CAMPAIGNS_DATA: CampaignItem[] = [
  {
    id: 'campaign-1',
    titleKey: 'campaign.1',
    descriptionKey: 'campaign.1.description',
    categories: [
      'campaigns.cat.shelter',
      'campaigns.cat.water',
      'campaigns.cat.food',
      'campaigns.cat.medical',
    ],
    raisedKey: 'campaign.1.raised',
    goalTextKey: 'campaign.1.goal',
    percentage: 75,
    badgeKey: 'campaign.1.badge',
    image:
      'https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'campaign-2',
    titleKey: 'campaign.2',
    descriptionKey: 'campaign.2.description',
    categories: [
      'campaigns.cat.shelter',
      'campaigns.cat.water',
      'campaigns.cat.food',
      'campaigns.cat.medical',
    ],
    raisedKey: 'campaign.2.raised',
    goalTextKey: 'campaign.2.goal',
    percentage: 68,
    badgeKey: 'campaign.2.badge',
    image:
      'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'campaign-3',
    titleKey: 'campaign.3',
    descriptionKey: 'campaign.3.description',
    categories: [
      'campaigns.cat.shelter',
      'campaigns.cat.water',
      'campaigns.cat.food',
      'campaigns.cat.medical',
    ],
    raisedKey: 'campaign.3.raised',
    goalTextKey: 'campaign.3.goal',
    percentage: 68,
    badgeKey: 'campaign.3.badge',
    image:
      'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=85',
  },
];

const AWWWARDS_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const AWWWARDS_HOVER_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * Left-to-right letter-by-letter opacity + wave animation component.
 * Reverses back when scrolling away from the section.
 */
function WaveLetterText({
  lines,
  baseDelay = 0.05,
  charStagger = 0.024,
}: {
  lines: string[];
  baseDelay?: number;
  charStagger?: number;
}) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(containerRef, { once: false, amount: 0.2 });
  let charIndex = 0;

  return (
    <span ref={containerRef} className="inline">
      {lines.map((line, lineIdx) => {
        const words = line.split(' ');
        return (
          <React.Fragment key={lineIdx}>
            {words.map((word, wordIdx) => {
              const chars = word.split('');
              const wordEl = (
                <span key={wordIdx} className="inline-block whitespace-nowrap">
                  {chars.map((char, cIdx) => {
                    const idx = charIndex++;
                    return (
                      <motion.span
                        key={cIdx}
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
                                delay: baseDelay + idx * charStagger,
                                times: [0, 0.6, 1],
                                ease: [0.22, 1, 0.36, 1],
                              }
                            : { duration: 0.25, ease: 'easeIn' }
                        }
                        className="inline-block will-change-transform"
                      >
                        {char}
                      </motion.span>
                    );
                  })}
                </span>
              );

              if (wordIdx < words.length - 1) {
                charIndex++;
                return (
                  <React.Fragment key={wordIdx}>
                    {wordEl}
                    <span> </span>
                  </React.Fragment>
                );
              }
              return wordEl;
            })}
            {lineIdx < lines.length - 1 && <br />}
          </React.Fragment>
        );
      })}
    </span>
  );
}

/**
 * Word-safe left-to-right letter-by-letter typing animation component.
 * Ensures words never break across lines while typing each character sequentially.
 */
function TypingText({
  text,
  isInView,
  baseDelay = 0,
  charSpeed = 0.012,
  className = '',
  style,
}: {
  text: string;
  isInView: boolean;
  baseDelay?: number;
  charSpeed?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  const words = text.split(' ');
  let charCounter = 0;

  return (
    <span className={`inline ${className}`} style={style}>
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
                    isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 4 }
                  }
                  transition={{
                    duration: 0.18,
                    delay: isInView ? baseDelay + currentIndex * charSpeed : 0,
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
 * Alternating Top-to-Bottom and Bottom-to-Top character animation
 * (Matching the AboutUs section metrics animation on view and on hover).
 */
function AlternatingMetricText({
  value,
  isInView,
  className = '',
  style,
}: {
  value: string;
  isInView: boolean;
  className?: string;
  style?: React.CSSProperties;
}) {
  const [hoverTick, setHoverTick] = useState(0);
  const chars = value.split('');

  return (
    <span
      onMouseEnter={() => setHoverTick((prev) => prev + 1)}
      className={`inline-flex flex-row items-center overflow-hidden py-0.5 cursor-pointer select-none ${className}`}
      style={style}
      aria-label={value}
    >
      {chars.map((char, idx) => {
        const hiddenY = idx % 2 === 0 ? '-115%' : '115%';
        return (
          <span
            key={`${idx}-${hoverTick}`}
            className="inline-block overflow-hidden"
          >
            <motion.span
              initial={{ y: hiddenY, opacity: 0 }}
              animate={
                isInView
                  ? { y: '0%', opacity: 1 }
                  : { y: hiddenY, opacity: 0 }
              }
              transition={{
                duration: 0.65,
                delay: idx * 0.055,
                ease: AWWWARDS_EASE,
              }}
              className="inline-block"
            >
              {char}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
}

/**
 * Individual Campaign Card with:
 * - Bottom-up blurry opacity reveal on scroll
 * - Active / Default state transition (only 1 card active at a time via scroll or hover)
 * - Left column letter-by-letter typing reveal without broken words
 * - 0% -> target% left-to-right progress bar fill
 * - Alternating character animation on pricing and percentage
 */
function CampaignCardItem({
  campaign,
  isActive,
  onMouseEnter,
  onMouseLeave,
  onActionClick,
  cardRef,
}: {
  campaign: CampaignItem;
  isActive: boolean;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onActionClick: (type: 'donate' | 'details', campaign: CampaignItem) => void;
  cardRef: (el: HTMLDivElement | null) => void;
}) {
  const localRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(localRef, { once: false, amount: 0.2 });
  const [donateTick, setDonateTick] = useState(0);
  const [detailsTick, setDetailsTick] = useState(0);
  const { t } = useLanguage();

  const title = t(campaign.titleKey);
  const description = t(campaign.descriptionKey);
  const raised = t(campaign.raisedKey);
  const goalText = t(campaign.goalTextKey);
  const badge = t(campaign.badgeKey);
  const percentageText = `${campaign.percentage}%`;

  const setRefs = (el: HTMLDivElement | null) => {
    localRef.current = el;
    cardRef(el);
  };

  return (
    <motion.article
      ref={setRefs}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      initial={{ opacity: 0, y: 56, filter: 'blur(12px)' }}
      animate={
        isInView
          ? { opacity: 1, y: 0, filter: 'blur(0px)' }
          : { opacity: 0, y: 56, filter: 'blur(12px)' }
      }
      transition={{ duration: 0.85, ease: AWWWARDS_EASE }}
      className={`w-full flex flex-col lg:flex-row justify-between items-center gap-8 lg:gap-[clamp(48px,9vw,144px)] transition-all duration-500 ${
        isActive
          ? 'bg-[#F9F4EC] p-5 sm:p-7 lg:p-[clamp(24px,2vw,32px)] rounded-[24px] lg:rounded-[32px]'
          : 'bg-transparent p-0 rounded-[24px]'
      }`}
    >
      {/* ==================== LEFT COLUMN: CAMPAIGN DETAILS ==================== */}
      <div className="w-full lg:w-[clamp(440px,47.88%,680px)] lg:min-h-[clamp(390px,30.625vw,490px)] flex flex-col justify-between items-start py-1 lg:py-[12px] gap-10 lg:gap-[clamp(48px,4.5vw,72px)] shrink-0">
        {/* Campaign Overview */}
        <div className="w-full flex flex-col items-start gap-[20px]">
          {/* Campaign Copy */}
          <div className="w-full flex flex-col items-start gap-[8px]">
            {/* Headline (48px Averia Serif Libre) */}
            <h3
              className="w-full text-[30px] sm:text-[36px] lg:text-[clamp(34px,3vw,48px)] leading-[1.2] tracking-[-0.03em] font-normal text-[#115334]"
              style={{ fontFamily: "'Averia Serif Libre', serif" }}
            >
              <TypingText
                text={title}
                isInView={isInView}
                baseDelay={0.05}
                charSpeed={0.018}
              />
            </h3>

            {/* Description (18px Instrument Sans, rgba(16, 82, 52, 0.8)) */}
            <p
              className="w-full text-[16px] lg:text-[clamp(15px,1.125vw,18px)] leading-[1.4] tracking-[-0.03em] font-normal text-[#115334]/80"
              style={{ fontFamily: "'Instrument Sans', sans-serif" }}
            >
              <TypingText
                text={description}
                isInView={isInView}
                baseDelay={0.22}
                charSpeed={0.006}
              />
            </p>
          </div>

          {/* Horizontal 1px Divider */}
          <div className="w-full h-[1px] bg-[#115334]/10" />

          {/* Campaign Categories (Bullet List) */}
          <div className="w-full max-w-[540px] flex flex-row flex-wrap items-center content-center gap-y-[14px] gap-x-[24px] sm:gap-x-[32px]">
            {campaign.categories.map((categoryKey, idx) => (
              <div
                key={`${categoryKey}-${idx}`}
                className="flex flex-row items-center gap-[10px] min-h-[19px]"
              >
                <span className="w-[8px] h-[8px] rounded-full bg-[#115334]/80 shrink-0" />
                <span
                  className="text-[15px] lg:text-[clamp(14px,1vw,16px)] leading-[1.2] tracking-[-0.03em] font-normal text-[#115334]/80 whitespace-nowrap"
                  style={{ fontFamily: "'Instrument Sans', sans-serif" }}
                >
                  <TypingText
                    text={t(categoryKey)}
                    isInView={isInView}
                    baseDelay={0.35 + idx * 0.08}
                    charSpeed={0.012}
                  />
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Campaign Progress & Actions */}
        <div className="w-full flex flex-col items-start gap-[28px] lg:gap-[32px]">
          {/* Progress Summary */}
          <div className="w-full flex flex-col items-start gap-[20px]">
            {/* Progress Bar (0% -> target% fill from left to right) */}
            <div className="relative w-full h-[8px] bg-[#115334]/10 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: '0%' }}
                animate={
                  isInView
                    ? { width: `${campaign.percentage}%` }
                    : { width: '0%' }
                }
                transition={{
                  duration: 1.15,
                  delay: 0.25,
                  ease: AWWWARDS_EASE,
                }}
                className="absolute left-0 top-0 bottom-0 h-full bg-[#115334] rounded-full"
              />
            </div>

            {/* Funding Summary Row */}
            <div className="w-full flex flex-row justify-between items-center gap-4">
              {/* Funding Amount ($45,300 of $60,000 goal) */}
              <div className="flex flex-row items-baseline gap-[6px]">
                <AlternatingMetricText
                  value={raised}
                  isInView={isInView}
                  className="text-[22px] lg:text-[clamp(20px,1.5vw,24px)] leading-[1] tracking-[-0.03em] font-normal text-[#115334]"
                  style={{ fontFamily: "'Averia Serif Libre', serif" }}
                />
                <span
                  className="text-[14px] leading-[1.4] tracking-[-0.03em] font-normal text-[#115334]/80 whitespace-nowrap"
                  style={{ fontFamily: "'Instrument Sans', sans-serif" }}
                >
                  <TypingText
                    text={goalText}
                    isInView={isInView}
                    baseDelay={0.45}
                    charSpeed={0.015}
                  />
                </span>
              </div>

              {/* Percentage (75% / 68%) */}
              <AlternatingMetricText
                value={percentageText}
                isInView={isInView}
                className="text-[22px] lg:text-[clamp(20px,1.5vw,24px)] leading-[1] tracking-[-0.03em] font-normal text-[#115334] text-right"
                style={{ fontFamily: "'Averia Serif Libre', serif" }}
              />
            </div>
          </div>

          {/* Donation Actions (No zoom on hover, no box-shadow, slow Awwwards hover motion) */}
          <div className="w-full sm:w-auto flex flex-row flex-wrap items-center gap-[12px] sm:gap-[16px]">
            {/* Donate Now Button */}
            <button
              type="button"
              onMouseEnter={() => setDonateTick((t) => t + 1)}
              onClick={() => onActionClick('donate', campaign)}
              className="group flex flex-row justify-between items-center py-[4px] pr-[4px] pl-[16px] gap-[14px] w-full sm:w-[205px] h-[52px] bg-[#115334] hover:bg-[#0E4630] rounded-[12px] transition-colors duration-300 cursor-pointer focus:outline-none"
            >
              <span
                className="relative overflow-hidden py-0.5 w-[119px] text-left text-[22px] leading-[1] tracking-[-0.03em] font-normal text-[#F9F4EC] whitespace-nowrap flex items-center"
                style={{ fontFamily: "'Averia Serif Libre', serif" }}
              >
                <motion.span
                  key={donateTick}
                  initial={
                    donateTick > 0 ? { y: '-105%', opacity: 0.3 } : false
                  }
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.85, ease: AWWWARDS_HOVER_EASE }}
                  className="inline-block will-change-transform"
                >
                  {t('campaigns.cta')}
                </motion.span>
                {donateTick > 0 && (
                  <motion.span
                    key={`out-${donateTick}`}
                    initial={{ y: '0%', opacity: 1 }}
                    animate={{ y: '105%', opacity: 0 }}
                    transition={{ duration: 0.8, ease: AWWWARDS_HOVER_EASE }}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 inline-block py-0.5 will-change-transform"
                  >
                    {t('campaigns.cta')}
                  </motion.span>
                )}
              </span>
              <span className="relative overflow-hidden flex items-center justify-center w-[52px] h-[44px] bg-[#F9F4EC] rounded-[12px] shrink-0">
                <motion.svg
                  key={donateTick}
                  initial={
                    donateTick > 0 ? { x: '-115%', opacity: 0.3 } : false
                  }
                  animate={{ x: '0%', opacity: 1 }}
                  transition={{ duration: 0.85, ease: AWWWARDS_HOVER_EASE }}
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-[20px] h-[20px] will-change-transform"
                >
                  <path
                    d="M3.5 10H16.5M16.5 10L11 4.5M16.5 10L11 15.5"
                    stroke="#115334"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </motion.svg>
                {donateTick > 0 && (
                  <motion.svg
                    key={`out-icon-${donateTick}`}
                    initial={{ x: '0%', opacity: 1 }}
                    animate={{ x: '115%', opacity: 0 }}
                    transition={{ duration: 0.8, ease: AWWWARDS_HOVER_EASE }}
                    aria-hidden="true"
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="pointer-events-none absolute w-[20px] h-[20px] will-change-transform"
                  >
                    <path
                      d="M3.5 10H16.5M16.5 10L11 4.5M16.5 10L11 15.5"
                      stroke="#115334"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </motion.svg>
                )}
              </span>
            </button>

            {/* View Details Button */}
            <button
              type="button"
              onMouseEnter={() => setDetailsTick((t) => t + 1)}
              onClick={() => onActionClick('details', campaign)}
              className={`group flex flex-row justify-between items-center py-[4px] pr-[4px] pl-[16px] gap-[14px] w-full sm:w-[205px] h-[52px] rounded-[12px] transition-colors duration-300 cursor-pointer focus:outline-none ${
                isActive
                  ? 'bg-[#FDFBF2]/80 hover:bg-[#FDFBF2]'
                  : 'bg-[#F9F4EC] hover:bg-[#F2EFE4]'
              }`}
            >
              <span
                className="relative overflow-hidden py-0.5 w-[119px] text-left text-[22px] leading-[1] tracking-[-0.03em] font-normal text-[#115334] whitespace-nowrap flex items-center"
                style={{ fontFamily: "'Averia Serif Libre', serif" }}
              >
                <motion.span
                  key={detailsTick}
                  initial={
                    detailsTick > 0 ? { y: '-105%', opacity: 0.3 } : false
                  }
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.85, ease: AWWWARDS_HOVER_EASE }}
                  className="inline-block will-change-transform"
                >
                  {t('campaigns.details')}
                </motion.span>
                {detailsTick > 0 && (
                  <motion.span
                    key={`out-${detailsTick}`}
                    initial={{ y: '0%', opacity: 1 }}
                    animate={{ y: '105%', opacity: 0 }}
                    transition={{ duration: 0.8, ease: AWWWARDS_HOVER_EASE }}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 inline-block py-0.5 will-change-transform"
                  >
                    {t('campaigns.details')}
                  </motion.span>
                )}
              </span>
              <span
                className={`relative overflow-hidden flex items-center justify-center w-[52px] h-[44px] rounded-[12px] shrink-0 transition-colors ${
                  isActive ? 'bg-[#F9F4EC]' : 'bg-[#FDFBF2]'
                }`}
              >
                <motion.svg
                  key={detailsTick}
                  initial={
                    detailsTick > 0 ? { x: '-115%', opacity: 0.3 } : false
                  }
                  animate={{ x: '0%', opacity: 1 }}
                  transition={{ duration: 0.85, ease: AWWWARDS_HOVER_EASE }}
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-[20px] h-[20px] will-change-transform"
                >
                  <path
                    d="M3.5 10H16.5M16.5 10L11 4.5M16.5 10L11 15.5"
                    stroke="#115334"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </motion.svg>
                {detailsTick > 0 && (
                  <motion.svg
                    key={`out-icon-${detailsTick}`}
                    initial={{ x: '0%', opacity: 1 }}
                    animate={{ x: '115%', opacity: 0 }}
                    transition={{ duration: 0.8, ease: AWWWARDS_HOVER_EASE }}
                    aria-hidden="true"
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="pointer-events-none absolute w-[20px] h-[20px] will-change-transform"
                  >
                    <path
                      d="M3.5 10H16.5M16.5 10L11 4.5M16.5 10L11 15.5"
                      stroke="#115334"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </motion.svg>
                )}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* ==================== RIGHT COLUMN: CAMPAIGN IMAGE ==================== */}
      <div className="relative w-full lg:w-[clamp(400px,42.5%,578px)] aspect-[578/490] rounded-[20px] lg:rounded-[24px] overflow-hidden shrink-0 bg-[#115334]/10">
        <img
          src={campaign.image}
          alt={title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center"
        />

        {/* Campaign Category Badge (Top-Left: left 16px, top 16px, #115334 bg, 12px radius) */}
        <div
          className="absolute left-[16px] top-[16px] flex flex-row justify-center items-center px-[24px] py-[8px] h-[41px] bg-[#115334] rounded-[12px]"
          style={{ fontFamily: "'Inter Tight', 'Instrument Sans', sans-serif" }}
        >
          <span className="text-[18px] leading-[1.4] font-medium text-[#F9F4EC] text-center whitespace-nowrap">
            {badge}
          </span>
        </div>
      </div>
    </motion.article>
  );
}

export default function Campaigns() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [scrollActiveIndex, setScrollActiveIndex] = useState<number>(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [exploreTick, setExploreTick] = useState<number>(0);
  const [modalState, setModalState] = useState<{
    type: 'donate' | 'details' | 'explore';
    campaign?: CampaignItem;
  } | null>(null);

  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const headerRef = useRef<HTMLDivElement | null>(null);
  const isHeaderInView = useInView(headerRef, { once: false, amount: 0.25 });

  // Update active card based on scroll position (whichever card is closest to viewport center)
  useEffect(() => {
    const handleScroll = () => {
      const viewportCenter = window.innerHeight * 0.5;
      let closestIdx = 0;
      let minDistance = Infinity;

      cardRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const cardCenter = rect.top + rect.height * 0.5;
        const dist = Math.abs(cardCenter - viewportCenter);
        if (dist < minDistance) {
          minDistance = dist;
          closestIdx = idx;
        }
      });

      setScrollActiveIndex(closestIdx);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Only 1 card is active at a time: hovered card takes priority, otherwise scroll-active card
  const activeCardIndex =
    hoveredIndex !== null ? hoveredIndex : scrollActiveIndex;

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

      <section
        id="campaigns"
        className="relative z-20 w-full bg-[#FDFBF2] text-[#115334] px-5 py-16 sm:px-8 sm:py-20 md:px-12 md:py-24 lg:px-[90px] lg:py-[clamp(68px,6vw,96px)] flex flex-col items-center gap-14 lg:gap-[clamp(56px,5.25vw,84px)]"
        style={{
          fontFamily: "'Instrument Sans', sans-serif",
          backgroundColor: COLORS.sectionBg,
        }}
      >
        {/* ==================== CAMPAIGN HEADER ==================== */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 32 }}
          animate={
            isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }
          }
          transition={{ duration: 0.85, ease: AWWWARDS_EASE }}
          className="flex flex-col items-center p-0 gap-[12px] w-full max-w-[730px] lg:max-w-[clamp(560px,45.625vw,860px)]"
        >
          {/* Campaign Label (Title Row) */}
          <div className="box-border flex flex-row items-center py-[4px] pr-[14px] pl-[10px] gap-[10px] h-[31px] bg-[#115334]/[0.04] border border-[#115334]/[0.04] rounded-[6px]">
            {/* 20x20 Vector Logo in #115334 */}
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
                  d="M14.1 1.2C12.3 1.2 10.9 2.6 10.9 4.4C10.9 5.1 11.1 5.7 11.5 6.2C9.8 5.4 7.7 5.9 6.8 7.5C5.9 9.1 6.5 11.1 8.2 12.0C8.8 12.3 9.5 12.4 10.2 12.3C9.1 13.7 9.4 15.7 10.8 16.8C11.8 17.6 13.1 17.7 14.1 17.2C15.1 17.7 16.4 17.6 17.4 16.8C18.8 15.7 19.1 13.7 18.0 12.3C18.7 12.4 19.4 12.3 20.0 12.0C21.7 11.1 22.3 9.1 21.4 7.5C20.5 5.9 18.4 5.4 16.7 6.2C17.1 5.7 17.3 5.1 17.3 2.6 15.9 1.2 14.1 1.2ZM14.1 8.2C15.3 8.2 16.3 9.2 16.3 10.4C16.3 11.6 15.3 12.6 14.1 12.6C12.9 12.6 11.9 11.6 11.9 10.4C11.9 9.2 12.9 8.2 14.1 8.2Z"
                  fill="#115334"
                />
                <path
                  d="M2.6 11.0C2.2 13.8 3.1 17.3 5.4 20.1C7.1 22.1 9.4 23.7 11.9 25.2L12.7 23.1C10.7 21.7 8.9 20.2 7.6 18.4C6.5 16.9 6.0 15.2 6.1 13.5C7.1 14.6 8.5 15.5 10.1 16.1L10.8 14.2C8.6 13.3 6.8 11.8 5.4 10.1C4.4 8.9 2.9 9.3 2.6 11.0Z"
                  fill="#115334"
                />
                <path
                  d="M25.6 11.0C26.0 13.8 25.1 17.3 22.8 20.1C21.1 22.1 18.8 23.7 16.3 25.2L15.5 23.1C17.5 21.7 19.3 20.2 20.6 18.4C21.7 16.9 22.2 15.2 22.1 13.5C21.1 14.6 19.7 15.5 18.1 16.1L17.4 14.2C19.6 13.3 21.4 11.8 22.8 10.1C23.8 8.9 25.3 9.3 25.6 11.0Z"
                  fill="#115334"
                />
                <rect
                  x="4.5"
                  y="27.4"
                  width="7.3"
                  height="2.2"
                  rx="1.1"
                  transform="rotate(-8 4.5 27.4)"
                  fill="#115334"
                />
                <rect
                  x="16.5"
                  y="26.4"
                  width="7.3"
                  height="2.2"
                  rx="1.1"
                  transform="rotate(8 16.5 26.4)"
                  fill="#115334"
                />
              </svg>
            </div>

            <span
              className="text-[16px] leading-[1.3] font-medium text-center text-[#115334] whitespace-nowrap"
              style={{ fontFamily: "'Instrument Sans', sans-serif" }}
            >
              {t('campaigns.lead')}
            </span>
          </div>

          {/* Section Description (64px Averia Serif Libre Bold, line-height 90%) */}
          <h2
            className="w-full text-[38px] sm:text-[48px] md:text-[56px] lg:text-[clamp(48px,4vw,64px)] leading-[0.9] font-bold text-center text-[#115334]"
            style={{ fontFamily: "'Averia Serif Libre', serif" }}
          >
            <WaveLetterText
              lines={[t('campaigns.heading')]}
              baseDelay={0.05}
              charStagger={0.024}
            />
          </h2>
        </motion.div>

        {/* ==================== CAMPAIGN LIST CONTAINER ==================== */}
        <div className="w-full flex flex-col items-center p-0 gap-12 lg:gap-[clamp(44px,4vw,64px)]">
          {CAMPAIGNS_DATA.map((campaign, idx) => (
            <React.Fragment key={campaign.id}>
              <CampaignCardItem
                campaign={campaign}
                isActive={activeCardIndex === idx}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                onActionClick={(type, item) =>
                  setModalState({ type, campaign: item })
                }
                cardRef={(el) => {
                  cardRefs.current[idx] = el;
                }}
              />

              {/* Divider between cards */}
              {idx < CAMPAIGNS_DATA.length - 1 && (
                <div className="w-full h-[1px] bg-[#115334]/10" />
              )}
            </React.Fragment>
          ))}

          {/* ==================== CAMPAIGN FOOTER ==================== */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.75, ease: AWWWARDS_EASE }}
            className="w-full flex flex-col items-center p-0 gap-[32px]"
          >
            {/* Full-width 1px Divider */}
            <div className="w-full h-[1px] bg-[#115334]/10" />

            {/* Explore all Campaigns Button (299px x 52px, no zoom, no shadow, slow Awwwards hover motion) */}
            <button
              type="button"
              onMouseEnter={() => setExploreTick((t) => t + 1)}
              onClick={() => navigate('/campagnes')}
              className="group flex flex-row justify-between items-center py-[4px] pr-[4px] pl-[16px] gap-[14px] w-full max-w-[299px] h-[52px] bg-[#115334] hover:bg-[#0E4630] rounded-[12px] transition-colors duration-300 cursor-pointer focus:outline-none"
            >
              <span
                className="relative overflow-hidden py-0.5 w-[213px] text-left text-[22px] leading-[1] tracking-[-0.03em] font-normal text-[#F9F4EC] whitespace-nowrap flex items-center"
                style={{ fontFamily: "'Averia Serif Libre', serif" }}
              >
                <motion.span
                  key={exploreTick}
                  initial={
                    exploreTick > 0 ? { y: '-105%', opacity: 0.3 } : false
                  }
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.85, ease: AWWWARDS_HOVER_EASE }}
                  className="inline-block will-change-transform"
                >
                  {t('campaigns.explore')}
                </motion.span>
                {exploreTick > 0 && (
                  <motion.span
                    key={`out-${exploreTick}`}
                    initial={{ y: '0%', opacity: 1 }}
                    animate={{ y: '105%', opacity: 0 }}
                    transition={{ duration: 0.8, ease: AWWWARDS_HOVER_EASE }}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 inline-block py-0.5 will-change-transform"
                  >
                    {t('campaigns.explore')}
                  </motion.span>
                )}
              </span>
              <span className="relative overflow-hidden flex items-center justify-center w-[52px] h-[44px] bg-[#F9F4EC] rounded-[12px] shrink-0">
                <motion.svg
                  key={exploreTick}
                  initial={
                    exploreTick > 0 ? { x: '-115%', opacity: 0.3 } : false
                  }
                  animate={{ x: '0%', opacity: 1 }}
                  transition={{ duration: 0.85, ease: AWWWARDS_HOVER_EASE }}
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-[20px] h-[20px] will-change-transform"
                >
                  <path
                    d="M3.5 10H16.5M16.5 10L11 4.5M16.5 10L11 15.5"
                    stroke="#115334"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </motion.svg>
                {exploreTick > 0 && (
                  <motion.svg
                    key={`out-icon-${exploreTick}`}
                    initial={{ x: '0%', opacity: 1 }}
                    animate={{ x: '115%', opacity: 0 }}
                    transition={{ duration: 0.8, ease: AWWWARDS_HOVER_EASE }}
                    aria-hidden="true"
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="pointer-events-none absolute w-[20px] h-[20px] will-change-transform"
                  >
                    <path
                      d="M3.5 10H16.5M16.5 10L11 4.5M16.5 10L11 15.5"
                      stroke="#115334"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </motion.svg>
                )}
              </span>
            </button>
          </motion.div>
        </div>

        {/* Interactive Modal for Campaign Actions */}
        <AnimatePresence>
          {modalState && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setModalState(null)}
              className="fixed inset-0 z-50 bg-[#010D08]/70 backdrop-blur-xs flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.35, ease: AWWWARDS_EASE }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-[480px] bg-[#F9F4EC] text-[#115334] rounded-[16px] p-6 sm:p-8 flex flex-col gap-4 border border-[#115334]/15"
              >
                <div className="flex items-start justify-between gap-4">
                  <h3
                    className="text-[28px] leading-[1.15] tracking-[-0.03em] font-normal text-[#115334]"
                    style={{ fontFamily: "'Averia Serif Libre', serif" }}
                  >
                    {modalState.type === 'donate' &&
                      modalState.campaign &&
                      (t('campaigns.modalDonate') +
                        ' : ' +
                        t(modalState.campaign.titleKey))}
                    {modalState.type === 'details' &&
                      modalState.campaign &&
                      t(modalState.campaign.titleKey)}
                    {modalState.type === 'explore' &&
                      t('campaigns.modalExplore')}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setModalState(null)}
                    aria-label="Close modal"
                    className="text-[#115334]/70 hover:text-[#115334] p-1 cursor-pointer"
                  >
                    ✕
                  </button>
                </div>

                <p
                  className="text-[16px] leading-[1.45] tracking-[-0.03em] text-[#115334]/85"
                  style={{ fontFamily: "'Instrument Sans', sans-serif" }}
                >
                  {modalState.campaign
                    ? t(modalState.campaign.descriptionKey)
                    : t('campaigns.modalExploreDesc')}
                </p>

                {modalState.campaign && (
                  <div className="flex items-center justify-between py-2 border-y border-[#115334]/10 text-[16px]">
                    <span className="font-medium">
                      {t('campaigns.modalRaised')}:{' '}
                      {t(modalState.campaign.raisedKey)}{' '}
                      <span className="text-[#115334]/70">
                        ({t(modalState.campaign.goalTextKey)})
                      </span>
                    </span>
                    <span
                      className="font-bold text-[20px]"
                      style={{ fontFamily: "'Averia Serif Libre', serif" }}
                    >
                      {`${modalState.campaign.percentage}%`}
                    </span>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setModalState(null)}
                  className="mt-2 w-full h-[48px] bg-[#115334] text-[#F9F4EC] rounded-[10px] text-[20px] tracking-[-0.03em] cursor-pointer transition-opacity hover:opacity-95"
                  style={{ fontFamily: "'Averia Serif Libre', serif" }}
                >
                  {modalState.type === 'donate'
                    ? t('campaigns.modalProceed')
                    : t('campaigns.modalClose')}
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </>
  );
}
