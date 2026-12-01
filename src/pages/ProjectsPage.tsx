import { motion, MotionConfig } from 'framer-motion';
import { FolderOpen } from 'lucide-react';
import ProjectsHeader from '@/components/projects/ProjectsHeader';
import { useLanguage } from '@/i18n/LanguageContext';
import { DashedDivider } from '@/components/campaigns/PageDecorations';

/** Même langage visuel que /campagnes, sans contenu de projet fictif. */
export default function ProjectsPage() {
  const { t } = useLanguage();

  return (
    <MotionConfig reducedMotion="user">
      <main
        className="w-full min-h-screen bg-white text-[#1B1A1B] overflow-hidden"
        style={{ fontFamily: 'Inter, sans-serif' }}
      >
        <ProjectsHeader />

        <section
          id="project-list"
          aria-labelledby="projects-empty-title"
          className="w-full px-6 md:px-[48px] xl:px-[64px] pt-[48px] pb-[64px]"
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
    </MotionConfig>
  );
}
