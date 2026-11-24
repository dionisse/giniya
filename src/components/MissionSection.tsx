import React, { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { Variants } from "framer-motion";
import { siteConfig } from "@/config/site";

interface CharacterItem {
  char: string;
  styled: boolean;
}

// Breaking the rich text heading into characters for typing animation
const getHeadingCharacters = (): CharacterItem[] => {
  const words = [
    { text: "AMOUR SOLIDARITE MONDIAL ", styled: false },
    { text: "ENGAGEE ", styled: true },
    { text: "POUR L’AIDE HUMANITAIRE ", styled: false },
    { text: "ET LA ", styled: false },
    { text: "SOLIDARITE ", styled: true },
    { text: "NOTRE ", styled: false },
    { text: "MISSION ", styled: false },
    { text: "EST D’AGIR ", styled: true },
    { text: "CONCRETEMENT ", styled: false },
    { text: "POUR LES ", styled: false },
    { text: "PERSONNES VULNERABLES.", styled: true },
  ];

  const list: CharacterItem[] = [];
  words.forEach((w) => {
    w.text.split("").forEach((c) => {
      list.push({ char: c, styled: w.styled });
    });
  });
  return list;
};

interface StatsCardProps {
  variants: Variants;
  iconUrl: string;
  title: string;
  description: string;
  targetNumber: number;
  suffix: string;
  subLabel: string;
}

function AboutUsStatsCard({
  variants,
  iconUrl,
  title,
  description,
  targetNumber,
  suffix,
  subLabel,
}: StatsCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [count, setCount] = useState(0);

  // Smooth custom count-up animation when hovered
  useEffect(() => {
    if (isHovered) {
      const start = 0;
      const end = targetNumber;
      if (start === end) return;

      const duration = 1000; // 1 second duration
      const startTime = performance.now();
      let animationFrameId: number;

      const updateCount = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Quad easeOut curve
        const easeProgress = progress * (2 - progress);
        const current = Math.floor(easeProgress * end);

        setCount(current);

        if (progress < 1) {
          animationFrameId = requestAnimationFrame(updateCount);
        } else {
          setCount(end);
        }
      };

      animationFrameId = requestAnimationFrame(updateCount);
      return () => cancelAnimationFrame(animationFrameId);
    } else {
      // Smooth reset back to 0 when hover leaves
      setCount(0);
    }
  }, [isHovered, targetNumber]);

  return (
    <motion.div
      variants={variants}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="flex flex-col lg:flex-row justify-between items-start lg:items-center w-full self-stretch p-5 sm:p-6 md:p-8 min-[1600px]:p-[32px] bg-[#FDFBF2] rounded-sm cursor-pointer relative overflow-hidden transition-all duration-300 gap-6 lg:gap-8"
    >
      {/* Left side box container containing Icon box, Title & Description */}
      <div className="flex flex-row items-center flex-1 w-full gap-4 sm:gap-6 md:gap-8 min-[1440px]:gap-[36px] min-[1600px]:gap-[40px]">
        {/* Left Icon box */}
        <motion.div
          animate={{
            backgroundColor: isHovered ? "#FA4E2B" : "#115334",
          }}
          transition={{ duration: 0.3, ease: "easeInOut" as const }}
          className="flex items-center justify-center rounded-sm flex-shrink-0 w-[56px] h-[56px] sm:w-[80px] sm:h-[80px] md:w-[100px] md:h-[100px] min-[1440px]:w-[110px] min-[1440px]:h-[110px] min-[1600px]:w-[124px] min-[1600px]:h-[124px]"
        >
          <img
            src={iconUrl}
            alt={title}
            referrerPolicy="no-referrer"
            className="w-[32px] h-[32px] sm:w-[48px] sm:h-[48px] md:w-[64px] md:h-[64px] min-[1440px]:w-[72px] min-[1440px]:h-[72px] min-[1600px]:w-[80px] min-[1600px]:h-[80px]"
          />
        </motion.div>

        {/* Heading & Subheading Content Info */}
        <div className="flex flex-col items-start gap-1 md:gap-2 max-w-[680px]">
          <h4
            style={{ fontFamily: "Anton, sans-serif" }}
            className="text-[#115334] uppercase font-normal leading-[120%] tracking-[0.6px] text-[16px] sm:text-[20px] md:text-[24px] lg:text-[30px] min-[1440px]:text-[34px] min-[1600px]:text-[40px]"
          >
            {title}
          </h4>
          <p className="font-sans font-normal text-[#115334]/80 leading-[140%] text-[12px] sm:text-[14px] md:text-[16px] lg:text-[18px] min-[1440px]:text-[21px] min-[1600px]:text-[24px] max-w-[540px]">
            {description}
          </p>
        </div>
      </div>

      {/* Right side container displaying dynamic numbers and title */}
      <div className="flex flex-col items-start lg:items-end w-full lg:w-[250px] justify-center flex-shrink-0 text-left lg:text-right pl-[72px] sm:pl-[104px] lg:pl-0">
        <span
          style={{ fontFamily: "Anton, sans-serif" }}
          className="text-[#115334] font-normal leading-[110%] text-[36px] sm:text-[48px] md:text-[60px] lg:text-[72px] min-[1440px]:text-[76px] min-[1600px]:text-[86px] uppercase transition-all duration-300"
        >
          {isHovered ? count + suffix : targetNumber + suffix}
        </span>
        <span className="font-sans font-normal text-[#115334]/80 leading-[140%] text-[12px] sm:text-[14px] md:text-[16px] lg:text-[18px] min-[1440px]:text-[21px] min-[1600px]:text-[24px]">
          {subLabel}
        </span>
      </div>
    </motion.div>
  );
}

