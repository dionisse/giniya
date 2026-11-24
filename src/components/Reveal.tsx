import { motion, useInView } from 'framer-motion';
import { useRef, type ReactNode } from 'react';
import { AWWWARDS_EASE } from '@/config/design';

type RevealProps = {
  children: ReactNode;
  /** Délai d’apparition en secondes, pour créer un effet d’escalier */
  delay?: number;
  className?: string;
};

/**
 * Enveloppement de contenu animé : apparition au scroll avec l’easing
 * signature du site. Identique pour toutes les sections → cohérence.
 */
export function Reveal({ children, delay = 0, className }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: false, amount: 0.15 });

  return (
    <div ref={ref} className={className}>
      <motion.div
        initial={{ y: 24, opacity: 0 }}
        animate={isInView ? { y: 0, opacity: 1 } : { y: 24, opacity: 0 }}
        transition={{ duration: 0.85, delay, ease: AWWWARDS_EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
}
