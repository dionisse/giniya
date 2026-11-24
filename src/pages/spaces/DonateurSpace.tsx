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
  StatCard,
  Card,
  ProgressBar,
  Badge,
  ListRow,
  Avatar,
  PageHeader,
} from './spaceUi';

interface Supported {
  name: string;
  raised: number;
  goal: number;
  status: 'active' | 'completed' | 'pending';
  supported: string;
}

const SUPPORTED: Supported[] = [
  {
    name: 'Forêt verte — Reboisement',
    raised: 42500,
    goal: 60000,
    status: 'active',
    supported: '1 240 €',
  },
  {
    name: 'Écoles du soleil',
    raised: 28800,
    goal: 45000,
    status: 'active',
    supported: '680 €',
  },
  {
    name: 'Eau potable villages',
    raised: 61000,
    goal: 60000,
    status: 'completed',
    supported: '320 €',
  },
];

const HISTORY = [
  { name: 'Forêt verte — Reboisement', meta: 'Mensuel · 12 nov. 2026', amount: '120 €' },
  { name: 'Écoles du soleil', meta: 'Mensuel · 12 nov. 2026', amount: '60 €' },
  { name: 'Eau potable villages', meta: 'Unique · 03 nov. 2026', amount: '320 €' },
  { name: 'Forêt verte — Reboisement', meta: 'Mensuel · 12 oct. 2026', amount: '120 €' },
];

export default function DonateurSpace() {
  const { t } = useLanguage();
  const { user } = useAuth();

  return (
    <div className="max-w-[1200px] mx-auto flex flex-col gap-6">
      <PageHeader
        title={t('donateur.welcome', { name: user?.name ?? '' })}
        description={t('donateur.welcomeDesc')}
      />

      {/* Statistiques */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          icon={Heart}
          label={t('donateur.stat.total')}
          value="2 340 €"
          delta="+240 € ce mois"
          accent="#B91C1C"
        />
        <StatCard
          icon={FolderKanban}
          label={t('donateur.stat.campaigns')}
          value="3"
          delta={t('donateur.stat.campaignsDelta')}
        />
        <StatCard
          icon={Sprout}
          label={t('donateur.stat.impact')}
          value="1 020"
          delta="+120"
          accent="#059669"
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
            <div className="flex flex-col">
              {SUPPORTED.map((c, i) => (
                <motion.div
                  key={c.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className="flex flex-col gap-2 py-3.5 border-b border-[#115334]/8 last:border-b-0"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[14px] font-medium text-[#115334] truncate">
                      {c.name}
                    </span>
                    <Badge
                      color={
                        c.status === 'active'
                          ? '#115334'
                          : c.status === 'completed'
                            ? '#059669'
                            : '#FA4E2B'
                      }
                    >
                      {t(`status.${c.status}`)}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-3">
                    <ProgressBar value={c.raised} max={c.goal} color="#B91C1C" />
                    <span className="text-[12px] font-medium text-[#115334]/70 whitespace-nowrap">
                      {Math.round((c.raised / c.goal) * 100)} %
                    </span>
                  </div>
                  <div className="flex justify-between text-[12px]">
                    <span className="text-[#115334]/50">
                      {c.raised.toLocaleString()} € / {c.goal.toLocaleString()} €
                    </span>
                    <span className="font-medium text-[#B91C1C]">
                      {t('donateur.youSupported', { amount: c.supported })}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>
        </div>

        {/* Impact */}
        <Card title={t('donateur.impactTitle')} subtitle={t('donateur.impactSub')}>
          <div className="flex flex-col gap-4">
            {[
              { value: '1 020', label: t('donateur.impact.lives') },
              { value: '3', label: t('donateur.impact.campaigns') },
              { value: '98 %', label: t('donateur.impact.transparency') },
            ].map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className="flex items-center justify-between gap-3 bg-[#115334]/5 rounded-[12px] px-4 py-3"
              >
                <span className="text-[13px] text-[#115334]/70">{s.label}</span>
                <span
                  className="text-[20px] font-bold text-[#115334]"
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
        <div className="flex flex-col">
          {HISTORY.map((h, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
            >
              <ListRow
                avatar={<Avatar name={h.name} color="#B91C1C" />}
                title={h.name}
                meta={h.meta}
                right={
                  <span className="text-[13px] font-semibold text-[#B91C1C] whitespace-nowrap">
                    − {h.amount}
                  </span>
                }
              />
            </motion.div>
          ))}
        </div>
      </Card>
    </div>
  );
}
