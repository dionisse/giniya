import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useLanguage } from '../../i18n/LanguageContext';

/**
 * Self-contained resources (Fonts, Colors, Free Image Links, SVGs, and Data)
 * All resources are kept inside the file so it works standalone on any platform.
 */
const RESOURCES = {
  googleFontsUrl:
    'https://fonts.googleapis.com/css2?family=Averia+Serif+Libre:ital,wght@0,400;0,700;1,400;1,700&family=Instrument+Sans:ital,wght@0,400..700;1,400..700&display=swap',
  ctaVideos: [
    'https://cdn.jiro.build/Giniya/All%20Images/Collection%20video%201%20converted.mp4',
    'https://cdn.jiro.build/Giniya/All%20Images/Collection%20video%202%20converted.mp4',
    'https://cdn.jiro.build/Giniya/All%20Images/Collection%20video%203%20converted.mp4',
  ],
};

interface CtaCardData {
  id: string;
  line1Key: string;
  line2Key: string;
  descriptionKey: string;
  buttonKey: string;
  href: string;
}

const CTA_CARDS: CtaCardData[] = [
  {
    id: 'cta-volunteer',
    line1Key: 'cta.card.1.line1',
    line2Key: 'cta.card.1.line2',
    descriptionKey: 'cta.card.1.description',
    buttonKey: 'cta.card.1.button',
    href: '#join-us',
  },
  {
    id: 'cta-donate',
    line1Key: 'cta.card.2.line1',
    line2Key: 'cta.card.2.line2',
    descriptionKey: 'cta.card.2.description',
    buttonKey: 'cta.card.2.button',
    href: '#donate',
  },
  {
    id: 'cta-fundraise',
    line1Key: 'cta.card.3.line1',
    line2Key: 'cta.card.3.line2',
    descriptionKey: 'cta.card.3.description',
    buttonKey: 'cta.card.3.button',
    href: '#campaigns',
  },
];

/**
 * Left-to-right letter-by-letter opacity + wave animation component for the section heading.
 * Reverses back when scrolling away from the section.
 */
function WaveLetterText({
  lines,
  baseDelay = 0.05,
  charStagger = 0.026,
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
 * 3 cards with looping background videos + white text + coral hover button
 */
function CtaCard({ card, index }: { card: CtaCardData; index: number }) {
  const { t } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.12 }}
      className="relative w-full aspect-[4/5] md:aspect-[4/4.3] overflow-hidden rounded-[20px] shadow-[0_24px_60px_rgba(1,13,8,0.35)] group"
    >
      {/* Background Video with Overlay */}
      <video
        src={RESOURCES.ctaVideos[index]}
        muted
        loop
        playsInline
        autoPlay
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(0deg, rgba(1, 13, 8, 0.82) 0%, rgba(1, 13, 8, 0.35) 55%, rgba(1, 13, 8, 0.55) 100%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 w-full h-full flex flex-col items-start justify-end p-6 md:p-8 gap-4">
        {/* Line 1 + Line 2 (Bold, Multi-line) */}
        <div className="flex flex-col items-start gap-[2px]">
          <h3
            className="text-[26px] sm:text-[30px] lg:text-[clamp(26px,2.4vw,36px)] leading-[1.05] font-bold text-[#F8F5EC]"
            style={{ fontFamily: "'Averia Serif Libre', serif" }}
          >
            <span>{t(card.line1Key)} </span>
            <span className="block">{t(card.line2Key)}</span>
          </h3>
        </div>

        {/* Description */}
        <p
          className="text-[14px] lg:text-[15px] leading-[1.45] tracking-[-0.03em] font-normal text-[#F8F5EC]/85"
          style={{ fontFamily: "'Instrument Sans', sans-serif" }}
        >
          {t(card.descriptionKey)}
        </p>

        {/* Button */}
        <a
          href={card.href}
          className="inline-flex items-center gap-[8px] mt-2 px-5 py-2.5 bg-[#FE3F63] text-[#F8F5EC] rounded-[10px] text-[13px] font-medium transition-all hover:bg-[#FE3F63]/90 hover:scale-[1.03]"
          style={{ fontFamily: "'Instrument Sans', sans-serif" }}
        >
          {t(card.buttonKey)}
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M1 7h12M8 2l5 5-5 5"
              stroke="#F8F5EC"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </div>
    </motion.div>
  );
}

export default function CTA() {
  const { t } = useLanguage();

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
        id="cta"
        className="relative w-full bg-[#105235] flex flex-col items-stretch py-12 lg:py-16 xl:py-[clamp(70px,7vw,112px)] select-none"
        style={{ fontFamily: "'Instrument Sans', sans-serif" }}
      >
        {/* Top section: Label + Heading */}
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
                {t('cta.label')}
              </span>
            </div>

            {/* Heading */}
            <h2
              className="w-full text-[38px] sm:text-[46px] md:text-[54px] lg:text-[clamp(44px,4.5vw,72px)] leading-[1] font-bold text-[#F8F5EC] flex items-start"
              style={{ fontFamily: "'Averia Serif Libre', serif" }}
            >
              <WaveLetterText
                lines={[t('cta.headline.1'), t('cta.headline.2')]}
                baseDelay={0.05}
                charStagger={0.026}
              />
            </h2>
          </div>
        </div>

        {/* ==================== CTA Cards (3 stacked on mobile, side-by-side on md+) ==================== */}
        <div className="relative z-20 grid grid-cols-1 md:grid-cols-3 gap-5 px-4 sm:px-6 lg:px-10 xl:px-[clamp(40px,8vw,128px)] mt-10">
          {CTA_CARDS.map((card, idx) => (
            <CtaCard key={card.id} card={card} index={idx} />
          ))}
        </div>
      </section>
    </>
  );
}
