import { Reveal } from '@/components/Reveal';
import { siteConfig } from '@/config/site';

const identityDetails = [
  {
    label: 'Répertoire national des associations',
    value: `${siteConfig.official.rna} — annonce ${siteConfig.official.announcement}, Vosges`,
  },
  { label: 'Création', value: siteConfig.official.createdAt },
  {
    label: 'Parution au Journal officiel',
    value: siteConfig.official.publishedAt,
  },
  { label: 'Forme juridique', value: siteConfig.official.legalForm },
  {
    label: 'Domaine d’activité',
    value: `${siteConfig.official.activity} (NAF ${siteConfig.official.naf})`,
  },
  { label: 'Adresse', value: siteConfig.official.address },
];

export default function AboutSection() {
  return (
    <section id="about" className="scroll-mt-8 bg-[#F9F4EC] text-[#115334]">
      <div className="mx-auto max-w-[1200px] px-5 py-[clamp(80px,12vh,130px)] sm:px-8 md:px-12 lg:px-[90px]">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <Reveal>
            <h2 className="font-display text-[clamp(32px,4vw,52px)] leading-[1.15] tracking-[-0.03em]">
              À propos
            </h2>
            <p className="mt-5 max-w-[640px] text-[18px] leading-[1.5] text-[#115334]/85 sm:text-[20px]">
              {siteConfig.description}
            </p>
            <p className="mt-5 max-w-[640px] text-[16px] leading-[1.5] text-[#115334]/75">
              {siteConfig.trustCopy}
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-[12px] border border-[#115334]/10 bg-[#FDFBF2] p-6 sm:p-8">
              <h3 className="border-b border-[#115334]/10 pb-4 font-display text-[22px] leading-[1.2] tracking-[-0.02em]">
                Fiche d’identité
              </h3>
              <dl className="divide-y divide-[#115334]/10">
                {identityDetails.map((detail) => (
                  <div key={detail.label} className="flex flex-col gap-1 py-4">
                    <dt className="text-[13px] uppercase tracking-[0.08em] text-[#115334]/55">
                      {detail.label}
                    </dt>
                    <dd className="text-[15px] leading-[1.4]">{detail.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
