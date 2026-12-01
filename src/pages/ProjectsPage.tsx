import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FolderOpen } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { ArrowIcon, DashedDivider } from '@/components/campaigns/PageDecorations';

/** Même langage visuel que /campagnes, sans contenu de projet fictif. */
export default function ProjectsPage() {
  const { t } = useLanguage();

  return (
    <main
      className="w-full min-h-screen bg-white text-[#1B1A1B] overflow-hidden"
      style={{ fontFamily: 'Inter, sans-serif' }}
    >
      <section className="w-full flex flex-col gap-[56px] pt-[96px] pb-[64px] px-6 md:px-[48px] xl:px-[64px]">
        <motion.nav
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="flex flex-wrap items-center justify-between gap-6"
        >
          <Link
            to="/"
            className="font-['Bebas_Neue'] text-[22px] tracking-[0.5px] uppercase text-[#1B1A1B]/80 hover:text-[#FC640F] transition-colors duration-300"
          >
            <ArrowIcon size={18} /> {t('campaigns.backHome')}
          </Link>
          <span className="font-['Bebas_Neue'] text-[18px] uppercase tracking-[0.5px] text-[#1B1A1B]/50">
            Amour · Solidarité · Mondial
          </span>
        </motion.nav>

        <div className="w-full flex flex-col items-start gap-6 lg:gap-8">
          <motion.p
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="font-sans font-medium text-[22px] leading-normal tracking-[-0.66px] uppercase"
          >
            {t('projects.title')}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.215, 0.61, 0.355, 1] }}
            className="flex flex-col items-start font-['Bebas_Neue'] font-normal text-[38px] sm:text-[48px] md:text-[56px] leading-[42px] sm:leading-[50px] md:leading-[58px] tracking-[-1.12px] uppercase"
          >
            <span>{t('projects.heading1')}</span>
            <span>{t('projects.heading2')}</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
            className="text-[16px] sm:text-[17px] leading-relaxed text-[#1B1A1B]/70 max-w-[620px]"
          >
            {t('cta.card.3.description')}
          </motion.p>
        </div>
      </section>

      <section
        aria-labelledby="projects-empty-title"
        className="w-full px-6 md:px-[48px] xl:px-[64px] pb-[64px]"
      >
        <DashedDivider />
        {/* Les futurs appels à projet remplaceront cet état d’attente. */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25, ease: 'easeOut' }}
          className="mt-8 rounded-[24px] bg-[#1B1A1B] px-6 py-16 sm:p-16 flex flex-col items-start gap-6"
        >
          <FolderOpen aria-hidden="true" className="w-10 h-10 text-[#FC640F]" />
          <h2
            id="projects-empty-title"
            className="font-['Bebas_Neue'] font-normal text-[30px] sm:text-[40px] leading-[110%] tracking-[-0.72px] uppercase text-white"
          >
            {t('projects.emptyTitle')}
          </h2>
          <p className="text-[15px] leading-relaxed text-white/70 max-w-[560px]">
            {t('projects.emptyDescription')}
          </p>
        </motion.div>
      </section>
    </main>
  );
}
