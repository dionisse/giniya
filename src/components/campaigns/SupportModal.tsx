import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Banknote,
  CreditCard,
  Coins,
  Copy,
  Check,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  Paperclip,
  FileText,
  XCircle,
} from 'lucide-react';
import { useAuth } from '@/auth/AuthContext';
import { sendAccountConfirmationEmail } from '@/lib/mail';
import { getPaymentConfig, type PaymentConfig } from '@/lib/paymentConfig';
import type { Campaign } from '@/lib/campaigns';

/* -------------------------------------------------------------------------- */
/*  Flux « Soutenir le programme » : inscription → choix du paiement →        */
/*  détails du mode (virement / carte / cryptos) → confirmation.           */
/*  Les données de paiement sont fictives et configurées par l'admin.      */
/* -------------------------------------------------------------------------- */
const INK = '#1B1A1B';
const ORANGE = '#FC640F';

type Step = 'register' | 'method' | 'details' | 'done';
type Method = 'virement' | 'card' | 'crypto';

interface SupportModalProps {
  campaign: Campaign;
  onClose: () => void;
}

export default function SupportModal({ campaign, onClose }: SupportModalProps) {
  const { user, createDonorAccount } = useAuth();
  const config: PaymentConfig = getPaymentConfig();

  const [step, setStep] = useState<Step>(user ? 'method' : 'register');
  const [name, setName] = useState(user?.name ?? '');
  const [email, setEmail] = useState(user?.email ?? '');
  const [amount, setAmount] = useState('20');
  const [frequency, setFrequency] = useState<'oneTime' | 'monthly'>('oneTime');
  const [method, setMethod] = useState<Method>('virement');
  const [error, setError] = useState('');
  const [registering, setRegistering] = useState(false);
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [paying, setPaying] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  /* Preuve de confirmation : fichier image ou PDF requis avant validation. */
  const [proofFile, setProofFile] = useState<File | null>(null);
  const [proofName, setProofName] = useState('');
  const [proofError, setProofError] = useState('');

  const availableMethods: { key: Method; label: string; icon: typeof Banknote; enabled: boolean }[] = [
    { key: 'virement', label: 'Virement bancaire', icon: Banknote, enabled: config.bankTransfer.enabled },
    { key: 'card', label: 'Carte de crédit', icon: CreditCard, enabled: config.card.enabled },
    { key: 'crypto', label: 'Cryptomonnaies', icon: Coins, enabled: config.cryptos.length > 0 },
  ];

  const copyText = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(id);
      setTimeout(() => setCopied(null), 1500);
    } catch {
      // clipboard inaccessible — ignore
    }
  };

  const handleRegister = async () => {
    setError('');
    const amt = parseFloat(amount);
    if (!name.trim()) return setError('Merci de saisir votre nom.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      return setError('Merci de saisir une adresse email valide.');
    if (!amt || amt <= 0) return setError('Merci de saisir un montant valide.');

    setRegistering(true);
    const res = await createDonorAccount({ name, email });
    if (!res.ok) {
      setRegistering(false);
      return setError(res.error ?? 'Impossible de créer le compte.');
    }
    await sendAccountConfirmationEmail({
      email,
      name,
      amount: amt,
      frequency: frequency === 'monthly' ? 'mensuel' : 'ponctuel',
    });
    setRegistering(false);
    setStep('method');
  };

  const handlePay = () => {
    if (!proofFile) {
      setProofError('Une preuve de confirmation (image ou PDF) est requise.');
      return;
    }
    setPaying(true);
    // Simulation du paiement (pas de traitement réel)
    setTimeout(() => {
      setPaying(false);
      setStep('done');
    }, 1100);
  };

  const stepIndex = ['register', 'method', 'details', 'done'].indexOf(step);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        onClick={onClose}
        className="fixed inset-0 z-[60] bg-black/55 flex items-end sm:items-center justify-center p-0 sm:p-6"
      >
        <motion.div
          initial={{ y: 70, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 70, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.215, 0.61, 0.355, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="w-full sm:max-w-[560px] bg-white rounded-t-[28px] sm:rounded-[20px] overflow-hidden shadow-2xl max-h-[92vh] flex flex-col"
        >
          {/* En-tête */}
          <div className="flex items-center justify-between px-6 sm:px-7 py-5 border-b border-[#1B1A1B]/10">
            <div className="flex flex-col">
              <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#FC640F]">
                Soutenir
              </span>
              <h3
                className="font-['Bebas_Neue'] text-[26px] leading-none tracking-[-0.5px] text-[#1B1A1B] mt-1"
              >
                {campaign.name}
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer"
              className="w-9 h-9 rounded-full bg-[#1B1A1B]/5 flex items-center justify-center text-[#1B1A1B] hover:bg-[#1B1A1B]/10 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Étape progress */}
          <div className="px-6 sm:px-7 py-3 flex items-center gap-2">
            {['Inscription', 'Paiement', 'Confirmation'].map((label, i) => (
              <div key={label} className="flex items-center gap-2 flex-1">
                <div
                  className="w-7 h-7 rounded-full flex items-center justify-center text-[12px] font-semibold transition-colors shrink-0"
                  style={{
                    backgroundColor: stepIndex >= i ? ORANGE : '#F0F0F2',
                    color: stepIndex >= i ? '#fff' : 'rgba(27,26,27,0.6)',
                  }}
                >
                  {stepIndex > i ? <Check className="w-3.5 h-3.5" /> : i + 1}
                </div>
                <span
                  className="text-[12px] font-medium whitespace-nowrap"
                  style={{ color: stepIndex >= i ? INK : 'rgba(27,26,27,0.5)' }}
                >
                  {label}
                </span>
                {i < 2 && <div className="h-px flex-1 bg-[#1B1A1B]/10" />}
              </div>
            ))}
          </div>

          {/* Corps */}
          <div className="flex-1 overflow-y-auto px-6 sm:px-7 py-6 flex flex-col gap-5">
            <AnimatePresence mode="wait">
              {/* ---------- ÉTAPE 1 : INSCRIPTION ---------- */}
              {step === 'register' && (
                <motion.div
                  key="register"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex flex-col gap-5"
                >
                  <div>
                    <h4 className="text-[18px] font-bold text-[#1B1A1B] mb-1">
                      Créez votre compte donateur
                    </h4>
                    <p className="text-[14px] text-[#1B1A1B]/70">
                      Une inscription est requise pour poursuivre vers le paiement.
                    </p>
                  </div>

                  <Field label="Nom complet">
                    <input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jean Dupont"
                      className="w-full rounded-[12px] border border-[#1B1A1B]/15 bg-white px-4 py-3 text-[15px] text-[#1B1A1B] outline-none focus:border-[#FC640F] transition-colors"
                    />
                  </Field>

                  <Field label="Email">
                    <input
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="jean.dupont@email.com"
                      type="email"
                      className="w-full rounded-[12px] border border-[#1B1A1B]/15 bg-white px-4 py-3 text-[15px] text-[#1B1A1B] outline-none focus:border-[#FC640F] transition-colors"
                    />
                  </Field>

                  <div className="grid grid-cols-2 gap-3">
                    <Field label="Montant (€)">
                      <input
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        inputMode="numeric"
                        className="w-full rounded-[12px] border border-[#1B1A1B]/15 bg-white px-4 py-3 text-[15px] text-[#1B1A1B] outline-none focus:border-[#FC640F] transition-colors"
                      />
                    </Field>
                    <Field label="Fréquence">
                      <select
                        value={frequency}
                        onChange={(e) => setFrequency(e.target.value as 'oneTime' | 'monthly')}
                        className="w-full rounded-[12px] border border-[#1B1A1B]/15 bg-white px-4 py-3 text-[15px] text-[#1B1A1B] outline-none focus:border-[#FC640F] transition-colors cursor-pointer"
                      >
                        <option value="oneTime">Don ponctuel</option>
                        <option value="monthly">Don mensuel</option>
                      </select>
                    </Field>
                  </div>

                  {error && (
                    <div className="text-[13px] text-red-600 rounded-[12px] bg-red-50 px-4 py-2.5">
                      {error}
                    </div>
                  )}
                </motion.div>
              )}

              {/* ---------- ÉTAPE 2 : CHOIX DU MODE DE PAIEMENT ---------- */}
              {step === 'method' && (
                <motion.div
                  key="method"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex flex-col gap-4"
                >
                  <div>
                    <h4 className="text-[18px] font-bold text-[#1B1A1B] mb-1">
                      Choisissez un mode de paiement
                    </h4>
                    <p className="text-[14px] text-[#1B1A1B]/70">
                      Les coordonnées affichées sont fictives — à remplacer par l'administrateur.
                    </p>
                  </div>

                  <div className="flex flex-col gap-3">
                    {availableMethods
                      .filter((m) => m.enabled)
                      .map((m) => {
                        const Icon = m.icon;
                        const selected = method === m.key;
                        return (
                          <button
                            key={m.key}
                            type="button"
                            onClick={() => setMethod(m.key)}
                            className={`flex items-center gap-4 p-4 rounded-[16px] border-2 transition-all cursor-pointer text-left ${
                              selected
                                ? 'border-[#FC640F] bg-[#FC640F]/10 shadow-[0_0_0_3px_rgba(252,100,15,0.12)]'
                                : 'border-[#1B1A1B]/10 bg-white hover:border-[#FC640F] hover:bg-[#FC640F]/5'
                            }`}
                          >
                            <div
                              className="w-11 h-11 rounded-[12px] flex items-center justify-center text-white shrink-0 transition-colors"
                              style={{ backgroundColor: selected ? ORANGE : INK }}
                            >
                              <Icon className="w-5 h-5" />
                            </div>
                            <span
                              className={`text-[16px] font-semibold flex-1 transition-colors ${
                                selected ? 'text-[#FC640F]' : 'text-[#1B1A1B]'
                              }`}
                            >
                              {m.label}
                            </span>
                            {selected ? (
                              <Check className="w-4 h-4 text-[#FC640F]" />
                            ) : (
                              <ArrowRight className="w-4 h-4 text-[#1B1A1B]/40" />
                            )}
                          </button>
                        );
                      })}
                  </div>
                </motion.div>
              )}

              {/* ---------- ÉTAPE 3 : DÉTAILS DU MODE ---------- */}
              {step === 'details' && (
                <motion.div
                  key="details"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex flex-col gap-4"
                >
                  {/* VIRMENT */}
                  {method === 'virement' && (
                    <>
                      <h4 className="text-[18px] font-bold text-[#1B1A1B] flex items-center gap-2">
                        <Banknote className="w-5 h-5 text-[#FC640F]" /> Virement bancaire
                      </h4>
                      <DetailRow label="Banque" value={config.bankTransfer.bankName} />
                      <DetailRow label="Titulaire" value={config.bankTransfer.accountHolder} />
                      <DetailRow
                        label="IBAN"
                        value={config.bankTransfer.iban}
                        copyable
                        copied={copied === 'iban'}
                        onCopy={() => copyText(config.bankTransfer.iban, 'iban')}
                      />
                      <DetailRow
                        label="BIC"
                        value={config.bankTransfer.bic}
                        copyable
                        copied={copied === 'bic'}
                        onCopy={() => copyText(config.bankTransfer.bic, 'bic')}
                      />
                      <div className="rounded-[12px] bg-[#1B1A1B]/5 px-4 py-3 text-[13px] leading-relaxed text-[#1B1A1B]/80">
                        {config.bankTransfer.instructions}
                      </div>
                    </>
                  )}

                  {/* CARTE */}
                  {method === 'card' && (
                    <>
                      <h4 className="text-[18px] font-bold text-[#1B1A1B] flex items-center gap-2">
                        <CreditCard className="w-5 h-5 text-[#FC640F]" /> Paiement par carte
                      </h4>
                      <div className="rounded-[12px] bg-[#FC640F]/10 px-4 py-3 flex items-start gap-2 text-[13px] text-[#1B1A1B]/80">
                        <ShieldCheck className="w-4 h-4 text-[#FC640F] shrink-0 mt-0.5" />
                        <span>{config.card.notice}</span>
                      </div>
                      <p className="text-[13px] text-[#1B1A1B]/60">
                        Passerelle : <span className="font-semibold text-[#1B1A1B]">{config.card.provider}</span>
                      </p>
                      <Field label="Numéro de carte">
                        <input
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          placeholder="4242 4242 4242 4242"
                          inputMode="numeric"
                          className="w-full rounded-[12px] border border-[#1B1A1B]/15 bg-white px-4 py-3 text-[15px] tracking-[0.1em] text-[#1B1A1B] outline-none focus:border-[#FC640F] transition-colors"
                        />
                      </Field>
                      <div className="grid grid-cols-2 gap-3">
                        <Field label="Expiration">
                          <input
                            value={cardExpiry}
                            onChange={(e) => setCardExpiry(e.target.value)}
                            placeholder="MM/AA"
                            className="w-full rounded-[12px] border border-[#1B1A1B]/15 bg-white px-4 py-3 text-[15px] text-[#1B1A1B] outline-none focus:border-[#FC640F] transition-colors"
                          />
                        </Field>
                        <Field label="CVV">
                          <input
                            value={cardCvv}
                            onChange={(e) => setCardCvv(e.target.value)}
                            placeholder="123"
                            inputMode="numeric"
                            className="w-full rounded-[12px] border border-[#1B1A1B]/15 bg-white px-4 py-3 text-[15px] text-[#1B1A1B] outline-none focus:border-[#FC640F] transition-colors"
                          />
                        </Field>
                      </div>
                    </>
                  )}

                  {/* CRYPTO */}
                  {method === 'crypto' && (
                    <>
                      <h4 className="text-[18px] font-bold text-[#1B1A1B] flex items-center gap-2">
                        <Coins className="w-5 h-5 text-[#FC640F]" /> Cryptomonnaies
                      </h4>
                      <p className="text-[13px] text-[#1B1A1B]/60">
                        Transférez le montant en crypto vers l'adresse correspondante, puis confirmez.
                      </p>
                      <div className="flex flex-col gap-3">
                        {config.cryptos.map((c) => (
                          <div
                            key={c.id}
                            className="p-4 rounded-[16px] border border-[#1B1A1B]/10 bg-[#1B1A1B]/[0.02]"
                          >
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center gap-2">
                                <div
                                  className="w-9 h-9 rounded-[10px] flex items-center justify-center text-white text-[12px] font-bold"
                                  style={{ backgroundColor: INK }}
                                >
                                  {c.symbol.charAt(0)}
                                </div>
                                <div className="flex flex-col leading-tight">
                                  <span className="text-[14px] font-semibold text-[#1B1A1B]">
                                    {c.name} ({c.symbol})
                                  </span>
                                  <span className="text-[11px] text-[#1B1A1B]/50">{c.network}</span>
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={() => copyText(c.address, c.id)}
                                className="inline-flex items-center gap-1.5 rounded-[10px] px-2.5 py-1.5 text-[12px] font-semibold border border-[#1B1A1B]/15 hover:border-[#FC640F] hover:text-[#FC640F] transition-colors cursor-pointer"
                              >
                                {copied === c.id ? (
                                  <Check className="w-3.5 h-3.5" />
                                ) : (
                                  <Copy className="w-3.5 h-3.5" />
                                )}
                                {copied === c.id ? 'Copié' : 'Copier'}
                              </button>
                            </div>
                            <code className="block text-[12px] font-mono text-[#1B1A1B]/70 break-all bg-[#1B1A1B]/5 rounded-[8px] px-3 py-2">
                              {c.address}
                            </code>
                          </div>
                        ))}
                      </div>
                    </>
                  )}

                  {/* ---------- PREUVE DE CONFIRMATION (requise) ---------- */}
                  <div className="rounded-[16px] border-2 border-dashed border-[#FC640F]/40 bg-[#FC640F]/5 p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Paperclip className="w-4 h-4 text-[#FC640F]" />
                      <h4 className="text-[15px] font-bold text-[#1B1A1B]">
                        Preuve de confirmation
                      </h4>
                      <span className="ml-auto text-[11px] font-medium text-[#FC640F] uppercase tracking-wide">
                        Obligatoire
                      </span>
                    </div>
                    <p className="text-[13px] text-[#1B1A1B]/70 mb-3">
                      Fournissez une capture d'écran ou un document PDF prouvant le
                      paiement (virement, reçu, transaction crypto). Le bouton de
                      confirmation ne s'activera qu'après upload.
                    </p>

                    {proofFile ? (
                      <div className="flex items-center gap-3 rounded-[12px] bg-white border border-[#FC640F]/30 px-3 py-2.5">
                        <div
                          className="w-9 h-9 rounded-[10px] flex items-center justify-center text-white shrink-0"
                          style={{ backgroundColor: ORANGE }}
                        >
                          <FileText className="w-4 h-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[13px] font-medium text-[#1B1A1B] truncate">
                            {proofName}
                          </p>
                          <p className="text-[11px] text-[#1B1A1B]/50">
                            Preuve attachée — prêt à valider
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setProofFile(null);
                            setProofName('');
                            setProofError('');
                          }}
                          className="w-8 h-8 rounded-[10px] flex items-center justify-center text-[#9CA3AF] hover:bg-[#1B1A1B]/5 hover:text-[#EF4444] transition-colors"
                          aria-label="Retirer la preuve"
                        >
                          <XCircle className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <label className="block cursor-pointer">
                        <input
                          type="file"
                          accept="image/*,application/pdf"
                          onChange={(e) => {
                            const file = e.target.files?.[0] ?? null;
                            setProofError('');
                            if (!file) return;
                            const isImg = file.type.startsWith('image/');
                            const isPdf =
                              file.type === 'application/pdf' ||
                              /\.pdf$/i.test(file.name);
                            if (!isImg && !isPdf) {
                              setProofError(
                                'Format non accepté : veuillez fournir une image (JPG, PNG…) ou un PDF.'
                              );
                              setProofFile(null);
                              setProofName('');
                              return;
                            }
                            setProofFile(file);
                            setProofName(file.name);
                          }}
                          className="hidden"
                        />
                        <div className="flex flex-col items-center justify-center gap-1.5 rounded-[12px] bg-white border border-[#1B1A1B]/15 px-4 py-6 text-center hover:border-[#FC640F] transition-colors">
                          <Paperclip className="w-5 h-5 text-[#FC640F]" />
                          <span className="text-[13px] font-semibold text-[#1B1A1B]">
                            Cliquez pour joindre un fichier
                          </span>
                          <span className="text-[11px] text-[#1B1A1B]/50">
                            Image (JPG, PNG) ou PDF
                          </span>
                        </div>
                      </label>
                    )}

                    {proofError && (
                      <p className="mt-2 text-[12px] text-red-600 flex items-center gap-1">
                        <XCircle className="w-3.5 h-3.5" />
                        {proofError}
                      </p>
                    )}
                  </div>
                </motion.div>
              )}

              {/* ---------- ÉTAPE 4 : SUCCÈS ---------- */}
              {step === 'done' && (
                <motion.div
                  key="done"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center gap-4 py-6 text-center"
                >
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center text-white"
                    style={{ backgroundColor: ORANGE }}
                  >
                    <Check className="w-8 h-8" />
                  </div>
                  <h4 className="font-['Bebas_Neue'] text-[32px] leading-none text-[#1B1A1B]">
                    Merci pour votre soutien !
                  </h4>
                  <p className="text-[14px] text-[#1B1A1B]/70 max-w-[380px] leading-relaxed">
                    Votre inscription et votre paiement {method === 'card' ? 'par carte' : method === 'virement' ? 'par virement' : 'en crypto'} ont été enregistrés.
                    Un email de confirmation a été envoyé à {email}.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Pied : boutons */}
          <div className="px-6 sm:px-7 py-5 border-t border-[#1B1A1B]/10 flex gap-3">
            {step !== 'done' && (
              <>
                {step !== 'register' && (
                  <button
                    type="button"
                    onClick={() => (step === 'details' ? setStep('method') : setStep('register'))}
                    className="px-5 py-3 rounded-[12px] border border-[#1B1A1B]/15 text-[15px] font-semibold text-[#1B1A1B] hover:bg-[#1B1A1B]/5 transition-colors cursor-pointer inline-flex items-center gap-1.5"
                  >
                    <ArrowLeft className="w-4 h-4" /> Retour
                  </button>
                )}
                <div className="flex-1" />
                {step === 'register' && (
                  <button
                    type="button"
                    onClick={handleRegister}
                    disabled={registering}
                    className="flex-1 px-5 py-3 rounded-[12px] text-[15px] font-semibold text-white cursor-pointer inline-flex items-center justify-center gap-1.5 transition-colors disabled:opacity-60"
                    style={{ backgroundColor: INK }}
                  >
                    {registering ? 'Inscription…' : 'Continuer'}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
                {step === 'method' && (
                  <button
                    type="button"
                    onClick={() => setStep('details')}
                    className="flex-1 px-5 py-3 rounded-[12px] text-[15px] font-semibold text-white cursor-pointer inline-flex items-center justify-center gap-1.5 transition-colors disabled:opacity-60"
                    style={{ backgroundColor: ORANGE }}
                  >
                    Continuer
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
                {step === 'details' && (
                  <button
                    type="button"
                    onClick={handlePay}
                    disabled={
                      paying ||
                      !proofFile ||
                      (method === 'card' &&
                        (!cardNumber || !cardExpiry || !cardCvv))
                    }
                    title={
                      !proofFile
                        ? 'Joindre une preuve de confirmation (image ou PDF)'
                        : undefined
                    }
                    className="flex-1 px-5 py-3 rounded-[12px] text-[15px] font-semibold text-white cursor-pointer inline-flex items-center justify-center gap-1.5 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                    style={{ backgroundColor: ORANGE }}
                  >
                    {paying
                      ? 'Traitement…'
                      : method === 'card'
                        ? 'Payer'
                        : 'Confirmer le paiement'}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </>
            )}
            {step === 'done' && (
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-5 py-3 rounded-[12px] text-[15px] font-semibold text-white cursor-pointer inline-flex items-center justify-center transition-colors"
                style={{ backgroundColor: INK }}
              >
                Fermer
              </button>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

/** Ligne « label / valeur » avec copie optionnelle. */
function DetailRow({
  label,
  value,
  copyable,
  copied,
  onCopy,
}: {
  label: string;
  value: string;
  copyable?: boolean;
  copied?: boolean;
  onCopy?: () => void;
}) {
  return (
    <div className="flex items-center justify-between gap-3 py-1.5">
      <span className="text-[13px] font-medium text-[#1B1A1B]/60 whitespace-nowrap">{label}</span>
      <div className="flex items-center gap-2 min-w-0">
        <code className="text-[14px] font-mono text-[#1B1A1B] overflow-hidden text-ellipsis whitespace-nowrap">
          {value}
        </code>
        {copyable && onCopy && (
          <button
            type="button"
            onClick={onCopy}
            aria-label={`Copier ${label}`}
            className="w-8 h-8 rounded-[10px] border border-[#1B1A1B]/15 flex items-center justify-center text-[#1B1A1B] hover:border-[#FC640F] hover:text-[#FC640F] transition-colors cursor-pointer shrink-0"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-[#FC640F]" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
        )}
      </div>
    </div>
  );
}

/** Champ label + input. */
function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-[13px] font-medium text-[#1B1A1B]/70">{label}</span>
      {children}
    </label>
  );
}
