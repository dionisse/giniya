import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';
import { Globe, Heart, ShieldCheck, Wallet } from 'lucide-react';
import { siteConfig } from '@/config/site';

const REVEAL_EASE = 'cubic-bezier(0.16,1,0.3,1)';
const REVEAL_TRANSITION =
  'opacity 1200ms ' +
  REVEAL_EASE +
  ', transform 1400ms ' +
  REVEAL_EASE +
  ', filter 1000ms ' +
  REVEAL_EASE;
const LABEL_CHAR_TRANSITION =
  'transform 700ms cubic-bezier(0.34,1.8,0.64,1), opacity 400ms ease';

const statementParts = [
  { text: 'Agir avec ' },
  { text: 'humanité', accent: true },
  { text: '. Agir avec ' },
  { text: 'solidarité', accent: true },
  { text: '. Agir ' },
  { text: 'partout', accent: true },
  { text: '.' },
];

const facts = [
  { label: 'Siège social', value: 'Étival-Clairefontaine' },
  { label: 'Création', value: '26 novembre 2025' },
  { label: 'Référence', value: siteConfig.official.rna },
  { label: 'Activité', value: '88.99B — sociale' },
];

const engagementChips = [
  { icon: Heart, label: 'Aide d’urgence' },
  { icon: ShieldCheck, label: 'Personnes vulnérables' },
  { icon: Wallet, label: 'Cagnottes' },
  { icon: Globe, label: 'International' },
];

const introLine =
  'Fondée en 2025, Amour Solidarité Mondial agit au quotidien pour les personnes en difficulté.';

function useReveal(delay: number, threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  const reduced = useMemo(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,
    [],
  );

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) {
      setShown(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setShown(true);
            observer.disconnect();
          }
        });
      },
      { threshold },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reduced, threshold]);

  const style = {
    opacity: shown ? 1 : 0,
    transform: shown ? 'none' : 'translateY(48px) scale(0.97)',
    filter: shown ? 'none' : 'blur(8px)',
    transition: REVEAL_TRANSITION,
    transitionDelay: (delay || 0) + 'ms',
  };

  return { ref, style, shown };
}

