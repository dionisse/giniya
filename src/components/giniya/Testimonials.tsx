import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useInView,
  useMotionValueEvent,
} from 'framer-motion';
import { useLanguage } from '../../i18n/LanguageContext';

/**
 * Self-contained resources (Fonts, Colors, Free Image Links, SVGs, and Data)
 * All resources are kept inside the file so it works standalone on any platform.
 */
const RESOURCES = {
  googleFontsUrl:
    'https://fonts.googleapis.com/css2?family=Averia+Serif+Libre:ital,wght@0,400;0,700;1,400;1,700&family=Instrument+Sans:ital,wght@0,400..700;1,400..700&display=swap',
  testimonialImages: [
    'https://cdn.jiro.build/Jahid/vip+main+website+images/testimonials+images/testimonials+image+1.png',
    'https://cdn.jiro.build/Jahid/vip+main+website+images/testimonials+images/testimonials+image+2.png',
    'https://cdn.jiro.build/Jahid/vip+main+website+images/testimonials+images/testimonials+image+3.png',
    'https://cdn.jiro.build/Jahid/vip+main+website+images/testimonials+images/testimonials+image+4.png',
    'https://cdn.jiro.build/Jahid/vip+main+website+images/testimonials+images/testimonials+image+5.png',
    'https://cdn.jiro.build/Jahid/vip+main+website+images/testimonials+images/testimonials+image+6.png',
    'https://cdn.jiro.build/Jahid/vip+main+website+images/testimonials+images/testimonials+image+7.png',
    'https://cdn.jiro.build/Jahid/vip+main+website+images/testimonials+images/testimonials+image+8.png',
    'https://cdn.jiro.build/Jahid/vip+main+website+images/testimonials+images/testimonials+image+9.png',
  ],
};

interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  image: string;
}

const TESTIMONIAL_IDS = [
  't-1',
  't-2',
  't-3',
  't-4',
  't-5',
  't-6',
  't-7',
  't-8',
  't-9',
];

const IMPACT_STAT_IDS = ['testimonials-stat-supporters', 'testimonials-stat-countries', 'testimonials-stat-projects'];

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
 * Word-safe left-to-right word reveal animation (split by spaces).
 * Used for role labels to keep words intact without breaking across lines.
 */
