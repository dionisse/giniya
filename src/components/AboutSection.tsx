import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { siteConfig } from '@/config/site';

const ARTBOARD_W = 1600;
const ARTBOARD_H = 1150;
const DESKTOP_MIN = 1200;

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
  { text: 'Nous agissons avec ce que l’urgence exige : de la ' },
  { text: 'clarté', accent: true },
  { text: ', de l’' },
  { text: 'écoute', accent: true },
  { text: ', et assez de ' },
  { text: 'solidarité', accent: true },
  { text: ' pour que personne ne soit laissé de côté.' },
];

const facts = [
  { label: 'Siège social', value: 'Étival-Clairefontaine, Vosges' },
  { label: 'Création', value: siteConfig.official.createdAt },
  { label: 'Référence', value: 'RNA ' + siteConfig.official.rna },
  { label: 'Activité', value: siteConfig.official.naf + ' — action sociale' },
];

const bioParagraphs = [
  siteConfig.description,
  'Créée le ' +
    siteConfig.official.createdAt +
    ' et inscrite au Répertoire national des associations, l’association agit chaque jour au plus près des personnes en détresse ou en situation de vulnérabilité, en France et à l’étranger.',
];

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
  className,
}: {
  text: string;
  delay?: number;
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

  return (
    <div ref={ref} style={style} className={className} onMouseEnter={replay}>
      <p className="text-[15px] uppercase tracking-[0.08em] text-[#115334]/70">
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
            {char === ' ' ? ' ' : char}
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
          className="absolute inset-0 flex items-center justify-center gap-3 bg-[#0E4630] text-[#F9F4EC] font-display uppercase tracking-[-0.02em]"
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
        'font-display uppercase tracking-[0.005em] leading-[1.02] ' +
        (className ?? '')
      }
    >
      {children}
    </h2>
  );
}

function DesktopAbout({ scale }: { scale: number }) {
  return (
    <div style={{ height: ARTBOARD_H * scale }} className="overflow-hidden">
      <div
        style={{
          width: ARTBOARD_W,
          height: ARTBOARD_H,
          transform: 'scale(' + scale + ')',
          transformOrigin: 'top left',
        }}
        className="relative bg-[#F9F4EC] text-[#115334]"
      >
        <Label
          text="(01) À propos"
          className="absolute left-[40px] top-[128px] w-[400px]"
        />

        <RevealBlock
          delay={200}
          className="absolute left-[520px] top-[110px] w-[1040px]"
        >
          <Statement className="text-[60px]">
            {statementParts.map((part, index) => (
              <span
                key={index}
                style={part.accent ? { color: '#0E4630' } : undefined}
              >
                {part.text}
              </span>
            ))}
          </Statement>
        </RevealBlock>

        <RevealBlock
          delay={100}
          className="absolute left-[40px] top-[440px] w-[440px] h-[600px]"
        >
          <img
            src="/about/main.jpg"
            alt="Des bénévoles d’Amour Solidarité Mondial en action sur le terrain"
            className="h-full w-full rounded-[4px] object-cover object-[40%_50%] transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.04]"
          />
        </RevealBlock>

        <RevealBlock
          delay={200}
          className="absolute left-[40px] top-[1056px] w-[440px]"
        >
          <p className="text-[15px] uppercase tracking-[0.08em] text-[#115334]/50">
            Sur le terrain — chaque jour, au plus près des bénéficiaires
          </p>
        </RevealBlock>

        <RevealBlock
          delay={200}
          className="absolute left-[520px] top-[440px] w-[300px] h-[380px]"
        >
          <img
            src="/about/detail.jpg"
            alt="Des personnes unies en cercle, en signe de solidarité"
            className="h-full w-full rounded-[4px] object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.06]"
          />
        </RevealBlock>

        <RevealBlock
          delay={200}
          className="absolute left-[880px] top-[440px] w-[680px]"
        >
          <div className="flex flex-col gap-6">
            {bioParagraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-[21px] leading-[1.65] text-[#115334]/75"
              >
                {paragraph}
              </p>
            ))}
            <p className="font-display italic text-[56px] leading-[1.1] text-[#0E4630] pt-2">
              Amour Solidarité Mondial
            </p>
          </div>
        </RevealBlock>

        <RevealBlock
          delay={0}
          className="absolute left-[520px] top-[872px] w-[1040px]"
        >
          <div className="grid grid-cols-4 border-t border-[#115334]/15">
            {facts.map((fact, index) => (
              <RevealBlock key={fact.label} delay={index * 100} className="pt-5">
                <p className="text-[15px] uppercase tracking-[0.08em] text-[#115334]/50">
                  {fact.label}
                </p>
                <p className="mt-2 text-[22px] font-medium">{fact.value}</p>
              </RevealBlock>
            ))}
          </div>
        </RevealBlock>

        <RevealBlock
          delay={200}
          className="absolute left-[520px] top-[990px]"
        >
          <CubeButton label="Découvrir la mission" href="#mission" />
        </RevealBlock>
      </div>
    </div>
  );
}

function MobileAbout() {
  return (
    <div className="mx-auto max-w-[1100px] px-5 py-20 sm:px-10 md:py-28">
      <Label text="(01) À propos" />

      <RevealBlock delay={200} className="mt-6">
        <Statement className="text-[34px] md:text-[52px]">
          {statementParts.map((part, index) => (
            <span
              key={index}
              style={part.accent ? { color: '#0E4630' } : undefined}
            >
              {part.text}
            </span>
          ))}
        </Statement>
      </RevealBlock>

      <RevealBlock delay={100} className="mt-10">
        <img
          src="/about/main.jpg"
          alt="Des bénévoles d’Amour Solidarité Mondial en action sur le terrain"
          className="aspect-[4/5] w-full rounded-[4px] object-cover md:aspect-[16/10] transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.04]"
        />
      </RevealBlock>

      <RevealBlock delay={200} className="mt-8">
        <div className="flex flex-col gap-5 md:grid md:grid-cols-2 md:gap-10">
          {bioParagraphs.map((paragraph, index) => (
            <p
              key={index}
              className="text-[16px] leading-[1.65] text-[#115334]/75 md:text-[18px]"
            >
              {paragraph}
            </p>
          ))}
        </div>
        <p className="font-display italic text-[44px] leading-[1.1] text-[#0E4630]">
          Amour Solidarité Mondial
        </p>
      </RevealBlock>

      <RevealBlock delay={0} className="mt-10">
        <div className="grid grid-cols-2 gap-x-4 gap-y-6 border-t border-[#115334]/15 md:grid-cols-4">
          {facts.map((fact) => (
            <div key={fact.label} className="pt-6">
              <p className="text-[11px] uppercase tracking-[0.08em] text-[#115334]/50">
                {fact.label}
              </p>
              <p className="mt-2 text-[17px] font-medium">{fact.value}</p>
            </div>
          ))}
        </div>
      </RevealBlock>

      <RevealBlock delay={200} className="mt-10">
        <CubeButton label="Découvrir la mission" href="#mission" small />
      </RevealBlock>
    </div>
  );
}

export default function AboutSection() {
  const [isDesktop, setIsDesktop] = useState(false);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    function update() {
      const width = document.documentElement.clientWidth;
      if (width >= DESKTOP_MIN) {
        setIsDesktop(true);
        setScale(width / ARTBOARD_W);
      } else {
        setIsDesktop(false);
      }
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

      {isDesktop ? <DesktopAbout scale={scale} /> : <MobileAbout />}
    </section>
  );
}
