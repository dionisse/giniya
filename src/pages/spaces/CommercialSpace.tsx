import { motion } from 'framer-motion';
import {
  Handshake,
  Wallet,
  Target,
  TrendingUp,
  CalendarCheck,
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

interface Partner {
  name: string;
  sector: string;
  value: string;
  status: 'active' | 'negotiation' | 'proposal';
}

const PARTNERS: Partner[] = [
  {
    name: 'Société Générale Bénin',
    sector: 'Finance',
    value: '15 000 €',
    status: 'active',
  },
  {
    name: 'Fondation Espoir',
    sector: 'Fondation',
    value: '12 000 €',
    status: 'active',
  },
  {
    name: 'Clinique du Sud',
    sector: 'Santé',
    value: '8 400 €',
    status: 'negotiation',
  },
  {
    name: 'Maison Blanche',
    sector: 'Retail',
    value: '4 200 €',
    status: 'proposal',
  },
];

const PIPELINE = [
  { stage: 'Prospection', value: '240 €', pct: 60 },
  { stage: 'Négociation', value: '180 €', pct: 45 },
  { stage: 'Signature', value: '320 €', pct: 80 },
];

export default function CommercialSpace() {
  const { t } = useLanguage();
  const { user } = useAuth();

  return (
    <div className="max-w-[1200px] mx-auto flex flex-col gap-6">
      <PageHeader
        title={t('commercial.welcome', { name: user?.name ?? '' })}
        description={t('commercial.welcomeDesc')}
      />

      {/* Statistiques */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          icon={Handshake}
          label={t('commercial.stat.partners')}
          value="8"
          delta="+2 ce mois"
        />
        <StatCard
          icon={Wallet}
          label={t('commercial.stat.revenue')}
          value="39 600 €"
          delta="+14 %"
          accent="#115334"
        />
        <StatCard
          icon={Target}
          label={t('commercial.stat.target')}
          value="82 %"
          delta="+6 %"
          accent="#FA4E2B"
        />
        <StatCard
          icon={CalendarCheck}
          label={t('commercial.stat.meetings')}
          value="14"
          delta="+4"
          accent="#059669"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Partenaires */}
        <div className="lg:col-span-2">
          <Card title={t('commercial.partners')} subtitle={t('commercial.partnersSub')}>
            <div className="flex flex-col">
              {PARTNERS.map((p, i) => (
                <motion.div
                  key={p.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <ListRow
                    avatar={<Avatar name={p.name} color="#115334" />}
                    title={p.name}
                    meta={p.sector}
                    right={
                      <div className="flex items-center gap-3 shrink-0">
                        <span className="text-[13px] font-semibold text-[#115334] whitespace-nowrap">
                          {p.value}
                        </span>
                        <Badge
                          color={
                            p.status === 'active'
                              ? '#115334'
                              : p.status === 'negotiation'
                                ? '#FA4E2B'
                                : '#0EA5E9'
                          }
                        >
                          {t(`commercial.status.${p.status}`)}
                        </Badge>
                      </div>
                    }
                  />
                </motion.div>
              ))}
            </div>
          </Card>
        </div>

        {/* Pipeline */}
        <Card title={t('commercial.pipeline')} subtitle={t('commercial.pipelineSub')}>
          <div className="flex flex-col gap-5">
            {PIPELINE.map((p, i) => (
              <motion.div
                key={p.stage}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="flex flex-col gap-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[14px] font-medium text-[#115334]">
                    {p.stage}
                  </span>
                  <span className="text-[13px] font-semibold text-[#115334]">
                    {p.value}
                  </span>
                </div>
                <ProgressBar value={p.pct} max={100} />
                <span className="text-[12px] text-[#115334]/50">
                  {p.pct} % {t('commercial.ofTarget')}
                </span>
              </motion.div>
            ))}
          </div>
        </Card>
      </div>

      {/* Objectif mensuel */}
      <Card title={t('commercial.goal')} subtitle={t('commercial.goalSub')}>
        <div className="flex flex-col gap-3">
          <div className="flex items-baseline justify-between">
            <span className="text-[14px] text-[#115334]/70">
              {t('commercial.goalProgress')}
            </span>
            <span className="text-[14px] font-semibold text-[#115334]">
              32 400 € / 40 000 €
            </span>
          </div>
          <ProgressBar value={32400} max={40000} color="#FA4E2B" />
          <div className="flex items-center gap-2 text-[12px] text-[#115334]/55">
            <TrendingUp className="w-4 h-4" />
            {t('commercial.goalRemaining')}
          </div>
        </div>
      </Card>

      {/* Répartition */}
      <Card title={t('commercial.breakdown')} subtitle={t('commercial.breakdownSub')}>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { value: '58 %', label: t('commercial.breakdown.sponsor') },
            { value: '24 %', label: t('commercial.breakdown.grant') },
            { value: '12 %', label: t('commercial.breakdown.donation') },
            { value: '6 %', label: t('commercial.breakdown.other') },
          ].map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              className="bg-[#115334]/5 rounded-[12px] p-4 flex flex-col gap-1.5"
            >
              <span
                className="text-[24px] font-bold text-[#115334] leading-none"
                style={{ fontFamily: "'Averia Serif Libre', serif" }}
              >
                {s.value}
              </span>
              <span className="text-[12px] text-[#115334]/65">{s.label}</span>
            </motion.div>
          ))}
        </div>
      </Card>
    </div>
  );
}