function RevealBlock({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const { ref, style } = useReveal(delay);
  return (
    <div ref={ref} style={style} className={className}>
      {children}
    </div>
  );
}

function Label({
  text,
  delay = 0,
  tone = 'dark',
  className,
}: {
  text: string;
  delay?: number;
  tone?: 'dark' | 'light';
  className?: string;
}) {
  const { ref, style, shown } = useReveal(delay);
  const chars = Array.from(text);

  const canHover = useMemo(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia?.('(hover: hover) and (pointer: fine)').matches,
    [],
  );
  const reduced = useMemo(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,
    [],
  );

  function replay() {
    const el = ref.current;
    if (!el || !canHover || reduced) return;
    el.querySelectorAll('[data-ch]').forEach((char, index) => {
      char.animate(
        [
          { transform: 'rotate(0deg)', opacity: 1 },
          { transform: 'rotate(-45deg)', opacity: 0, offset: 0.45 },
          { transform: 'rotate(0deg)', opacity: 1 },
        ],
        {
          duration: 640,
          delay: index * 18,
          easing: 'cubic-bezier(0.34,1.4,0.64,1)',
        },
      );
    });
  }

  const labelClass =
    'text-[15px] uppercase tracking-[0.08em] ' +
    (tone === 'light' ? 'text-[#F9F4EC]/70' : 'text-[#115334]/70');

  return (
    <div ref={ref} style={style} className={className} onMouseEnter={replay}>
      <p className={labelClass}>
        {chars.map((char, index) => (
          <span
            key={index}
            data-ch
            style={{
              display: 'inline-block',
              transform: shown ? 'rotate(0deg)' : 'rotate(-45deg)',
              opacity: shown ? 1 : 0,
              transition: LABEL_CHAR_TRANSITION,
              transitionDelay: index * 28 + 'ms',
            }}
          >
            {char === ' ' ? ' ' : char}
          </span>
        ))}
      </p>
    </div>
  );
}

function ArrowIcon({ rotated = false }: { rotated?: boolean }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      className={rotated ? '-rotate-45' : undefined}
    >
      <path
        d="M3 8H13M13 8L8.5 3.5M13 8L8.5 12.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CubeButton({
  label,
  href,
  small = false,
}: {
  label: string;
  href: string;
  small?: boolean;
}) {
  const half = small ? '25px' : '31px';
  const heightClass = small ? 'h-[50px]' : 'h-[62px]';
  const sizeClass = small ? 'text-[19px] px-7' : 'text-[22px] px-9';

  return (
    <a
      href={href}
      className="group relative inline-block"
      style={{ perspective: '700px' }}
    >
      <span
        className={
          'relative inline-flex items-center justify-center ' +
          heightClass +
          ' [transform-style:preserve-3d] transition-transform duration-[650ms] ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:rotate-x-[90deg]'
        }
      >
        <span
          className={'invisible whitespace-nowrap font-display uppercase tracking-[-0.02em] ' + sizeClass}
        >
          {label}
        </span>
        <span
          className="absolute inset-0 flex items-center justify-center gap-3 bg-[#115334] text-[#F9F4EC] font-display uppercase tracking-[-0.02em]"
          style={{ transform: 'translateZ(' + half + ')' }}
        >
          {label}
          <ArrowIcon />
        </span>
        <span
          className="absolute inset-0 flex items-center justify-center gap-3 bg-[#FA4E2B] text-[#F9F4EC] font-display uppercase tracking-[-0.02em]"
          style={{ transform: 'rotateX(-90deg) translateZ(' + half + ')' }}
        >
          {label}
          <ArrowIcon rotated />
        </span>
      </span>
      <span className="absolute left-0 top-0 h-[5px] w-[5px] rounded-full bg-[#F9F4EC]/80" />
      <span className="absolute right-0 top-0 h-[5px] w-[5px] rounded-full bg-[#F9F4EC]/80" />
      <span className="absolute left-0 bottom-0 h-[5px] w-[5px] rounded-full bg-[#F9F4EC]/80" />
      <span className="absolute right-0 bottom-0 h-[5px] w-[5px] rounded-full bg-[#F9F4EC]/80" />
    </a>
  );
}

function Statement({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={
        'font-display uppercase tracking-[0.005em] leading-[1.1] ' +
        (className ?? '')
      }
    >
      {children}
    </h2>
  );
}

function renderStatement(accentStyle: CSSProperties) {
  return statementParts.map((part, index) => (
    <span key={index} style={part.accent ? accentStyle : undefined}>
      {part.text}
    </span>
  ));
}

function EngagementChips({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={
        'flex flex-wrap gap-2.5 ' + (compact ? '' : 'max-w-[520px]')
      }
    >
      {engagementChips.map((chip) => (
        <span
          key={chip.label}
          className="inline-flex items-center gap-2 rounded-full border border-[#115334]/15 bg-[#FDFBF2] px-4 py-2 text-[14px] font-medium text-[#115334]"
        >
          <chip.icon
            width={16}
            height={16}
            strokeWidth={2}
            className="text-[#FA4E2B]"
          />
          {chip.label}
        </span>
      ))}
    </div>
  );
}

/**
 * Panneau sombre à gauche (image de terrain sous voile vert dégradé) +
 * contenu crème à droite + barre d’accent dégradée vert → orange.
 */
