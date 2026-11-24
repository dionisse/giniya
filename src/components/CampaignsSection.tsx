import { Reveal } from '@/components/Reveal';
import { campaigns } from '@/config/site';

export default function CampaignsSection({
  onDonate,
}: {
  onDonate: () => void;
}) {
  return (
    <section id="campaigns" className="scroll-mt-8 bg-[#F9F4EC] text-[#115334]">
      <div className="mx-auto max-w-[1200px] px-5 py-[clamp(80px,12vh,130px)] sm:px-8 md:px-12 lg:px-[90px]">
        <Reveal>
          <p className="text-[15px] uppercase tracking-[0.12em] text-[#115334]/60">
            Collectes en cours
          </p>
          <h2 className="mt-3 font-display text-[clamp(32px,4vw,52px)] leading-[1.15] tracking-[-0.03em]">
            Campagnes
          </h2>
          <p className="mt-5 max-w-[720px] text-[18px] leading-[1.5] text-[#115334]/85 sm:text-[20px]">
            Nos cagnottes et collectes de fonds financent directement l’aide
            d’urgence et le soutien aux familles et aux communautés en
            difficulté. Chaque contribution est affectée à nos actions de
            solidarité.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {campaigns.map((campaign, index) => (
            <Reveal key={campaign.id} delay={index * 0.08}>
              <article className="flex h-full flex-col overflow-hidden rounded-[12px] border border-[#115334]/10 bg-[#FDFBF2]">
                <img
                  src={campaign.image}
                  alt={campaign.title}
                  className="h-[220px] w-full object-cover"
                />
                <div className="flex flex-1 flex-col gap-4 p-6">
                  <div>
                    <h3 className="font-display text-[20px] leading-[1.25] tracking-[-0.02em]">
                      {campaign.title}
                    </h3>
                    <p className="mt-2 text-[14px] text-[#115334]/70">
                      Campagne active — collecte en cours
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onDonate}
                    className="mt-auto h-[48px] self-start rounded-[10px] bg-[#115334] px-6 font-display text-[16px] text-[#F9F4EC] transition-colors hover:bg-[#0E4630]"
                  >
                    Soutenir cette campagne
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
