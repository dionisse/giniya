import { useState } from 'react';
import type { FormEvent } from 'react';
import { motion } from 'framer-motion';
import { supabase } from '@/lib/supabase';
import { siteConfig } from '@/config/site';
import { AWWWARDS_EASE } from '@/config/design';

export type ModalMode = 'donate' | 'volunteer' | null;

function ActionModal({
  mode,
  onClose,
}: {
  mode: Exclude<ModalMode, null>;
  onClose: () => void;
}) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [amount, setAmount] = useState<number>(siteConfig.donationAmounts[0]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const isDonate = mode === 'donate';

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (!fullName.trim() || !email.trim()) {
      setError('Merci de renseigner votre nom et votre email.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Merci de saisir une adresse email valide.');
      return;
    }

    setSubmitting(true);
    const payload = isDonate
      ? { full_name: fullName.trim(), email: email.trim(), amount }
      : { full_name: fullName.trim(), email: email.trim() };
    const { error: insertError } = await supabase
      .from(isDonate ? 'donations' : 'volunteer_applications')
      .insert(payload);
    setSubmitting(false);

    if (insertError) {
      setError(
        'Une erreur est survenue lors de l’envoi. Merci de réessayer.',
      );
      return;
    }
    setSubmitted(true);
  }

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#010D08]/70 backdrop-blur-xs"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
    >
      <motion.div
        className="w-full max-w-[460px] bg-[#F9F4EC] text-[#115334] rounded-[12px] p-6 sm:p-8 border border-[#115334]/15 relative"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 20, opacity: 0 }}
        transition={{ duration: 0.35, ease: AWWWARDS_EASE }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer"
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full text-[#115334]/60 hover:text-[#115334] hover:bg-[#115334]/10 transition-colors"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path
              d="M1 1L13 13M13 1L1 13"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>

        {submitted ? (
          <div className="py-6 text-center">
            <h3 className="font-display text-[26px] leading-[1.2] mb-3">
              {isDonate ? 'Merci pour votre générosité !' : 'Merci pour votre candidature !'}
            </h3>
            <p className="text-[15px] leading-[1.5] text-[#115334]/80">
              {isDonate
                ? 'Votre intention de don a bien été enregistrée. Notre équipe vous contactera très prochainement.'
                : 'Votre candidature a bien été reçue. Nous reviendrons vers vous par email.'}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 h-[44px] px-6 bg-[#115334] text-[#F9F4EC] rounded-[10px] font-display text-[16px] hover:bg-[#0E4630] transition-colors"
            >
              Fermer
            </button>
          </div>
        ) : (
          <>
            <h3 className="font-display text-[24px] sm:text-[26px] leading-[1.2] mb-2 pr-8">
              {isDonate
                ? 'Soutenir les actions d’Amour Solidarité Mondial'
                : 'Devenir bénévole'}
            </h3>
            <p className="text-[14px] leading-[1.5] text-[#115334]/80 mb-5">
              {isDonate
                ? 'Chaque contribution finance directement nos actions d’aide aux personnes vulnérables, nos cagnottes et nos projets de solidarité internationale.'
                : 'Rejoignez notre réseau de bénévoles et donnez de votre temps pour une cause qui vous ressemble.'}
            </p>
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <input
                type="text"
                placeholder="Nom complet"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="h-[46px] rounded-[8px] bg-[#FDFBF2] border border-[#115334]/25 px-4 text-[15px] outline-none focus:border-[#115334] transition-colors"
              />
              <input
                type="email"
                placeholder="Adresse email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-[46px] rounded-[8px] bg-[#FDFBF2] border border-[#115334]/25 px-4 text-[15px] outline-none focus:border-[#115334] transition-colors"
              />
              {isDonate && (
                <div className="grid grid-cols-3 gap-2">
                  {siteConfig.donationAmounts.map((value) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setAmount(value)}
                      className={
                        'h-[44px] rounded-[8px] border font-display text-[16px] transition-colors ' +
                        (amount === value
                          ? 'bg-[#115334] text-[#F9F4EC] border-[#115334]'
                          : 'bg-[#FDFBF2] text-[#115334] border-[#115334]/25 hover:bg-[#115334] hover:text-[#F9F4EC]')
                      }
                    >
                      {value} €
                    </button>
                  ))}
                </div>
              )}
              {error && (
                <p className="text-[13px] text-red-700 bg-red-50 border border-red-200 rounded-[8px] px-3 py-2">
                  {error}
                </p>
              )}
              <button
                type="submit"
                disabled={submitting}
                className="h-[48px] bg-[#115334] text-[#F9F4EC] rounded-[10px] font-display text-[16px] hover:bg-[#0E4630] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {submitting
                  ? 'Envoi en cours…'
                  : isDonate
                    ? 'Finaliser le don'
                    : 'Envoyer ma candidature'}
              </button>
            </form>
          </>
        )}
      </motion.div>
    </motion.div>
  );
}

export default ActionModal;
