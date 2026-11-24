import React, { useState, useEffect, useRef } from "react";
import type { ReactNode, CSSProperties } from "react";

const FONT_URL =
  "https://fonts.googleapis.com/css2?family=Anton&family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap";

const ABOUT_MAIN =
  "https://images.unsplash.com/photo-1676278746065-487aa8848410?auto=format&fit=crop&w=1000&q=80";
const ABOUT_DETAIL =
  "https://images.unsplash.com/photo-1505682634904-d7c8d95cdc50?auto=format&fit=crop&w=800&q=80";

const BIO = [
  "Créée en 2025 et inscrite au Répertoire national des associations, Amour Solidarité Mondial aide les personnes vulnérables en France et dans le monde.",
  "Aide d’urgence, cagnottes, soutien matériel : chaque action répond à un besoin concret et vise un changement durable.",
];

const FACTS = [
  { label: "Siège", value: "Étival-Clairefontaine" },
  { label: "Création", value: "26 novembre 2025" },
  { label: "Référence", value: "RNA W883006316" },
  { label: "Activité", value: "88.99B — sociale" },
];

const FRAME_W = 1600;

function usePrefersReducedMotion() {
  const [reduce, setReduce] = useState<boolean>(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setReduce(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return reduce;
}

function useViewportWidth() {
  const [w, setW] = useState<number>(() =>
    typeof document !== "undefined" ? document.documentElement.clientWidth : FRAME_W
  );
  useEffect(() => {
    const on = () => setW(document.documentElement.clientWidth);
    on();
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);
  return w;
}

function useDesignScale() {
  return useViewportWidth() / FRAME_W;
}

function useIsDesktop() {
  return useViewportWidth() >= 1200;
}

function at(left: number, top: number, width?: number, height?: number): CSSProperties {
  return { position: "absolute", left, top, width, height };
}

function Artboard({ height, children }: { height: number; children: ReactNode }) {
  const s = useDesignScale();
  return (
    <div className="relative w-full overflow-hidden" style={{ height: height * s }}>
      <div
        className="absolute left-0 top-0"
        style={{
          width: FRAME_W,
          height,
          transform: "scale(" + s + ")",
          transformOrigin: "top left",
        }}
      >
        {children}
      </div>
    </div>
  );
}

function useGoogleFonts() {
  useEffect(() => {
    if (document.querySelector('link[href="' + FONT_URL + '"]')) return;
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = FONT_URL;
    document.head.appendChild(link);
  }, []);
}

function Responsive({
  id,
  className,
  desktop,
  mobile,
  as: Tag = "section",
  label,
}: {
  id?: string;
  className: string;
  desktop: ReactNode;
  mobile: ReactNode;
  as?: "section" | "footer";
  label?: string;
}) {
  useGoogleFonts();
  const isDesktop = useIsDesktop();
  return (
    <Tag
      id={id}
      aria-label={label}
      className={
        "relative font-['Inter_Tight',sans-serif] antialiased " + className
      }
    >
      {isDesktop ? desktop : mobile}
    </Tag>
  );
}

function useInView<T extends HTMLElement>(threshold = 0.15) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState<boolean>(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), {
      threshold,
    });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, inView] as const;
}

