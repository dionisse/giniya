import { motion } from 'framer-motion';
import {
  FolderKanban,
  CalendarClock,
  Sprout,
  Award,
  MapPin,
} from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { useAuth } from '@/auth/AuthContext';
import {
  StatCard,
  Card,
  ProgressBar,
  Badge,
  PageHeader,
} from './spaceUi';

interface MyCampaign {
  name: string;
  raised: number;
  goal: number;
  status: 'active' | 'completed' | 'pending';
  role: string;
}

const MY_CAMPAIGNS: MyCampaign[] = [
  {
    name: 'Écoles du soleil',
    raised: 28800,
    goal: 45000,
    status: 'active',
    role: 'Bénéficiaire',
  },
  {
    name: 'Forêt verte — Reboisement',
    raised: 42500,
    goal: 60000,
    status: 'active',
    role: 'Participant terrain',
  },
  {
    name: 'Eau potable villages',
    raised: 61000,
    goal: 60000,
    status: 'completed',
    role: 'Bénéficiaire',
  },
];

const UPCOMING = [
  { title: 'Session formation', meta: 'Dans 2 jours · 09:00', icon: CalendarClock },
  { title: 'Distribution locale', meta: 'Dans 5 jours · 14:00', icon: MapPin },
  { title: 'Atelier communautaire', meta: 'Dans 1 semaine · 10:00', icon: Sprout },
];

export default function ParticipantSpace() {
  const { t } = useLanguage();
  const { user } = useAuth();

  return (
    <div className="max-w-[1200px] mx-auto flex flex-col gap-6">
      <PageHeader
        title={t('participant.welcome', { name: user?.name ?? '' })}
        description={t('participant.welcomeDesc')}
      />

      {/* Statistiques */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          icon={FolderKanban}
          label={t('participant.stat.campaigns')}
          value="3"
          delta={t('participant.stat.campaignsDelta')}
        />
        <StatCard
          icon={CalendarClock}
          label={t('participant.stat.sessions')}
          value="12"
          delta="+3 ce mois"
          accent="#FA4E2B"
        />
        <StatCard
          icon={Sprout}
          label={t('participant.stat.impact')}
          value="480"
          delta="+24"
          accent="#059669"
        />
        <StatCard
          icon={Award}
          label={t('participant.stat.rewards')}
          value="2"
          delta={t('participant.stat.rewardsDelta')}
          accent="#B91C1C"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Mes campagnes */}
        <div className="lg:col-span-2">
          <Card title={t('participant.myCampaigns')} subtitle={t('participant.myCampaignsSub')}>
            <div className="flex flex-col">
              {MY_CAMPAIGNS.map((c, i) => (
                <motion.div
                  key={c.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className="flex flex-col gap-2 py-3.5 border-b border-[#115334]/8 last:border-b-0"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex flex-col min-w-0">
                      <span className="text-[14px] font-medium text-[#115334] truncate">
                        {c.name}
                      </span>
                      <span className="text-[12px] text-[#115334]/55">
                        {c.role}
                      </span>
                    </div>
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
                    <ProgressBar value={c.raised} max={c.goal} />
                    <span className="text-[12px] font-medium text-[#115334]/70 whitespace-nowrap">
                      {Math.round((c.raised / c.goal) * 100)} %
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>
        </div>

        {/* À venir */}
        <Card title={t('participant.upcoming')} subtitle={t('participant.upcomingSub')}>
          <div className="flex flex-col">
            {UPCOMING.map((u, i) => {
              const Icon = u.icon;
              return (
                <motion.div
                  key={u.title}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className="flex items-start gap-3 py-3.5 border-b border-[#115334]/8 last:border-b-0"
                >
                  <div className="w-9 h-9 rounded-[10px] bg-[#FA4E2B]/12 text-[#FA4E2B] flex items-center justify-center shrink-0">
                    <Icon className="w-[17px] h-[17px]" />
                  </div>
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <span className="text-[14px] font-medium text-[#115334]">
                      {u.title}
                    </span>
                    <span className="text-[12px] text-[#115334]/55">
                      {u.meta}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Impact personnel */}
      <Card title={t('participant.impactTitle')} subtitle={t('participant.impactSub')}>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { value: '480', label: t('participant.impact.people') },
            { value: '12', label: t('participant.impact.sessions') },
            { value: '2', label: t('participant.impact.rewards') },
            { value: '98 %', label: t('participant.impact.satisfaction') },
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