function AboutPanel({ compact = false }: { compact?: boolean }) {
  return (
    <RevealBlock
      delay={0}
      className={compact ? undefined : 'lg:w-[clamp(380px,36%,540px)] lg:shrink-0'}
    >
      <div
        className={
          'relative flex flex-col justify-between gap-8 overflow-hidden rounded-[12px] p-[clamp(28px,4.5vw,52px)] text-[#F9F4EC] ' +
          (compact ? 'min-h-[400px]' : 'min-h-[460px] lg:min-h-[580px]')
        }
        style={{
          backgroundImage: 'url(/about/main.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[#115334]/95 via-[#115334]/92 to-[#0E4630]/90" />

        <div className="relative flex flex-col gap-8">
          <Label text="(01) À propos" tone="light" />
          <Statement
            className={
              compact
                ? 'text-[28px] sm:text-[34px]'
                : 'text-[clamp(28px,3.4vw,48px)]'
            }
          >
            {renderStatement({ color: '#FA4E2B' })}
          </Statement>
        </div>

        <p
          className={
            'relative font-display italic leading-[1.1] text-[#FA4E2B] ' +
            (compact ? 'text-[30px] sm:text-[36px]' : 'text-[clamp(28px,3vw,44px)]')
          }
        >
          Amour Solidarité Mondial
        </p>
      </div>
    </RevealBlock>
  );
}

function FactsGrid() {
  return (
    <RevealBlock delay={200} className="w-full">
      <div className="grid grid-cols-2 border-t border-[#115334]/15 sm:grid-cols-4">
        {facts.map((fact) => (
          <div key={fact.label} className="pt-6 sm:pt-8">
            <p className="text-[11px] uppercase tracking-[0.08em] text-[#FA4E2B]/80 sm:text-[13px]">
              {fact.label}
            </p>
            <p className="mt-2 text-[17px] font-medium sm:text-[20px]">
              {fact.value}
            </p>
          </div>
        ))}
      </div>
    </RevealBlock>
  );
}

function DesktopAbout() {
  return (
    <div className="mx-auto flex max-w-[1280px] flex-col py-[clamp(72px,10vh,120px)] px-5 sm:px-8 md:px-12 lg:flex-row lg:items-stretch lg:gap-12 lg:px-[90px]">
      <AboutPanel />

      <div className="flex flex-1 flex-col">
        <RevealBlock delay={100} className="flex items-center gap-4">
          <span className="h-[5px] w-[140px] rounded-full bg-gradient-to-r from-[#115334] to-[#FA4E2B]" />
          <span className="text-[13px] uppercase tracking-[0.12em] text-[#115334]/60">
            Notre engagement
          </span>
        </RevealBlock>

        <RevealBlock delay={200} className="mt-8 max-w-[620px]">
          <p className="text-[18px] leading-[1.6] text-[#115334]/85 sm:text-[20px]">
            {introLine}
          </p>
          <div className="mt-6">
            <EngagementChips />
          </div>
        </RevealBlock>

        <FactsGrid />

        <RevealBlock delay={250} className="mt-10">
          <CubeButton label="Découvrir la mission" href="#mission" />
        </RevealBlock>
      </div>
    </div>
  );
}

function MobileAbout() {
  return (
    <div className="mx-auto max-w-[1100px] px-5 py-16 sm:px-10 md:py-20">
      <AboutPanel compact />

      <RevealBlock delay={100} className="mt-8 flex items-center gap-4">
        <span className="h-[5px] w-[120px] rounded-full bg-gradient-to-r from-[#115334] to-[#FA4E2B]" />
        <span className="text-[12px] uppercase tracking-[0.12em] text-[#115334]/60">
          Notre engagement
        </span>
      </RevealBlock>

      <RevealBlock delay={200} className="mt-8">
        <p className="text-[16px] leading-[1.6] text-[#115334]/85">
          {introLine}
        </p>
        <div className="mt-5">
          <EngagementChips compact />
        </div>
      </RevealBlock>

      <FactsGrid />

      <RevealBlock delay={250} className="mt-10">
        <CubeButton label="Découvrir la mission" href="#mission" small />
      </RevealBlock>
    </div>
  );
}

export default function AboutSection() {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    function update() {
      setIsDesktop(document.documentElement.clientWidth >= 1200);
    }
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  return (
    <section
      id="about"
      className="relative scroll-mt-8 overflow-hidden bg-[#F9F4EC] font-['Instrument_Sans',sans-serif] text-[#115334] antialiased"
    >
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Averia+Serif+Libre:ital,wght@0,400;0,700;1,400;1,700&family=Instrument+Sans:ital,wght@0,400..700;1,400..700&display=swap"
      />

      {isDesktop ? <DesktopAbout /> : <MobileAbout />}
    </section>
  );
}
