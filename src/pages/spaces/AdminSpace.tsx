import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  FolderKanban,
  Users,
  Heart,
  Wallet,
  TrendingUp,
  Plus,
  ArrowUpRight,
  Check,
  X,
} from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { useAuth, type Registration } from '@/auth/AuthContext';
import { notifyRegistrationApproved, notifyRegistrationRejected } from '@/lib/mail';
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

interface CampaignRow {
  name: string;
  raised: number;
  goal: number;
  status: 'active' | 'completed' | 'pending';
}

const CAMPAIGNS: CampaignRow[] = [
  { name: 'Forêt verte — Reboisement', raised: 42500, goal: 60000, status: 'active' },
  { name: 'Écoles du soleil', raised: 28800, goal: 45000, status: 'active' },
  { name: 'Eau potable villages', raised: 61000, goal: 60000, status: 'completed' },
  { name: 'Cliniques mobiles', raised: 12400, goal: 50000, status: 'pending' },
];

const DONORS = [
  { name: 'Sophie Martin', meta: 'Donatrice régulière', amount: '1 240 €' },
  { name: 'Marc Dubois', meta: 'Partenaire entreprise', amount: '5 000 €' },
  { name: 'Amina Diop', meta: 'Donatrice', amount: '320 €' },
  { name: 'Fondation Espoir', meta: 'Subvention', amount: '12 000 €' },
];

