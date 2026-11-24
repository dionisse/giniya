import { MapPin, Mail, Phone } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { siteConfig } from '@/config/site';

const contactItems = [
  {
    icon: MapPin,
    label: 'Adresse',
    value: siteConfig.official.address,
  },
  {
    icon: Mail,
    label: 'Email',
    value: siteConfig.contact.email,
  },
  {
    icon: Phone,
    label: 'Téléphone',
    value: siteConfig.contact.telephone,
  },
];

export default function ContactsSection() {
  return (
    <section id="contacts" className="scroll-mt-8 bg-[#F9F4EC] text-[#115334]">
      <div className="mx-auto max-w-[1200px] px-5 py-[clamp(80px,12vh,130px)] sm:px-8 md:px-12 lg:px-[90px]">
        <Reveal>
          <p className="text-[15px] uppercase tracking-[0.12em] text-[#115334]/60">
            Restons en contact
          </p>
          <h2 className="mt-3 font-display text-[clamp(32px,4vw,52px)] leading-[1.15] tracking-[-0.03em]">
            Contacts
          </h2>
          <p className="mt-5 max-w-[720px] text-[18px] leading-[1.5] text-[#115334]/85 sm:text-[20px]">
            Pour toute demande d’aide, un projet de don ou une candidature de
            bénévolat, contactez-nous :
          </p>
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="rounded-[12px] border border-[#115334]/10 bg-[#FDFBF2] p-6 sm:p-8">
              <h3 className="pb-4 border-b border-[#115334]/10 font-display text-[22px] leading-[1.2] tracking-[-0.02em]">
                Coordonnées
              </h3>
              <ul className="flex flex-col gap-5 pt-6">
                {contactItems.map((item) => (
                  <li key={item.label} className="flex items-start gap-4">
                    <span className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-[10px] bg-[#115334]/10 text-[#115334]">
                      <item.icon width={20} height={20} strokeWidth={1.8} />
                    </span>
                    <div className="flex flex-col gap-0.5">
                      <span className="text-[13px] uppercase tracking-[0.08em] text-[#115334]/55">
                        {item.label}
                      </span>
                      <span className="text-[15px] leading-[1.4]">
                        {item.value}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="flex h-full flex-col rounded-[12px] border border-[#115334]/10 bg-[#115334] p-6 text-[#F9F4EC] sm:p-8">
              <h3 className="pb-4 border-b border-[#F9F4EC]/20 font-display text-[22px] leading-[1.2] tracking-[-0.02em]">
                Objet social
              </h3>
              <p className="pt-6 text-[15px] leading-[1.5] text-[#F9F4EC]/90">
                {siteConfig.official.activity}. L’association a pour objet de
                :
              </p>
              <ul className="mt-4 flex flex-col gap-2.5">
                {siteConfig.objectives.map((objective) => (
                  <li
                    key={objective.title}
                    className="flex gap-2.5 text-[15px] leading-[1.4] text-[#F9F4EC]/90"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F9F4EC]" />
                    {objective.title}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-[14px] leading-[1.5] text-[#F9F4EC]/75">
                Inscrite au Répertoire national des associations sous le n°{' '}
                {siteConfig.official.rna} (annonce {siteConfig.official.announcement}),
                publiée au Journal officiel le {siteConfig.official.publishedAt}.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
