import { useContent } from '@/components/content/contentContext';
import { motion } from 'framer-motion';
import { Heart, FolderKanban, Sprout, TrendingUp } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { useAuth } from '@/auth/AuthContext';
import { getDonationsByUser, getTotalDonations } from '@/lib/donations';
import { campaignField, type Campaign } from '@/lib/campaigns';
import {
  DashboardContent,
  SPACE_PRIMARY,
  StatCard,
  Card,
  ProgressBar,
  Badge,
  ListRow,
  Avatar,
  HeroBanner,
  ProfileCard,
} from './spaceUi';

interface Supported {
  name: string;
  raised: number;
  goal: number;
  status: 'active' | 'completed' | 'pending';
  supported: string;
}

/** Map campagne id → campagne (pour récupérer raised/goal/localisation). */

export default function DonateurSpace() {
  const { t, lang } = useLanguage();
  const { user } = useAuth();
  const { campaigns } = useContent();
  const CAMPAIGN_MAP = new Map<number, Campaign>(
    campaigns.map(({ item }) => [item.id, item]),
  );

  // Dons réels enregistrés dans le compte (liaison par userId / email).
  const donations = user ? getDonationsByUser(user.id, user.email) : [];
  const total = getTotalDonations(user?.id ?? '', user?.email);
  const campaignIds = [...new Set(donations.map((d) => d.campaignId))];
  const campaignsCount = campaignIds.length;

  // Campagnes soutenues, agrégées par campagne.
  const SUPPORTED: Supported[] = campaignIds.map((id) => {
    const camp = CAMPAIGN_MAP.get(id);
    const campDonations = donations.filter((d) => d.campaignId === id);
    const supportedAmount = campDonations.reduce((sum, d) => sum + d.amount, 0);
    return {
      name: camp
        ? campaignField(camp.name, lang)
        : (campDonations[0]?.campaignName ?? 'Campagne retirée du catalogue'),
      raised: camp?.raised ?? 0,
      goal: camp?.goal ?? 1,
      status: camp && camp.raised >= camp.goal ? 'completed' : 'active',
      supported: `${supportedAmount.toLocaleString()} €`,
    };
  });

  // Historique des dons (plus récent en premier).
  const HISTORY = [...donations]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .map((d) => ({
      name: CAMPAIGN_MAP.has(d.campaignId)
        ? campaignField(CAMPAIGN_MAP.get(d.campaignId)!.name, lang)
        : d.campaignName,
      meta: `${
        d.frequency === 'monthly'
          ? t('support.donMensuel')
          : t('support.donPonctuel')
      } · ${new Date(d.createdAt).toLocaleDateString()}`,
      amount: `${d.amount.toLocaleString()} €`,
    }));

  return (
    <DashboardContent
      hero={
        <HeroBanner
          title={t('donateur.welcome', { name: user?.name ?? '' })}
          description={t('donateur.welcomeDesc')}
          action={{ label: t('nav.campaigns'), href: '/campagnes' }}
        />
      }
      profile={
        <ProfileCard
          name={user?.name ?? ''}
          role={user?.role ?? ''}
          spaceLabel={t('space.donateur.label')}
          stats={[
            {
              value: `${total.toLocaleString()} €`,
              label: t('donateur.stat.total'),
            },
            { value: `${campaignsCount}`, label: t('donateur.stat.campaigns') },
          ]}
        />
      }
      aside={
        <Card
          id="donor-impact"
          title={t('donateur.impactTitle')}
          subtitle={t('donateur.impactSub')}
        >
          <div className="flex flex-col gap-4">
            {[
              { value: '1 020', label: t('donateur.impact.lives') },
              {
                value: `${campaignsCount}`,
                label: t('donateur.impact.campaigns'),
              },
              { value: '98 %', label: t('donateur.impact.transparency') },
            ].map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className="flex items-center justify-between gap-3 bg-[#F3F4F6] rounded-[12px] px-4 py-3"
              >
                <span className="text-[13px] text-[#111827]/70">{s.label}</span>
                <span className="text-[20px] font-bold text-[#111827]">
                  {s.value}
                </span>
              </motion.div>
            ))}
          </div>
        </Card>
      }
    >
      {/* Statistiques */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          icon={Heart}
          label={t('donateur.stat.total')}
          value={`${total.toLocaleString()} €`}
          delta="+240 € ce mois"
          accent={SPACE_PRIMARY}
        />
        <StatCard
          icon={FolderKanban}
          label={t('donateur.stat.campaigns')}
          value={`${campaignsCount}`}
          delta={t('donateur.stat.campaignsDelta')}
        />
        <StatCard
          icon={Sprout}
          label={t('donateur.stat.impact')}
          value="1 020"
          delta="+120"
          accent={SPACE_PRIMARY}
        />
        <StatCard
          icon={TrendingUp}
          label={t('donateur.stat.frequency')}
          value={t('donateur.stat.frequencyValue')}
          delta={t('donateur.stat.frequencyDelta')}
        />
      </div>

      {/* Campagnes soutenues */}
      <Card
        id="supported-campaigns"
        title={t('donateur.supported')}
        subtitle={t('donateur.supportedSub')}
      >
        {SUPPORTED.length === 0 ? (
          <p className="text-[14px] text-[#111827]/60 py-6 text-center">
            {t('donateur.empty')}
          </p>
        ) : (
          <div className="flex flex-col">
            {SUPPORTED.map((c, i) => (
              <motion.div
                key={c.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className="flex flex-col gap-2 py-3.5 border-b border-[#EFF1F6] last:border-b-0"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[14px] font-medium text-[#111827] truncate">
                    {c.name}
                  </span>
                  <Badge
                    color={
                      c.status === 'active'
                        ? SPACE_PRIMARY
                        : c.status === 'completed'
                          ? '#10B981'
                          : '#F59E0B'
                    }
                  >
                    {t(`status.${c.status}`)}
                  </Badge>
                </div>
                <div className="flex items-center gap-3">
                  <ProgressBar
                    value={c.raised}
                    max={c.goal}
                    color={SPACE_PRIMARY}
                  />
                  <span className="text-[12px] font-medium text-[#111827]/70 whitespace-nowrap">
                    {Math.round((c.raised / c.goal) * 100)} %
                  </span>
                </div>
                <div className="flex justify-between text-[12px]">
                  <span className="text-[#111827]/50">
                    {c.raised.toLocaleString()} € / {c.goal.toLocaleString()} €
                  </span>
                  <span className="font-medium text-[var(--space-primary)]">
                    {t('donateur.youSupported', { amount: c.supported })}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </Card>

      {/* Histoire des dons */}
      <Card
        id="donation-history"
        title={t('donateur.history')}
        subtitle={t('donateur.historySub')}
      >
        {HISTORY.length === 0 ? (
          <p className="text-[14px] text-[#111827]/60 py-6 text-center">
            {t('donateur.empty')}
          </p>
        ) : (
          <div className="flex flex-col">
            {HISTORY.map((h, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
              >
                <ListRow
                  avatar={<Avatar name={h.name ?? ''} color={SPACE_PRIMARY} />}
                  title={h.name ?? ''}
                  meta={h.meta}
                  right={
                    <span className="text-[13px] font-semibold text-[var(--space-primary)] whitespace-nowrap">
                      − {h.amount}
                    </span>
                  }
                />
              </motion.div>
            ))}
          </div>
        )}
      </Card>
    </DashboardContent>
  );
}
