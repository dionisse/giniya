import {
  Globe,
  HandHeart,
  HeartHandshake,
  ShieldCheck,
  Wallet,
  type LucideIcon,
} from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { siteConfig } from '@/config/site';

const objectiveIcons: LucideIcon[] = [
  HandHeart,
  ShieldCheck,
  Wallet,
  HeartHandshake,
  Globe,
];

export default function MissionSection() {
  return (
    <section id="mission" className="scroll-mt-8 bg-[#F9F4EC] text-[#115334]">
      <div className="mx-auto max-w-[1200px] px-5 py-[clamp(80px,12vh,130px)] sm:px-8 md:px-12 lg:px-[90px]">
        <Reveal>
          <p className="text-[15px] uppercase tracking-[0.12em] text-[#115334]/60">
            Notre objectif
          </p>
          <h2 className="mt-3 font-display text-[clamp(32px,4vw,52px)] leading-[1.15] tracking-[-0.03em]">
            Notre mission
          </h2>
          <p className="mt-5 max-w-[720px] text-[18px] leading-[1.5] text-[#115334]/85 sm:text-[20px]">
            Depuis sa création, Amour Solidarité Mondial agit concrètement
            pour les personnes en détresse ou en situation de vulnérabilité,
            en France et à l’étranger, grâce à cinq axes d’action :
          </p>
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
                  <h3 className="mt-5 font-display text-[20px] leading-[1.2] tracking-[-0.02em]">
                    {objective.title}
                  </h3>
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
  );
}
