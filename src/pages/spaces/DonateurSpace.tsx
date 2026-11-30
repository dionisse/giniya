import { motion } from 'framer-motion';
import {
  Heart,
  FolderKanban,
  Sprout,
  TrendingUp,
} from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { useAuth } from '@/auth/AuthContext';
import {
  getDonationsByUser,
  getTotalDonations,
} from '@/lib/donations';
import { CAMPAIGNS, campaignField, type Campaign } from '@/lib/campaigns';
import {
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
const CAMPAIGN_MAP = new Map<number, Campaign>(
  CAMPAIGNS.map((c) => [c.id, c]),
);

export default function DonateurSpace() {
  const { t, lang } = useLanguage();
  const { user } = useAuth();

  // Dons réels enregistrés dans le compte (liaison par userId / email).
  const donations = user
    ? getDonationsByUser(user.id, user.email)
    : [];
  const total = getTotalDonations(user?.id ?? '', user?.email);
  const campaignIds = [...new Set(donations.map((d) => d.campaignId))];
  const campaignsCount = campaignIds.length;

  // Campagnes soutenues, agrégées par campagne.
  const SUPPORTED: Supported[] = campaignIds.map((id) => {
    const camp = CAMPAIGN_MAP.get(id);
    const campDonations = donations.filter((d) => d.campaignId === id);
    const supportedAmount = campDonations.reduce((sum, d) => sum + d.amount, 0);
    return {
      name: camp ? campaignField(camp.name, lang) : '',
      raised: camp?.raised ?? 0,
      goal: camp?.goal ?? 1,
      status:
        camp && camp.raised >= camp.goal ? 'completed' : 'active',
      supported: `${supportedAmount.toLocaleString()} €`,
    };
  });

  // Historique des dons (plus récent en premier).
  const HISTORY = [...donations]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .map((d) => ({
      name:
        CAMPAIGN_MAP.get(d.campaignId)?.name &&
        campaignField(CAMPAIGN_MAP.get(d.campaignId)!.name, lang),
      meta: `${
        d.frequency === 'monthly'
          ? t('support.donMensuel')
          : t('support.donPonctuel')
      } · ${new Date(d.createdAt).toLocaleDateString()}`,
      amount: `${d.amount.toLocaleString()} €`,
    }));

  return (
    <div className="max-w-[1200px] mx-auto flex flex-col gap-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <HeroBanner
            title={t('donateur.welcome', { name: user?.name ?? '' })}
            description={t('donateur.welcomeDesc')}
          />
        </div>
        <ProfileCard
            name={user?.name ?? ''}
            role={user?.role ?? ''}
            spaceLabel={t('space.donateur.label')}
            stats={[
              { value: `${total.toLocaleString()} €`, label: t('donateur.stat.total') },
              { value: `${campaignsCount}`, label: t('donateur.stat.campaigns') },
            ]}
          />
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          icon={Heart}
          label={t('donateur.stat.total')}
          value={`${total.toLocaleString()} €`}
          delta="+240 € ce mois"
          accent="#E11D48"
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
          accent="#10B981"
        />
        <StatCard
          icon={TrendingUp}
          label={t('donateur.stat.frequency')}
          value={t('donateur.stat.frequencyValue')}
          delta={t('donateur.stat.frequencyDelta')}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Campagnes soutenues */}
        <div className="lg:col-span-2">
          <Card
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
                            ? '#111827'
                            : c.status === 'completed'
                              ? '#10B981'
                              : '#F59E0B'
                        }
                      >
                        {t(`status.${c.status}`)}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-3">
                      <ProgressBar value={c.raised} max={c.goal} color="#E11D48" />
                      <span className="text-[12px] font-medium text-[#111827]/70 whitespace-nowrap">
                        {Math.round((c.raised / c.goal) * 100)} %
                      </span>
                    </div>
                    <div className="flex justify-between text-[12px]">
                      <span className="text-[#111827]/50">
                        {c.raised.toLocaleString()} € / {c.goal.toLocaleString()} €
                      </span>
                      <span className="font-medium text-[#E11D48]">
                        {t('donateur.youSupported', { amount: c.supported })}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </Card>
        </div>

        {/* Impact */}
        <Card title={t('donateur.impactTitle')} subtitle={t('donateur.impactSub')}>
          <div className="flex flex-col gap-4">
            {[
              { value: '1 020', label: t('donateur.impact.lives') },
              { value: `${campaignsCount}`, label: t('donateur.impact.campaigns') },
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
                <span
                  className="text-[20px] font-bold text-[#111827]"
                  style={{ fontFamily: "'Averia Serif Libre', serif" }}
                >
                  {s.value}
                </span>
              </motion.div>
            ))}
          </div>
        </Card>
      </div>

      {/* Histoire des dons */}
      <Card title={t('donateur.history')} subtitle={t('donateur.historySub')}>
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
                  avatar={<Avatar name={h.name ?? ''} color="#E11D48" />}
                  title={h.name ?? ''}
                  meta={h.meta}
                  right={
                    <span className="text-[13px] font-semibold text-[#E11D48] whitespace-nowrap">
                      − {h.amount}
                    </span>
                  }
                />
              </motion.div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