export default function MissionSection({ className }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: false, amount: 0.1 });

  const headingChars = getHeadingCharacters();

  // Animation variants
  const sectionVariants: Variants = {
    hidden: { y: 100, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut" as const,
        staggerChildren: 0.1,
      },
    },
  };

  const topRowVariants: Variants = {
    hidden: { y: -60, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" as const },
    },
  };

  const leftVideoVariants: Variants = {
    hidden: { x: -100, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" as const },
    },
  };

  const rightCardVariants: Variants = {
    hidden: { x: 100, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" as const },
    },
  };

  // Bottom 3 Cards Animations
  const card1Variants: Variants = {
    hidden: { x: -100, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" as const },
    },
  };

  const card2Variants: Variants = {
    hidden: { x: 100, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" as const },
    },
  };

  const card3Variants: Variants = {
    hidden: { y: 80, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" as const },
    },
  };

  // Missions list animations
  const missionsListVariant: Variants = {
    hidden: { y: 60, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut" as const,
        staggerChildren: 0.08,
      },
    },
  };

  const missionRowVariant: Variants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" as const },
    },
  };

  // State to manage hover for Middle Right Card
  const [middleCardHovered, setMiddleCardHovered] = useState(false);

  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        href="https://fonts.googleapis.com/css2?family=Anton&family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&display=swap"
        rel="stylesheet"
      />

      <motion.section
        id="mission"
        ref={containerRef}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={sectionVariants}
        className={"scroll-mt-8 relative w-full bg-[#F9F4EC] select-none flex flex-col justify-start pt-[60px] pb-[80px] md:pt-[80px] md:pb-[100px] px-6 md:px-12 min-[1440px]:px-[48px] min-[1600px]:px-[64px] " + (className || "")}
      >
        <div className="w-full flex flex-col">

          {/* TOP ROW: TITLE & HEADING WITH TYPEWRITER EFFECT */}
          <motion.div
            variants={topRowVariants}
            className="w-full max-w-[1222px] mx-auto flex flex-col items-center gap-3 text-center mb-[40px] md:mb-[60px] min-[1440px]:mb-[90px] min-[1600px]:mb-[120px]"
          >
            {/* Subtitle */}
            <span
              style={{ fontFamily: "Anton, sans-serif" }}
              className="text-[14px] md:text-[18px] min-[1600px]:text-[20px] text-[#115334] tracking-[0.1em] uppercase font-normal"
            >
              # NOTRE MISSION
            </span>

            {/* Typing/Typewriter Animating Heading */}
            <h2
              style={{ fontFamily: "Anton, sans-serif" }}
              className="uppercase font-normal leading-[120%] tracking-[0.01em] text-[28px] sm:text-[38px] md:text-[50px] min-[1440px]:text-[58px] min-[1600px]:text-[66px] text-center max-w-[1100px]"
            >
              {isInView ? (
                <span className="inline">
                  {headingChars.map((item, idx) => (
                    <motion.span
                      key={idx}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{
                        delay: 0.2 + idx * 0.012,
                        duration: 0.05,
                        ease: "linear" as const,
                      }}
                      className={item.styled ? "text-[#115334]" : "text-[#115334]/20"}
                      style={{ whiteSpace: "pre-wrap" }}
                    >
                      {item.char}
                    </motion.span>
                  ))}
                </span>
              ) : (
                <span className="opacity-0">
                  AMOUR SOLIDARITE MONDIAL ENGAGEE POUR L’AIDE HUMANITAIRE ET LA SOLIDARITE. NOTRE MISSION EST D’AGIR CONCRETEMENT POUR LES PERSONNES VULNERABLES.
                </span>
              )}
            </h2>
          </motion.div>

          {/* MIDDLE ROW: VIDEO CONTAINER ON LEFT & CARD ON RIGHT */}
          <div className="flex flex-col lg:flex-row items-stretch gap-[24px] w-full self-stretch mb-[40px] md:mb-[50px] min-[1440px]:mb-[60px] min-[1600px]:mb-[72px]">

            {/* Left Video Container */}
            <motion.div
              variants={leftVideoVariants}
              className="relative overflow-hidden w-full lg:w-[calc(67.196%-16.13px)] min-h-[320px] sm:min-h-[380px] md:min-h-[420px] min-[1440px]:min-h-[378px] min-[1600px]:min-h-[420px] bg-[#FDFBF2] rounded-sm flex-shrink-0"
            >
              <video
                className="absolute inset-0 w-full h-full object-cover rounded-sm pointer-events-none"
                src="https://cdn.jiro.build/KonsTuck/All%20Images/about%20us%20left.mp4"
                loop
                muted
                playsInline
                autoPlay
              />
            </motion.div>

            {/* Right Orange/Black Hover Card */}
            <motion.div
              variants={rightCardVariants}
              onMouseEnter={() => setMiddleCardHovered(true)}
              onMouseLeave={() => setMiddleCardHovered(false)}
              animate={{
                backgroundColor: middleCardHovered ? "#115334" : "#FA4E2B",
              }}
              transition={{ duration: 0.4, ease: "easeInOut" as const }}
              className="flex flex-col justify-between items-start w-full lg:w-[calc(32.804%-7.87px)] min-h-[320px] sm:min-h-[380px] md:min-h-[420px] min-[1440px]:min-h-[378px] min-[1600px]:min-h-[420px] p-6 md:p-8 min-[1600px]:p-[32px] rounded-sm cursor-pointer relative overflow-hidden flex-shrink-0"
            >
              {/* Card Top: ASSOCIATION DECLAREE | RNA */}
              <div className="flex justify-between items-center w-full">
                <span
                  style={{ fontFamily: "Anton, sans-serif" }}
                  className="text-[#F9F4EC] text-[15px] xl:text-[18px] min-[1600px]:text-[20px] tracking-[0.05em] uppercase font-normal"
                >
                  ASSOCIATION DECLAREE
                </span>
                <span
                  style={{ fontFamily: "Anton, sans-serif" }}
                  className="text-[#F9F4EC] text-[15px] xl:text-[18px] min-[1600px]:text-[20px] tracking-[0.05em] uppercase font-normal opacity-90"
                >
                  RNA W883006316
                </span>
              </div>

              {/* Card Bottom Row: Left Info Panel & Right Avatar */}
              <div className="flex justify-between items-end w-full gap-4">
                {/* Left Column Inside Bottom */}
                <div className="flex flex-col items-start gap-6 md:gap-10 min-[1600px]:gap-[72px] max-w-[180px] sm:max-w-[240px] md:max-w-[276px]">
                  {/* Name & Title */}
                  <div className="flex flex-col items-start gap-1">
                    <h3
                      style={{ fontFamily: "Anton, sans-serif" }}
                      className="text-[#F9F4EC] uppercase font-normal leading-[110%] text-[24px] sm:text-[30px] md:text-[34px] min-[1440px]:text-[36px] min-[1600px]:text-[40px] tracking-[0.6px]"
                    >
                      AMOUR SOLIDARITE
                    </h3>
                    <p className="font-sans font-normal text-[#F9F4EC]/80 text-[14px] sm:text-[18px] md:text-[20px] min-[1440px]:text-[21px] min-[1600px]:text-[24px] leading-[140%]">
                      Association déclarée
                    </p>
                  </div>

                  {/* Subheading text */}
                  <p className="font-sans font-normal text-[#F9F4EC]/80 text-[12px] sm:text-[15px] md:text-[18px] min-[1440px]:text-[18px] min-[1600px]:text-[20px] leading-[140%]">
                    Agir ici. Agir partout. Agir ensemble.
                  </p>
                </div>

                {/* Right Avatar */}
                <div className="w-[80px] h-[85px] sm:w-[100px] sm:h-[106px] min-[1440px]:w-[110px] min-[1440px]:h-[118px] min-[1600px]:w-[124px] min-[1600px]:h-[132px] rounded-sm overflow-hidden flex-shrink-0 bg-[#F9F4EC]/10">
                  <img
                    src="https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=248&h=264"
                    alt="Des bénévoles au service des communautés"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover grayscale brightness-95"
                  />
                </div>
              </div>
            </motion.div>
          </div>

          {/* BOTTOM ROW: 3 LARGE STATS/ABOUT CARDS */}
          <div className="flex flex-col items-start gap-6 w-full self-stretch">

            {/* Card 1 */}
            <AboutUsStatsCard
              variants={card1Variants}
              iconUrl="https://cdn.jiro.build/KonsTuck/All%20SVG/about%20icon%2001.svg"
              title="NOS AXES D’ACTION"
              description="Cinq missions pour agir au plus près des personnes vulnérables, en France et dans le monde."
              targetNumber={5}
              suffix=""
              subLabel="Axes d’action"
            />

            {/* Card 2 */}
            <AboutUsStatsCard
              variants={card2Variants}
              iconUrl="https://cdn.jiro.build/KonsTuck/All%20SVG/about%20icon%2002.svg"
              title="ANNEE DE CREATION"
              description="Création de l’association, inscrite au RNA et publiée au Journal officiel."
              targetNumber={2025}
              suffix=""
              subLabel="Année de création"
            />

            {/* Card 3 */}
            <AboutUsStatsCard
              variants={card3Variants}
              iconUrl="https://cdn.jiro.build/KonsTuck/All%20SVG/about%20icon%2003.svg"
              title="ZONES D’INTERVENTION"
              description="Actions en France et à l’étranger, au plus près des bénéficiaires."
              targetNumber={2}
              suffix=""
              subLabel="Zones d’intervention"
            />

          </div>

          {/* MISSIONS LIST: green block + content rows */}
          <motion.div
            variants={missionsListVariant}
            className="w-full self-stretch mt-[40px] md:mt-[60px] min-[1440px]:mt-[72px] min-[1600px]:mt-[90px]"
          >
            <div className="flex items-center gap-3 mb-[28px] md:mb-[36px]">
              <span className="text-[#FA4E2B] text-[18px] leading-none">●</span>
              <h3
                style={{ fontFamily: "Anton, sans-serif" }}
                className="text-[#115334] uppercase font-normal tracking-[0.1em] text-[20px] md:text-[26px] min-[1600px]:text-[30px]"
              >
                NOS MISSIONS
              </h3>
            </div>

            <div className="flex flex-col gap-3">
              {siteConfig.objectives.map((objective, index) => (
                <motion.div
                  key={objective.title}
                  variants={missionRowVariant}
                  className="flex items-stretch rounded-sm bg-[#FDFBF2] border border-[#115334]/10 overflow-hidden"
                >
                  <div className="flex items-center justify-center w-[88px] sm:w-[110px] md:w-[130px] bg-[#115334] text-[#F9F4EC] flex-shrink-0">
                    <span
                      style={{ fontFamily: "Anton, sans-serif" }}
                      className="text-[28px] sm:text-[34px] md:text-[40px] leading-none tracking-[0.05em]"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-center gap-1.5 p-5 sm:p-6 md:p-8 min-[1600px]:p-[32px]">
                    <h4
                      style={{ fontFamily: "Anton, sans-serif" }}
                      className="text-[#115334] uppercase font-normal leading-[120%] tracking-[0.6px] text-[16px] sm:text-[20px] md:text-[24px] min-[1440px]:text-[28px] min-[1600px]:text-[32px]"
                    >
                      {objective.title}
                    </h4>
                    <p className="font-sans font-normal text-[#115334]/75 leading-[140%] text-[12px] sm:text-[14px] md:text-[16px] lg:text-[18px] min-[1440px]:text-[20px] min-[1600px]:text-[22px] max-w-[680px]">
                      {objective.detail}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.section>
    </>
  );
}