function Reveal({
  children,
  delay = 0,
  className = "",
  style,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const [ref, inView] = useInView<HTMLDivElement>(0.15);
  const reduce = usePrefersReducedMotion();
  const shown = inView || reduce;
  const ease = "cubic-bezier(0.16,1,0.3,1)";
  return (
    <div
      ref={ref}
      className={className}
      style={{
        ...style,
        opacity: shown ? 1 : 0,
        transform: shown ? "none" : "translateY(48px) scale(0.97)",
        filter: shown ? "none" : "blur(8px)",
        transition: reduce
          ? "none"
          : "opacity 1200ms " +
            ease +
            " " +
            delay +
            "ms, transform 1400ms " +
            ease +
            " " +
            delay +
            "ms, filter 1000ms " +
            ease +
            " " +
            delay +
            "ms",
      }}
    >
      {children}
    </div>
  );
}

function ArrowIcon({ className = "", size = 16 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      className={className}
      aria-hidden
    >
      <path
        d="M2 8h11M9 3.5 13.5 8 9 12.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const BUTTON_STYLES = {
  redOnDark: { front: "bg-[#FEF9F0] text-[#FB4F2B]", back: "bg-[#FB4F2B] text-[#FEF9F0]", dotF: "bg-[#FB4F2B]", dotB: "bg-[#FEF9F0]" },
  creamOnDark: { front: "bg-[#FEF9F0] text-[#FB4F2B]", back: "bg-[#FB4F2B] text-[#FEF9F0]", dotF: "bg-[#FB4F2B]", dotB: "bg-[#FEF9F0]" },
  outlineLight: { front: "bg-transparent text-[#FEF9F0] shadow-[inset_0_0_0_1px_rgba(255,248,240,0.45)]", back: "bg-[#FEF9F0] text-[#FB4F2B]", dotF: "bg-[#FEF9F0]", dotB: "bg-[#FB4F2B]" },
  dark: { front: "bg-[#0E0F0C] text-[#FEF9F0]", back: "bg-[#FB4F2B] text-[#FEF9F0]", dotF: "bg-[#FB4F2B]", dotB: "bg-[#0E0F0C]" },
  red: { front: "bg-[#FB4F2B] text-[#FEF9F0]", back: "bg-[#0E0F0C] text-[#FEF9F0]", dotF: "bg-[#FEF9F0]", dotB: "bg-[#FB4F2B]" },
  cream: { front: "bg-[#FEF9F0] text-[#FB4F2B]", back: "bg-[#FB4F2B] text-[#FEF9F0]", dotF: "bg-[#FB4F2B]", dotB: "bg-[#FEF9F0]" },
  outlineDark: { front: "bg-transparent text-[#0E0F0C] shadow-[inset_0_0_0_1px_rgba(15,14,12,0.4)]", back: "bg-[#0E0F0C] text-[#FEF9F0]", dotF: "bg-[#0E0F0C]", dotB: "bg-[#FB4F2B]" },
} as const;

const BUTTON_DOTS = [
  "left-[5px] top-[5px]",
  "right-[5px] top-[5px]",
  "bottom-[5px] left-[5px]",
  "bottom-[5px] right-[5px]",
];

function Button({
  children,
  href = "#contact",
  variant = "redOnDark",
  small = false,
  type,
  onClick,
}: {
  children: ReactNode;
  href?: string;
  variant?: keyof typeof BUTTON_STYLES;
  small?: boolean;
  type?: "submit";
  onClick?: () => void;
}) {
  const v = BUTTON_STYLES[variant];
  const h = small ? 50 : 62;
  const label = small
    ? "text-[16px] min-[1200px]:text-[19px]"
    : "text-[19px] min-[1200px]:text-[22px]";
  const pad = small ? "px-7" : "px-9";
  const face =
    "absolute inset-0 flex items-center justify-center gap-3 font-['Anton',sans-serif] uppercase tracking-[0.03em] [backface-visibility:hidden]";
  const dots = (c: string) =>
    BUTTON_DOTS.map((pos) => (
      <i key={pos} aria-hidden className={"absolute h-[5px] w-[5px] " + pos + " " + c} />
    ));
  const inner = (
    <>
      <span
        aria-hidden
        className={
          "invisible flex h-full items-center gap-3 font-['Anton',sans-serif] uppercase tracking-[0.03em] " +
          label +
          " " +
          pad
        }
      >
        {children}
        <ArrowIcon />
      </span>
      <span className="absolute inset-0 transition-transform duration-[650ms] ease-[cubic-bezier(0.65,0,0.35,1)] [transform-style:preserve-3d] [transform:translateZ(calc(var(--half)*-1))_rotateX(0deg)] group-hover:[transform:translateZ(calc(var(--half)*-1))_rotateX(90deg)] group-focus-visible:[transform:translateZ(calc(var(--half)*-1))_rotateX(90deg)]">
        <span className={face + " " + label + " " + v.front} style={{ transform: "translateZ(" + h / 2 + "px)" }}>
          {dots(v.dotF)}
          {children}
          <ArrowIcon />
        </span>
        <span className={face + " " + label + " " + v.back} style={{ transform: "rotateX(-90deg) translateZ(" + h / 2 + "px)" }}>
          {dots(v.dotB)}
          {children}
          <ArrowIcon className="-rotate-45" />
        </span>
      </span>
    </>
  );
  const cls =
    "group relative inline-flex shrink-0 cursor-pointer outline-none [perspective:700px] transition-transform duration-200 active:scale-[0.97]";
  const style = { height: h, ["--half"]: h / 2 + "px" } as React.CSSProperties;
  if (type) {
    return (
      <button type={type} onClick={onClick} className={cls} style={style}>
        {inner}
      </button>
    );
  }
  return (
    <a href={href} onClick={onClick} className={cls} style={style}>
      {inner}
    </a>
  );
}

function Label({ children, className = "" }: { children: string; className?: string }) {
  const [ref, inView] = useInView<HTMLParagraphElement>(0.3);
  const reduce = usePrefersReducedMotion();
  const shown = inView || reduce;
  const replay = () => {
    const el = ref.current;
    if (!el || reduce || !window.matchMedia("(hover: hover)").matches) return;
    el.querySelectorAll<HTMLElement>("[data-ch]").forEach((c, i) => {
      c.animate(
        [
          { transform: "rotate(0deg)", opacity: 1 },
          { transform: "rotate(-45deg)", opacity: 0, offset: 0.45 },
          { transform: "rotate(0deg)", opacity: 1 },
        ],
        { duration: 640, delay: i * 18, easing: "cubic-bezier(0.34,1.4,0.64,1)" }
      );
    });
  };
  const words = children.split(" ");
  let n = 0;
  return (
    <p
      ref={ref}
      onMouseEnter={replay}
      aria-label={children}
      className={
        "font-['JetBrains_Mono',monospace] text-[13px] min-[1200px]:text-[15px] uppercase tracking-[0.08em] " +
        className
      }
    >
      <span aria-hidden className="text-[#E4383B]">●</span>
      <span aria-hidden> </span>
      {words.map((word, wi) => (
        <span key={wi} aria-hidden>
          <span className="inline-block whitespace-nowrap">
            {word.split("").map((ch) => {
              const i = n++;
              return (
                <span
                  key={i}
                  data-ch=""
                  className="inline-block origin-[0%_50%]"
                  style={{
                    transform: shown ? "rotate(0deg)" : "rotate(-45deg)",
                    opacity: shown ? 1 : 0,
                    transition: reduce
                      ? "none"
                      : "transform 700ms cubic-bezier(0.34,1.8,0.64,1) " +
                        i * 28 +
                        "ms, opacity 400ms ease " +
                        i * 28 +
                        "ms",
                  }}
                >
                  {ch}
                </span>
              );
            })}
          </span>
          {wi < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}

function Statement({ className }: { className: string }) {
  return (
    <p className={"font-['Anton',sans-serif] uppercase leading-[1.02] tracking-[0.005em] " + className}>
      Nous agissons avec <span className="text-[#E4383B]">humanité</span> — avec{" "}
      <span className="text-[#E4383B]">écoute</span>,{" "}
      <span className="text-[#E4383B]">simplicité</span>, et assez de{" "}
      <span className="text-[#E4383B]">solidarité</span> pour que personne ne
      soit laissé de côté.
    </p>
  );
}

function AboutDesktop() {
  return (
    <Artboard height={1150}>
      <h2 className="sr-only">À propos — Amour Solidarité Mondial</h2>
      <Reveal style={at(40, 128, 400)}>
        <Label className="text-[#0E0F0C]/70">(01) À propos</Label>
      </Reveal>
      <Reveal delay={200} style={at(520, 110, 1040)}>
        <Statement className="text-[60px]" />
      </Reveal>

      <Reveal delay={100} style={at(40, 440, 440, 600)}>
        <div className="group h-full w-full overflow-hidden rounded-[4px]">
          <img
            loading="lazy"
            decoding="async"
            src={ABOUT_MAIN}
            alt="Des bénévoles d’Amour Solidarité Mondial en action sur le terrain"
            className="h-full w-full object-cover object-[40%_50%] transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
          />
        </div>
      </Reveal>
      <p
        style={at(40, 1056, 440)}
        className="font-['JetBrains_Mono',monospace] text-[12px] min-[1200px]:text-[15px] uppercase tracking-[0.08em] text-[#0E0F0C]/50"
      >
        Sur le terrain — chaque jour, au plus près des bénéficiaires
      </p>

      <Reveal delay={200} style={at(520, 440, 300, 380)}>
        <div className="group h-full w-full overflow-hidden rounded-[4px]">
          <img
            loading="lazy"
            decoding="async"
            src={ABOUT_DETAIL}
            alt="Des personnes unies en cercle, en signe de solidarité"
            className="h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
          />
        </div>
      </Reveal>

      <div style={at(880, 440, 680)} className="space-y-6">
        {BIO.map((p, i) => (
          <Reveal key={i} delay={200 + i * 100}>
            <p className="text-[18px] min-[1200px]:text-[21px] leading-[1.65] text-[#0E0F0C]/75">
              {p}
            </p>
          </Reveal>
        ))}
        <Reveal delay={400}>
          <p className="pt-2 font-['Instrument_Serif',serif] text-[56px] italic leading-none text-[#E4383B]">
            Amour Solidarité Mondial
          </p>
        </Reveal>
      </div>

      <div style={at(520, 872, 1040)} className="grid grid-cols-4 border-t border-[#0E0F0C]/15">
        {FACTS.map((f, i) => (
          <Reveal key={f.label} delay={i * 100} className="pt-5">
            <p className="font-['JetBrains_Mono',monospace] text-[12px] min-[1200px]:text-[15px] uppercase tracking-[0.08em] text-[#0E0F0C]/50">
              {f.label}
            </p>
            <p className="mt-2 text-[20px] min-[1200px]:text-[22px] font-medium">
              {f.value}
            </p>
          </Reveal>
        ))}
      </div>

      <Reveal delay={200} style={at(520, 990)}>
        <Button href="#mission" variant="dark">
          Découvrir la mission
        </Button>
      </Reveal>
    </Artboard>
  );
}

function AboutMobile() {
  return (
    <div className="mx-auto max-w-[1100px] px-5 py-20 sm:px-10 md:py-28">
      <Reveal>
        <Label className="text-[#0E0F0C]/70">(01) À propos</Label>
      </Reveal>
      <Reveal delay={200}>
        <Statement className="mt-6 text-[34px] md:text-[52px]" />
      </Reveal>
      <Reveal delay={100}>
        <div className="mt-10 aspect-[4/5] overflow-hidden rounded-[4px] md:aspect-[16/10]">
          <img
            loading="lazy"
            decoding="async"
            src={ABOUT_MAIN}
            alt="Des bénévoles d’Amour Solidarité Mondial en action sur le terrain"
            className="h-full w-full object-cover object-[40%_50%]"
          />
        </div>
      </Reveal>
      <div className="mt-8 space-y-5 md:grid md:grid-cols-2 md:gap-10 md:space-y-0">
        {BIO.map((p, i) => (
          <Reveal key={i} delay={i * 100}>
            <p className="text-[16px] leading-[1.65] text-[#0E0F0C]/75 md:text-[18px]">
              {p}
            </p>
          </Reveal>
        ))}
      </div>
      <Reveal>
        <p className="mt-5 font-['Instrument_Serif',serif] text-[44px] italic leading-none text-[#E4383B]">
          Amour Solidarité Mondial
        </p>
      </Reveal>
      <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-6 border-t border-[#0E0F0C]/15 pt-6 md:grid-cols-4">
        {FACTS.map((f, i) => (
          <Reveal key={f.label} delay={i * 80}>
            <p className="font-['JetBrains_Mono',monospace] text-[11px] min-[1200px]:text-[15px] uppercase tracking-[0.08em] text-[#0E0F0C]/50">
              {f.label}
            </p>
            <p className="mt-1 text-[17px] font-medium md:text-[19px]">
              {f.value}
            </p>
          </Reveal>
        ))}
      </div>
      <Reveal>
        <div className="mt-10">
          <Button href="#mission" variant="dark" small>
            Découvrir la mission
          </Button>
        </div>
      </Reveal>
    </div>
  );
}

export default function AboutSection({ className }: { className?: string }) {
  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        href={FONT_URL}
        rel="stylesheet"
      />

      <Responsive
        id="about"
        className={"bg-[#F3EFE5] text-[#0E0F0C] " + (className || "")}
        desktop={<AboutDesktop />}
        mobile={<AboutMobile />}
        label="À propos"
      />
    </>
  );
}
