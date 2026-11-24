import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from "framer-motion";
import type { Variants } from "framer-motion";
import { Globe, HandHeart, HeartHandshake, ShieldCheck, Wallet, type LucideIcon } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { siteConfig } from '@/config/site';

// Custom SVG Icons for the social buttons
const FacebookIcon = ({ active }: { active: boolean }) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="transition-colors duration-300"
    style={{ color: active ? '#F9F4EC' : '#115334' }}
  >
    <path d="M22 12C22 6.477 17.523 2 12 2S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12z" />
  </svg>
);

const LinkedInIcon = ({ active }: { active: boolean }) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="transition-colors duration-300"
    style={{ color: active ? '#F9F4EC' : '#115334' }}
  >
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
  </svg>
);

const TwitterIcon = ({ active }: { active: boolean }) => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="transition-colors duration-300"
    style={{ color: active ? '#F9F4EC' : '#115334' }}
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

// High-fidelity heart SVG matching the design, with a sparkle/star on the top-right
const HeartIcon = () => (
  <svg width="60" height="40" viewBox="0 0 64 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[#115334]">
    <path
      d="M32 6C26 0 14 2.5 14 13c0 7.5 8 11.5 18 17c10-5.5 18-9.5 18-17C50 2.5 38 0 32 6Z"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M48 4l1.5 3 3 1.5-3 1.5L48 13l-1.5-3-3-1.5 3-1.5z"
      fill="currentColor"
    />
  </svg>
);

const objectiveIcons: LucideIcon[] = [
  HandHeart,
  ShieldCheck,
  Wallet,
  HeartHandshake,
  Globe,
];