export default function AdminSpace() {
  const { t } = useLanguage();
  const { user, listRegistrations, approveRegistration, rejectRegistration } =
    useAuth();

  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    setRegistrations(listRegistrations());
  }, [listRegistrations]);

  const handleApprove = async (id: string) => {
    setBusyId(id);
    setFeedback('');
    const reg = registrations.find((r) => r.id === id);
    const res = await approveRegistration(id);
    if (res.ok && reg) {
      await notifyRegistrationApproved({
        name: reg.name,
        email: reg.email,
        space: t(`space.${reg.space}.label`),
      });
      setFeedback(t('admin.registrationApproved'));
    } else {
      setFeedback(res.error ?? 'Erreur lors de la validation.');
    }
    setRegistrations(listRegistrations());
    setBusyId(null);
  };

  const handleReject = async (id: string) => {
    setBusyId(id);
    setFeedback('');
    const reg = registrations.find((r) => r.id === id);
    const res = await rejectRegistration(id);
    if (res.ok && reg) {
      await notifyRegistrationRejected({ name: reg.name, email: reg.email });
      setFeedback(t('admin.registrationRejected'));
    } else {
      setFeedback(res.error ?? 'Erreur lors du refus.');
    }
    setRegistrations(listRegistrations());
    setBusyId(null);
  };

  return (
    <div className="max-w-[1200px] mx-auto flex flex-col gap-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <HeroBanner
            title={t('admin.welcome', { name: user?.name ?? '' })}
            description={t('admin.welcomeDesc')}
          />
        </div>
        <ProfileCard
            name={user?.name ?? ''}
            role={user?.role ?? ''}
            spaceLabel={t('space.admin.label')}
            stats={[
              { value: '4', label: t('admin.stat.campaigns') },
              { value: '144 700 €', label: t('admin.stat.funds') },
            ]}
          />
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          icon={FolderKanban}
          label={t('admin.stat.campaigns')}
          value="4"
          delta="+1 ce mois"
        />
        <StatCard
          icon={Users}
          label={t('admin.stat.participants')}
          value="1 284"
          delta="+86"
          accent="#F59E0B"
        />
        <StatCard
          icon={Heart}
          label={t('admin.stat.donors')}
          value="85k+"
          delta="+320"
          accent="#E11D48"
        />
        <StatCard
          icon={Wallet}
          label={t('admin.stat.funds')}
          value="144 700 €"
          delta="+12 %"
        />
      </div>

      {/* Inscriptions à valider */}
      {feedback && (
        <div className="text-[13px] bg-[#6E62E5]/8 text-[#6E62E5] rounded-[10px] px-4 py-2.5">
          {feedback}
        </div>
      )}
      <Card title={t('admin.registrationsTitle')} subtitle={t('admin.registrationsSubtitle')}>
        {registrations
          .filter((r) => r.status === 'pending')
          .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
          .length === 0 ? (
          <p className="text-[13px] text-[#6B7280] py-6 text-center">
            {t('admin.registrationsEmpty')}
          </p>
        ) : (
          <div className="flex flex-col">
            {registrations
              .filter((r) => r.status === 'pending')
              .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
              .map((r, i) => (
                <motion.div
                  key={r.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className="flex flex-col gap-3 py-3.5 border-b border-[#EFF1F6] last:border-b-0"
                >
                  <div className="flex items-center gap-3">
                    <Avatar name={r.name} />
                    <div className="flex flex-col min-w-0 flex-1">
                      <span className="text-[14px] font-medium text-[#111827] truncate">
                        {r.name}
                      </span>
                      <span className="text-[12px] text-[#6B7280] truncate">
                        {r.email}
                      </span>
                    </div>
                    <Badge color="#6E62E5">{t('status.pending')}</Badge>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[12px] text-[#6B7280]">
                      {t(`space.${r.space}.label`)}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleApprove(r.id)}
                        disabled={busyId === r.id}
                        className="inline-flex items-center gap-1.5 rounded-[10px] bg-[#6E62E5]/10 text-[#6E62E5] px-3 py-2 text-[12px] font-medium hover:bg-[#6E62E5]/20 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Check className="w-4 h-4" />
                        {t('admin.approve')}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleReject(r.id)}
                        disabled={busyId === r.id}
                        className="inline-flex items-center gap-1.5 rounded-[10px] bg-[#F3F4F6] text-[#6B7280] px-3 py-2 text-[12px] font-medium hover:bg-[#E5E7EB] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <X className="w-4 h-4" />
                        {t('admin.reject')}
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
          </div>
        )}
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Campagnes */}
        <div className="lg:col-span-2">
          <Card
            title={t('admin.campaignsTitle')}
            subtitle={t('admin.campaignsSubtitle')}
            action={
              <button className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#6E62E5] hover:underline">
                <Plus className="w-4 h-4" />
                {t('admin.newCampaign')}
              </button>
            }
          >
            <div className="flex flex-col">
              {CAMPAIGNS.map((c, i) => (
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
                    <ProgressBar value={c.raised} max={c.goal} />
                    <span className="text-[12px] font-medium text-[#111827]/70 whitespace-nowrap">
                      {Math.round((c.raised / c.goal) * 100)} %
                    </span>
                  </div>
                  <div className="flex justify-between text-[12px] text-[#111827]/50">
                    <span>{c.raised.toLocaleString()} €</span>
                    <span>{c.goal.toLocaleString()} €</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>
        </div>

        {/* Donateurs */}
        <Card title={t('admin.donorsTitle')} subtitle={t('admin.donorsSubtitle')}>
          <div className="flex flex-col">
            {DONORS.map((d, i) => (
              <motion.div
                key={d.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
              >
                <ListRow
                  avatar={<Avatar name={d.name} color="#E11D48" />}
                  title={d.name}
                  meta={d.meta}
                  right={
                    <span className="text-[13px] font-semibold text-[#111827] whitespace-nowrap">
                      {d.amount}
                    </span>
                  }
                />
              </motion.div>
            ))}
          </div>
        </Card>
      </div>

      {/* Activité récente */}
      <Card title={t('admin.actionsTitle')} subtitle={t('admin.actionsSubtitle')}>
        <div className="flex flex-col">
          {[
            { icon: Heart, text: t('admin.action.donation', { who: 'Sophie Martin', what: '240 €' }) },
            { icon: Users, text: t('admin.action.participant', { who: 'Kofi Mensah' }) },
            { icon: TrendingUp, text: t('admin.action.campaign', { what: 'Forêt verte' }) },
            { icon: ArrowUpRight, text: t('admin.action.goal', { what: 'Cliniques mobiles' }) },
          ].map((a, i) => {
            const Icon = a.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
                className="flex items-center gap-3 py-3 border-b border-[#EFF1F6] last:border-b-0"
              >
                <div className="w-9 h-9 rounded-[10px] bg-[#6E62E5]/10 flex items-center justify-center text-[#6E62E5]">
                  <Icon className="w-[17px] h-[17px]" />
                </div>
                <span className="text-[14px] text-[#111827]/85">{a.text}</span>
              </motion.div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