function WordRevealText({
  text,
  isTyping,
  baseDelay = 0.38,
}: {
  text: string;
  isTyping: boolean;
  baseDelay?: number;
}) {
  const words = text.split(' ');

  return (
    <span className="inline">
      {words.map((word, wIdx) => {
        const wordNode = (
          <span key={wIdx} className="inline-block whitespace-nowrap">
            <motion.span
              initial={{ opacity: 0, y: 8 }}
              animate={
                isTyping ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }
              }
              transition={{
                duration: 0.22,
                delay: isTyping ? baseDelay + wIdx * 0.05 : 0,
                ease: 'easeOut',
              }}
              className="inline-block"
            >
              {word}
            </motion.span>
          </span>
        );

        if (wIdx < words.length - 1) {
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

interface CarouselCardProps {
  testimonial: Testimonial;
  index: number;
  active: boolean;
  variant: 'mobile' | 'desktop';
}

function CarouselCard({ testimonial, active, variant }: CarouselCardProps) {
  const { t } = useLanguage();
  if (variant === 'mobile') {
    return (
      <div className="flex flex-col items-center gap-[16px] w-[260px] shrink-0">
        <div
          className={`w-[156px] h-[156px] flex items-center justify-center border-[3px] rounded-full overflow-hidden transition-all duration-500 ${
            active
              ? 'border-[#FE3F63] scale-[1.03]'
              : 'border-[#F8F5EC]/20 scale-100'
          }`}
        >
          <img
            src={testimonial.image}
            alt={t('testimonials.alt.person')}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex flex-col items-center text-center gap-[8px]">
          <h3
            className="text-[17px] lg:text-[18px] font-medium text-[#F8F5EC] leading-[1.2]"
            style={{ fontFamily: "'Instrument Sans', sans-serif" }}
          >
            {testimonial.name}
          </h3>
          <p
            className="text-[13px] leading-[1.3] text-[#F8F5EC]/80"
            style={{ fontFamily: "'Instrument Sans', sans-serif" }}
          >
            {testimonial.role}
          </p>
        </div>
      </div>
    );
  }

  // Desktop variant: Appears at 1280px and above, compact card
  return (
    <div
      className={`flex flex-col items-center gap-[14px] p-[14px] rounded-[14px] transition-all duration-300 ${
        active ? 'bg-[#FE3F63] scale-[1.03]' : 'bg-transparent scale-100'
      }`}
    >
      <div
        className={`w-[100px] h-[100px] flex items-center justify-center border-[2px] rounded-full overflow-hidden transition-all duration-300 ${
          active ? 'border-[#F8F5EC]' : 'border-[#F8F5EC]/25'
        }`}
      >
        <img
          src={testimonial.image}
          alt={t('testimonials.alt.person')}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
      </div>
      <h3
        className="text-[15px] font-medium text-center leading-[1.2]"
        style={{
          color: active ? '#F8F5EC' : 'rgba(248, 245, 236, 0.8)',
          fontFamily: "'Instrument Sans', sans-serif",
          fontSize: '15px',
          fontWeight: 500,
          lineHeight: 1.2,
        }}
      >
        {testimonial.name}
      </h3>
      <p
        className="text-[11px] leading-[1.3] text-center"
        style={{
          color: active ? 'rgba(248, 245, 236, 0.9)' : 'rgba(248, 245, 236, 0.6)',
          fontFamily: "'Instrument Sans', sans-serif",
          fontSize: '11px',
          lineHeight: 1.3,
        }}
      >
        {testimonial.role}
      </p>
    </div>
  );
}

export default function Testimonials() {
  const { t } = useLanguage();

  const people: { id: string; name: string; role: string; quote: string; image: string }[] =
    TESTIMONIAL_IDS.map((id, i) => ({
      id,
      name: t('testimonials.item.' + (i + 1) + '.name'),
      role: t('testimonials.item.' + (i + 1) + '.role'),
      quote: t('testimonials.item.' + (i + 1) + '.quote'),
      image: RESOURCES.testimonialImages[i],
    }));

  // This is a carousel of 9 testimonial images with auto cycling and typing/reveal animations
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  // 0 = nothing, 1 = headline, 2 = quote, 3 = role, 4 = stats
  const [typingStage, setTypingStage] = useState(0);

  const { scrollYProgress } = useScroll({
    target: scrollRef,
    offset: ['start end', 'end start'],
  });

  // Déclenche les animations de typing au fil du scroll (valeur réelle, pas de .get() statique)
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    let stage = 0;
    if (latest > 0.35) stage = 4;
    else if (latest > 0.28) stage = 3;
    else if (latest > 0.22) stage = 2;
    else if (latest > 0.12) stage = 1;
    setTypingStage((prev) => (prev === stage ? prev : stage));
  });

  // Auto-cycle le témoignage actif (carrousel)
  useEffect(() => {
    const id = setInterval(() => {
      setActiveIndex((i) => (i + 1) % people.length);
    }, 5000);
    return () => clearInterval(id);
  }, [people.length]);

  const stats = t<{ amount: string; label: string }[]>('testimonials.stats');

  // Desktop Column Grouping: 9 testimonials grouped into 3 balanced columns (3 + 3 + 3)
  const desktopColumns = [people.slice(0, 3), people.slice(3, 6), people.slice(6, 9)];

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
        id="testimonials"
        ref={scrollRef}
        className="relative w-full bg-[#105235] flex flex-col items-stretch py-12 lg:py-16 xl:py-[clamp(70px,7vw,112px)] select-none overflow-hidden"
        style={{ fontFamily: "'Instrument Sans', sans-serif" }}
      >
        {/* Top section: Slogan + Typing Rotation Section 1 */}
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
                {t('testimonials.label')}
              </span>
            </div>

            {/* Typing Headline */}
            <h2
              className="w-full text-[38px] sm:text-[46px] md:text-[54px] lg:text-[clamp(44px,4.5vw,72px)] leading-[1] font-bold text-[#F8F5EC] flex items-start"
              style={{ fontFamily: "'Averia Serif Libre', serif" }}
            >
              <TypingText
                text={`${t('testimonials.headline.1')} ${t('testimonials.headline.2')}`}
                isTyping={typingStage >= 1}
                baseDelay={0.06}
                charSpeed={0.018}
              />
            </h2>

            {/* Quote + Role of Active Item */}
            <div className="flex flex-col items-start gap-[12px] max-w-[700px]">
              <div className="h-[28px]" key={`quote-${activeIndex}`}>
                <TypingText
                  text={people[activeIndex].quote}
                  isTyping={typingStage >= 2}
                  baseDelay={0.08}
                  charSpeed={0.012}
                />
              </div>
              <div className="h-[22px]" key={`role-${activeIndex}`}>
                <WordRevealText
                  text={people[activeIndex].role}
                  isTyping={typingStage >= 3}
                  baseDelay={0.18}
                />
              </div>
            </div>

            {/* Animated Stats */}
            <div className="hidden md:flex flex-row items-start gap-8 lg:gap-[clamp(40px,4vw,80px)] mt-2">
              {IMPACT_STAT_IDS.map((id, i) => (
                <AnimatedStatistic
                  key={id}
                  id={id}
                  amount={stats[i]?.amount ?? ''}
                  label={stats[i]?.label ?? ''}
                  active={typingStage >= 4}
                />
              ))}
            </div>
          </div>
        </div>

        {/* ==================== Mobile Vertical Carousel (< md) ==================== */}
        {/* Hidden on desktop (md+) */}
        <div className="relative z-10 flex md:hidden flex-col items-start gap-6 mt-10 px-4 sm:px-6">
          {/* Rotating items: Slot 1, 2, and 3 */}
          <div className="flex flex-col items-center gap-[16px] w-full overflow-hidden">
            <div className="flex flex-row items-center gap-[16px] overflow-x-auto snap-x snap-mandatory hide-scrollbar w-full pb-2">
              {people.map((testimonial, idx) => (
                <div
                  key={testimonial.id}
                  onClick={() => setActiveIndex(idx)}
                  className="snap-center shrink-0 cursor-pointer"
                >
                  <CarouselCard
                    testimonial={testimonial}
                    index={idx}
                    active={idx === activeIndex}
                    variant="mobile"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ==================== Desktop Column Carousel (md+) ==================== */}
        <div className="hidden md:block relative z-10 mt-10 px-10 xl:px-[clamp(40px,8vw,128px)]">
          {/* 3 Columns each with stacked Compact Cards */}
          <div className="grid grid-cols-[1fr_1fr_1fr] gap-[12px]">
            {desktopColumns.map((column, colIdx) => (
              <div
                key={colIdx}
                className="relative flex flex-col items-center gap-[12px]"
              >
                {column.map((testimonial) => {
                  const globalIdx = people.findIndex(
                    (p) => p.id === testimonial.id
                  );
                  return (
                    <div
                      key={testimonial.id}
                      className="relative flex flex-col items-center"
                    >
                      <CarouselCard
                        testimonial={testimonial}
                        index={globalIdx}
                        active={globalIdx === activeIndex}
                        variant="desktop"
                      />
                    </div>
                  );
                })}
              </div>
            ))}
          </div>

          {/* Viewport window decoration framing the middle column */}
          <div
            className="pointer-events-none absolute top-[30px] left-1/2 -translate-x-1/2 w-[clamp(260px,30vw,400px)] h-[430px] rounded-[24px] border border-[#05190E]/60 opacity-60"
            style={{
              background: 'linear-gradient(180deg, rgba(5,25,14,0.35) 0%, rgba(5,25,14,0.1) 100%)',
            }}
          />
        </div>

        {/* Bottom Support / Donors Decorative Row */}
        <div className="relative z-20 flex flex-col items-center gap-4 mt-12 md:mt-16 px-4">
          <div className="flex flex-row items-center gap-2">
            {t('testimonials.supporters').split(',').map((name, idx) => (
              <div
                key={idx}
                className="w-[32px] h-[32px] rounded-full border-[2px] border-[#F8F5EC] overflow-hidden flex items-center justify-center"
                style={{ marginLeft: idx === 0 ? 0 : -10 }}
              >
                <img
                  src={RESOURCES.testimonialImages[idx % 9]}
                  alt={name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
          <p
            className="text-[14px] text-[#F8F5EC]/80"
            style={{ fontFamily: "'Instrument Sans', sans-serif" }}
          >
            {t('testimonials.donors')}
          </p>
        </div>
      </section>
    </>
  );
}
