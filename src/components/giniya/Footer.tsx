import React, { useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { useLanguage } from '../../i18n/LanguageContext';

/**
 * Self-contained resources (Fonts, Colors, Free Image Links, SVGs, and Data)
 * All resources are kept inside the file so it works standalone on any platform.
 */
const RESOURCES = {
  googleFontsUrl:
    'https://fonts.googleapis.com/css2?family=Averia+Serif+Libre:ital,wght@0,400;0,700;1,400;1,700&family=Instrument+Sans:ital,wght@0,400..700;1,400..700&display=swap',
  // Community & solidarity gallery images
  galleryImages: [
    'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&q=80',
    'https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=800&q=80',
    'https://images.unsplash.com/photo-1542810634-71277d95dcbb?w=800&q=80',
    'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=800&q=80',
    'https://images.unsplash.com/photo-1568572933382-74d440642117?w=800&q=80',
    'https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=800&q=80',
    'https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=800&q=80',
    'https://images.unsplash.com/photo-1488161628813-04466f872be2?w=800&q=80',
    'https://images.unsplash.com/photo-1541723968-f09b766d1122?w=800&q=80',
    'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=800&q=80',
    'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80',
    'https://images.unsplash.com/photo-1518568814500-bf0f8d125f46?w=800&q=80',
    'https://images.unsplash.com/photo-1495020689067-958852a7765e?w=800&q=80',
    'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=800&q=80',
    'https://images.unsplash.com/photo-1485231183945-fffde7cc051e?w=800&q=80',
    'https://images.unsplash.com/photo-1505765050516-f72dcac9c60e?w=800&q=80',
  ],
};

interface FooterNavLink {
  labelKey: string;
  href: string;
}

const FOOTER_LINKS: FooterNavLink[] = [
  { labelKey: 'footer.nav.home', href: '#home' },
  { labelKey: 'footer.nav.about', href: '#about' },
  { labelKey: 'footer.nav.programs', href: '#campaigns' },
  { labelKey: 'footer.nav.mission', href: '#mission' },
  { labelKey: 'footer.nav.stories', href: '#testimonials' },
  { labelKey: 'footer.nav.getInvolved', href: '#join-us' },
  { labelKey: 'footer.nav.volunteer', href: '#join-us' },
  { labelKey: 'footer.nav.donate', href: '#donate' },
  { labelKey: 'footer.nav.contact', href: '#footer' },
  { labelKey: 'footer.nav.faqs', href: '#footer' },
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
 * Footer section: newsletter, navigation links, wave gallery, legal bar
 */
export default function Footer() {
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.includes('@')) {
      setSubscribed(true);
      setEmail('');
    }
  };

  // Positions for the wave gallery (desktop)
  const galleryPositions = [
    { top: '0%', left: '4%', rotate: -4 },
    { top: '20%', left: '18%', rotate: 3 },
    { top: '5%', left: '32%', rotate: -3 },
    { top: '24%', left: '46%', rotate: 4 },
    { top: '8%', left: '60%', rotate: -4 },
    { top: '22%', left: '74%', rotate: 3 },
    { top: '10%', left: '88%', rotate: -3 },
    { top: '55%', left: '8%', rotate: 4 },
    { top: '62%', left: '24%', rotate: -4 },
    { top: '60%', left: '40%', rotate: 3 },
    { top: '66%', left: '56%', rotate: -3 },
    { top: '64%', left: '70%', rotate: 4 },
    { top: '70%', left: '84%', rotate: -4 },
    { top: '45%', left: '96%', rotate: 3 },
  ];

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
        id="footer"
        className="relative w-full bg-[#105235] flex flex-col items-stretch py-12 lg:py-16 xl:py-[clamp(70px,7vw,112px)] select-none"
        style={{ fontFamily: "'Instrument Sans', sans-serif" }}
      >
        {/* ==================== Top: Newsletter + Nav ==================== */}
        <div className="relative z-20 flex flex-col lg:flex-row items-start lg:items-start justify-between gap-8 px-4 sm:px-6 lg:px-10 xl:px-[clamp(40px,8vw,128px)]">
          {/* Left: Newsletter */}
          <div className="flex flex-col items-start gap-[16px] lg:gap-[20px] max-w-[930px]">
            {/* Headline */}
            <h2
              className="w-full text-[38px] sm:text-[46px] md:text-[54px] lg:text-[clamp(44px,4.5vw,72px)] leading-[1] font-bold text-[#F8F5EC] flex items-start"
              style={{ fontFamily: "'Averia Serif Libre', serif" }}
            >
              <WaveLetterText
                lines={[t('footer.headline')]}
                baseDelay={0.05}
                charStagger={0.026}
              />
            </h2>

            {/* Newsletter form */}
            <form
              onSubmit={handleSubscribe}
              className="flex flex-col sm:flex-row items-start sm:items-center gap-3 w-full max-w-[520px]"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t('footer.placeholder')}
                className="flex-1 w-full bg-[#F8F5EC]/10 border border-[#F8F5EC]/20 rounded-[10px] px-4 py-3 text-[14px] text-[#F8F5EC] placeholder-[#F8F5EC]/50 focus:outline-none focus:border-[#FE3F63] transition-colors"
                style={{ fontFamily: "'Instrument Sans', sans-serif" }}
              />
              <button
                type="submit"
                className="px-6 py-3 bg-[#FE3F63] text-[#F8F5EC] rounded-[10px] text-[14px] font-medium transition-all hover:bg-[#FE3F63]/90 hover:scale-[1.03] whitespace-nowrap"
                style={{ fontFamily: "'Instrument Sans', sans-serif" }}
              >
                {t('footer.subscribe')}
              </button>
            </form>
            {subscribed && (
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-[14px] text-[#F8F5EC]/90"
                style={{ fontFamily: "'Instrument Sans', sans-serif" }}
              >
                {t('footer.subscribed')}
              </motion.p>
            )}
          </div>

          {/* Right: Quick navigation */}
          <div className="flex flex-col items-start gap-[12px] lg:max-w-[280px]">
            <span
              className="text-[13px] font-medium text-[#F8F5EC]/70 uppercase tracking-[0.1em]"
              style={{ fontFamily: "'Instrument Sans', sans-serif" }}
            >
              {t('footer.nav.getInvolved')}
            </span>
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.labelKey}
                href={link.href}
                className="text-[14px] text-[#F8F5EC]/80 hover:text-[#FE3F63] transition-colors"
                style={{ fontFamily: "'Instrument Sans', sans-serif" }}
              >
                {t(link.labelKey)}
              </a>
            ))}
          </div>
        </div>

        {/* ==================== Wave Gallery (desktop) ==================== */}
        <div className="hidden lg:block relative w-full h-[560px] mt-12 mx-10 xl:mx-[clamp(40px,8vw,128px)] overflow-hidden">
          {RESOURCES.galleryImages.slice(0, 14).map((src, idx) => {
            const pos = galleryPositions[idx];
            return (
              <div
                key={idx}
                className="absolute overflow-hidden rounded-[16px] shadow-[0_14px_35px_rgba(1,13,8,0.3)]"
                style={{
                  top: pos.top,
                  left: pos.left,
                  width: 'clamp(120px, 11vw, 180px)',
                  height: 'clamp(150px, 14vw, 220px)',
                  transform: `rotate(${pos.rotate}deg)`,
                }}
              >
                <motion.img
                  src={src}
                  alt={t('footer.alt.' + (idx + 1))}
                  className="w-full h-full object-cover"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: idx * 0.06 }}
                />
              </div>
            );
          })}
        </div>

        {/* ==================== Wave Gallery (mobile / tablet) ==================== */}
        <div className="flex lg:hidden flex-col gap-4 mt-10 px-4 sm:px-6">
          {RESOURCES.galleryImages.slice(0, 8).map((src, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="w-[180px] h-[130px] rounded-[16px] overflow-hidden shadow-[0_14px_35px_rgba(1,13,8,0.3)]"
            >
              <img
                src={src}
                alt={t('footer.alt.' + (idx + 1))}
                className="w-full h-full object-cover"
              />
            </motion.div>
          ))}
        </div>

        {/* ==================== Legal Bar ==================== */}
        <div className="relative z-20 mt-12 px-4 sm:px-6 lg:px-10 xl:px-[clamp(40px,8vw,128px)]">
          <div className="w-full pt-6 border-t border-[#F8F5EC]/15 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p
              className="text-[13px] text-[#F8F5EC]/70"
              style={{ fontFamily: "'Instrument Sans', sans-serif" }}
            >
              {t('footer.copyright')}
            </p>
            <div className="flex flex-row items-center gap-5">
              <a
                href="#footer"
                className="text-[13px] text-[#F8F5EC]/70 hover:text-[#FE3F63] transition-colors"
                style={{ fontFamily: "'Instrument Sans', sans-serif" }}
              >
                {t('footer.nav.contact')}
              </a>
              <a
                href="#footer"
                className="text-[13px] text-[#F8F5EC]/70 hover:text-[#FE3F63] transition-colors"
                style={{ fontFamily: "'Instrument Sans', sans-serif" }}
              >
                {t('footer.nav.faqs')}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