export default function MissionSection({ className }: { className?: string }) {
  const [activeSocial, setActiveSocial] = useState<string>('facebook');
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const isAllInView = useInView(containerRef, { once: true, amount: 0.15 });

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.60;
    }
  }, []);

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30, filter: 'blur(4px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        type: 'spring' as const,
        stiffness: 70,
        damping: 18,
      },
    },
  };

  const leftVideoVariants: Variants = {
    hidden: { opacity: 0, x: -60, filter: 'blur(8px)' },
    visible: {
      opacity: 1,
      x: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 1.2,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />

      <section
        id="mission"
        ref={containerRef}
        className={"scroll-mt-8 w-full bg-[#F9F4EC] relative overflow-hidden " + (className || "")}
      >
        <div className="relative min-h-screen lg:h-screen flex items-center justify-center overflow-hidden py-16 lg:py-0">
        <motion.div
          variants={leftVideoVariants}
          initial="hidden"
          animate={isAllInView ? "visible" : "hidden"}
          style={{
            width: '886px',
            height: '532px',
            aspectRatio: '443/266',
            left: '-238px',
            WebkitMaskImage: 'radial-gradient(circle at 50% 50%, black 35%, transparent 70%)',
            maskImage: 'radial-gradient(circle at 50% 50%, black 35%, transparent 70%)',
          }}
          className="absolute top-1/2 -translate-y-1/2 pointer-events-none select-none z-10 hidden xl:block"
        >
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover rounded-none border-none outline-none"
            style={{ mixBlendMode: 'multiply' }}
          >
            <source src="https://cdn.jiro.build/Flora/Glimpse/All%20Images/globe%20video.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-r from-[#F9F4EC]/20 via-transparent to-[#F9F4EC]/20 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#F9F4EC]/20 via-transparent to-[#F9F4EC]/20 pointer-events-none" />
        </motion.div>

        <div className="w-full max-w-[1440px] px-8 sm:px-16 lg:px-24 flex flex-col lg:flex-row items-center justify-between relative z-20 gap-16 lg:gap-8">
          <div
            style={{ width: '300px' }}
            className="flex flex-col items-start gap-[202px] flex-shrink-0 w-full lg:w-[300px] relative"
          >
            <motion.div
              variants={itemVariants}
              initial="hidden"
              animate={isAllInView ? "visible" : "hidden"}
              style={{
                padding: '6px 14px',
                gap: '10px',
                border: '1px solid rgba(17, 83, 52, 0.12)',
                background: '#FDFBF2',
              }}
              className="flex justify-center items-center rounded-full"
            >
              <span
                style={{
                  color: '#115334',
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 600,
                  letterSpacing: '-0.4px',
                }}
                className="text-[16px] leading-[24px] text-center"
              >
                Notre mission
              </span>
            </motion.div>

            <motion.div
              variants={itemVariants}
              initial="hidden"
              animate={isAllInView ? "visible" : "hidden"}
              className="flex items-center gap-6 self-stretch w-full"
            >
              <div className="flex-shrink-0">
                <HeartIcon />
              </div>

              <div className="flex items-center gap-6 flex-1">
                <div className="w-[1.5px] h-10 bg-[#115334]" />
                <p
                  style={{
                    color: '#115334',
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 400,
                    letterSpacing: '-0.2px',
                  }}
                  className="text-[18px] leading-[28px]"
                >
                  Des actions concrètes, en France et dans le monde
                </p>
              </div>
            </motion.div>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isAllInView ? "visible" : "hidden"}
            style={{ maxWidth: '760px' }}
            className="flex flex-col items-start w-full lg:w-[760px] flex-shrink-0"
          >
            <motion.h2
              variants={itemVariants}
              style={{
                fontFamily: '"Plus Jakarta Sans", sans-serif',
                fontWeight: 600,
                letterSpacing: '-0.3px',
              }}
              className="text-[36px] sm:text-[48px] leading-[42px] sm:leading-[52px] text-left"
            >
              <span className="text-[#115334]">Agir concrètement, partout, au service des </span>
              <span className="text-[rgba(17,83,52,0.30)]">personnes vulnérables.</span>
            </motion.h2>

            <motion.p
              variants={itemVariants}
              style={{
                color: 'rgba(17, 83, 52, 0.7)',
                fontFamily: 'Inter, sans-serif',
                fontWeight: 400,
                marginTop: '18px',
              }}
              className="text-[18px] leading-[28px] text-left"
            >
              Amour Solidarité Mondial mène des actions humanitaires et sociales en
              France et à l’étranger : aide d’urgence, cagnottes et soutien matériel
              pour les familles et les communautés en difficulté.
            </motion.p>

            <motion.p
              variants={itemVariants}
              style={{
                color: 'rgba(17, 83, 52, 0.7)',
                fontFamily: 'Inter, sans-serif',
                fontWeight: 400,
                letterSpacing: '-0.3px',
                marginTop: '64px',
              }}
              className="text-[16px] leading-[24px]"
            >
              Suivez notre action
            </motion.p>

            <motion.div
              variants={itemVariants}
              style={{ marginTop: '24px' }}
              className="w-full h-[1px] bg-[#115334]/15"
            />

            <motion.div
              variants={itemVariants}
              style={{ marginTop: '24px' }}
              className="w-full flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6"
            >
              <div className="flex items-center gap-[12px]">
                <button
                  onClick={() => setActiveSocial('facebook')}
                  className={"w-[54px] h-[54px] rounded-full flex items-center justify-center transition-all duration-300 border-[1.8px] " + (activeSocial === 'facebook' ? 'bg-[#115334] border-[#115334] shadow-md scale-105' : 'bg-[#FDFBF2] border-[#115334]/25 hover:bg-[#115334]/10')}
                >
                  <FacebookIcon active={activeSocial === 'facebook'} />
                </button>

                <button
                  onClick={() => setActiveSocial('linkedin')}
                  className={"w-[54px] h-[54px] rounded-full flex items-center justify-center transition-all duration-300 border-[1.8px] " + (activeSocial === 'linkedin' ? 'bg-[#115334] border-[#115334] shadow-md scale-105' : 'bg-[#FDFBF2] border-[#115334]/25 hover:bg-[#115334]/10')}
                >
                  <LinkedInIcon active={activeSocial === 'linkedin'} />
                </button>

                <button
                  onClick={() => setActiveSocial('twitter')}
                  className={"w-[54px] h-[54px] rounded-full flex items-center justify-center transition-all duration-300 border-[1.8px] " + (activeSocial === 'twitter' ? 'bg-[#115334] border-[#115334] shadow-md scale-105' : 'bg-[#FDFBF2] border-[#115334]/25 hover:bg-[#115334]/10')}
                >
                  <TwitterIcon active={activeSocial === 'twitter'} />
                </button>
              </div>

              <a
                href="#campaigns"
                style={{
                  background: '#115334',
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 500,
                }}
                className="group flex px-6 py-3 justify-center items-center gap-[10px] bg-[#115334] text-[#F9F4EC] text-[20px] leading-[30px] rounded-none hover:opacity-90 active:scale-[0.98] transition-all cursor-pointer shadow-lg"
              >
                <span className="relative overflow-hidden inline-flex h-[30px] items-center justify-center">
                  <span className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">
                    Découvrir nos actions
                  </span>
                  <span className="absolute left-0 top-0 translate-y-full inline-block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 whitespace-nowrap">
                    Découvrir nos actions
                  </span>
                </span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[#F9F4EC] transition-transform duration-300 group-hover:translate-x-1.5">
                  <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </motion.div>
          </motion.div>
        </div>
        </div>

        <div className="mx-auto max-w-[1280px] px-5 py-[clamp(72px,10vh,120px)] sm:px-8 md:px-12 lg:px-[90px]">
          <Reveal>
            <div className="flex flex-col gap-3">
              <p className="text-[15px] uppercase tracking-[0.12em] text-[#115334]/60">
                Nos axes d’action
              </p>
              <h3 className="font-display text-[clamp(28px,3.5vw,44px)] leading-[1.15] tracking-[-0.03em]">
                Les missions d’Amour Solidarité Mondial
              </h3>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {siteConfig.objectives.map((objective, index) => {
              const Icon = objectiveIcons[index] ?? HandHeart;
              return (
                <Reveal key={objective.title} delay={index * 0.08}>
                  <article className="flex h-full flex-col rounded-[12px] border border-[#115334]/10 bg-[#FDFBF2] p-6">
                    <span className="flex h-[48px] w-[48px] items-center justify-center rounded-[10px] bg-[#115334]/10 text-[#115334]">
                      <Icon width={24} height={24} strokeWidth={1.8} />
                    </span>
                    <h4 className="mt-5 font-display text-[20px] leading-[1.2] tracking-[-0.02em]">
                      {objective.title}
                    </h4>
                    <p className="mt-2 text-[15px] leading-[1.5] text-[#115334]/75">
                      {objective.detail}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
